import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ObjectBreakdownData, ViewMode3D, ComponentNode } from '../../../types/objectData';
import { MODEL_ASSETS, ModelAssetConfig, ModelMeshMapping } from '../../../data/modelRegistry';
import { isMeaningfulComponentName } from '../../../data/uploadAnalysis';
import {
  createComponentMesh,
  createAerodynamicBilletImpeller,
  createAerodynamicInconelTurbineWheel,
  createPrecisionTurbochargerCHRA,
  createPrecisionInconelHeatShield,
  createMRICryostatVessel,
  createMRISuperconductingMagnetCoils,
  createMRIPassiveShimArray,
  createMRIGradientCoilCylinder,
  createMRIBirdcageRFCoil,
  createV8BlockCoreArchitecture,
  createV8CylinderHeadAssembly,
  createV8TimingChainSet,
  createV8Crankshaft,
  createV8PistonRodPack,
  createV8Camshaft,
  createV8DualFuelRails,
  createV8MirrorTurbo,
  createV8DamperPulley,
  createV8DrySumpDrive,
  createV8FlywheelClutch,
  createV8ThrottleIntakeVisuals,
  createV8ExteriorTurboVisuals,
  createV8PrecisionPulleyFace,
} from './proceduralMeshes';
import {
  getCastAluminumNormalMap,
  getCastIronNormalMap,
  getTurbineHeatPatinaMap,
  getBilletMachinedNormalMap,
  getBrushedStainlessNormalMap,
  getZincDichromateColorMap,
} from './proceduralTextures';
import {
  getFEAStressMaterial,
  getFLIRThermalMaterial,
  getRadiographicXRayMaterial,
  getCADWireframeMaterial,
} from './engineeringViewModes';

const gltfSceneCache = new Map<string, THREE.Group>();
const gltfAnimationsCache = new Map<string, THREE.AnimationClip[]>();
const gltfLoader = new GLTFLoader();

export interface LoadedComponentMeshInfo {
  mesh: THREE.Mesh | THREE.Group;
  componentId: string;
  displayName: string;
  category: string;
  basePosition: THREE.Vector3;
  baseRotation: THREE.Euler;
  baseScale: THREE.Vector3;
  explodeVector: THREE.Vector3;
  explodedRotation: THREE.Euler;
  explodeStart: number;
  explodeEnd: number;
  revealThreshold?: number;
  assemblyDepth?: number;
  originalMaterials: Map<THREE.Mesh, THREE.Material | THREE.Material[]>;
  sourceMeshes?: THREE.Mesh[];
  nativeAnimated?: boolean;
  color?: string;
}

export interface LoadedObjectResult {
  rootGroup: THREE.Group;
  componentMap: Map<string, LoadedComponentMeshInfo>;
  maxDimension: number;
  cameraDistance: number;
  animations?: THREE.AnimationClip[];
}

export async function loadGLTFGroup(url: string): Promise<THREE.Group> {
  if (gltfSceneCache.has(url)) {
    return gltfSceneCache.get(url)!.clone(true);
  }

  return new Promise((resolve, reject) => {
    gltfLoader.load(
      url,
      (gltf) => {
        gltf.scene.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        gltfSceneCache.set(url, gltf.scene);
        gltfAnimationsCache.set(url, gltf.animations || []);
        resolve(gltf.scene.clone(true));
      },
      undefined,
      (error) => {
        console.error(`Failed to load GLTF at ${url}:`, error);
        reject(error);
      }
    );
  });
}

