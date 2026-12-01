import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { ObjectBreakdownData, ViewMode3D, ComponentNode } from '../../../types/objectData';
import { load3DModelForObject, loadUploaded3DModel, applyViewModeToModel, LoadedComponentMeshInfo } from './ModelLoader';
import { fitCameraToObject, computeModelFramingSet, CameraFramingResult } from './cameraUtils';
import { solveAnnotationLayout, AnnotationItem } from '../../../utils/annotationSolver';
import { Box } from 'lucide-react';
import { createCADCaliperBox, disposeCADCaliperBox } from './cadCaliperHelper';

function findComponentNodeInTree(nodes: ComponentNode[], id: string): ComponentNode | null {
  for (const n of nodes) {
    if (n.id === id) return n;
    if (n.children && n.children.length > 0) {
      const found = findComponentNodeInTree(n.children, id);
      if (found) return found;
    }
  }
  return null;
}

interface ThreeCanvasProps {
  objectData: ObjectBreakdownData;
  selectedComponentId: string | null;
  onSelectComponent: (id: string | null) => void;
  hoveredComponentId: string | null;
  onHoverComponent: (id: string | null) => void;
  explodeAmount: number; // 0.0 to 1.0
  viewMode: ViewMode3D;
  isPlayingMechanism: boolean;
  isolatedComponentId: string | null;
  hiddenComponentIds: Set<string>;
  showLeaderLines: boolean;
  showCalipers?: boolean;
  uploadedModel?: { url: string; fileName: string } | null;
  theme?: 'light' | 'dark';
}

interface LeaderLineAnnotation {
  nodeId: string;
  name: string;
  category: string;
  modelId?: string;
  isLeft: boolean;
  visible: boolean;
  isVirtual?: boolean;
  side?: 'front' | 'back' | 'edge';
  anchorX: number;
  anchorY: number;
  labelX: number;
  labelY: number;
  cardWidth: number;
  cardHeight: number;
  cardAttachX: number;
  cardCenterY: number;
  elbowX: number;
  elbowY: number;
  pathD: string;
}


/**
 * Geometry-driven exploded layout for uploaded assemblies.
 *
 * This deliberately does NOT depend on names such as "lens", "camera" or
 * "battery". AI labels are useful for the UI, but explode geometry must work
 * for arbitrary uploaded GLB/GLTF assets. The largest assembly becomes the
 * visual reference; the dominant separation axis is inferred from the real
 * component centres; every other assembly is then spread along that axis with
 * a small geometry-derived perpendicular offset.
 */
interface ProgressiveSubpartInfo {
  id: string;
  parentId: string;
  mesh: THREE.Mesh;
  basePosition: THREE.Vector3;
  baseRotation: THREE.Euler;
  baseScale: THREE.Vector3;
  explodeVector: THREE.Vector3;
  explodeStart: number;
  explodeEnd: number;
}

type MeasuredAssembly = {
  id: string;
  info: LoadedComponentMeshInfo;
  box: THREE.Box3;
  center: THREE.Vector3;
  size: THREE.Vector3;
  volume: number;
};

function farthestAxis(points: THREE.Vector3[], fallback: THREE.Vector3) {
  let bestA: THREE.Vector3 | null = null;
  let bestB: THREE.Vector3 | null = null;
  let bestDistance = 0;

  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const distance = points[i].distanceToSquared(points[j]);
      if (distance > bestDistance) {
        bestDistance = distance;
        bestA = points[i];
        bestB = points[j];
      }
    }
  }

  const axis = bestA && bestB
    ? bestB.clone().sub(bestA)
    : fallback.clone();

  if (axis.lengthSq() < 1e-8) axis.copy(fallback);
  if (axis.lengthSq() < 1e-8) axis.set(1, 0, 0);
  return axis.normalize();
}

function longestBoxAxis(size: THREE.Vector3) {
  if (size.x >= size.y && size.x >= size.z) return new THREE.Vector3(1, 0, 0);
  if (size.y >= size.x && size.y >= size.z) return new THREE.Vector3(0, 1, 0);
  return new THREE.Vector3(0, 0, 1);
}

function worldVectorToParentLocal(mesh: THREE.Object3D, vector: THREE.Vector3) {
  const parent = mesh.parent;
  if (!parent) return vector.clone();

  const local = vector.clone();
  const parentQuaternion = parent.getWorldQuaternion(new THREE.Quaternion()).invert();
  const parentScale = parent.getWorldScale(new THREE.Vector3(1, 1, 1));
  local.applyQuaternion(parentQuaternion);
  local.set(
    local.x / Math.max(Math.abs(parentScale.x), 1e-6),
    local.y / Math.max(Math.abs(parentScale.y), 1e-6),
    local.z / Math.max(Math.abs(parentScale.z), 1e-6)
  );
  return local;
}

function applyUploadedExplodeLayout(
  componentMap: Map<string, LoadedComponentMeshInfo>,
  root: THREE.Object3D
) {
  const entries = Array.from(componentMap.entries())
    .filter(([, info]) => !info.mesh.userData?.supplemental);
  if (entries.length < 2) return;

  root.updateWorldMatrix(true, true);

  const measured: MeasuredAssembly[] = entries.flatMap(([id, info]) => {
    const box = new THREE.Box3().setFromObject(info.mesh);
    if (box.isEmpty()) return [];
    const size = box.getSize(new THREE.Vector3());
    return [{
      id,
      info,
      box,
      size,
      center: box.getCenter(new THREE.Vector3()),
      volume: Math.max(size.x * size.y * size.z, 1e-8),
    }];
  });
  if (measured.length < 2) return;

  const rootBox = new THREE.Box3().setFromObject(root);
  const rootSize = rootBox.getSize(new THREE.Vector3());
  const rootDiagonal = Math.max(rootSize.length(), 1);
  const rootCenter = rootBox.getCenter(new THREE.Vector3());

  // Pick a stable visual reference: a large assembly close to the overall centre.
  const sortedByVolume = measured.slice().sort((a, b) => b.volume - a.volume);
  const largestVolume = sortedByVolume[0].volume;
  const anchor = measured
    .filter((item) => item.volume >= largestVolume * 0.55)
    .sort((a, b) => a.center.distanceToSquared(rootCenter) - b.center.distanceToSquared(rootCenter))[0]
    || sortedByVolume[0];

  // The axis is only used to create a small amount of ordered clearance. The main
  // motion follows each assembly's REAL spatial relationship to the reference,
  // which keeps arbitrary models readable instead of scattering them randomly.
  const axis = farthestAxis(
    measured.filter((item) => item !== anchor).map((item) => item.center),
    longestBoxAxis(rootSize)
  );

  const ordered = measured
    .filter((item) => item !== anchor)
    .map((item) => ({ item, projection: item.center.clone().sub(anchor.center).dot(axis) }))
    .sort((a, b) => a.projection - b.projection);

  const rankById = new Map<string, number>();
  ordered.forEach((entry, index) => rankById.set(entry.item.id, index));

  measured.forEach((item) => {
    const worldVector = new THREE.Vector3();

    if (item !== anchor) {
      const relative = item.center.clone().sub(anchor.center);
      const relativeDistance = relative.length();
      const localScale = Math.max(item.size.length(), rootDiagonal * 0.05);
      const rank = rankById.get(item.id) ?? 0;
      const normalizedRank = ordered.length <= 1 ? 0.5 : rank / (ordered.length - 1);

      // Primary motion: expand away from the reference while preserving the
      // uploaded assembly's original layout. Large assemblies receive more room;
      // tiny assemblies stay close instead of flying across the scene.
      if (relativeDistance > rootDiagonal * 0.012) {
        const radial = relative.multiplyScalar(1 / relativeDistance);
        const radialDistance = Math.min(
          relativeDistance * 0.42 + localScale * 0.38 + rootDiagonal * 0.055,
          rootDiagonal * 0.52
        );
        worldVector.addScaledVector(radial, radialDistance);
      } else {
        // Coincident centres are rare, but can happen in CAD exports. Use the
        // measured dominant axis with a deterministic rank-based sign, never a
        // random direction.
        const sign = rank % 2 === 0 ? -1 : 1;
        worldVector.addScaledVector(axis, sign * Math.min(localScale * 0.42, rootDiagonal * 0.18));
      }

      // Secondary clearance along the measured construction axis. This is modest
      // on purpose: it opens gaps between neighbouring systems without destroying
      // the object's original silhouette.
      const projection = item.center.clone().sub(anchor.center).dot(axis);
      const sign = projection >= 0 ? 1 : -1;
      const orderedGap = rootDiagonal * (0.045 + normalizedRank * 0.035);
      worldVector.addScaledVector(axis, sign * orderedGap);

      // Never let a small component outrun a large one purely because it happened
      // to start far from the anchor.
      const maxTravel = Math.min(rootDiagonal * 0.68, localScale * 2.2 + rootDiagonal * 0.12);
      if (worldVector.length() > maxTravel) worldVector.setLength(maxTravel);
    }

    item.info.explodeVector.copy(worldVectorToParentLocal(item.info.mesh, worldVector));
    item.info.explodeStart = 0;
    item.info.explodeEnd = 0.64;
    item.info.explodedRotation.copy(item.info.baseRotation);
  });
}

/**
 * Stage 2 splits REAL render meshes inside each semantic assembly. The motion is
 * hierarchical: the parent assembly first reaches its exploded position, then the
 * child meshes open around that parent. No semantic names or object-specific rules
 * are used, so the same logic works for cameras, engines, electronics, appliances,
 * tools and other uploaded GLB/GLTF assemblies.
 */
function buildProgressiveSubparts(
  componentMap: Map<string, LoadedComponentMeshInfo>
): Map<string, ProgressiveSubpartInfo> {
  const result = new Map<string, ProgressiveSubpartInfo>();

  componentMap.forEach((info, parentId) => {
    if (info.mesh.userData?.supplemental) return;

    info.mesh.updateWorldMatrix(true, true);
    const componentBox = new THREE.Box3().setFromObject(info.mesh);
    if (componentBox.isEmpty()) return;

    const componentCenter = componentBox.getCenter(new THREE.Vector3());
    const componentSize = componentBox.getSize(new THREE.Vector3());
    const componentDiagonal = Math.max(componentSize.length(), 0.25);

    const candidates: Array<{
      mesh: THREE.Mesh;
      center: THREE.Vector3;
      size: THREE.Vector3;
      volume: number;
      diagonal: number;
    }> = [];

    info.mesh.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const mesh = child as THREE.Mesh;
      if (!mesh.geometry || mesh.userData?.supplemental) return;

      // Never animate both a render mesh and one of its render-mesh descendants;
      // that would apply two nested offsets and is a major source of wild scatter.
      let hasMeshDescendant = false;
      for (const nested of mesh.children) {
        nested.traverse((node) => {
          if (node !== mesh && (node as THREE.Mesh).isMesh) hasMeshDescendant = true;
        });
      }
      if (hasMeshDescendant) return;

      const box = new THREE.Box3().setFromObject(mesh);
      if (box.isEmpty()) return;
      const size = box.getSize(new THREE.Vector3());
      const volume = Math.max(size.x * size.y * size.z, 1e-10);
      candidates.push({
        mesh,
        center: box.getCenter(new THREE.Vector3()),
        size,
        volume,
        diagonal: Math.max(size.length(), 1e-6),
      });
    });

    if (candidates.length < 2) return;

    const maxVolume = Math.max(...candidates.map((item) => item.volume));
    const chosen = candidates
      .filter((item) => (
        item.volume >= maxVolume * 0.0005 ||
        item.diagonal >= componentDiagonal * 0.055
      ))
      .sort((a, b) => b.volume - a.volume)
      .slice(0, 12);

    if (chosen.length < 2) return;

    const axis = farthestAxis(
      chosen.map((item) => item.center),
      longestBoxAxis(componentSize)
    );
    const referenceMesh = chosen[0];

    const ordered = chosen
      .map((item) => ({ item, projection: item.center.clone().sub(componentCenter).dot(axis) }))
      .sort((a, b) => a.projection - b.projection);

    chosen.forEach((candidate) => {
      const worldVector = new THREE.Vector3();

      if (candidate !== referenceMesh) {
        const relative = candidate.center.clone().sub(componentCenter);
        const distance = relative.length();
        const sizeRatio = THREE.MathUtils.clamp(candidate.diagonal / componentDiagonal, 0.03, 1);

        // Expand locally around the semantic assembly's own centre. Because this
        // mesh remains parented to the moving assembly, the final pose is always
        // parent explode + bounded local detail explode.
        if (distance > componentDiagonal * 0.01) {
          const radial = relative.multiplyScalar(1 / distance);
          const localDistance = Math.min(
            distance * 0.30 + candidate.diagonal * 0.42 + componentDiagonal * 0.035,
            componentDiagonal * (0.12 + sizeRatio * 0.22)
          );
          worldVector.addScaledVector(radial, localDistance);
        }

        // Add a small measured-axis clearance. This separates concentric stacks
        // such as barrels, rings, housings and layered mechanisms without sending
        // the pieces into unrelated directions.
        const projection = relative.dot(axis);
        const sign = projection >= 0 ? 1 : -1;
        const rank = ordered.findIndex((entry) => entry.item === candidate);
        const normalizedRank = ordered.length <= 1 ? 0.5 : rank / (ordered.length - 1);
        worldVector.addScaledVector(
          axis,
          sign * componentDiagonal * (0.045 + normalizedRank * 0.055)
        );

        // Coincident centres still need a deterministic split.
        if (worldVector.lengthSq() < 1e-8) {
          const signFromRank = rank % 2 === 0 ? -1 : 1;
          worldVector.addScaledVector(axis, signFromRank * componentDiagonal * (0.08 + sizeRatio * 0.08));
        }

        const maxLocalTravel = componentDiagonal * (0.14 + sizeRatio * 0.28);
        if (worldVector.length() > maxLocalTravel) worldVector.setLength(maxLocalTravel);
      }

      const id = `${parentId}::detail-${result.size + 1}`;
      result.set(id, {
        id,
        parentId,
        mesh: candidate.mesh,
        basePosition: candidate.mesh.position.clone(),
        baseRotation: candidate.mesh.rotation.clone(),
        baseScale: candidate.mesh.scale.clone(),
        explodeVector: worldVectorToParentLocal(candidate.mesh, worldVector),
        // Parent systems establish the readable global exploded layout first.
        // Internal detail separation then becomes increasingly visible near the
        // upper half of the slider, reaching full disassembly at 100%.
        explodeStart: 0.34,
        explodeEnd: 1,
      });
    });
  });

  return result;
}

function normalizeAndCenterUploadedModel(root: THREE.Object3D, targetSize = 5.5) {
  root.updateMatrixWorld(true);

  let box = new THREE.Box3().setFromObject(root);
  if (box.isEmpty()) return null;

  const size = box.getSize(new THREE.Vector3());
  const maxDimension = Math.max(size.x, size.y, size.z);

  if (!Number.isFinite(maxDimension) || maxDimension <= 1e-8) {
    return null;
  }

  // Uploaded CAD/GLB files can use wildly different units/scales. Normalize only
  // uploaded assets so a millimetre-scale or kilometre-scale export still presents
  // at a sensible size. Preloaded objects are left completely untouched.
  const scaleFactor = THREE.MathUtils.clamp(
    targetSize / maxDimension,
    0.001,
    1000
  );

  root.scale.multiplyScalar(scaleFactor);
  root.updateMatrixWorld(true);

  // Re-center after scaling so the camera can always target the actual model,
  // regardless of the GLB's original world-space origin/pivot.
  box = new THREE.Box3().setFromObject(root);
  const center = box.getCenter(new THREE.Vector3());
  root.position.sub(center);
  root.updateMatrixWorld(true);

  box = new THREE.Box3().setFromObject(root);
  const finalSize = box.getSize(new THREE.Vector3());
  const finalCenter = box.getCenter(new THREE.Vector3());
  const sphere = box.getBoundingSphere(new THREE.Sphere());

  return {
    box,
    size: finalSize,
    center: finalCenter,
    radius: Math.max(sphere.radius, finalSize.length() * 0.5, 0.5),
  };
}

function frameCameraToBounds(
  camera: THREE.PerspectiveCamera,
  bounds: { center: THREE.Vector3; radius: number },
  aspect: number,
  margin = 1.22
) {
  const verticalFov = THREE.MathUtils.degToRad(camera.fov);
  const horizontalFov = 2 * Math.atan(
    Math.tan(verticalFov / 2) * Math.max(aspect, 0.1)
  );

  const verticalDistance =
    bounds.radius / Math.sin(Math.max(verticalFov / 2, 0.05));
  const horizontalDistance =
    bounds.radius / Math.sin(Math.max(horizontalFov / 2, 0.05));

  const distance =
    Math.max(verticalDistance, horizontalDistance) * margin;

  const near = Math.max(
    0.01,
    distance - bounds.radius * 3
  );

  const far = Math.max(
    50,
    distance + bounds.radius * 6
  );

  camera.near = near;
  camera.far = far;
  camera.updateProjectionMatrix();

  return {
    center: bounds.center.clone(),
    distance,
  };
}

function disposeMaterial(mat: THREE.Material) {
  mat.dispose();
  for (const key of Object.keys(mat)) {
    const val = (mat as any)[key];
    if (val && typeof val === 'object' && 'isTexture' in val && typeof val.dispose === 'function') {
      val.dispose();
    }
  }
}

function disposeObjectTree(obj: THREE.Object3D) {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      if (mesh.geometry) {
        mesh.geometry.dispose();
      }
      if (mesh.material) {
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => disposeMaterial(m));
        } else {
          disposeMaterial(mesh.material);
        }
      }
    }
  });
}