function registerMesh(
  root: THREE.Group,
  mesh: THREE.Mesh,
  mapping: ModelMeshMapping | undefined,
  componentMap: Map<string, LoadedComponentMeshInfo>,
  sequenceIndex: number = 0,
  sequenceCount: number = 1,
  objectId?: string
) {
  root.updateMatrixWorld(true);
  mesh.updateMatrixWorld(true);

  // Detach the mesh from its GLTF parent while preserving its exact world transform.
  // This makes each physical part independently animatable during an exploded view.
  root.attach(mesh);

  const isWatch = objectId === 'wristwatch';
  const meshName = mesh.name;
  const compId = mapping?.componentId || (isMeaningfulComponentName(meshName) ? meshName : (isWatch ? `watch-part-${sequenceIndex + 1}` : `aux-assembly-${sequenceIndex + 1}`));
  const displayName = mapping?.displayName || (isMeaningfulComponentName(meshName) ? meshName : (isWatch ? `Movement Structural Component ${sequenceIndex + 1}` : `Auxiliary Subsystem ${sequenceIndex + 1}`));
  const category = mapping?.category || (isWatch ? 'Horological Mechanism' : 'Mechanical');

  // Realistic PBR CAD shaders for mechanical keyboard GLB components
  if (objectId === 'mechanical-keyboard') {
    if (compId === 'pbt-keycap') {
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#1e293b'),
        roughness: 0.55,
        metalness: 0.04,
      });
    } else if (compId === 'switch-top-housing') {
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#e0f2fe'),
        roughness: 0.16,
        metalness: 0.05,
        transmission: 0.75,
        opacity: 0.85,
        transparent: true,
        ior: 1.58,
        clearcoat: 0.85,
        clearcoatRoughness: 0.10,
      });
    } else if (compId === 'switch-stem') {
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#ef4444'),
        roughness: 0.22,
        metalness: 0.05,
      });
    } else if (compId === 'switch-bottom-housing') {
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0f172a'),
        roughness: 0.48,
        metalness: 0.06,
      });
    }
  }

  // Realistic PBR metallurgical CAD shaders for turbocharged car engine / turbocharger components
  if (objectId === 'car-engine') {
    if (compId === 'turbo-compressor-housing') {
      // Cast A356-T6 Aluminum volute housing with micro-pebble cast grain bump and specular cast luster
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#d8dee9'),
        normalMap: getCastAluminumNormalMap(),
        normalScale: new THREE.Vector2(0.95, 0.95),
        roughness: 0.32,
        metalness: 0.88,
        clearcoat: 0.42,
        clearcoatRoughness: 0.22,
        reflectivity: 0.90,
      });
    } else if (compId === 'turbo-compressor-inlet') {
      // Cold air induction bellmouth snout with CNC turning toolpaths
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#f1f5f9'),
        normalMap: getBilletMachinedNormalMap(),
        normalScale: new THREE.Vector2(0.5, 0.5),
        roughness: 0.16,
        metalness: 0.95,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08,
        reflectivity: 0.98,
      });
    } else if (compId === 'turbo-impeller-wheel') {
      // 5-axis CNC point-milled forged billet 2618-T6 aluminum impeller
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#f8fafc'),
        normalMap: getBilletMachinedNormalMap(),
        normalScale: new THREE.Vector2(0.75, 0.75),
        roughness: 0.08,
        metalness: 0.98,
        clearcoat: 0.95,
        clearcoatRoughness: 0.04,
        reflectivity: 1.0,
      });
    } else if (compId === 'turbo-chra-core') {
      // GGG-40 ductile cast iron center bearing housing with oil-cured satin finish & sand-cast grain
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#2b303a'),
        normalMap: getCastIronNormalMap(),
        normalScale: new THREE.Vector2(0.5, 0.5),
        roughness: 0.38,
        metalness: 0.78,
      });
    } else if (compId === 'turbo-heat-shield') {
      // Stamped Inconel 625 radiant heat shield with iridescent golden straw-amber temper oxidation
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#f59e0b'),
        roughness: 0.18,
        metalness: 0.92,
        clearcoat: 0.80,
        clearcoatRoughness: 0.12,
      });
    } else if (compId === 'turbo-turbine-housing') {
      // Ni-Resist D-5S high-nickel austenitic ductile iron with heat-cycled refractory patina and cast grain
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#5c6473'),
        map: getTurbineHeatPatinaMap(),
        normalMap: getCastIronNormalMap(),
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughness: 0.42,
        metalness: 0.74,
      });
    } else if (compId === 'turbo-turbine-wheel') {
      // Inconel 713C high-temperature nickel superalloy radial turbine wheel with heat-tint oxide
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#5e6572'),
        map: getTurbineHeatPatinaMap(),
        normalMap: getCastIronNormalMap(),
        normalScale: new THREE.Vector2(0.6, 0.6),
        roughness: 0.28,
        metalness: 0.90,
        clearcoat: 0.55,
        clearcoatRoughness: 0.18,
      });
    } else if (compId === 'turbo-exhaust-flange') {
      // Thick T3/T4 divided manifold flange with machined mating face and mill scale
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#4b515d'),
        normalMap: getCastIronNormalMap(),
        normalScale: new THREE.Vector2(0.65, 0.65),
        roughness: 0.35,
        metalness: 0.84,
      });
    } else if (compId === 'turbo-exhaust-outlet') {
      // High-flow discharge port & Inconel downpipe transition
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#555e6c'),
        normalMap: getCastIronNormalMap(),
        normalScale: new THREE.Vector2(0.5, 0.5),
        roughness: 0.32,
        metalness: 0.88,
      });
    } else if (compId === 'turbo-wastegate-actuator') {
      // Deep-drawn yellow-zinc dichromate plated steel canister
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#d97706'),
        map: getZincDichromateColorMap(),
        roughness: 0.20,
        metalness: 0.88,
        clearcoat: 0.70,
        clearcoatRoughness: 0.14,
      });
    } else if (compId === 'turbo-wastegate-linkage') {
      // Precision 304 stainless steel threaded pushrod with linear brushed texture
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#e2e8f0'),
        normalMap: getBrushedStainlessNormalMap(),
        normalScale: new THREE.Vector2(0.75, 0.75),
        roughness: 0.14,
        metalness: 0.96,
      });
    } else if (compId === 'turbo-oil-ports') {
      // Aircraft anodized blue -4AN oil restrictor banjo fitting
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#0284c7'),
        roughness: 0.18,
        metalness: 0.92,
        clearcoat: 0.85,
        clearcoatRoughness: 0.10,
      });
    }
  }

  // Clinical & Engineering PBR Materials for 3.0T Superconducting MRI Scanner meshes
  if (objectId === 'mri-machine') {
    const orig = (meshName || '').toLowerCase();
    if (compId === 'mri-gantry-housing') {
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#f1f5f9'),
        roughness: 0.22,
        metalness: 0.08,
        clearcoat: 0.65,
        clearcoatRoughness: 0.14,
      });
    } else if (compId === 'mri-bore-liner') {
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#dbe4ef'),
        roughness: 0.26,
        metalness: 0.14,
        clearcoat: 0.50,
        clearcoatRoughness: 0.16,
      });
    } else if (compId === 'mri-head-coil') {
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#e2e8f0'),
        roughness: 0.24,
        metalness: 0.10,
        clearcoat: 0.55,
      });
    } else if (compId === 'mri-head-coil-mirror') {
      mesh.material = orig.includes('line008')
        ? new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#0284c7'),
            roughness: 0.20,
            metalness: 0.25,
            clearcoat: 0.70,
          })
        : new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#1e293b'),
            roughness: 0.14,
            metalness: 0.65,
            clearcoat: 0.95,
          });
    } else if (compId === 'mri-head-coil-latches') {
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#334155'),
        roughness: 0.32,
        metalness: 0.45,
      });
    } else if (compId === 'mri-coil-dock-ports') {
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#334155'),
        roughness: 0.28,
        metalness: 0.60,
      });
    } else if (compId === 'mri-console-left' || compId === 'mri-console-right') {
      if (orig.includes('box004') || orig.includes('box007')) {
        mesh.material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color('#cbd5e1'),
          roughness: 0.25,
          metalness: 0.45,
          clearcoat: 0.40,
        });
      } else if (orig.includes('box005') || orig.includes('box006') || orig.includes('box008') || orig.includes('box009')) {
        mesh.material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color('#0f172a'),
          roughness: 0.08,
          metalness: 0.20,
          clearcoat: 1.0,
          emissive: new THREE.Color('#0284c7'),
          emissiveIntensity: 0.28,
        });
      } else {
        const isIndicator = orig.includes('09_-');
        mesh.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color(isIndicator ? '#38bdf8' : '#e2e8f0'),
          roughness: 0.28,
          metalness: 0.15,
          emissive: new THREE.Color(isIndicator ? '#0ea5e9' : '#000000'),
          emissiveIntensity: isIndicator ? 0.45 : 0.0,
        });
      }
    } else if (compId === 'mri-patient-table') {
      const isTrim = orig.includes('07_-') || orig.includes('09_-');
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(isTrim ? '#64748b' : '#e2e8f0'),
        roughness: isTrim ? 0.30 : 0.26,
        metalness: isTrim ? 0.72 : 0.12,
        clearcoat: 0.45,
      });
    } else if (compId === 'mri-patient-mattress') {
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#1e293b'),
        roughness: 0.76,
        metalness: 0.04,
      });
    } else if (compId === 'mri-table-rails') {
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#94a3b8'),
        roughness: 0.22,
        metalness: 0.86,
      });
    } else if (compId === 'mri-elevation-column') {
      const isDarkStage = orig.includes('09_-');
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(isDarkStage ? '#334155' : '#475569'),
        roughness: 0.32,
        metalness: 0.72,
      });
    } else if (compId === 'mri-base-plinth') {
      const isTrim = orig.includes('07_-');
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(isTrim ? '#475569' : '#cbd5e1'),
        roughness: isTrim ? 0.38 : 0.30,
        metalness: isTrim ? 0.65 : 0.25,
      });
    } else if (compId === 'mri-transfer-trolley') {
      if (orig.includes('line')) {
        mesh.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color(orig.includes('07_-') ? '#64748b' : '#cbd5e1'),
          roughness: 0.20,
          metalness: 0.90,
        });
      } else {
        const isTire = orig.includes('07_-');
        mesh.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color(isTire ? '#1e293b' : '#94a3b8'),
          roughness: isTire ? 0.72 : 0.24,
          metalness: isTire ? 0.08 : 0.85,
        });
      }
    }
  }

  // Authentic Motorsport PBR Shaders & Fast BBox-Strided Raycast for Twin-Turbo V8
  // Uses calibrated vertex RGB multi-tone shading baked directly into GLB COLOR_0 (belts, copper stator, two-tone fins/turbos)
  if (objectId === 'twin-turbo-v8') {
    const hasVCol = Boolean(mesh.geometry?.getAttribute('color'));
    const matConfig: Record<string, { color: string; roughness: number; metalness: number; clearcoat: number }> = {
      'v8-intake-plenum': { color: '#ffffff', roughness: 0.18, metalness: 0.90, clearcoat: 0.78 },
      'v8-valve-cover-left': { color: '#ffffff', roughness: 0.24, metalness: 0.72, clearcoat: 0.76 },
      'v8-valve-cover-right': { color: '#ffffff', roughness: 0.24, metalness: 0.72, clearcoat: 0.76 },
      'v8-turbo-header-left': { color: '#ffffff', roughness: 0.26, metalness: 0.86, clearcoat: 0.50 },
      'v8-turbo-header-right': { color: '#ffffff', roughness: 0.26, metalness: 0.86, clearcoat: 0.50 },
      'v8-turbo-housing-left': { color: '#ffffff', roughness: 0.24, metalness: 0.88, clearcoat: 0.62 },
      'v8-turbo-housing-right': { color: '#ffffff', roughness: 0.24, metalness: 0.88, clearcoat: 0.62 },
      'v8-front-serpentine': { color: '#ffffff', roughness: 0.26, metalness: 0.82, clearcoat: 0.52 },
      'v8-rear-bellhousing': { color: '#ffffff', roughness: 0.30, metalness: 0.82, clearcoat: 0.32 },
      'v8-dry-sump-pan': { color: '#ffffff', roughness: 0.34, metalness: 0.76, clearcoat: 0.40 },
      'v8-billet-block': { color: '#ffffff', roughness: 0.22, metalness: 0.88, clearcoat: 0.45 },
    };
    const spec = matConfig[compId] || matConfig['v8-billet-block'];
    mesh.material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(hasVCol ? spec.color : '#cbd5e1'),
      vertexColors: hasVCol,
      roughness: spec.roughness,
      metalness: spec.metalness,
      clearcoat: spec.clearcoat,
      clearcoatRoughness: 0.14,
      reflectivity: 0.92,
      side: THREE.DoubleSide,
    });

    mesh.castShadow = false;
    mesh.receiveShadow = false;
    if (mesh.geometry && mesh.geometry.attributes.position.count > 20000) {
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      mesh.raycast = function (raycaster: THREE.Raycaster, intersects: THREE.Intersection[]) {
        if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
        const invMat = new THREE.Matrix4().copy(mesh.matrixWorld).invert();
        const localRay = raycaster.ray.clone().applyMatrix4(invMat);
        if (!mesh.geometry.boundingBox || !localRay.intersectsBox(mesh.geometry.boundingBox)) return;

        // Strided triangle probe keeps ~100k–260k-tri partitioned scan chunks responsive (< 0.5 ms) on hover
        const pos = mesh.geometry.attributes.position;
        const idx = mesh.geometry.index;
        const a = new THREE.Vector3();
        const b = new THREE.Vector3();
        const c = new THREE.Vector3();
        const hit = new THREE.Vector3();
        let bestDist = Infinity;
        let bestPt: THREE.Vector3 | null = null;
        if (idx) {
          const arr = idx.array;
          for (let i = 0; i < arr.length; i += 27) {
            a.fromBufferAttribute(pos, arr[i]);
            b.fromBufferAttribute(pos, arr[i + 1]);
            c.fromBufferAttribute(pos, arr[i + 2]);
            if (localRay.intersectTriangle(a, b, c, false, hit)) {
              const wPt = hit.clone().applyMatrix4(mesh.matrixWorld);
              const d = wPt.distanceTo(raycaster.ray.origin);
              if (d < bestDist && d >= raycaster.near && d <= raycaster.far) {
                bestDist = d;
                bestPt = wPt;
              }
            }
          }
          if (bestPt) {
            intersects.push({ distance: bestDist, point: bestPt, object: mesh });
          }
        }
      };
    }
  }

  const originalMats = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
  originalMats.set(
    mesh,
    Array.isArray(mesh.material)
      ? mesh.material.map((m) => m.clone())
      : mesh.material.clone()
  );

  // Mapping vectors are deliberately object-specific. A small staged delay makes
  // the breakdown read as a disassembly instead of every part moving simultaneously.
  const derivedDirection = mesh.position.clone();
  if (derivedDirection.lengthSq() > 1e-6) {
    derivedDirection.normalize().multiplyScalar(1.8);
  } else {
    derivedDirection.set(0, 1.0, 0);
  }
  const explodeVector = new THREE.Vector3(...(mapping?.explodeVector || derivedDirection.toArray() as [number, number, number]));
  const explodeStart = mapping?.explodeStart ?? Math.min(0.55, sequenceIndex * (0.48 / Math.max(sequenceCount - 1, 1)));
  const explodeEnd = mapping?.explodeEnd ?? Math.min(1, explodeStart + 0.52);

  mesh.userData.glbNodeName = mesh.name;
  mesh.name = compId;
  mesh.userData.componentId = compId;
  mesh.userData.basePosition = mesh.position.clone();
  mesh.userData.baseRotation = mesh.rotation.clone();
  mesh.userData.baseScale = mesh.scale.clone();

  const existing = componentMap.get(compId);
  if (existing) {
    if (!existing.sourceMeshes) {
      existing.sourceMeshes = [existing.mesh as THREE.Mesh];
    }
    existing.sourceMeshes.push(mesh);
    mesh.userData.componentId = compId;
    existing.originalMaterials.set(
      mesh,
      Array.isArray(mesh.material)
        ? mesh.material.map((m) => m.clone())
        : mesh.material.clone()
    );
    return;
  }

  componentMap.set(compId, {
    mesh,
    componentId: compId,
    displayName,
    category,
    basePosition: mesh.position.clone(),
    baseRotation: mesh.rotation.clone(),
    baseScale: mesh.scale.clone(),
    explodeVector,
    explodedRotation: mesh.rotation.clone(),
    explodeStart,
    explodeEnd,
    revealThreshold: mapping?.revealThreshold,
    assemblyDepth: mapping?.assemblyDepth,
    originalMaterials: originalMats,
    sourceMeshes: [mesh],
  });
}


function uploadedMeshId(index: number) {
  return `upload-mesh-${String(index + 1).padStart(3, '0')}`;
}

function colorForUploadedMesh(name: string, index: number) {
  const value = name.toLowerCase();
  if (/lens|glass|screen|display/.test(value)) return 0x6fa9d5;
  if (/sensor|board|electronic/.test(value)) return 0x3f8f68;
  if (/button|dial|control|shutter/.test(value)) return 0xc58d4d;
  const palette = [0x5f6f82, 0x7a8798, 0x98a3b1, 0x69788a, 0xa6b0bd];
  return palette[index % palette.length];
}

function prepareUploadedMeshMaterials(mesh: THREE.Mesh, semanticName: string, index: number) {
  if (!mesh.material) {
    mesh.material = new THREE.MeshStandardMaterial({
      color: colorForUploadedMesh(semanticName, index),
      roughness: /lens|glass|screen|display/i.test(semanticName) ? 0.22 : 0.48,
      metalness: /body|housing|lens|barrel|mount/i.test(semanticName) ? 0.35 : 0.08,
    });
  } else if (Array.isArray(mesh.material)) {
    if (mesh.material.length === 0) {
      mesh.material = new THREE.MeshStandardMaterial({
        color: colorForUploadedMesh(semanticName, index),
        roughness: /lens|glass|screen|display/i.test(semanticName) ? 0.22 : 0.48,
        metalness: /body|housing|lens|barrel|mount/i.test(semanticName) ? 0.35 : 0.08,
      });
    } else {
      mesh.material = mesh.material.map((mat) => {
        if (!mat) {
          return new THREE.MeshStandardMaterial({
            color: colorForUploadedMesh(semanticName, index),
            roughness: 0.48,
            metalness: 0.1,
          });
        }
        return mat;
      });
    }
  }
  if (!mesh.geometry.getAttribute('normal')) mesh.geometry.computeVertexNormals();
}

function registerUploadedGroup(
  root: THREE.Group,
  component: ComponentNode,
  meshes: THREE.Mesh[],
  sequenceIndex: number,
  sequenceCount: number,
  componentMap: Map<string, LoadedComponentMeshInfo>,
) {
  const group = new THREE.Group();
  group.name = component.id;
  group.userData.componentId = component.id;
  root.add(group);
  const originalMats = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
  meshes.forEach((mesh) => {
    mesh.userData.componentId = component.id;
    originalMats.set(mesh, Array.isArray(mesh.material) ? mesh.material.map((m) => m.clone()) : mesh.material.clone());
    group.attach(mesh);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.basePosition = mesh.position.clone();
    mesh.userData.baseRotation = mesh.rotation.clone();
    mesh.userData.baseScale = mesh.scale.clone();
  });

  // Keep each AI semantic assembly intact. Its final exploded pose is planned
  // after every group has been registered, using the whole model geometry.
  const explodeStart = Math.min(0.55, sequenceIndex * (0.48 / Math.max(sequenceCount - 1, 1)));
  const depth = component.assemblyDepth ?? (sequenceIndex === 0 ? 0 : sequenceIndex < 3 ? 1 : 2);
  const threshold = component.revealThreshold ?? (
    depth <= 0 ? 0.0 : depth === 1 ? 0.25 : depth === 2 ? 0.45 : 0.65
  );
  componentMap.set(component.id, {
    mesh: group,
    componentId: component.id,
    displayName: component.name,
    category: component.category,
    basePosition: group.position.clone(),
    baseRotation: group.rotation.clone(),
    baseScale: group.scale.clone(),
    explodeVector: new THREE.Vector3(...component.explodeVector),
    explodedRotation: group.rotation.clone(),
    explodeStart,
    explodeEnd: Math.min(1, explodeStart + 0.52),
    revealThreshold: threshold,
    assemblyDepth: depth,
    originalMaterials: originalMats,
    sourceMeshes: meshes,
  });
}

/** Build a coherent exploded-view plan for semantic groups in an uploaded GLB. */
function planUploadedExplodedView(
  root: THREE.Group,
  componentMap: Map<string, LoadedComponentMeshInfo>,
) {
  const entries = Array.from(componentMap.values()).filter(
    (info) => !info.componentId.startsWith('upload-raw-')
  );
  if (!entries.length) return;

  root.updateMatrixWorld(true);
  const modelBox = new THREE.Box3().setFromObject(root);
  const modelSize = modelBox.getSize(new THREE.Vector3());
  const modelCenter = modelBox.getCenter(new THREE.Vector3());

  const axisIndex = modelSize.x >= modelSize.y && modelSize.x >= modelSize.z ? 0 : modelSize.y >= modelSize.z ? 1 : 2;
  const dominantAxis = axisIndex === 0 ? new THREE.Vector3(1, 0, 0) : axisIndex === 1 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1);
  const sideAxis = axisIndex === 2 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1);
  const verticalAxis = new THREE.Vector3(0, 1, 0);

  const records = entries.map((info) => {
    const box = new THREE.Box3().setFromObject(info.mesh);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const fromCenter = center.clone().sub(modelCenter);
    const axial = fromCenter.dot(dominantAxis);
    const radial = fromCenter.addScaledVector(dominantAxis, -axial);
    return { info, center, size, projection: center.dot(dominantAxis), radial };
  }).sort((a, b) => a.projection - b.projection);

  const dominantSpan = modelSize.getComponent(axisIndex);
  const averagePartSpan = records.reduce((sum, record) => sum + record.size.getComponent(axisIndex), 0) / Math.max(records.length, 1);
  const axialSpacing = Math.max(dominantSpan * 0.16, averagePartSpan * 0.9, 0.45);
  const radialSpacing = Math.max(dominantSpan * 0.10, 0.3);
  const middleIndex = (records.length - 1) / 2;

  records.forEach((record, index) => {
    const name = `${record.info.displayName} ${record.info.category}`.toLowerCase();
    const isCore = /main body|camera body|body housing|chassis|central housing|main housing/.test(name);
    const isFront = /front|optical|front barrel|front lens|front element/.test(name);
    const isRear = /rear|interface|display|back/.test(name);
    const isRing = /ring|zoom|focus|adjustment/.test(name);
    const isMount = /mount|rear barrel/.test(name);
    const isGrip = /grip|handgrip|handle/.test(name);
    const isTop = /top|control|dial|button|viewfinder|prism/.test(name);

    let axialOffset = (index - middleIndex) * axialSpacing;
    if (isCore) axialOffset *= 0.18;
    if (isFront) axialOffset = Math.sign(axialOffset || -1) * Math.max(Math.abs(axialOffset), axialSpacing * 1.5);
    if (isRear) axialOffset = Math.sign(axialOffset || 1) * Math.max(Math.abs(axialOffset), axialSpacing * 0.75);
    if (isRing) axialOffset *= 1.18;
    if (isMount) axialOffset *= 0.82;

    const vector = dominantAxis.clone().multiplyScalar(axialOffset);
    if (record.radial.lengthSq() > 1e-6 && !isCore) vector.add(record.radial.normalize().multiplyScalar(radialSpacing * 0.55));
    if (isGrip) {
      const sideSign = Math.sign(record.center.dot(sideAxis) - modelCenter.dot(sideAxis)) || 1;
      vector.addScaledVector(sideAxis, sideSign * radialSpacing * 1.4);
      vector.addScaledVector(verticalAxis, -radialSpacing * 0.25);
    }
    if (isTop) vector.addScaledVector(verticalAxis, radialSpacing * 1.5);
    if (/bottom|base|plate|foot/.test(name)) vector.addScaledVector(verticalAxis, -radialSpacing * 0.85);

    // Keep only a restrained AI-vector influence; actual geometry drives the view.
    const aiBias = record.info.explodeVector.clone();
    if (aiBias.lengthSq() > 1e-6) vector.add(aiBias.normalize().multiplyScalar(radialSpacing * 0.18));
    record.info.explodeVector.copy(vector);

    // Major groups appear first; secondary assemblies are progressively revealed.
    const baseStart = isCore ? 0 : isFront || isRear ? 0.18 : isTop || isGrip ? 0.32 : 0.12;
    const stagger = records.length > 1 ? index / (records.length - 1) : 0;
    record.info.explodeStart = Math.min(0.58, baseStart + stagger * 0.22);
    record.info.explodeEnd = Math.min(1, record.info.explodeStart + 0.62);
    if (!isCore && index > 0 && (record.info.revealThreshold === undefined || record.info.revealThreshold === 0.0)) {
      record.info.revealThreshold = Math.max(0.18, record.info.explodeStart);
      record.info.assemblyDepth = isFront || isRear ? 1 : 2;
    }
  });
}