const _scratchPos = new THREE.Vector3();
const _scratchRot = new THREE.Euler();

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({
  objectData,
  selectedComponentId,
  onSelectComponent,
  hoveredComponentId,
  onHoverComponent,
  explodeAmount,
  viewMode,
  isPlayingMechanism,
  isolatedComponentId,
  hiddenComponentIds,
  showLeaderLines,
  showCalipers = false,
  uploadedModel = null,
  theme = 'dark',
}) => {
  const explodeAmountRef = useRef(explodeAmount);
  explodeAmountRef.current = explodeAmount;

  const isPlayingMechanismRef = useRef(isPlayingMechanism);
  isPlayingMechanismRef.current = isPlayingMechanism;

  const showLeaderLinesRef = useRef(showLeaderLines);
  showLeaderLinesRef.current = showLeaderLines;

  const showCalipersRef = useRef(showCalipers);
  showCalipersRef.current = showCalipers;

  const viewModeRef = useRef(viewMode);
  viewModeRef.current = viewMode;

  const selectedComponentIdRef = useRef(selectedComponentId);
  selectedComponentIdRef.current = selectedComponentId;

  const isolatedComponentIdRef = useRef(isolatedComponentId);
  isolatedComponentIdRef.current = isolatedComponentId;

  const hiddenComponentIdsRef = useRef(hiddenComponentIds);
  hiddenComponentIdsRef.current = hiddenComponentIds;

  const themeRef = useRef(theme);
  themeRef.current = theme;

  const modelGenerationRef = useRef(0);
  const objectDataRef = useRef(objectData);
  objectDataRef.current = objectData;

  const uploadedModelRef = useRef(uploadedModel);
  uploadedModelRef.current = uploadedModel;

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  // Dynamic Theme Lighting Refs
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const fillLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const bounceLightRef = useRef<THREE.DirectionalLight | null>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
  const frontRightLightRef = useRef<THREE.DirectionalLight | null>(null);
  const snoutCavityLightRef = useRef<THREE.PointLight | null>(null);

  const activeRootGroupRef = useRef<THREE.Group | null>(null);
  const componentMapRef = useRef<Map<string, LoadedComponentMeshInfo>>(new Map());
  const progressiveSubpartsRef = useRef<Map<string, ProgressiveSubpartInfo>>(new Map());
  const uploadedMixerRef = useRef<THREE.AnimationMixer | null>(null);
  const caliperGroupRef = useRef<THREE.Group | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [annotations, setAnnotations] = useState<LeaderLineAnnotation[]>([]);

  // Internal mutable hover state refs to eliminate React re-render loops and flicker
  const activeHoverIdRef = useRef<string | null>(null);
  const lastReportedHoverIdRef = useRef<string | null>(null);
  const hoverThrottleTimerRef = useRef<number | null>(null);
  const raycasterRef = useRef(new THREE.Raycaster());
  // Separate raycaster used only for annotation anchors so the leader-line dot
  // lands on the actual visible surface of each moving component.
  const annotationRaycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());

  // Smooth Orbit & Camera State
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartCamDistRef = useRef<number>(7.0);
  const pointerDownPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const pointerDownTimeRef = useRef<number>(0);
  const lastTapTimeRef = useRef<number>(0);
  const cameraRotationRef = useRef({
    spherical: new THREE.Spherical(7.0, Math.PI / 2.6, Math.PI / 4),
    target: new THREE.Vector3(0, 0, 0),
  });
  const targetCameraDistanceRef = useRef(8.4);

  // Performance state is intentionally kept outside React. The watch asset is a
  // dense 300k+ triangle GLB, so we avoid turning every frame into a React update
  // or an expensive annotation/raycast pass.
  const isWatchRef = useRef(false);

  // Dynamic assembled vs exploded framing set
  const assembledFramingRef = useRef<CameraFramingResult | null>(null);
  const explodedFramingRef = useRef<CameraFramingResult | null>(null);

  // Master Kinematic Animation Clock (Freezes in place when isPlayingMechanism is false)
  const kinematicTimeRef = useRef<number>(0);

  // Flat cached interactive mesh list for allocation-free, high-performance raycasting
  const interactiveMeshesRef = useRef<THREE.Mesh[]>([]);
  const meshToComponentMapRef = useRef<Map<THREE.Object3D, string>>(new Map());
  const maxDragDistanceRef = useRef<number>(0);

  // Update camera position helper
  const updateCameraPosition = useCallback(() => {
    if (!cameraRef.current) return;
    const { spherical, target } = cameraRotationRef.current;
    cameraRef.current.position.setFromSpherical(spherical).add(target);
    cameraRef.current.lookAt(target);
  }, []);

  // Initialize Three.js WebGL Engine once
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth || 800;
    const height = containerRef.current.clientHeight || 600;

    const isLight = theme === 'light';

    const scene = new THREE.Scene();
    scene.background = null;
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    cameraRef.current = camera;
    updateCameraPosition();

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      stencil: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
    // PCFSoft at 2K is particularly expensive for the dense watch. Use a cheaper
    // filtered map; the visual difference is negligible at this viewer scale.
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isLight ? 1.15 : 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    rendererRef.current = renderer;

    // Professional Studio CAD Neutral Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, isLight ? 0.75 : 0.45);
    ambientLightRef.current = ambientLight;
    scene.add(ambientLight);

    // Clean neutral white key light (5500K)
    const keyLight = new THREE.DirectionalLight(0xffffff, isLight ? 2.0 : 2.2);
    keyLight.position.set(6, 12, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0001;
    keyLightRef.current = keyLight;
    scene.add(keyLight);

    // Neutral cool gray fill light
    const fillLight = new THREE.DirectionalLight(isLight ? 0x94a3b8 : 0x475569, isLight ? 1.0 : 0.8);
    fillLight.position.set(-8, -4, -6);
    fillLightRef.current = fillLight;
    scene.add(fillLight);

    // Subtle neutral silver contour/rim light
    const rimLight = new THREE.DirectionalLight(0xf1f5f9, isLight ? 0.8 : 1.1);
    rimLight.position.set(-4, 4, -8);
    rimLightRef.current = rimLight;
    scene.add(rimLight);

    // Soft neutral ground bounce
    const bounceLight = new THREE.DirectionalLight(isLight ? 0xe2e8f0 : 0x334155, isLight ? 0.5 : 0.4);
    bounceLight.position.set(4, -4, -4);
    bounceLightRef.current = bounceLight;
    scene.add(bounceLight);

    // Hemisphere light for natural ambient gradation
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x1e293b, isLight ? 0.45 : 0.3);
    hemiLightRef.current = hemiLight;
    scene.add(hemiLight);

    // Balanced front-right fill light (eliminates dark shadows on front volute surfaces and cast iron curves)
    const frontRightLight = new THREE.DirectionalLight(0xf1f5f9, isLight ? 1.1 : 1.4);
    frontRightLight.position.set(5, 5, 7);
    frontRightLightRef.current = frontRightLight;
    scene.add(frontRightLight);

    // Dedicated snout cavity point light (illuminates internal compressor impeller blades and turbine vanes)
    const snoutCavityLight = new THREE.PointLight(0xffffff, isLight ? 2.0 : 2.8, 8, 1.2);
    snoutCavityLight.position.set(0, 0, 1.8);
    snoutCavityLightRef.current = snoutCavityLight;
    scene.add(snoutCavityLight);

    // Floor Reference Grid
    const gridHelper = new THREE.GridHelper(18, 36, isLight ? 0x94a3b8 : 0x475569, isLight ? 0xcbd5e1 : 0x262b35);
    gridHelper.position.y = -2.8;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = isLight ? 0.35 : 0.22;
    scene.add(gridHelper);

    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
      rendererRef.current.setPixelRatio(Math.min(window.devicePixelRatio, isWatchRef.current ? 1.25 : 1.75));
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [updateCameraPosition]);

  // Dynamically respond to Light / Dark Mode toggles
  useEffect(() => {
    const isLight = theme === 'light';
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = isLight ? 0.75 : 0.45;
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = isLight ? 2.0 : 2.2;
    }
    if (fillLightRef.current) {
      fillLightRef.current.color.setHex(isLight ? 0x94a3b8 : 0x475569);
      fillLightRef.current.intensity = isLight ? 1.0 : 0.8;
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = isLight ? 0.8 : 1.1;
    }
    if (bounceLightRef.current) {
      bounceLightRef.current.color.setHex(isLight ? 0xe2e8f0 : 0x334155);
      bounceLightRef.current.intensity = isLight ? 0.5 : 0.4;
    }
    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = isLight ? 0.45 : 0.3;
    }
    if (frontRightLightRef.current) {
      frontRightLightRef.current.intensity = isLight ? 1.1 : 1.4;
    }
    if (snoutCavityLightRef.current) {
      snoutCavityLightRef.current.intensity = isLight ? 2.0 : 2.8;
    }
    if (rendererRef.current) {
      rendererRef.current.toneMappingExposure = isLight ? 1.20 : 1.35;
    }
  }, [theme]);

  // Load Real GLB / Composite Model when objectData changes
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    let isMounted = true;
    const loadGeneration = ++modelGenerationRef.current;
    setIsLoading(true);
    setAnnotations([]);

    // Remove and dispose existing root group
    if (activeRootGroupRef.current) {
      scene.remove(activeRootGroupRef.current);
      disposeObjectTree(activeRootGroupRef.current);
      activeRootGroupRef.current = null;
    }
    if (uploadedMixerRef.current) {
      uploadedMixerRef.current.stopAllAction();
      uploadedMixerRef.current = null;
    }
    componentMapRef.current.clear();
    progressiveSubpartsRef.current.clear();
    activeHoverIdRef.current = null;

    const isUploadedModel = Boolean(
      uploadedModel &&
      (objectData.id.startsWith('uploaded-') ||
        (objectData as unknown as { isUploaded?: boolean }).isUploaded)
    );

    const loadPromise = isUploadedModel && uploadedModel
      ? loadUploaded3DModel(uploadedModel.url, objectData, viewMode)
      : load3DModelForObject(objectData, viewMode);
    loadPromise.then((result) => {
      if (!isMounted || loadGeneration !== modelGenerationRef.current) {
        disposeObjectTree(result.rootGroup);
        return;
      }

      activeRootGroupRef.current = result.rootGroup;
      componentMapRef.current = result.componentMap;

      // Uploaded GLB/GLTF assets are not guaranteed to share a common unit system,
      // world-space origin, pivot, or overall scale. Normalize and center them before
      // calculating the explosion layout so the same viewer works for arbitrary assets.
      let uploadedPresentationBounds: ReturnType<typeof normalizeAndCenterUploadedModel> = null;

      if (isUploadedModel) {
        uploadedPresentationBounds = normalizeAndCenterUploadedModel(
          result.rootGroup
        );

        applyUploadedExplodeLayout(
          result.componentMap,
          result.rootGroup
        );

        progressiveSubpartsRef.current =
          buildProgressiveSubparts(result.componentMap);

        if (result.animations && result.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(result.rootGroup);
          result.animations.forEach((clip) => {
            mixer.clipAction(clip).play();
          });
          uploadedMixerRef.current = mixer;
        }
      }
      isWatchRef.current = objectData.id === 'wristwatch';
      const isDenseScan = isWatchRef.current || objectData.id === 'twin-turbo-v8';

      // High-triangle models (>300k–1.9M tris) skip per-part shadow passes so
      // studio framerate stays smooth across both assembled & exploded views.
      if (isDenseScan) {
        result.rootGroup.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = false;
            mesh.receiveShadow = false;
          }
        });
        rendererRef.current?.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
      } else {
        rendererRef.current?.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      }

      scene.add(result.rootGroup);

      // Apply initial view mode with real material physics
      applyViewModeToModel(result.componentMap, viewMode, theme, selectedComponentId, objectData.id);

      // Uploaded GLB/GLTF assets are framed from their real world-space bounds.
      // Preloaded objects keep their existing curated camera behavior unchanged.
      const camera = cameraRef.current;
      const container = containerRef.current;

      if (isUploadedModel && camera && container && uploadedPresentationBounds) {
        const aspect =
          container.clientWidth / Math.max(container.clientHeight, 1);

        const framed = frameCameraToBounds(
          camera,
          {
            center: uploadedPresentationBounds.center,
            radius: uploadedPresentationBounds.radius,
          },
          aspect,
          1.28
        );

        targetCameraDistanceRef.current = framed.distance;
        cameraRotationRef.current.spherical.radius = framed.distance;
        cameraRotationRef.current.spherical.theta = Math.PI / 4;
        cameraRotationRef.current.spherical.phi = Math.PI / 2.6;
        cameraRotationRef.current.target.copy(framed.center);
        updateCameraPosition();
      } else {
        // Dynamic framing: Calculate assembled AND exploded framing sets
        if (camera) {
          const framingSet = computeModelFramingSet(camera, result);
          if (objectData.id === 'car-engine') {
            framingSet.assembledFraming.distance = Math.max(framingSet.assembledFraming.distance * 1.35, 8.8);
            framingSet.explodedFraming.distance = Math.max(framingSet.explodedFraming.distance * 1.25, 11.5);
          }
          // Jet turbine is a long axial assembly — needs significantly more camera distance
          // to avoid filling the viewport and looking "too scaled up"
          if (objectData.id === 'jet-turbine') {
            framingSet.assembledFraming.distance = Math.max(framingSet.assembledFraming.distance * 1.65, 13.5);
            framingSet.explodedFraming.distance = Math.max(framingSet.explodedFraming.distance * 1.6, 18.5);
          }
          if (objectData.id === 'mri-machine') {
            framingSet.assembledFraming.distance = Math.max(framingSet.assembledFraming.distance * 1.58, 12.8);
            framingSet.explodedFraming.distance = Math.max(framingSet.explodedFraming.distance * 1.72, 19.2);
          }
          if (objectData.id === 'twin-turbo-v8') {
            framingSet.assembledFraming.distance = Math.max(framingSet.assembledFraming.distance * 1.48, 8.8);
            framingSet.explodedFraming.distance = Math.max(framingSet.explodedFraming.distance * 1.56, 16.4);
          }
          assembledFramingRef.current = framingSet.assembledFraming;
          explodedFramingRef.current = framingSet.explodedFraming;

          const initialDist = THREE.MathUtils.lerp(
            framingSet.assembledFraming.distance,
            framingSet.explodedFraming.distance,
            explodeAmount
          );
          targetCameraDistanceRef.current = initialDist;
          cameraRotationRef.current.spherical.radius = initialDist;
          cameraRotationRef.current.target.copy(framingSet.assembledFraming.center);
        } else {
          const fallbackDistance = Math.max(result.cameraDistance * 1.24, result.maxDimension * 1.7);
          targetCameraDistanceRef.current = fallbackDistance;
          cameraRotationRef.current.spherical.radius = fallbackDistance;
          cameraRotationRef.current.target.set(0, 0, 0);
        }

        if (objectData.id === 'car-engine') {
          cameraRotationRef.current.spherical.theta = -Math.PI / 4;
          cameraRotationRef.current.spherical.phi = Math.PI / 2.8;
        } else if (objectData.id === 'jet-turbine') {
          // 3/4 view slightly above — shows the full engine profile with breathing room
          cameraRotationRef.current.spherical.theta = Math.PI / 3.5;
          cameraRotationRef.current.spherical.phi = Math.PI / 2.4;
        } else if (objectData.id === 'mri-machine') {
          // 3/4 architectural side-front view — reveals every coaxial magnet ring and the patient couch cleanly aligned
          cameraRotationRef.current.spherical.theta = Math.PI / 3.1;
          cameraRotationRef.current.spherical.phi = Math.PI / 2.55;
        } else if (objectData.id === 'twin-turbo-v8') {
          // Bold 3/4 front-above showcase revealing twin mirror turbos, Alien fuel rails, V-heads, and damper drive
          cameraRotationRef.current.spherical.theta = Math.PI / 3.8;
          cameraRotationRef.current.spherical.phi = Math.PI / 2.65;
        } else {
          cameraRotationRef.current.spherical.theta = Math.PI / 4;
          cameraRotationRef.current.spherical.phi = Math.PI / 2.6;
        }
        updateCameraPosition();
      }

      // Pre-cache flat interactive mesh array and fast O(1) mesh-to-component lookup map
      const interactiveList: THREE.Mesh[] = [];
      const meshToCompMap = new Map<THREE.Object3D, string>();

      result.componentMap.forEach((info, compId) => {
        meshToCompMap.set(info.mesh, compId);
        info.mesh.userData.componentId = compId;

        const meshesForInfo: THREE.Mesh[] = [];
        if (info.sourceMeshes && info.sourceMeshes.length > 0) {
          info.sourceMeshes.forEach((m) => {
            meshesForInfo.push(m);
            m.traverse((child) => {
              if ((child as THREE.Mesh).isMesh && child !== m) meshesForInfo.push(child as THREE.Mesh);
            });
          });
        } else {
          info.mesh.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) meshesForInfo.push(child as THREE.Mesh);
          });
        }

        meshesForInfo.forEach((m) => {
          meshToCompMap.set(m, compId);
          m.userData.componentId = compId;
          if (!interactiveList.includes(m)) {
            interactiveList.push(m);
          }
        });
      });

      // Also map any progressive subparts
      progressiveSubpartsRef.current.forEach((subpart) => {
        meshToCompMap.set(subpart.mesh, subpart.parentId);
        subpart.mesh.userData.componentId = subpart.parentId;
        if (!interactiveList.includes(subpart.mesh)) {
          interactiveList.push(subpart.mesh);
        }
      });

      interactiveMeshesRef.current = interactiveList;
      meshToComponentMapRef.current = meshToCompMap;

      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      if (activeRootGroupRef.current && sceneRef.current) {
        sceneRef.current.remove(activeRootGroupRef.current);
        disposeObjectTree(activeRootGroupRef.current);
        activeRootGroupRef.current = null;
      }
    };
  }, [objectData.id, uploadedModel?.url, updateCameraPosition]);

  // Dynamically update camera framing distance and target center as explodeAmount changes
  useEffect(() => {
    if (assembledFramingRef.current && explodedFramingRef.current) {
      const t = Math.max(0, Math.min(1, explodeAmount));
      const eased = t * t * (3 - 2 * t);
      const targetDist = THREE.MathUtils.lerp(
        assembledFramingRef.current.distance,
        explodedFramingRef.current.distance,
        eased
      );
      targetCameraDistanceRef.current = targetDist;
      cameraRotationRef.current.target.lerpVectors(
        assembledFramingRef.current.center,
        explodedFramingRef.current.center,
        eased
      );
      updateCameraPosition();
    }
  }, [explodeAmount, updateCameraPosition]);

  // Apply ViewMode changes to model (without reloading)
  useEffect(() => {
    if (componentMapRef.current.size > 0) {
      applyViewModeToModel(componentMapRef.current, viewMode, theme, selectedComponentId, objectData.id);
    }
  }, [viewMode, theme, selectedComponentId, objectData.id]);

  // 3D CAD Caliper Bounding Box update
  useEffect(() => {
    if (!sceneRef.current) return;

    if (caliperGroupRef.current) {
      sceneRef.current.remove(caliperGroupRef.current);
      disposeCADCaliperBox(caliperGroupRef.current);
      caliperGroupRef.current = null;
    }

    if (!showCalipers || isLoading) return;

    // Strictly only render 3D caliper brackets when a specific component IS selected!
    // Never wrap the entire exploded model in a giant bounding box that blocks the view of the model
    if (!selectedComponentId || !componentMapRef.current.has(selectedComponentId)) {
      return;
    }

    const target = componentMapRef.current.get(selectedComponentId)!.mesh;
    target.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(target);
    if (!box.isEmpty()) {
      const accent = theme === 'light' ? '#C2410C' : '#e27228';
      const caliper = createCADCaliperBox(box, accent);
      sceneRef.current.add(caliper);
      caliperGroupRef.current = caliper;
    }

    return () => {
      if (caliperGroupRef.current && sceneRef.current) {
        sceneRef.current.remove(caliperGroupRef.current);
        disposeCADCaliperBox(caliperGroupRef.current);
        caliperGroupRef.current = null;
      }
    };
  }, [showCalipers, selectedComponentId, explodeAmount, theme, isLoading]);

  // Update In-Place Selection & Isolation Visibility
  useEffect(() => {
    componentMapRef.current.forEach((info, id) => {
      const isSelected = selectedComponentId === id;
      const isHovered = activeHoverIdRef.current === id;
      const isHidden = hiddenComponentIds.has(id);
      const isIsolated = isolatedComponentId ? isolatedComponentId === id : true;

      const shouldBeVisible = !isHidden && isIsolated;
      info.mesh.visible = shouldBeVisible;

      const meshes = (info.sourceMeshes && info.sourceMeshes.length > 0)
        ? info.sourceMeshes
        : [info.mesh];

      meshes.forEach((meshOrGroup) => {
        meshOrGroup.visible = shouldBeVisible;
        meshOrGroup.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.visible = shouldBeVisible;
            if (mesh.material) {
              const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
              if ((mat as THREE.MeshStandardMaterial).emissive) {
                const stdMat = mat as THREE.MeshStandardMaterial;
                if (isSelected) {
                  stdMat.emissive.set('#e27228');
                  stdMat.emissiveIntensity = 0.14;
                } else if (isHovered) {
                  stdMat.emissive.set('#e27228');
                  stdMat.emissiveIntensity = 0.06;
                } else {
                  stdMat.emissive.set('#000000');
                  stdMat.emissiveIntensity = 0.0;
                }
              }
            }
          }
        });
      });
    });
  }, [selectedComponentId, isolatedComponentId, hiddenComponentIds]);

  // Render loop + staged engineering exploded-view interpolation.
  // Every component has its own explosion vector and progress window.
  useEffect(() => {
    let animationFrameId: number;
    const clock = new THREE.Clock();
    let lastAnnotationUpdate = 0;
    let lastWatchRender = 0;

    const smoothStep = (value: number) => {
      const t = Math.max(0, Math.min(1, value));
      return t * t * (3 - 2 * t);
    };

    const renderLoop = () => {
      // 144Hz-friendly: natural rAF pacing using delta without arbitrary FPS throttling
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Master kinematic timer advances only when mechanism is actively playing
      if (isPlayingMechanismRef.current) {
        kinematicTimeRef.current += delta;
      }
      const kTime = kinematicTimeRef.current;
      const currentModelId = objectDataRef.current?.id || '';
      const isWatch = currentModelId === 'wristwatch';
      const explode = explodeAmountRef.current;

      const spherical = cameraRotationRef.current.spherical;
      spherical.radius += (targetCameraDistanceRef.current - spherical.radius) * 0.12;
      updateCameraPosition();

      componentMapRef.current.forEach((info, id) => {
        const isSupplemental = Boolean(info.mesh.userData?.supplemental);
        const hiddenByUser = hiddenComponentIdsRef.current.has(id);
        const isolatedOut = isolatedComponentIdRef.current ? isolatedComponentIdRef.current !== id : false;
        let isVisible = true;
        if (hiddenByUser || isolatedOut) {
          isVisible = false;
        } else if (isSupplemental && explode < info.explodeStart) {
          isVisible = false;
        }
        info.mesh.visible = isVisible;

        const range = Math.max(0.001, info.explodeEnd - info.explodeStart);
        const localProgress = Math.max(
          0,
          Math.min(1, (explode - info.explodeStart) / range)
        );
        const easedProgress = smoothStep(localProgress);

        const meshesToAnimate = (info.sourceMeshes && info.sourceMeshes.length > 0) ? info.sourceMeshes : [info.mesh];
        const isGroup = Boolean((info.mesh as THREE.Group).isGroup);

        if (isGroup) {
          info.mesh.visible = isVisible;
          _scratchPos.copy(info.basePosition).addScaledVector(info.explodeVector, easedProgress);
          _scratchRot.copy(info.baseRotation);
          _scratchRot.x += (info.explodedRotation.x - info.baseRotation.x) * easedProgress;
          _scratchRot.y += (info.explodedRotation.y - info.baseRotation.y) * easedProgress;
          _scratchRot.z += (info.explodedRotation.z - info.baseRotation.z) * easedProgress;

          info.mesh.position.copy(_scratchPos);
          info.mesh.rotation.copy(_scratchRot);
          info.mesh.scale.copy(info.baseScale);

          meshesToAnimate.forEach((m) => {
            m.visible = isVisible;
          });
        } else {
          meshesToAnimate.forEach((m) => {
            m.visible = isVisible;
            const baseP = (m.userData?.basePosition as THREE.Vector3) || info.basePosition;
            const baseR = (m.userData?.baseRotation as THREE.Euler) || info.baseRotation;
            const baseS = (m.userData?.baseScale as THREE.Vector3) || info.baseScale;

            _scratchPos.copy(baseP).addScaledVector(info.explodeVector, easedProgress);
            _scratchRot.copy(baseR);
            _scratchRot.x += (info.explodedRotation.x - baseR.x) * easedProgress;
            _scratchRot.y += (info.explodedRotation.y - baseR.y) * easedProgress;
            _scratchRot.z += (info.explodedRotation.z - baseR.z) * easedProgress;

            m.position.copy(_scratchPos);
            m.rotation.copy(_scratchRot);
            m.scale.copy(baseS);
          });
        }

        // Mechanism motion is layered on top of the stable exploded pose.
        // Using kTime ensures that clicking ANIMATE OFF freezes micro-mechanics instantly in place.
        if (isPlayingMechanismRef.current) {
          if (isWatch) {
            if (id.includes('balance-wheel') || id === 'watch-balance-wheel') {
              info.mesh.rotation.z += Math.sin(kTime * 16.0) * 0.45;
            } else if (id.includes('hairspring') || id === 'watch-hairspring') {
              info.mesh.rotation.z += Math.sin(kTime * 16.0) * 0.40;
            } else if (id.includes('pallet-fork') || id.includes('escapement')) {
              info.mesh.rotation.z += Math.sign(Math.sin(kTime * 16.0)) * 0.08;
            } else if (id.includes('escape-wheel')) {
              info.mesh.rotation.z += kTime * 1.8;
            } else if (id.includes('fourth-wheel') || id.includes('seconds')) {
              info.mesh.rotation.z += kTime * 0.6;
            } else if (id.includes('third-wheel')) {
              info.mesh.rotation.z -= kTime * 0.15;
            } else if (id.includes('center-wheel')) {
              info.mesh.rotation.z += kTime * 0.04;
            }
          }

          if (currentModelId === 'car-engine') {
            if (
              id === 'turbo-impeller-wheel' ||
              id === 'turbo-turbine-wheel' ||
              id === 'turbo-compressor-inlet' ||
              id === 'turbo-exhaust-outlet' ||
              id.includes('impeller') ||
              id.includes('turbine-wheel') ||
              id.includes('compressor-inlet') ||
              id.includes('exhaust-outlet')
            ) {
              // Smooth, continuous rotordynamics tuned to avoid 60Hz stroboscopic aliasing:
              // 4.5 rad/s (~43 RPM) ensures all 12 billet compressor blades and 9 Inconel turbine blades
              // on BOTH sides visibly and unmistakably glide across the screen with fluid mechanical momentum.
              const turboSpoolAngle = kTime * 4.5;
              const isColdSide = id === 'turbo-compressor-inlet' || id.includes('inlet') || id.includes('snout');
              const sign = isColdSide && !isGroup ? -1 : 1;

              if (isGroup) {
                const baseRotZ = _scratchRot.z || info.baseRotation.z || 0;
                info.mesh.rotation.z = baseRotZ + turboSpoolAngle;
              } else {
                meshesToAnimate.forEach((m) => {
                  const mBaseZ = (m.userData?.baseRotation as THREE.Euler)?.z ?? _scratchRot.z ?? 0;
                  m.rotation.z = mBaseZ + sign * turboSpoolAngle;
                });
              }
            } else if (id === 'turbo-chra-core' || id.includes('chra')) {
              // Internal rotordynamics: Central alloy steel rotor shaft spins coaxially inside the ductile iron housing
              const turboSpoolAngle = kTime * 4.5;
              info.mesh.traverse((child) => {
                if (child.name === 'chra-rotor-shaft') {
                  child.rotation.z = turboSpoolAngle;
                }
              });
            } else if (id === 'turbo-wastegate-linkage' || id.includes('linkage')) {
              // Kinematic wastegate boost regulation cycle: diaphragm pressure cracks flapper open and returns
              const linkageAngle = Math.sin(kTime * 2.4) * 0.055;
              const linkageOffset = Math.sin(kTime * 2.4) * 0.012;
              meshesToAnimate.forEach((m) => {
                const baseRotZ = (m.userData?.baseRotation as THREE.Euler)?.z ?? info.baseRotation.z;
                const basePosX = (m.userData?.basePosition as THREE.Vector3)?.x ?? info.basePosition.x;
                m.rotation.z = baseRotZ + linkageAngle;
                m.position.x = basePosX + linkageOffset;
              });
            } else if (id === 'turbo-wastegate-actuator' || id.includes('actuator')) {
              // Subtle pneumatic canister vibration from internal 1.85 bar boost pressure modulation
              const actuatorOffset = Math.sin(kTime * 12.0) * 0.001;
              meshesToAnimate.forEach((m) => {
                const basePosY = (m.userData?.basePosition as THREE.Vector3)?.y ?? info.basePosition.y;
                m.position.y = basePosY + actuatorOffset;
              });
            }
          } else if (currentModelId === 'electric-motor') {
            if (
              id === 'rotor-assembly' ||
              id === 'neodymium-magnets' ||
              id === 'motor-shaft' ||
              id === 'retaining-clip' ||
              id.includes('rotor') ||
              id.includes('magnets') ||
              id.includes('shaft') ||
              id.includes('retaining-clip')
            ) {
              // High-speed electromagnetic rotation of outer rotor bell, magnets, drive shaft, and retention clip around Y axis
              meshesToAnimate.forEach((m) => {
                m.rotation.y += kTime * 8.0;
              });
            }
          } else if (currentModelId === 'ballpoint-pen') {
            if (id.includes('spring') || id === 'supplemental-return-spring') {
              const compression = 1.0 + Math.sin(kTime * 5.0) * 0.04 * (1 - localProgress);
              info.mesh.scale.set(
                info.baseScale.x * compression,
                info.baseScale.y,
                info.baseScale.z
              );
            } else if (id.includes('cam') || id === 'supplemental-click-cam') {
              info.mesh.position.x += Math.sin(kTime * 2.5) * 0.02 * (1 - localProgress);
              info.mesh.rotation.x += kTime * 1.2;
            } else if (id.includes('clip-actuator') || id === 'pen-clip-actuator' || id === 'pen_1') {
              info.mesh.position.y += Math.sin(kTime * 2.5) * 0.015 * (1 - localProgress);
            }
          } else if (currentModelId === 'mechanical-keyboard') {
            const isPlaying = isPlayingMechanismRef.current;
            const keySpeed = isPlaying ? 4.5 : 2.5;
            const rawStroke = Math.sin(kTime * keySpeed);
            // Keystroke stroke displacement: travels downwards
            const strokeDisp = Math.max(0, rawStroke) * 0.16 * (1 - localProgress);

            if (id === 'pbt-keycap' || id === 'switch-stem') {
              info.mesh.position.y -= strokeDisp;
            } else if (id === 'switch-spring') {
              // Helical spring compresses axially under stem stroke
              info.mesh.scale.y = Math.max(0.65, 1.0 - strokeDisp * 1.8);
            } else if (id === 'switch-contact-leaf') {
              // Contact leaf flexes when stem reaches 2.0 mm actuation threshold
              const isActuated = strokeDisp > 0.07;
              info.mesh.position.x += (isActuated ? 0.025 : 0) * (1 - localProgress);
            }
          } else if (currentModelId === 'jet-turbine') {
            const isPlaying = isPlayingMechanismRef.current;
            if (isPlaying) {
              if (id === 'fan-module' || id === 'blades_0') {
                // High-bypass titanium fan module spins smoothly around its true local Y spindle axis
                meshesToAnimate.forEach((m) => {
                  const baseRot = (m.userData?.baseRotation as THREE.Euler) || info.baseRotation;
                  m.rotation.x = baseRot.x;
                  m.rotation.z = baseRot.z;
                  m.rotation.y = baseRot.y + kTime * 3.5;
                });
              } else if (id === 'coaxial-drive-shaft' || id === 'tube_0') {
                // Dual-spool concentric LP/HP drive shaft spins around its local Z centerline axis
                meshesToAnimate.forEach((m) => {
                  const baseRot = (m.userData?.baseRotation as THREE.Euler) || info.baseRotation;
                  m.rotation.x = baseRot.x;
                  m.rotation.y = baseRot.y;
                  m.rotation.z = baseRot.z + kTime * 4.2;
                });
              } else if (id === 'turbine-nozzle-guide-vanes' || id === 'fins_0') {
                // High pressure turbine rotor spins around its local Z centerline axis
                meshesToAnimate.forEach((m) => {
                  const baseRot = (m.userData?.baseRotation as THREE.Euler) || info.baseRotation;
                  m.rotation.x = baseRot.x;
                  m.rotation.y = baseRot.y;
                  m.rotation.z = baseRot.z + kTime * 4.8;
                });
              } else if (
                id === 'vsv-actuation-ring' ||
                id === 'flaps_ring_0' ||
                id === 'unison-linkages' ||
                id === 'flaps_stabiliser_0'
              ) {
                // Variable Stator Vane unison ring & bellcranks modulate
                meshesToAnimate.forEach((m) => {
                  const baseRot = (m.userData?.baseRotation as THREE.Euler) || info.baseRotation;
                  m.rotation.x = baseRot.x;
                  m.rotation.y = baseRot.y;
                  m.rotation.z = baseRot.z + Math.sin(kTime * 2.5) * 0.04;
                });
              } else if (
                id === 'vsv-bleed-flaps' ||
                id === 'flaps_0'
              ) {
                // Variable bleed flaps pitch rotation
                meshesToAnimate.forEach((m) => {
                  const baseRot = (m.userData?.baseRotation as THREE.Euler) || info.baseRotation;
                  m.rotation.y = baseRot.y;
                  m.rotation.z = baseRot.z;
                  m.rotation.x = baseRot.x + Math.sin(kTime * 2.5) * 0.08;
                });
              }
            }
          } else if (currentModelId === 'mri-machine') {
            if (id === 'mri-helium-cryostat') {
              // 4.2K Gifford-McMahon closed-loop cryo-cooler displacer piston reciprocating cold pulse
              info.mesh.traverse((child) => {
                if (child.name === 'mri-cryocooler-piston') {
                  child.position.y = Math.sin(kTime * 6.0) * 0.032;
                }
              });
            }
          } else if (currentModelId === 'twin-turbo-v8') {
            // Live dyno throttle-blip rev cycle (crankPhase strictly monotonically increases; revSurge peaks during boost pull)
            const crankTheta = kTime * 4.5 + 1.8 * Math.sin(kTime * 0.85);
            const camTheta = crankTheta * 0.5;
            const revSurge = Math.pow(0.5 + 0.5 * Math.cos(kTime * 0.85), 2);

            if (id === 'v8-front-serpentine') {
              // Spin all 7 concentric CNC billet pulley rotors on their exact fitted CAD axes (0.000mm wobble!)
              info.mesh.traverse((child) => {
                if (child.userData?.v8Anim === 'pulley') {
                  child.rotation.z = crankTheta * (child.userData.pulleyRatio as number);
                }
              });
            } else if (id === 'v8-intake-plenum') {
              // Live 105mm CNC brass throttle butterfly & incoming boost charge air rings
              info.mesh.traverse((child) => {
                if (child.name === 'v8-throttle-butterfly') {
                  child.rotation.x = 0.20 + revSurge * 1.15;
                } else if (child.userData?.v8Anim === 'boostRing') {
                  const phase = ((kTime * (1.2 + revSurge * 1.4)) + (child.userData.phaseOffset as number)) % 1;
                  child.position.z = 0.055 - phase * 0.085;
                  const s = 1.15 - phase * 0.45;
                  child.scale.set(s, s, 1);
                  const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
                  if (mat) {
                    mat.opacity = Math.sin(phase * Math.PI) * (0.28 + revSurge * 0.48);
                  }
                }
              });
            } else if (id === 'v8-turbo-housing-left' || id === 'v8-turbo-housing-right') {
              // Counter-rotating 76mm rear compressor stars & pulsing exhaust turbine heat jet plumes
              const sign = id === 'v8-turbo-housing-left' ? 1 : -1;
              info.mesh.traverse((child) => {
                if (child.name === 'v8-ext-wheel-l' || child.name === 'v8-ext-wheel-r') {
                  child.rotation.z = sign * crankTheta * 3.8;
                } else if (child.name === 'v8-ext-exhaust-plume') {
                  const flicker = 0.88 + revSurge * 0.55 + Math.sin(kTime * 26.0 + sign) * 0.12;
                  child.scale.set(0.9 + revSurge * 0.35, 0.9 + revSurge * 0.35, flicker);
                  const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
                  if (mat) {
                    mat.opacity = 0.14 + revSurge * 0.34;
                  }
                }
              });
            } else if (id === 'v8-turbo-header-left' || id === 'v8-turbo-header-right') {
              // Subtle realistic 321SS exhaust header thermal glow pulsing with boost load
              if (viewModeRef.current === 'solid') {
                const mat = (info.mesh as THREE.Mesh).material as THREE.MeshPhysicalMaterial;
                if (mat && mat.emissive) {
                  mat.emissive.set('#c2410c');
                  mat.emissiveIntensity = 0.03 + revSurge * 0.18;
                }
              }
            } else if (
              id === 'v8-billet-crankshaft' ||
              id === 'v8-flywheel-clutch' ||
              id === 'v8-crank-damper-pulley'
            ) {
              // Synchronized 1:1 crankshaft rotary speed around Z centerline
              info.mesh.rotation.z = info.baseRotation.z + crankTheta;
            } else if (id === 'v8-forged-pistons-rods') {
              // Live 427 cu in slider-crank reciprocating pistons & articulating H-beam connecting rods (1-8-7-2-6-5-4-3)
              info.mesh.traverse((child) => {
                const ud = child.userData;
                if (ud && ud.v8Anim === 'cylUnit') {
                  const psi = crankTheta + (ud.throwAngle as number) - (ud.bankAngle as number);
                  const r = ud.rCrank as number;
                  const L = ud.lRod as number;
                  const pinX = -r * Math.sin(psi);
                  const pinY = r * Math.cos(psi);
                  const dy = Math.sqrt(Math.max(1e-6, L * L - pinX * pinX));
                  const yWrist = pinY + dy;
                  const rodRotZ = Math.atan2(pinX, dy);
                  for (let ci = 0; ci < child.children.length; ci++) {
                    const part = child.children[ci];
                    if (part.name === 'v8-conrod') {
                      part.position.x = pinX;
                      part.position.y = pinY;
                      part.rotation.z = rodRotZ;
                    } else if (part.name === 'v8-piston') {
                      part.position.y = yWrist;
                    }
                  }
                }
              });
            } else if (id === 'v8-cylinder-head-left' || id === 'v8-cylinder-head-right') {
              // Live 0.5x cam-phased Titanium/Inconel valves, compressing dual conical springs & Jesel shaft rockers
              info.mesh.traverse((child) => {
                const ud = child.userData;
                if (!ud || !ud.v8Anim) return;
                const open = Math.pow(Math.max(0, Math.cos(camTheta - (ud.phase as number))), 5);
                if (ud.v8Anim === 'valve') {
                  child.position.y = (ud.baseY as number) - open * 0.0085;
                } else if (ud.v8Anim === 'spring') {
                  child.scale.y = 1.0 - open * 0.24;
                  child.position.y = (ud.baseY as number) - open * 0.0022;
                } else if (ud.v8Anim === 'rocker') {
                  child.rotation.z = (ud.sideSign as number) * open * 0.18;
                }
              });
            } else if (id === 'v8-solid-roller-camshaft') {
              // True 0.5x 4-stroke inner camshaft rotor + upright reciprocating roller lifters
              info.mesh.traverse((child) => {
                if (child.name === 'v8-cam-rotor') {
                  child.rotation.z = camTheta;
                } else {
                  const ud = child.userData;
                  if (ud && ud.v8Anim === 'lifter') {
                    const lift = Math.pow(Math.max(0, Math.cos(camTheta - (ud.phase as number))), 5);
                    child.position.y = (ud.baseY as number) + lift * 0.008;
                  }
                }
              });
            } else if (id === 'v8-dry-sump-drive') {
              // Spin only the HTD cogged pulley sprocket while keeping the 5-stage pump housing stationary
              info.mesh.traverse((child) => {
                if (child.name === 'v8-dry-sump-sprocket') {
                  child.rotation.z = camTheta;
                }
              });
            } else if (id === 'v8-timing-gear-set') {
              // Synchronized 2:1 double-row timing sprocket ratio (chain guide remains static)
              info.mesh.traverse((child) => {
                if (child.name === 'v8-cam-sprocket') {
                  child.rotation.z = camTheta;
                } else if (child.name === 'v8-crank-sprocket') {
                  child.rotation.z = crankTheta;
                }
              });
            } else if (id === 'v8-turbo-cartridge-left' || id === 'v8-turbo-cartridge-right') {
              // Mirror-image counter-rotating 76mm billet compressor impeller wheels
              const sign = id === 'v8-turbo-cartridge-left' ? 1 : -1;
              info.mesh.traverse((child) => {
                if (child.name === 'v8-turbo-wheel-l' || child.name === 'v8-turbo-wheel-r') {
                  child.rotation.z = sign * crankTheta * 3.8;
                }
              });
            }
          }
        }
      });

      if (activeRootGroupRef.current) {
        activeRootGroupRef.current.rotation.z = 0;
      }

      // Stage 2: split substantial real meshes inside semantic groups.
      progressiveSubpartsRef.current.forEach((subpart) => {
        const parent = componentMapRef.current.get(subpart.parentId);
        const parentVisible = Boolean(parent?.mesh.visible);
        const range = Math.max(0.001, subpart.explodeEnd - subpart.explodeStart);
        const localProgress = Math.max(
          0,
          Math.min(1, (explode - subpart.explodeStart) / range)
        );
        const easedProgress = smoothStep(localProgress);

        subpart.mesh.position.copy(subpart.basePosition).addScaledVector(
          subpart.explodeVector,
          easedProgress
        );
        subpart.mesh.rotation.copy(subpart.baseRotation);
        subpart.mesh.scale.copy(subpart.baseScale);
        subpart.mesh.visible = parentVisible;
      });

      // Synchronize world matrices after all kinematic, exploded, and subpart transforms
      activeRootGroupRef.current?.updateMatrixWorld(true);

      if (uploadedMixerRef.current && isPlayingMechanismRef.current) {
        uploadedMixerRef.current.update(delta);
      }

      // Annotations powered by universal solver
      if (
        showLeaderLinesRef.current &&
        cameraRef.current &&
        containerRef.current &&
        componentMapRef.current.size > 0 &&
        elapsed - lastAnnotationUpdate > (isWatch ? 0.045 : 0.032)
      ) {
        lastAnnotationUpdate = elapsed;

        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;
        const items: AnnotationItem[] = [];

        const selectedId = selectedComponentIdRef.current;
        const currentObj = objectDataRef.current;
        const entries = Array.from(componentMapRef.current.entries());
        const targets = entries.filter(([id, info]) => {
            if (!info.mesh.visible) return false;
            if (selectedId && id === selectedId) return true;

            let threshold = info.revealThreshold;
            if (threshold === undefined && info.assemblyDepth !== undefined) {
              threshold = info.assemblyDepth <= 0 ? 0.0 : info.assemblyDepth === 1 ? 0.25 : info.assemblyDepth === 2 ? 0.45 : 0.65;
            }
            if (threshold === undefined && currentObj?.rootComponents) {
              const node = findComponentNodeInTree(currentObj.rootComponents, id);
              if (node) {
                if (typeof node.revealThreshold === 'number') {
                  threshold = node.revealThreshold;
                } else if (typeof node.assemblyDepth === 'number') {
                  threshold = node.assemblyDepth <= 0 ? 0.0 : node.assemblyDepth === 1 ? 0.25 : node.assemblyDepth === 2 ? 0.45 : 0.65;
                }
              }
            }
            if (threshold === undefined) {
              threshold = typeof info.explodeStart === 'number' && info.explodeStart > 0 ? info.explodeStart : 0.0;
            }

            return explode >= threshold;
          });

          for (const [id, info] of targets) {
            if (!info.mesh.visible) continue;
            info.mesh.updateWorldMatrix(true, true);
            const geometryBox = new THREE.Box3().setFromObject(info.mesh);
            if (geometryBox.isEmpty()) continue;

            const componentCenter = geometryBox.getCenter(new THREE.Vector3());
            let anchorWorld: THREE.Vector3;

            if (isWatch) {
              const sphere = geometryBox.getBoundingSphere(new THREE.Sphere());
              const towardCamera = cameraRef.current.position.clone().sub(sphere.center);
              if (towardCamera.lengthSq() > 1e-8) {
                anchorWorld = sphere.center.clone().addScaledVector(towardCamera.normalize(), sphere.radius * 0.72);
              } else {
                anchorWorld = componentCenter.clone();
              }
            } else {
              anchorWorld = componentCenter.clone();
            }

            items.push({
              id,
              name: info.displayName,
              category: info.category,
              worldPosition: anchorWorld,
              modelId: currentModelId,
              isSelected: selectedComponentIdRef.current === id,
            });
          }

        const hasTopLeftOverlay = Boolean(showCalipersRef.current || viewModeRef.current !== 'solid');
        const solved = solveAnnotationLayout(
          items,
          cameraRef.current,
          { width, height },
          {
            activeModelId: currentModelId,
            cardWidth: 210,
            cardHeight: 46,
            verticalGap: 8,
            topMarginLeft: hasTopLeftOverlay ? 142 : 76,
            topMarginRight: 76,
            bottomMargin: 144,
            leftMargin: 24,
            rightMargin: 24,
          }
        );

        setAnnotations(
          solved.map((s) => ({
            nodeId: s.nodeId,
            name: s.name,
            category: s.category,
            modelId: s.modelId,
            isLeft: s.isLeft,
            visible: s.visible,
            isVirtual: s.isVirtual,
            side: s.side,
            anchorX: s.anchorX,
            anchorY: s.anchorY,
            labelX: s.labelX,
            labelY: s.labelY,
            cardWidth: s.cardWidth,
            cardHeight: s.cardHeight,
            cardAttachX: s.cardAttachX,
            cardCenterY: s.cardCenterY,
            elbowX: s.elbowX,
            elbowY: s.elbowY,
            pathD: s.pathD,
          }))
        );
      } else if (!showLeaderLinesRef.current && annotations.length > 0) {
        setAnnotations([]);
      }

      rendererRef.current?.render(sceneRef.current!, cameraRef.current!);
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [updateCameraPosition]);

  // Stable In-Place Hover Function (100% Zero Flickering!)
  const setMeshHoverState = (targetId: string | null) => {
    if (activeHoverIdRef.current === targetId) return;

    // Reset previous hover
    if (activeHoverIdRef.current) {
      const prev = componentMapRef.current.get(activeHoverIdRef.current);
      if (prev && selectedComponentIdRef.current !== activeHoverIdRef.current) {
        const meshesToReset = (prev.sourceMeshes && prev.sourceMeshes.length > 0)
          ? prev.sourceMeshes
          : [prev.mesh];
        meshesToReset.forEach((meshOrGroup) => {
          meshOrGroup.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              const mat = (child as THREE.Mesh).material;
              const targetMat = Array.isArray(mat) ? mat[0] : mat;
              if ((targetMat as THREE.MeshStandardMaterial)?.emissive) {
                (targetMat as THREE.MeshStandardMaterial).emissive.set('#000000');
                (targetMat as THREE.MeshStandardMaterial).emissiveIntensity = 0.0;
              }
            }
          });
        });
      }
    }

    // Set new hover
    activeHoverIdRef.current = targetId;
    if (targetId && selectedComponentIdRef.current !== targetId) {
      const current = componentMapRef.current.get(targetId);
      if (current) {
        const meshesToHighlight = (current.sourceMeshes && current.sourceMeshes.length > 0)
          ? current.sourceMeshes
          : [current.mesh];
        meshesToHighlight.forEach((meshOrGroup) => {
          meshOrGroup.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              const mat = (child as THREE.Mesh).material;
              const targetMat = Array.isArray(mat) ? mat[0] : mat;
              if ((targetMat as THREE.MeshStandardMaterial)?.emissive) {
                (targetMat as THREE.MeshStandardMaterial).emissive.set('#e27228');
                (targetMat as THREE.MeshStandardMaterial).emissiveIntensity = 0.06;
              }
            }
          });
        });
      }
    }

    // Instant notification to CustomCursor (0 ms delay)
    const current = targetId ? componentMapRef.current.get(targetId) : null;
    window.dispatchEvent(
      new CustomEvent('component-hover', {
        detail: current ? { name: current.displayName, category: current.category } : null,
      })
    );

    // Responsive, lightly throttled notification to React state
    if (hoverThrottleTimerRef.current) {
      window.clearTimeout(hoverThrottleTimerRef.current);
    }
    hoverThrottleTimerRef.current = window.setTimeout(() => {
      if (lastReportedHoverIdRef.current !== targetId) {
        lastReportedHoverIdRef.current = targetId;
        onHoverComponent(targetId);
      }
    }, 20);
  };

  const resolveComponentId = (object: THREE.Object3D): string | null => {
    let curr: THREE.Object3D | null = object;
    while (curr && curr !== sceneRef.current) {
      if (meshToComponentMapRef.current.has(curr)) {
        return meshToComponentMapRef.current.get(curr)!;
      }
      if (curr.userData?.componentId && componentMapRef.current.has(curr.userData.componentId)) {
        return curr.userData.componentId;
      }
      if (componentMapRef.current.has(curr.name)) {
        return curr.name;
      }
      curr = curr.parent;
    }
    return null;
  };

  // Bulletproof raycasting helper: accurate in both assembled & exploded states
  const getIntersectedComponentId = (clientX: number, clientY: number): string | null => {
    if (!containerRef.current || !cameraRef.current || !sceneRef.current || !activeRootGroupRef.current) return null;
    const canvas = canvasRef.current || containerRef.current;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const mouse = mouseRef.current.set(
      Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1)),
      Math.max(-1, Math.min(1, -((clientY - rect.top) / rect.height) * 2 + 1))
    );

    const raycaster = raycasterRef.current;
    raycaster.setFromCamera(mouse, cameraRef.current);

    // Synchronize all world matrices with current explode and animation positions
    activeRootGroupRef.current.updateMatrixWorld(true);

    const targets = interactiveMeshesRef.current.length > 0 ? interactiveMeshesRef.current : activeRootGroupRef.current.children;
    const intersects = raycaster.intersectObjects(targets, true);
    if (!intersects || intersects.length === 0) return null;

    for (let i = 0; i < intersects.length; i++) {
      const hit = intersects[i];
      if (!hit?.object) continue;

      // Verify full hierarchical visibility of this hit object
      let isVisible = true;
      let p: THREE.Object3D | null = hit.object;
      while (p && p !== sceneRef.current) {
        if (!p.visible) {
          isVisible = false;
          break;
        }
        p = p.parent;
      }
      if (!isVisible) continue;

      const compId = resolveComponentId(hit.object);
      if (!compId) continue;

      // Skip if hidden by user or isolated out
      if (hiddenComponentIdsRef.current.has(compId)) continue;
      if (isolatedComponentIdRef.current && isolatedComponentIdRef.current !== compId) continue;

      // Skip supplemental internals that are not yet revealed
      const info = componentMapRef.current.get(compId);
      if (info) {
        if (Boolean(info.mesh.userData?.supplemental) && explodeAmountRef.current < info.explodeStart) {
          continue;
        }
      }

      return compId;
    }

    return null;
  };

  // Raycast helper for both clean touch tap and mouse click selection
  const performRaycastSelect = (clientX: number, clientY: number) => {
    const targetId = getIntersectedComponentId(clientX, clientY);
    onSelectComponent(targetId === selectedComponentIdRef.current ? null : targetId);
  };

  // Pointer Interaction Handlers with Full Mobile Multi-Touch (Rotate + Pinch-to-Zoom + Tap)
  const handlePointerDown = (e: React.PointerEvent) => {
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
    pointerDownTimeRef.current = performance.now();
    maxDragDistanceRef.current = 0;

    if (activePointersRef.current.size === 1) {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    } else if (activePointersRef.current.size === 2) {
      // 2-finger touch: start pinch zoom
      isDraggingRef.current = false;
      const pts = Array.from(activePointersRef.current.values());
      pinchStartDistRef.current = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      pinchStartCamDistRef.current = targetCameraDistanceRef.current;
    }
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    const moveDist = Math.hypot(e.clientX - pointerDownPosRef.current.x, e.clientY - pointerDownPosRef.current.y);
    maxDragDistanceRef.current = Math.max(maxDragDistanceRef.current, moveDist);

    // Two-finger pinch zoom for mobile touch
    if (activePointersRef.current.size === 2 && pinchStartDistRef.current !== null) {
      const pts = Array.from(activePointersRef.current.values());
      const currentDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (pinchStartDistRef.current > 0) {
        const scale = pinchStartDistRef.current / Math.max(currentDist, 10);
        const newDistance = pinchStartCamDistRef.current * scale;
        targetCameraDistanceRef.current = Math.max(3.5, Math.min(28.0, newDistance));
      }
      return;
    }

    // Single-pointer rotation
    if (isDraggingRef.current && activePointersRef.current.size === 1) {
      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;

      const spherical = cameraRotationRef.current.spherical;
      spherical.theta -= deltaX * 0.007;
      spherical.phi = Math.max(0.12, Math.min(Math.PI - 0.12, spherical.phi - deltaY * 0.007));

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
      return;
    }

    // Desktop hover detection (only when pointerType !== 'touch')
    if (e.pointerType === 'touch') return;

    // Instant raycast hover detection against pre-cached interactive meshes
    const targetId = getIntersectedComponentId(e.clientX, e.clientY);
    setMeshHoverState(targetId);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const wasPointerInMap = activePointersRef.current.has(e.pointerId);
    activePointersRef.current.delete(e.pointerId);

    if (activePointersRef.current.size < 2) {
      pinchStartDistRef.current = null;
    }
    if (activePointersRef.current.size === 0) {
      isDraggingRef.current = false;
    } else if (activePointersRef.current.size === 1) {
      const remaining = Array.from(activePointersRef.current.values())[0];
      previousMousePositionRef.current = { x: remaining.x, y: remaining.y };
      isDraggingRef.current = true;
    }

    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);

    // Tap-to-select detection for touch devices
    if (wasPointerInMap && e.pointerType === 'touch') {
      const moveDist = Math.hypot(
        e.clientX - pointerDownPosRef.current.x,
        e.clientY - pointerDownPosRef.current.y
      );
      const duration = performance.now() - pointerDownTimeRef.current;
      if (moveDist < 8 && duration < 350) {
        lastTapTimeRef.current = performance.now();
        performRaycastSelect(e.clientX, e.clientY);
      }
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    // Avoid double firing if touch pointerup already handled the tap
    if (performance.now() - lastTapTimeRef.current < 300) return;
    // If the mouse was dragged (e.g. orbiting camera), ignore click
    if (maxDragDistanceRef.current > 6) return;
    performRaycastSelect(e.clientX, e.clientY);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    targetCameraDistanceRef.current = Math.max(3.5, Math.min(28.0, targetCameraDistanceRef.current + e.deltaY * 0.006));
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full select-none overflow-hidden cursor-grab active:cursor-grabbing touch-none bg-transparent"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onClick={handleClick}
      onWheel={handleWheel}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />



      {/* Loading Indicator */}
      {isLoading && (
        <div className={`absolute inset-0 z-30 flex flex-col items-center justify-center backdrop-blur-md font-mono text-xs ${
          theme === 'light' ? 'bg-[#f8fafc]/90 text-slate-800' : 'bg-[#020408]/85 text-white'
        }`}>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center animate-spin mb-3 ${
            theme === 'light' ? 'bg-blue-50 border border-blue-200 text-[#0284c7]' : 'bg-[#3b82f6]/10 border border-[#3b82f6]/30 text-[#38bdf8]'
          }`}>
            <Box className="w-5 h-5" />
          </div>
          <span className={`font-bold tracking-widest uppercase animate-pulse ${
            theme === 'light' ? 'text-[#0284c7]' : 'text-[#38bdf8]'
          }`}>
            CALIBRATING 3D ASSET...
          </span>
          <span className={`text-[10px] mt-1 ${theme === 'light' ? 'text-slate-500' : 'text-white/40'}`}>Framing CAD geometry & PBR materials</span>
        </div>
      )}

      {/* Engineering-style leader lines and cards strictly confined to 3D safe zone */}
      <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
        {showLeaderLines && !isLoading && (
          <svg className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
            {annotations.map((ann) => {
              if (!ann.visible || !ann.pathD) return null;
              const active = selectedComponentId === ann.nodeId;
              return (
                <g key={`line-${ann.nodeId}`}>
                  <path
                    d={ann.pathD}
                    fill="none"
                    stroke={active ? '#e27228' : (theme === 'light' ? '#8c827a' : '#c5bdb5')}
                    strokeOpacity={active ? 1 : 0.55}
                    strokeWidth={active ? 1.6 : 1.1}
                    strokeDasharray={active ? undefined : '2 2'}
                  />
                  <circle
                    cx={ann.anchorX}
                    cy={ann.anchorY}
                    r={active ? 4 : 2.5}
                    fill={active ? '#e27228' : (theme === 'light' ? '#1D1713' : '#EFEAE2')}
                    stroke={active ? (theme === 'light' ? '#fff' : '#181513') : 'none'}
                    strokeWidth={active ? 1.5 : 0}
                  />
                </g>
              );
            })}
          </svg>
        )}

        {showLeaderLines &&
          !isLoading &&
          annotations.map((ann, idx) => {
            const isSelected = selectedComponentId === ann.nodeId;
            const isHovered = activeHoverIdRef.current === ann.nodeId;

            return (
              <div
                key={ann.nodeId}
                style={{
                  left: `${ann.labelX}px`,
                  top: `${ann.labelY}px`,
                  width: `${ann.cardWidth}px`,
                  transform: 'translate(0, -50%)',
                }}
                className="absolute pointer-events-none"
              >
                <div
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectComponent(isSelected ? null : ann.nodeId);
                  }}
                  className={`three-label pointer-events-auto cursor-pointer w-full px-2.5 py-1.5 text-xs transition-all ${
                    isSelected
                      ? 'three-label-selected'
                      : isHovered
                      ? 'three-label-hovered'
                      : 'three-label-default'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center text-[9px] font-mono font-bold annotation-index ${isSelected ? 'annotation-index-active' : ''}`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="three-label-name text-[11px] font-sans font-medium tracking-wide leading-tight truncate">{ann.name}</div>
                      <div className="three-label-meta mt-0.5 text-[8.5px] font-mono uppercase tracking-[0.12em] flex items-center gap-1.5 truncate">
                        {ann.category}
                        {ann.isVirtual && <span className="text-[8px] text-amber-500/90 border border-amber-500/30 rounded px-1 py-0.2">REF</span>}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};