export async function loadUploaded3DModel(
  url: string,
  objectData: ObjectBreakdownData,
  viewMode: ViewMode3D
): Promise<LoadedObjectResult> {
  const rootGroup = await loadGLTFGroup(url);
  rootGroup.updateMatrixWorld(true);
  const componentMap = new Map<string, LoadedComponentMeshInfo>();
  const meshes: THREE.Mesh[] = [];
  rootGroup.traverse((child) => { if ((child as THREE.Mesh).isMesh) meshes.push(child as THREE.Mesh); });
  const meshById = new Map<string, THREE.Mesh>();
  meshes.forEach((mesh, index) => meshById.set(uploadedMeshId(index), mesh));

  const mappedMeshIds = new Set<string>();
  const components = objectData.rootComponents.filter((node) => node.sourceMeshIds?.length || node.sourceMeshName || node.sourceMeshNames?.length);
  components.forEach((component, componentIndex) => {
    let componentMeshes = (component.sourceMeshIds || []).map((id) => meshById.get(id)).filter((mesh): mesh is THREE.Mesh => Boolean(mesh));
    if (!componentMeshes.length) {
      const names = new Set([...(component.sourceMeshNames || []), ...(component.sourceMeshName ? [component.sourceMeshName] : [])]);
      componentMeshes = meshes.filter((mesh) => names.has(mesh.name));
    }
    if (!componentMeshes.length) return;
    componentMeshes.forEach((mesh) => {
      const index = meshes.indexOf(mesh);
      mappedMeshIds.add(uploadedMeshId(index));
      prepareUploadedMeshMaterials(mesh, component.name, index);
    });
    registerUploadedGroup(rootGroup, component, componentMeshes, componentIndex, components.length, componentMap);
  });

  meshes.forEach((mesh, index) => {
    const meshId = uploadedMeshId(index);
    if (mappedMeshIds.has(meshId)) return;
    const id = `upload-raw-${meshId}`;
    const displayName = isMeaningfulComponentName(mesh.name) ? mesh.name : `Auxiliary Subsystem ${index + 1}`;
    prepareUploadedMeshMaterials(mesh, displayName, index);
    const rawThreshold = Math.min(0.75, 0.25 + (index / Math.max(meshes.length, 1)) * 0.50);
    registerMesh(
      rootGroup,
      mesh,
      {
        componentId: id,
        displayName,
        category: 'Auxiliary Mechanical Assembly',
        explodeVector: [0, 1, 0],
        color: '#94a3b8',
        revealThreshold: rawThreshold,
        assemblyDepth: 2,
      },
      componentMap,
      componentMap.size,
      meshes.length
    );
  });

  // Plan one physical motion per AI component, not one motion per raw mesh.
  planUploadedExplodedView(rootGroup, componentMap);

  rootGroup.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(rootGroup);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  rootGroup.position.sub(center);
  const maxDimension = Math.max(size.x, size.y, size.z, 1);
  const targetDimension = 4.8;
  rootGroup.scale.setScalar(targetDimension / maxDimension);
  componentMap.forEach((info) => { info.basePosition.copy(info.mesh.position); info.baseRotation.copy(info.mesh.rotation); info.baseScale.copy(info.mesh.scale); });
  applyViewModeToModel(componentMap, viewMode);
  return {
    rootGroup,
    componentMap,
    maxDimension: targetDimension,
    cameraDistance: targetDimension * 1.75,
    animations: gltfAnimationsCache.get(url) || [],
  };
}

function normalizeMeshName(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function getSemanticMeshName(mesh: THREE.Mesh): string {
  if (!/^Object_\d+$/i.test(mesh.name)) return mesh.name;
  let current: THREE.Object3D | null = mesh.parent;
  while (current) {
    if (current.name && !/^Object_\d+$/i.test(current.name)) return current.name;
    current = current.parent;
  }
  return mesh.name;
}

function findMeshMapping(config: ModelAssetConfig, meshName: string, originalMeshName?: string): ModelMeshMapping | undefined {
  const mappings: Array<[string, ModelMeshMapping]> = Object.keys(config.meshMappings || {}).map((key) => [key, config.meshMappings![key]]);
  const normalizedMesh = normalizeMeshName(meshName);
  const normalizedOrig = originalMeshName ? normalizeMeshName(originalMeshName) : '';

  // 1. Match in sourceMeshNames (exact OR normalized to handle Three.js dot removal)
  const aliased = mappings.find(([, mapping]) =>
    mapping.sourceMeshNames?.some(
      (sn) => {
        const normSn = normalizeMeshName(sn);
        return sn === meshName ||
          sn === originalMeshName ||
          normSn === normalizedMesh ||
          (normalizedOrig && normSn === normalizedOrig);
      }
    )
  );
  if (aliased) return aliased[1];

  // 2. Exact key match
  const exact = mappings.find(([key]) => key === meshName || (originalMeshName && key === originalMeshName));
  if (exact) return exact[1];

  // 3. Normalized key match
  const normalizedMatch = mappings.find(([key]) => {
    const normKey = normalizeMeshName(key);
    return normKey === normalizedMesh || (normalizedOrig && normKey === normalizedOrig);
  });
  if (normalizedMatch) return normalizedMatch[1];

  // 4. Token overlap
  const tokens: string[] = normalizedMesh.match(/[a-z]+|\d+/g) || [];
  let best: { score: number; mapping: ModelMeshMapping } | null = null;
  for (const [key, mapping] of mappings) {
    const keyTokens: string[] = normalizeMeshName(key).match(/[a-z]+|\d+/g) || [];
    const overlap = tokens.filter((t) => keyTokens.includes(t)).length;
    const score = overlap / Math.max(tokens.length, keyTokens.length, 1);
    if (score >= 0.55 && (!best || score > best.score)) best = { score, mapping };
  }
  return best?.mapping;
}

function processGLTFMeshes(
  root: THREE.Group,
  config: ModelAssetConfig,
  componentMap: Map<string, LoadedComponentMeshInfo>,
) {
  const meshes: THREE.Mesh[] = [];
  const artifactMeshes: THREE.Mesh[] = [];
  root.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const m = child as THREE.Mesh;
      // Strip giant baked backdrop floor planes (e.g. Sketchfab Plane001__0 209×289) before bounding-box normalization
      if (config.objectId === 'mri-machine' && /^plane\d+/i.test(m.name)) {
        artifactMeshes.push(m);
      } else {
        meshes.push(m);
      }
    }
  });

  artifactMeshes.forEach((m) => {
    m.removeFromParent();
    m.geometry?.dispose();
  });

  meshes.forEach((mesh, index) => {
    const originalName = mesh.name;
    const semanticName = getSemanticMeshName(mesh);
    mesh.name = semanticName;

    registerMesh(
      root,
      mesh,
      findMeshMapping(config, semanticName, originalName),
      componentMap,
      index,
      meshes.length,
      config.objectId,
    );
    mesh.userData.sourceMeshName = originalName;
  });
}

/**
 * The pen asset is a beautiful exterior model but contains only three render meshes.
 * Add a small set of clearly-labeled engineering internals as a supplemental cutaway
 * so the application's core "see what's inside" purpose remains useful.
 *
 * These are intentionally treated as supplemental engineering visualization parts,
 * not as geometry claimed to be present in the source GLB.
 */
function addPenEngineeringInternals(
  objectData: ObjectBreakdownData,
  rootGroup: THREE.Group,
  componentMap: Map<string, LoadedComponentMeshInfo>,
  viewMode: ViewMode3D,
) {
  if (objectData.id !== 'ballpoint-pen') return;

  const definitions: Array<{
    id: string;
    name: string;
    category: string;
    meshKey: string;
    color: string;
    position: [number, number, number];
    scale: number;
    explodeVector: [number, number, number];
    start: number;
    end: number;
    revealThreshold: number;
    assemblyDepth: number;
  }> = [
    {
      id: 'supplemental-ink-cartridge',
      name: 'Ink Cartridge / Reservoir',
      category: 'Fluidics',
      meshKey: 'pen-cartridge',
      color: '#64748b',
      position: [0, 0.1, 0],
      scale: 0.82,
      explodeVector: [0, -0.6, 0],
      start: 0.18,
      end: 0.72,
      revealThreshold: 0.35,
      assemblyDepth: 2,
    },
    {
      id: 'supplemental-return-spring',
      name: 'Compression Return Spring',
      category: 'Kinematics',
      meshKey: 'pen-spring',
      color: '#d4d4d8',
      position: [0, -1.35, 0],
      scale: 0.8,
      explodeVector: [0, -1.5, 0],
      start: 0.3,
      end: 0.82,
      revealThreshold: 0.50,
      assemblyDepth: 2,
    },
    {
      id: 'supplemental-click-cam',
      name: 'Rotary Click Cam',
      category: 'Kinematics',
      meshKey: 'pen-cam',
      color: '#f59e0b',
      position: [0, 1.25, 0],
      scale: 0.65,
      explodeVector: [0, 1.8, 0],
      start: 0.42,
      end: 0.9,
      revealThreshold: 0.60,
      assemblyDepth: 2,
    },
    {
      id: 'supplemental-writing-tip',
      name: 'Precision Writing Tip',
      category: 'Fluidics',
      meshKey: 'pen-tip',
      color: '#b45309',
      position: [0, -2.15, 0],
      scale: 0.9,
      explodeVector: [0, -2.8, 0],
      start: 0.28,
      end: 0.78,
      revealThreshold: 0.70,
      assemblyDepth: 3,
    },
    {
      id: 'supplemental-tungsten-ball',
      name: 'Tungsten Carbide Ball',
      category: 'Tribology',
      meshKey: 'pen-ball',
      color: '#a1a1aa',
      position: [0, -2.55, 0],
      scale: 0.95,
      explodeVector: [0, -3.4, 0],
      start: 0.32,
      end: 0.96,
      revealThreshold: 0.75,
      assemblyDepth: 3,
    },
  ];

  definitions.forEach((def) => {
    const node = {
      id: def.id,
      name: def.name,
      cadId: `SUP-${def.id}`,
      category: def.category,
      meshKey: def.meshKey,
      explodeVector: def.explodeVector,
      defaultColor: def.color,
      material: {
        name: def.name,
        grade: 'Engineering visualization',
        type: 'Metal' as const,
        density: 'Model-dependent',
      },
      function: 'Supplemental engineering visualization component.',
      manufacturing: {
        process: 'Reference visualization',
        machinery: 'N/A',
        tolerance: 'Model-dependent',
        defectRisks: [],
      },
      dimensions: { formatted: 'Model-dependent' },
      mechanicalRole: { motion: 'Assembly-dependent' },
      connectedTo: [],
      failureModes: [],
      engineeringReason: 'Supplemental visualization because the supplied exterior GLB does not contain this internal mesh as a separate node.',
      dataConfidence: 'Model-dependent' as const,
      revealThreshold: def.revealThreshold,
      assemblyDepth: def.assemblyDepth,
    } satisfies ComponentNode;

    const group = createComponentMesh(node, objectData.id, viewMode, false, false);
    group.position.set(...def.position);
    group.scale.setScalar(def.scale);
    // The supplied pen is oriented along X; the procedural internals are authored along Y.
    // The pen asset itself is rotated into its upright presentation at the root.
    // Keep supplemental internals in their native Y-axis orientation so they remain
    // coaxial with the pen instead of creating a rod through the barrel.
    group.name = def.id;
    group.userData.componentId = def.id;
    group.userData.supplemental = true;
    group.visible = false;
    rootGroup.add(group);

    const originalMaterials = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    const childMeshes: THREE.Mesh[] = [];
    group.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.userData.componentId = def.id;
        childMeshes.push(mesh);
        const material = mesh.material as THREE.Material | THREE.Material[];
        originalMaterials.set(
          mesh,
          Array.isArray(material)
            ? material.map((m) => m.clone())
            : material.clone()
        );
      }
    });

    componentMap.set(def.id, {
      mesh: group,
      componentId: def.id,
      displayName: def.name,
      category: def.category,
      basePosition: group.position.clone(),
      baseRotation: group.rotation.clone(),
      baseScale: group.scale.clone(),
      explodeVector: new THREE.Vector3(...def.explodeVector),
      explodedRotation: group.rotation.clone(),
      explodeStart: def.start,
      explodeEnd: def.end,
      revealThreshold: def.revealThreshold,
      assemblyDepth: def.assemblyDepth,
      originalMaterials,
      sourceMeshes: childMeshes,
    });
  });
}

function addKeyboardEngineeringInternals(
  objectData: ObjectBreakdownData,
  rootGroup: THREE.Group,
  componentMap: Map<string, LoadedComponentMeshInfo>,
  viewMode: ViewMode3D,
) {
  if (objectData.id !== 'mechanical-keyboard') return;

  const findNode = (id: string, list: ComponentNode[]): ComponentNode | undefined => {
    for (const item of list) {
      if (item.id === id) return item;
      if (item.children) {
        const found = findNode(id, item.children);
        if (found) return found;
      }
    }
    return undefined;
  };

  const definitions: Array<{
    id: string;
    name: string;
    category: string;
    meshKey: string;
    color: string;
    position: [number, number, number];
    scale: number;
    explodeVector: [number, number, number];
    start: number;
    end: number;
    revealThreshold: number;
    assemblyDepth: number;
  }> = [
    {
      id: 'switch-spring',
      name: '24K Gold-Plated Progressive Helical Spring',
      category: 'Kinematics & Energy Storage',
      meshKey: 'key-spring',
      color: '#fbbf24',
      position: [0, -0.72, 0],
      scale: 1.0,
      explodeVector: [0, 0.85, 0],
      start: 0.18,
      end: 0.70,
      revealThreshold: 0.20,
      assemblyDepth: 1,
    },
    {
      id: 'switch-contact-leaf',
      name: 'Phosphor Bronze Gold-Crosspoint Contact Leaf',
      category: 'Electrical Contacts',
      meshKey: 'key-leaf',
      color: '#d97706',
      position: [0.28, -0.75, 0],
      scale: 1.0,
      explodeVector: [1.8, -0.2, 0],
      start: 0.22,
      end: 0.74,
      revealThreshold: 0.25,
      assemblyDepth: 2,
    },
    {
      id: 'switch-plate',
      name: 'CNC Polycarbonate Flex-Cut Mounting Plate',
      category: 'Structural',
      meshKey: 'key-plate',
      color: '#334155',
      position: [0, -0.70, 0],
      scale: 1.0,
      explodeVector: [0, -1.0, 0],
      start: 0.15,
      end: 0.65,
      revealThreshold: 0.00,
      assemblyDepth: 1,
    },
    {
      id: 'switch-gasket',
      name: 'Rogers Poron XRD Acoustic Gasket Dampeners',
      category: 'Acoustic Damping',
      meshKey: 'key-gasket',
      color: '#18181b',
      position: [0, -0.78, 0],
      scale: 1.0,
      explodeVector: [0, -1.8, 0],
      start: 0.18,
      end: 0.70,
      revealThreshold: 0.00,
      assemblyDepth: 1,
    },
    {
      id: 'pcb-assembly',
      name: '4-Layer FR4 Keyboard PCB Substrate',
      category: 'Electronics',
      meshKey: 'key-pcb',
      color: '#065f46',
      position: [0, -1.36, 0],
      scale: 1.0,
      explodeVector: [0, -2.6, 0],
      start: 0.22,
      end: 0.75,
      revealThreshold: 0.00,
      assemblyDepth: 0,
    },
    {
      id: 'hotswap-socket',
      name: 'Kailh CPG151101S01 Hot-Swap Leaf Socket & Diode',
      category: 'Interconnect',
      meshKey: 'key-socket',
      color: '#1e293b',
      position: [0.35, -1.48, 0.15],
      scale: 1.0,
      explodeVector: [0, -3.2, 0],
      start: 0.25,
      end: 0.80,
      revealThreshold: 0.30,
      assemblyDepth: 2,
    },
    {
      id: 'switch-rgb-led',
      name: 'SMD 3528 Reverse-Mount Per-Key RGB LED',
      category: 'Optoelectronics',
      meshKey: 'key-led',
      color: '#38bdf8',
      position: [0, -1.30, -0.45],
      scale: 1.0,
      explodeVector: [0, -2.9, 0],
      start: 0.24,
      end: 0.78,
      revealThreshold: 0.30,
      assemblyDepth: 2,
    },
  ];

  definitions.forEach((def) => {
    const existingNode = findNode(def.id, objectData.rootComponents);
    const node: ComponentNode = existingNode
      ? { ...existingNode, meshKey: def.meshKey }
      : {
      id: def.id,
      name: def.name,
      cadId: `PART-${def.id.toUpperCase()}`,
      category: def.category,
      meshKey: def.meshKey,
      explodeVector: def.explodeVector,
      defaultColor: def.color,
      material: {
        name: def.name,
        grade: 'Precision Specification',
        type:
          def.meshKey === 'key-spring' || def.meshKey === 'key-leaf' || def.meshKey === 'key-socket'
            ? 'Metal'
            : def.meshKey === 'key-led'
            ? 'Semiconductor'
            : 'Polymer',
        density: 'Standard',
      },
      function: 'Precision mechanical keyboard component.',
      manufacturing: {
        process: 'Industrial manufacturing process',
        machinery: 'Specialized tooling',
        tolerance: '±0.02 mm',
        defectRisks: [],
      },
      dimensions: { formatted: 'CAD standard' },
      mechanicalRole: { motion: 'Axial displacement' },
      connectedTo: [],
      failureModes: [],
      engineeringReason: 'Precision engineering component.',
      dataConfidence: 'Verified',
      revealThreshold: def.revealThreshold,
      assemblyDepth: def.assemblyDepth,
    };

    const group = createComponentMesh(node, objectData.id, viewMode, false, false);
    group.position.set(...def.position);
    group.scale.setScalar(def.scale);
    group.name = def.id;
    group.userData.componentId = def.id;
    rootGroup.add(group);

    const originalMaterials = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    const childMeshes: THREE.Mesh[] = [];
    group.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.userData.componentId = def.id;
        childMeshes.push(mesh);
        const material = mesh.material as THREE.Material | THREE.Material[];
        originalMaterials.set(
          mesh,
          Array.isArray(material) ? material.map((m) => m.clone()) : material.clone()
        );
      }
    });

    componentMap.set(def.id, {
      mesh: group,
      componentId: def.id,
      displayName: def.name,
      category: def.category,
      basePosition: group.position.clone(),
      baseRotation: group.rotation.clone(),
      baseScale: group.scale.clone(),
      explodeVector: new THREE.Vector3(...def.explodeVector),
      explodedRotation: group.rotation.clone(),
      explodeStart: def.start,
      explodeEnd: def.end,
      revealThreshold: def.revealThreshold,
      assemblyDepth: def.assemblyDepth,
      originalMaterials,
      sourceMeshes: childMeshes,
    });
  });
}

function addTurbochargerEngineeringInternals(
  objectData: ObjectBreakdownData,
  rootGroup: THREE.Group,
  componentMap: Map<string, LoadedComponentMeshInfo>,
  _viewMode: ViewMode3D,
) {
  if (objectData.id !== 'car-engine') return;

  // 1. Hide legacy broken/distorted GLTF polygon meshes
  ['turbo-chra-core', 'turbo-heat-shield', 'turbo-impeller-wheel', 'turbo-turbine-wheel'].forEach((id) => {
    const oldInfo = componentMap.get(id);
    if (oldInfo) {
      oldInfo.mesh.visible = false;
      if ((oldInfo.mesh as THREE.Mesh).isMesh) {
        (oldInfo.mesh as THREE.Mesh).geometry = new THREE.BufferGeometry();
      }
    }
  });

  // 2. High-Performance CAD PBR Metallurgy Shaders
  const chraMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2b303a'),
    normalMap: getCastIronNormalMap(),
    normalScale: new THREE.Vector2(0.5, 0.5),
    roughness: 0.42,
    metalness: 0.78,
  });

  const anodizedOilMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#0284c7'),
    roughness: 0.18,
    metalness: 0.92,
    clearcoat: 0.85,
    clearcoatRoughness: 0.10,
  });

  const impellerMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f8fafc'),
    normalMap: getBilletMachinedNormalMap(),
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughness: 0.08,
    metalness: 0.98,
    clearcoat: 0.96,
    clearcoatRoughness: 0.04,
    reflectivity: 1.0,
  });

  const heatShieldMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f59e0b'),
    roughness: 0.18,
    metalness: 0.92,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
  });

  const turbineMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#585e68'),
    map: getTurbineHeatPatinaMap(),
    normalMap: getCastIronNormalMap(),
    normalScale: new THREE.Vector2(0.65, 0.65),
    roughness: 0.30,
    metalness: 0.88,
    clearcoat: 0.60,
    clearcoatRoughness: 0.16,
  });

  // 3. Precision Engineering Procedural Assemblies
  // CHRA: Integrated CNC 6061-T6 aluminum backplate (Ø 4.50) + GGG-40 cast iron body (Ø 4.30)
  // Seamlessly spans Z in [-0.855, +0.465] bridging the compressor and turbine housings flush
  const chraGroup = createPrecisionTurbochargerCHRA(chraMat, anodizedOilMat);
  chraGroup.position.set(0, 3.029, 0.025);
  rootGroup.add(chraGroup);

  // Inconel 625 Heat Shield (Ø 4.20 dished thermal radiation barrier)
  const heatShieldGroup = createPrecisionInconelHeatShield(heatShieldMat);
  heatShieldGroup.position.set(0, 3.029, 0.425);
  rootGroup.add(heatShieldGroup);

  // 12-Blade Billet Compressor Impeller (6 primary + 6 splitters point-milled with 35° backsweep)
  const impellerGroup = createAerodynamicBilletImpeller(1.60, 1.30, impellerMat);
  impellerGroup.position.set(0, 3.029, -1.55);
  rootGroup.add(impellerGroup);

  // 9-Blade Radial-Inflow Inconel 713C Turbine Wheel
  const turbineGroup = createAerodynamicInconelTurbineWheel(1.55, 1.25, turbineMat);
  turbineGroup.position.set(0, 3.029, 1.15);
  rootGroup.add(turbineGroup);

  // 4. Register Clean Groups in componentMap with ordered axial explode vectors
  const registerProceduralComponent = (
    id: string,
    group: THREE.Group,
    displayName: string,
    category: string,
    explodeVector: [number, number, number],
    explodeStart: number,
    explodeEnd: number,
    revealThreshold: number,
    assemblyDepth: number
  ) => {
    group.name = id;
    group.userData.componentId = id;
    const childMeshes: THREE.Mesh[] = [];
    const originalMaterials = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();

    group.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) {
        const m = c as THREE.Mesh;
        m.userData.componentId = id;
        m.castShadow = true;
        m.receiveShadow = true;
        childMeshes.push(m);
        originalMaterials.set(
          m,
          Array.isArray(m.material) ? m.material.map(mat => mat.clone()) : m.material.clone()
        );
      }
    });

    componentMap.set(id, {
      mesh: group,
      componentId: id,
      displayName,
      category,
      basePosition: group.position.clone(),
      baseRotation: group.rotation.clone(),
      baseScale: group.scale.clone(),
      explodeVector: new THREE.Vector3(...explodeVector),
      explodedRotation: group.rotation.clone(),
      explodeStart,
      explodeEnd,
      revealThreshold,
      assemblyDepth,
      originalMaterials,
      sourceMeshes: childMeshes,
    });
  };

  registerProceduralComponent(
    'turbo-chra-core',
    chraGroup,
    'Center Housing Rotating Assembly (CHRA) & Compressor Backplate',
    'Core Rotordynamics & Tribology',
    [0, 0, 0],
    0.20,
    0.70,
    0.00,
    0
  );

  registerProceduralComponent(
    'turbo-heat-shield',
    heatShieldGroup,
    'Inconel 625 Thermal Radiation Barrier & Piston Ring Seal Backplate',
    'Thermal Protection & Barrier',
    [0, 0, 1.2],
    0.22,
    0.72,
    0.48,
    2
  );

  registerProceduralComponent(
    'turbo-impeller-wheel',
    impellerGroup,
    '5-Axis CNC Forged Billet 2618-T6 Compressor Impeller (12 Blades)',
    'Centrifugal Fluid Compression',
    [0, 0, -3.8],
    0.08,
    0.58,
    0.20,
    1
  );

  registerProceduralComponent(
    'turbo-turbine-wheel',
    turbineGroup,
    'Inconel 713C High-Temperature 9-Blade Radial Inflow Turbine Wheel',
    'Enthalpy Extraction & Turbine Dynamics',
    [0, 0, 3.8],
    0.15,
    0.65,
    0.20,
    1
  );
}

/**
 * Populates the hollow internal cavity of the 3.0T MRI gantry with coaxial
 * cryogenic, superconducting, gradient, shimming, and RF birdcage assemblies.
 * Aligned strictly to the MRI bore centerline (0.084, 3.257, 0.20) in raw GLB space
 * so solid housings enclose them at 0% explode and X-Ray / Explode reveal them cleanly.
 */
function addMRIEngineeringInternals(
  objectData: ObjectBreakdownData,
  rootGroup: THREE.Group,
  componentMap: Map<string, LoadedComponentMeshInfo>,
) {
  if (objectData.id !== 'mri-machine') return;

  const boreCenter: [number, number, number] = [0.084, 3.257, 0.20];

  const subsystems: Array<{
    id: string;
    group: THREE.Group;
    displayName: string;
    category: string;
    color: string;
    explodeVector: [number, number, number];
    explodeStart: number;
    explodeEnd: number;
    revealThreshold: number;
    assemblyDepth: number;
  }> = [
    {
      id: 'mri-helium-cryostat',
      group: createMRICryostatVessel(),
      displayName: 'Liquid Helium (4.2K) Vacuum Cryostat & Zero-Boil-Off Cold Head',
      category: 'Cryogenics & Vacuum Vessel',
      color: '#94a3b8',
      explodeVector: [0, 0, -1.80],
      explodeStart: 0.05,
      explodeEnd: 0.65,
      revealThreshold: 0.20,
      assemblyDepth: 1,
    },
    {
      id: 'mri-superconducting-coils',
      group: createMRISuperconductingMagnetCoils(),
      displayName: '3.0T NbTi/Cu Superconducting Primary & Bucking Magnet Coils',
      category: 'Cryogenic Superconductors',
      color: '#d97706',
      explodeVector: [0, 0, -0.05],
      explodeStart: 0.08,
      explodeEnd: 0.69,
      revealThreshold: 0.22,
      assemblyDepth: 1,
    },
    {
      id: 'mri-passive-shims',
      group: createMRIPassiveShimArray(),
      displayName: 'B0 Field Homogeneity Passive & Superconducting Shim Tray Array',
      category: 'Magnetic Field Shimming',
      color: '#64748b',
      explodeVector: [0, 0, 1.55],
      explodeStart: 0.10,
      explodeEnd: 0.72,
      revealThreshold: 0.42,
      assemblyDepth: 2,
    },
    {
      id: 'mri-gradient-coils',
      group: createMRIGradientCoilCylinder(),
      displayName: '3-Axis Epoxied Water-Cooled X/Y/Z Gradient Coil Cylinder',
      category: 'Spatial Field Encoding & Lorentz Mechanics',
      color: '#0f766e',
      explodeVector: [0, 0, 3.15],
      explodeStart: 0.12,
      explodeEnd: 0.74,
      revealThreshold: 0.25,
      assemblyDepth: 1,
    },
    {
      id: 'mri-rf-body-coil',
      group: createMRIBirdcageRFCoil(),
      displayName: '16-Rung Quadrature RF Transmit Body Birdcage Resonator (127.7 MHz)',
      category: 'RF Electrodynamics',
      color: '#f59e0b',
      explodeVector: [0, 0, 4.80],
      explodeStart: 0.14,
      explodeEnd: 0.76,
      revealThreshold: 0.38,
      assemblyDepth: 2,
    },
  ];

  subsystems.forEach((sub) => {
    sub.group.position.set(...boreCenter);
    sub.group.name = sub.id;
    sub.group.userData.componentId = sub.id;
    rootGroup.add(sub.group);

    const childMeshes: THREE.Mesh[] = [];
    const originalMaterials = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    sub.group.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) {
        const m = c as THREE.Mesh;
        m.userData.componentId = sub.id;
        m.castShadow = true;
        m.receiveShadow = true;
        childMeshes.push(m);
        originalMaterials.set(
          m,
          Array.isArray(m.material) ? m.material.map((mat) => mat.clone()) : m.material.clone()
        );
      }
    });

    componentMap.set(sub.id, {
      mesh: sub.group,
      componentId: sub.id,
      displayName: sub.displayName,
      category: sub.category,
      basePosition: sub.group.position.clone(),
      baseRotation: sub.group.rotation.clone(),
      baseScale: sub.group.scale.clone(),
      explodeVector: new THREE.Vector3(...sub.explodeVector),
      explodedRotation: sub.group.rotation.clone(),
      explodeStart: sub.explodeStart,
      explodeEnd: sub.explodeEnd,
      revealThreshold: sub.revealThreshold,
      assemblyDepth: sub.assemblyDepth,
      originalMaterials,
      sourceMeshes: childMeshes,
      color: sub.color,
    });
  });
}

/**
 * Populates the hollow internal V8 core of twin_turbo_v8.glb with
 * CNC-machined rotating, valvetrain, mirror-turbo impeller, fuel-rail, and dry-sump internals
 * emerging strictly along clean coaxial and V-bank gap trajectories between the parted GLB sections.
 */
function addTwinTurboV8Internals(
  objectData: ObjectBreakdownData,
  rootGroup: THREE.Group,
  componentMap: Map<string, LoadedComponentMeshInfo>,
) {
  if (objectData.id !== 'twin-turbo-v8') return;

  // 1. Mount 7 mathematically concentric CNC billet rotor faces inside the exact least-squares
  // fitted circular pulley cups of Front_Serpentine_Drive (zero scan wobble & intact stationary belts!)
  const pulleySpecs = [
    { name: 'CrankDamper',    cx:  0.0005, cy: 0.2319, cz: 0.427, radius: 0.082, spokes: 6, ratio:  1.00, accentHex: '#0284c7', hasTimingTicks: true },
    { name: 'WaterPump',      cx:  0.0086, cy: 0.4461, cz: 0.451, radius: 0.066, spokes: 6, ratio: -1.25, accentHex: '#94a3b8' },
    { name: 'LeftUpperPS',    cx: -0.2459, cy: 0.5615, cz: 0.483, radius: 0.062, spokes: 5, ratio:  1.45, accentHex: '#991b1b' },
    { name: 'LeftLowerIdler', cx: -0.1320, cy: 0.3078, cz: 0.445, radius: 0.043, spokes: 5, ratio: -2.20, accentHex: '#64748b' },
    { name: 'Alternator',     cx:  0.2054, cy: 0.5546, cz: 0.453, radius: 0.040, spokes: 6, ratio:  2.40, accentHex: '#d97706' },
    { name: 'RightMidIdler',  cx:  0.1459, cy: 0.4119, cz: 0.462, radius: 0.041, spokes: 5, ratio: -1.95, accentHex: '#64748b' },
    { name: 'RightLowAcc',    cx:  0.1940, cy: 0.2849, cz: 0.437, radius: 0.072, spokes: 5, ratio:  1.35, accentHex: '#94a3b8' },
  ];
  const serpInfo = componentMap.get('v8-front-serpentine');
  if (serpInfo) {
    pulleySpecs.forEach((ps) => {
      const spinner = createV8PrecisionPulleyFace(ps);
      spinner.position.set(ps.cx, ps.cy, ps.cz);
      spinner.traverse((c) => {
        c.userData.componentId = 'v8-front-serpentine';
        if ((c as THREE.Mesh).isMesh) {
          const m = c as THREE.Mesh;
          m.castShadow = false;
          m.receiveShadow = false;
          serpInfo.originalMaterials.set(
            m,
            Array.isArray(m.material) ? m.material.map((mat) => mat.clone()) : m.material.clone()
          );
        }
      });
      serpInfo.mesh.add(spinner);
    });
  }

  // 2. Attach animated 105mm brass butterfly throttle plate centered strictly inside fitted bore (-0.0005, 0.6513)
  const intakeInfo = componentMap.get('v8-intake-plenum');
  if (intakeInfo) {
    const throttleRig = createV8ThrottleIntakeVisuals();
    throttleRig.position.set(-0.0005, 0.6513, 0.388);
    throttleRig.traverse((c) => {
      c.userData.componentId = 'v8-intake-plenum';
      if ((c as THREE.Mesh).isMesh) {
        const m = c as THREE.Mesh;
        m.castShadow = false;
        m.receiveShadow = false;
        intakeInfo.originalMaterials.set(
          m,
          Array.isArray(m.material) ? m.material.map((mat) => mat.clone()) : m.material.clone()
        );
      }
    });
    intakeInfo.mesh.add(throttleRig);
  }

  // 3. Attach counter-rotating 76mm inducer stars & warm exhaust heat plumes on rear mirror turbo mouths
  (
    [
      ['v8-turbo-housing-left', -1, -0.328],
      ['v8-turbo-housing-right', 1, 0.328],
    ] as const
  ).forEach(([compId, side, cx]) => {
    const housingInfo = componentMap.get(compId);
    if (!housingInfo) return;
    const extVis = createV8ExteriorTurboVisuals(side);
    extVis.position.set(cx, 0.223, -0.478);
    extVis.traverse((c) => {
      c.userData.componentId = compId;
      if ((c as THREE.Mesh).isMesh) {
        const m = c as THREE.Mesh;
        m.castShadow = false;
        m.receiveShadow = false;
        housingInfo.originalMaterials.set(
          m,
          Array.isArray(m.material) ? m.material.map((mat) => mat.clone()) : m.material.clone()
        );
      }
    });
    housingInfo.mesh.add(extVis);
  });

  // Populate Billet_V8_Engine_Block directly centered at true crank axis [0, 0.250, -0.01]
  // with 8x full-diameter Darton sleeves, closed cylinder decks & 5x 6-bolt main saddles.
  const blockInfo = componentMap.get('v8-billet-block');
  if (blockInfo) {
    const blockCore = createV8BlockCoreArchitecture();
    blockCore.position.set(0, 0.250, -0.01);
    blockCore.traverse((c) => {
      c.userData.componentId = 'v8-billet-block';
      if ((c as THREE.Mesh).isMesh) {
        const m = c as THREE.Mesh;
        m.castShadow = false;
        m.receiveShadow = false;
        blockInfo.originalMaterials.set(
          m,
          Array.isArray(m.material) ? m.material.map((mat) => mat.clone()) : m.material.clone()
        );
      }
    });
    blockInfo.mesh.add(blockCore);
  }

  const subsystems: Array<{
    id: string;
    group: THREE.Group;
    displayName: string;
    category: string;
    color: string;
    position: [number, number, number];
    explodeVector: [number, number, number];
    explodeStart: number;
    explodeEnd: number;
    revealThreshold: number;
    assemblyDepth: number;
    supplemental?: boolean;
  }> = [
    {
      id: 'v8-dual-fuel-rails',
      group: createV8DualFuelRails(),
      displayName: '16-Injector CNC Dual-Fuel Rails (91 Oct + E85 Octane-on-Demand)',
      category: 'Dual-Fuel Injection Architecture',
      color: '#ef4444',
      position: [0, 0.475, -0.01],
      explodeVector: [0, 0.36, 0],
      explodeStart: 0.14,
      explodeEnd: 0.68,
      revealThreshold: 0.14,
      assemblyDepth: 1,
    },
    {
      id: 'v8-cylinder-head-left',
      group: createV8CylinderHeadAssembly(-1),
      displayName: 'Left Bank (-45°) CNC Billet 6-Bolt Head, Titanium Valves & MLS Gasket',
      category: 'Cylinder Heads & Valvetrain',
      color: '#e2e8f0',
      position: [-0.163, 0.413, -0.01],
      explodeVector: [-0.24, 0.23, 0],
      explodeStart: 0.12,
      explodeEnd: 0.64,
      revealThreshold: 0.12,
      assemblyDepth: 1,
    },
    {
      id: 'v8-cylinder-head-right',
      group: createV8CylinderHeadAssembly(1),
      displayName: 'Right Bank (+45°) CNC Billet 6-Bolt Head, Titanium Valves & MLS Gasket',
      category: 'Cylinder Heads & Valvetrain',
      color: '#e2e8f0',
      position: [0.163, 0.413, -0.01],
      explodeVector: [0.24, 0.23, 0],
      explodeStart: 0.12,
      explodeEnd: 0.64,
      revealThreshold: 0.12,
      assemblyDepth: 1,
    },
    {
      id: 'v8-solid-roller-camshaft',
      group: createV8Camshaft(),
      displayName: 'Gun-Drilled 8620 Tool-Steel Solid-Roller Camshaft & Lifter Set',
      category: 'Valvetrain Timing & Phasing',
      color: '#94a3b8',
      position: [0, 0.390, -0.01],
      explodeVector: [0, 0.16, 0],
      explodeStart: 0.18,
      explodeEnd: 0.72,
      revealThreshold: 0.20,
      assemblyDepth: 2,
    },
    {
      id: 'v8-timing-gear-set',
      group: createV8TimingChainSet(),
      displayName: 'Billet 9-Keyway Double-Row Timing Chain & Cam/Crank Gear Set',
      category: 'Camshaft-to-Crank Synchronization',
      color: '#94a3b8',
      position: [0, 0.320, 0.205],
      explodeVector: [0, 0, 0.24],
      explodeStart: 0.14,
      explodeEnd: 0.68,
      revealThreshold: 0.14,
      assemblyDepth: 2,
    },
    {
      id: 'v8-forged-pistons-rods',
      group: createV8PistonRodPack(),
      displayName: '8× Forged 2618 Dish Pistons & Titanium/4340 H-Beam Rods',
      category: 'Reciprocating Combustion Assembly',
      color: '#e2e8f0',
      position: [0, 0.250, -0.01],
      explodeVector: [0, -0.24, 0],
      explodeStart: 0.14,
      explodeEnd: 0.68,
      revealThreshold: 0.14,
      assemblyDepth: 1,
    },
    {
      id: 'v8-billet-crankshaft',
      group: createV8Crankshaft(),
      displayName: 'Bryant 4340 Billet Counterweighted Cross-Plane Crankshaft',
      category: 'Rotating Powertrain & Torque Conversion',
      color: '#cbd5e1',
      position: [0, 0.250, -0.01],
      explodeVector: [0, -0.44, 0],
      explodeStart: 0.16,
      explodeEnd: 0.72,
      revealThreshold: 0.16,
      assemblyDepth: 1,
    },
    {
      id: 'v8-turbo-cartridge-left',
      group: createV8MirrorTurbo(-1),
      displayName: 'Left Mirror 76mm Ceramic CHRA, Billet Wheel & 46mm Wastegate',
      category: 'Turbocharger Rotordynamics',
      color: '#38bdf8',
      position: [-0.340, 0.235, -0.380],
      explodeVector: [-0.64, -0.02, -0.58],
      explodeStart: 0.14,
      explodeEnd: 0.72,
      revealThreshold: 0.14,
      assemblyDepth: 2,
      supplemental: true,
    },
    {
      id: 'v8-turbo-cartridge-right',
      group: createV8MirrorTurbo(1),
      displayName: 'Right Mirror Counter-Rotating 76mm Ceramic CHRA & 46mm Wastegate',
      category: 'Turbocharger Rotordynamics',
      color: '#38bdf8',
      position: [0.340, 0.235, -0.380],
      explodeVector: [0.64, -0.02, -0.58],
      explodeStart: 0.14,
      explodeEnd: 0.72,
      revealThreshold: 0.14,
      assemblyDepth: 2,
      supplemental: true,
    },
    {
      id: 'v8-dry-sump-drive',
      group: createV8DrySumpDrive(),
      displayName: '5-Stage Billet Dry-Sump Scavenge Pump & HTD Cogged Drive',
      category: 'Dry-Sump Pump Kinematics',
      color: '#f59e0b',
      position: [0, 0.250, 0.165],
      explodeVector: [0, 0, 0.40],
      explodeStart: 0.16,
      explodeEnd: 0.72,
      revealThreshold: 0.18,
      assemblyDepth: 2,
    },
    {
      id: 'v8-crank-damper-pulley',
      group: createV8DamperPulley(),
      displayName: 'ATI Super Damper Harmonic Balancer & 8-Rib Pulley Hub',
      category: 'Torsional Damping & Snout Drive',
      color: '#0ea5e9',
      position: [0, 0.250, 0.230],
      explodeVector: [0, 0, 0.86],
      explodeStart: 0.12,
      explodeEnd: 0.68,
      revealThreshold: 0.12,
      assemblyDepth: 1,
    },
    {
      id: 'v8-flywheel-clutch',
      group: createV8FlywheelClutch(),
      displayName: 'SFI 29.1 Billet Chromoly Flywheel & Twin Carbon Clutch',
      category: 'Driveline Torque Coupling',
      color: '#dc2626',
      position: [0, 0.250, -0.320],
      explodeVector: [0, 0, -0.82],
      explodeStart: 0.14,
      explodeEnd: 0.70,
      revealThreshold: 0.14,
      assemblyDepth: 1,
      supplemental: true,
    },
  ];

  subsystems.forEach((sub) => {
    sub.group.position.set(...sub.position);
    sub.group.name = sub.id;
    sub.group.userData.componentId = sub.id;
    if (sub.supplemental) {
      sub.group.userData.supplemental = true;
    }
    rootGroup.add(sub.group);

    const childMeshes: THREE.Mesh[] = [];
    const originalMaterials = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    sub.group.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) {
        const m = c as THREE.Mesh;
        m.userData.componentId = sub.id;
        m.castShadow = false;
        m.receiveShadow = false;
        childMeshes.push(m);
        originalMaterials.set(
          m,
          Array.isArray(m.material) ? m.material.map((mat) => mat.clone()) : m.material.clone()
        );
      }
    });

    componentMap.set(sub.id, {
      mesh: sub.group,
      componentId: sub.id,
      displayName: sub.displayName,
      category: sub.category,
      basePosition: sub.group.position.clone(),
      baseRotation: sub.group.rotation.clone(),
      baseScale: sub.group.scale.clone(),
      explodeVector: new THREE.Vector3(...sub.explodeVector),
      explodedRotation: sub.group.rotation.clone(),
      explodeStart: sub.explodeStart,
      explodeEnd: sub.explodeEnd,
      revealThreshold: sub.revealThreshold,
      assemblyDepth: sub.assemblyDepth,
      originalMaterials,
      sourceMeshes: childMeshes,
      color: sub.color,
    });
  });
}

function buildProceduralFallback(
  objectData: ObjectBreakdownData,
  viewMode: ViewMode3D,
  rootGroup: THREE.Group,
  componentMap: Map<string, LoadedComponentMeshInfo>
) {
  const getAllNodes = (nodes: ComponentNode[]): ComponentNode[] => {
    const list: ComponentNode[] = [];
    const traverse = (nodeList: ComponentNode[]) => {
      nodeList.forEach((n) => {
        list.push(n);
        if (n.children) traverse(n.children);
      });
    };
    traverse(nodes);
    return list;
  };

  const allNodes = getAllNodes(objectData.rootComponents);

  allNodes.forEach((node, index) => {
    const group = createComponentMesh(node, objectData.id, viewMode, false, false);
    const basePos = new THREE.Vector3(0, (index - allNodes.length / 2) * 0.12, 0);
    const explodeVec = new THREE.Vector3(...node.explodeVector);

    group.position.copy(basePos);
    group.name = node.id;
    group.userData.componentId = node.id;
    rootGroup.add(group);

    const originalMats = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    const childMeshes: THREE.Mesh[] = [];
    group.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) {
        const mesh = c as THREE.Mesh;
        mesh.userData.componentId = node.id;
        childMeshes.push(mesh);
        const material = mesh.material as THREE.Material | THREE.Material[];
        originalMats.set(
          mesh,
          Array.isArray(material)
            ? material.map((m) => m.clone())
            : material.clone()
        );
      }
    });

    componentMap.set(node.id, {
      mesh: group,
      componentId: node.id,
      displayName: node.name,
      category: node.category,
      basePosition: basePos.clone(),
      baseRotation: group.rotation.clone(),
      baseScale: group.scale.clone(),
      explodeVector: explodeVec,
      explodedRotation: group.rotation.clone(),
      explodeStart: Math.min(0.55, index * (0.48 / Math.max(allNodes.length - 1, 1))),
      explodeEnd: Math.min(1, index * (0.48 / Math.max(allNodes.length - 1, 1)) + 0.52),
      revealThreshold: node.revealThreshold,
      assemblyDepth: node.assemblyDepth,
      originalMaterials: originalMats,
      sourceMeshes: childMeshes,
    });
  });
}

export async function load3DModelForObject(
  objectData: ObjectBreakdownData,
  viewMode: ViewMode3D
): Promise<LoadedObjectResult> {
  const config = MODEL_ASSETS[objectData.id];
  const rootGroup = new THREE.Group();
  rootGroup.name = `root-${objectData.id}`;
  const componentMap = new Map<string, LoadedComponentMeshInfo>();

  if (config?.type === 'gltf-composite' && config.subModels) {
    for (const sub of config.subModels) {
      try {
        const subScene = await loadGLTFGroup(sub.modelPath);
        subScene.name = sub.id;

        // Container group encapsulates local rotations and provides clean horizontal centering
        const subContainer = new THREE.Group();
        subContainer.name = `${sub.id}-container`;
        subContainer.add(subScene);

        // Apply initial rotation to the subScene first
        if (sub.initialRotation) {
          subScene.rotation.set(...sub.initialRotation);
        }
        subContainer.updateMatrixWorld(true);

        // Center subScene horizontally inside subContainer so (0, y, 0) is the coaxial center
        const subBox = new THREE.Box3().setFromObject(subScene);
        const subCenter = subBox.getCenter(new THREE.Vector3());
        subScene.position.x -= subCenter.x;
        subScene.position.z -= subCenter.z;
        subContainer.updateMatrixWorld(true);

        // Scale and position the subContainer in rootGroup space
        subContainer.scale.setScalar(sub.initialScale);
        subContainer.position.set(...sub.initialOffset);
        subContainer.updateMatrixWorld(true);

        rootGroup.add(subContainer);
      } catch (e) {
        console.warn(`Could not load sub-model ${sub.modelPath}:`, e);
      }
    }

    processGLTFMeshes(rootGroup, config, componentMap);
    if (objectData.id === 'mechanical-keyboard') {
      addKeyboardEngineeringInternals(objectData, rootGroup, componentMap, viewMode);
    }
  } else if (config?.type === 'gltf' && config.modelPath) {
    try {
      const gltfScene = await loadGLTFGroup(config.modelPath);
      if (config.initialRotation) gltfScene.rotation.set(...config.initialRotation);
      if (config.initialOffset) gltfScene.position.set(...config.initialOffset);
      rootGroup.add(gltfScene);

      // The pen's supplemental internals are positioned in the same normalized
      // root space as the real exterior asset.
      processGLTFMeshes(rootGroup, config, componentMap);
      addPenEngineeringInternals(objectData, rootGroup, componentMap, viewMode);
      addTurbochargerEngineeringInternals(objectData, rootGroup, componentMap, viewMode);
      addMRIEngineeringInternals(objectData, rootGroup, componentMap);
      addTwinTurboV8Internals(objectData, rootGroup, componentMap);
    } catch (e) {
      console.warn(`Could not load GLTF model for ${objectData.id}, using procedural fallback`, e);
      buildProceduralFallback(objectData, viewMode, rootGroup, componentMap);
    }
  } else {
    buildProceduralFallback(objectData, viewMode, rootGroup, componentMap);
  }

  rootGroup.updateMatrixWorld(true);

  const bbox = new THREE.Box3().setFromObject(rootGroup);
  const size = new THREE.Vector3();
  bbox.getSize(size);
  const center = new THREE.Vector3();
  bbox.getCenter(center);

  // Center all child meshes/groups inside rootGroup so (0,0,0) is the true geometric center
  rootGroup.children.forEach((child) => {
    child.position.sub(center);
    if (child.userData) {
      child.userData.basePosition = child.position.clone();
    }
  });
  rootGroup.position.set(0, 0, 0);

  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const targetDim = config?.targetMaxDimension || 4.5;
  const normalizationScale = targetDim / maxDim;
  rootGroup.scale.setScalar(normalizationScale);

  rootGroup.updateWorldMatrix(true, true);

  // All GLTF meshes were detached to root before normalization, so local transforms
  // remain stable and can be interpolated directly.
  componentMap.forEach((info) => {
    info.basePosition.copy(info.mesh.position);
    info.baseRotation.copy(info.mesh.rotation);
    info.baseScale.copy(info.mesh.scale);
    info.explodedRotation.copy(info.mesh.rotation);
    info.mesh.position.copy(info.basePosition);
    info.mesh.rotation.copy(info.baseRotation);
    info.mesh.userData.componentId = info.componentId;
    if (info.sourceMeshes) {
      info.sourceMeshes.forEach((m) => {
        m.userData.componentId = info.componentId;
        if (!m.userData) m.userData = {};
        if (!m.userData.basePosition) m.userData.basePosition = new THREE.Vector3();
        if (!m.userData.baseRotation) m.userData.baseRotation = new THREE.Euler();
        if (!m.userData.baseScale) m.userData.baseScale = new THREE.Vector3(1, 1, 1);
        m.userData.basePosition.copy(m.position);
        m.userData.baseRotation.copy(m.rotation);
        m.userData.baseScale.copy(m.scale);
      });
    }
  });

  return {
    rootGroup,
    componentMap,
    maxDimension: targetDim,
    cameraDistance: config?.defaultCameraDistance || targetDim * 1.5,
  };
}

/**
 * Applies view mode shaders (Solid, X-Ray, Wireframe, FEA Stress, Thermal)
 * with real physical calibration across materials, thermodynamic heat zones, and FEA Von Mises stress.
 */
export function applyViewModeToModel(
  componentMap: Map<string, LoadedComponentMeshInfo>,
  viewMode: ViewMode3D,
  theme: 'light' | 'dark' = 'dark',
  selectedComponentId: string | null = null,
  objectId = ''
) {
  componentMap.forEach((info) => {
    const isSelected = selectedComponentId === info.componentId;
    info.mesh.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const originalMat = info.originalMaterials.get(mesh);

        if (viewMode === 'solid') {
          // Restore original photorealistic PBR material
          if (originalMat) {
            mesh.material = Array.isArray(originalMat) ? originalMat.map(m => m.clone()) : originalMat.clone();
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => {
              if ((m as THREE.MeshStandardMaterial).emissive && !isSelected) {
                (m as THREE.MeshStandardMaterial).emissive.set('#000000');
                (m as THREE.MeshStandardMaterial).emissiveIntensity = 0.0;
              }
            });
          }
        } else if (viewMode === 'wireframe') {
          mesh.material = getCADWireframeMaterial(theme, isSelected);
        } else if (viewMode === 'xray') {
          mesh.material = getRadiographicXRayMaterial(
            { id: info.componentId, defaultColor: info.color },
            isSelected
          );
        } else if (viewMode === 'stress') {
          mesh.material = getFEAStressMaterial(info.componentId, info.category, '', isSelected);
        } else if (viewMode === 'thermal') {
          mesh.material = getFLIRThermalMaterial(info.componentId, objectId, isSelected);
        }
      }
    });
  });
}
