import { ObjectBreakdownData } from '../../types/objectData';

export const mriMachineData: ObjectBreakdownData = {
  id: 'mri-machine',
  name: '3.0T Superconducting MRI Scanner',
  category: 'Medical Imaging & Cryogenic Physics',
  subtitle: '70cm Wide-Bore 3.0 Tesla Cryogen-Conserving Magnetic Resonance Imaging System',
  heroTagline: 'Persistent niobium-titanium supercurrents at 4.2 K, Lorentz gradient pulses, and 127.7 MHz nuclear spin resonance.',
  thumbnail: 'mri',
  complexityScore: {
    overall: 9.8,
    mechanical: 9.2,
    electrical: 9.9,
    material: 9.7,
    manufacturing: 9.8,
    assembly: 9.7,
  },
  stats: {
    componentCount: 19,
    materialCount: 7,
    manufacturingStages: 24,
    movingParts: 28,
    approxCostUsd: '$1.4M - $2.8M',
    productionVolume: '3,500 - 4,800 units/year',
  },
  summary:
    'A clinical 3.0 Tesla superconducting Magnetic Resonance Imaging (MRI) scanner is an extraordinary fusion of closed-loop liquid-helium cryogenics, zero-resistance superconducting electromagnetism, kilowatt-class resistive spatial encoding, and ultra-low-noise RF quantum spin detection. Operating permanently in persistent-current mode at 4.2 Kelvin (-268.95°C), six superconducting NbTi coils generate a 3.0 T static magnetic field uniform to less than 0.5 parts-per-million across a 45 cm imaging volume—60,000 times stronger than Earth’s geomagnetic field—without a single ferromagnetic structural fastener near the bore.',
  engineeringDisciplines: [
    'Cryogenic Superconductivity & Persistent Magnetics (4.2 K LHe Dewar)',
    'Quantum Nuclear Magnetic Resonance & Larmor Precession (127.7 MHz)',
    'High-Power Electromechanical Gradient Switching & Lorentz Acoustic Damping',
    'Ultra-Low-Noise Phased-Array RF Electrodynamics & Preamplification',
  ],
  rootComponents: [
    {
      id: 'mri-gantry-housing',
      name: 'Acoustic Gantry Shroud & Carbon-Fiberglass Enclosure',
      cadId: 'MRI-01',
      category: 'Structural & Acoustic Housing',
      meshKey: 'Cylinder039_08_-_Default_0',
      explodeVector: [0, 0, -4.45],
      defaultColor: '#f1f5f9',
      material: {
        name: 'Glass-Fiber Reinforced Polymer (GFRP) with Mass-Loaded Acoustic Barrier',
        grade: 'E-Glass Epoxy Composite + 25 kg/m² Barium-Loaded Elastomer Liner',
        type: 'Composite',
        density: '1.85 g/cm³',
        tensileStrength: '420 MPa',
        elasticModulus: '24 GPa',
        thermalConductivity: '0.32 W/(m·K)',
      },
      function:
        'Encapsulates the cryogenic superconducting vacuum vessel while attenuating 115–125 dB(A) Lorentz gradient acoustic hammering through multi-layer constrained acoustic damping, flared bore entry styling, and non-magnetic airflow ductwork.',
      manufacturing: {
        process: 'Vacuum-Assisted Resin Transfer Molding (VARTM), 5-Axis CNC Edge Trimming, and Medical-Grade Polyurethane Topcoat',
        machinery: 'Multi-Axis Composite CNC Router + Heated Vacuum Infusion Tooling',
        tolerance: 'Panel flushness step: ±0.80 mm / Surface contour ±1.2 mm',
        defectRisks: ['Eddy-current metallic fastener hot spots if non-austenitic hardware is substituted', 'Resin voiding reducing acoustic transmission loss'],
        cycleTime: '6.5 hours per shell half-set',
      },
      dimensions: {
        length: '1,750 mm Axial Depth',
        diameter: '2,250 mm Width × 2,480 mm Height',
        thickness: '14 mm Multi-Layer Sandwich Wall',
        weight: '285 kg',
        formatted: '2,250 × 2,480 × 1,750 mm Flared Clinical Gantry Envelope',
      },
      mechanicalRole: {
        forces: 'Supports 120 dB peak acoustic pressure waves and routes 320 L/min bore cooling air',
        motion: 'Stationary external non-ferromagnetic cosmetic & acoustic cladding',
      },
      connectedTo: ['mri-bore-liner', 'mri-helium-cryostat', 'mri-console-left', 'mri-console-right'],
      failureModes: [
        {
          mode: 'Acoustic damping bond delamination / panel rattle',
          cause: 'Cyclic gradient vibration resonance near 800–1,400 Hz structural modes',
          mitigation: 'Elastomeric viscoelastic shear decoupling mounts rated for 10⁹ vibration cycles',
          severity: 'Medium',
        },
      ],
      engineeringReason:
        'Entirely dielectric composite shells eliminate eddy-current distortion of pulsed magnetic gradient fields and prevent dangerous ferromagnetic projectile attraction forces in the 3.0 T fringe field.',
      dataConfidence: 'Verified',
      children: [
        {
          id: 'mri-bore-liner',
          name: '70cm Wide-Bore Patient Tunnel Liner & Flared Magnet Funnel',
          cadId: 'MRI-01A',
          category: 'Patient Interface & RF Shielding',
          meshKey: 'Cylinder039_02_-_Default_0',
          explodeVector: [0, 0, 8.10],
          defaultColor: '#e2e8f0',
          material: {
            name: 'Flared Fiberglass-Epoxy Bore Tube with Slotted RF Screen',
            grade: 'FR4/GFRP Structural Cylinder + Etched Cu Mesh Faraday Barrier',
            type: 'Composite',
            density: '1.78 g/cm³',
            tensileStrength: '360 MPa',
          },
          function:
            'Forms the sterile Ø 700 mm wide patient tunnel inside the RF body coil, electrically isolating high-voltage gradient traces and RF high-power resonators from patient contact while guiding warm laminar bore ventilation.',
          manufacturing: {
            process: 'Filament-Wound Mandrel Cure with Integral Bore Light Guides & Cleanroom Sealant',
            machinery: '3-Axis CNC Filament Winder + Inner Bore Cylindrical Honing Mandrel',
            tolerance: 'Bore cylindricity ±0.40 mm over 1,600 mm length',
            defectRisks: ['Dielectric breakdown under humid wipe-down', 'Resonant eddy loop in continuous conductive foil'],
          },
          dimensions: {
            diameter: 'Ø 700 mm Clear Patient Aperture',
            thickness: '6.5 mm',
            weight: '68 kg',
            formatted: 'Ø 700 mm Inner Bore × 1,680 mm Flared Funnel Tube',
          },
          mechanicalRole: {
            forces: 'Dielectric isolation barrier rated > 15 kV peak transient RF/gradient breakdown voltage',
            motion: 'Fixed concentric inner bore sleeve',
          },
          connectedTo: ['mri-gantry-housing', 'mri-rf-body-coil'],
          failureModes: [
            {
              mode: 'Fluid ingress or micro-arcing at slotted RF screen gap',
              cause: 'Contrast agent or cleaning fluid penetrating unsealed patient bore seams',
              mitigation: 'Continuous silicone gasketed cleanroom seam sealing tested to IEC 60601-1 creepage distances',
              severity: 'High',
            },
          ],
          engineeringReason:
            'A 700 mm wide-bore aperture dramatically expands clinical throughput for bariatric and claustrophobic patients while squeezing gradient and RF coil clearances to millimeters.',
          dataConfidence: 'Verified',
        },
        {
          id: 'mri-console-left',
          name: 'Left Bore Operator Console & Optical Laser Alignment Controls',
          cadId: 'MRI-01B',
          category: 'Human-Machine Interface',
          meshKey: 'Box004_08_-_Default_0',
          explodeVector: [-0.90, 0.15, -3.55],
          defaultColor: '#38bdf8',
          material: {
            name: 'Shielded Polycarbonate/ABS with Optical OLED Glass & Non-Magnetic Keys',
            grade: 'UL94-V0 Medical PC/ABS + Fiber-Optic Shielded Membrane',
            type: 'Polymer',
            density: '1.18 g/cm³',
          },
          function:
            'Provides gloved technologist bedside control of Class-2M cross-hair alignment laser diodes, table homing to magnet isocenter (±0.25 mm), intercom audio, and continuous bore ambient ventilation.',
          manufacturing: {
            process: 'Two-Shot Precision Injection Molding + Conformal Copper-Nickel EMI Cage + Optical Fiber Harnessing',
            machinery: ' cleanroom SMT Pick-and-Place + Non-Magnetic EMI Filter Bench',
            tolerance: 'Optical laser alignment pointer orthogonality: ±0.15°',
            defectRisks: ['RF interference leaking through harness into 127.7 MHz receiver chain'],
          },
          dimensions: {
            formatted: '285 × 110 × 65 mm Flush-Mounted Ergonomic Gantry Console',
            weight: '1.4 kg',
          },
          mechanicalRole: {
            motion: 'Momentary silicone tactile switches + fiber-optically isolated SPI bus',
          },
          connectedTo: ['mri-gantry-housing', 'mri-console-right'],
          failureModes: [
            {
              mode: 'RF zipper artifact contamination along imaging band',
              cause: 'Degraded conductive EMI gasket allowing digital clock harmonics into bore',
              mitigation: 'Fiber-optic differential isolation across penetration panel and toroidal chokes on LED lines',
              severity: 'Medium',
            },
          ],
          engineeringReason:
            'Zero ferromagnetic inductors or transformers can reside on front-panel PCBs because the ~0.4 T local fringe field would saturate magnetic cores immediately.',
          dataConfidence: 'Verified',
        },
        {
          id: 'mri-console-right',
          name: 'Right Bore Patient Table Jog & Emergency Magnet Stop Console',
          cadId: 'MRI-01C',
          category: 'Human-Machine Interface & Safety',
          meshKey: 'Box007_08_-_Default_0',
          explodeVector: [0.90, 0.15, -3.55],
          defaultColor: '#0ea5e9',
          material: {
            name: 'Non-Magnetic EMI-Shielded PC/ABS & Sealed Medical Elastomer Keypad',
            grade: 'UL94-V0 Medical Polymer + Brass/Silver-Plated Contacts',
            type: 'Polymer',
            density: '1.18 g/cm³',
          },
          function:
            'Houses fine motorized couch jog/elevation actuators, physiological ECG/respiratory gating status readouts, and fail-safe interlock triggers interrupting high-voltage RF/gradient amplifiers within 5 milliseconds.',
          manufacturing: {
            process: 'Precision Injection Molding, Optical Light-Pipe Diffusers, and Hermetic Key Membrane Sealing',
            machinery: 'High-Precision Multi-Cavity Molder + Automated Laser Etching Station',
            tolerance: 'Tactile switch actuation travel: 1.2 ± 0.15 mm',
            defectRisks: ['Membrane fatigue crack permitting disinfectant fluid entry'],
          },
          dimensions: {
            formatted: '285 × 110 × 65 mm Symmetric Gantry Control Console',
            weight: '1.4 kg',
          },
          mechanicalRole: {
            motion: 'Redundant dual-channel safety relay contacts (hardwired ISO 13849 PLd)',
          },
          connectedTo: ['mri-gantry-housing', 'mri-patient-table'],
          failureModes: [
            {
              mode: 'Uncommanded table jog / stuck key switch',
              cause: 'Contrast spill residue hardening inside elastomeric key skirt',
              mitigation: 'Dual-switch hardware voting circuit + silicone flush bezel membrane',
              severity: 'High',
            },
          ],
          engineeringReason:
            'Symmetric dual-sided controls allow clinical MRI technologists to load IV lines, gating leads, and table locks rapidly from either side of the gantry.',
          dataConfidence: 'Verified',
        },
      ],
    },
    {
      id: 'mri-helium-cryostat',
      name: 'Liquid Helium (4.2K) Vacuum Cryostat & Zero-Boil-Off Cold Head',
      cadId: 'MRI-02',
      category: 'Cryogenics & Vacuum Vessel',
      meshKey: 'mri-helium-cryostat',
      explodeVector: [0, 0, -1.80],
      defaultColor: '#94a3b8',
      material: {
        name: 'Austenitic Nitrogen-Strengthened 316LN Stainless Steel & 1100-H14 Al Shield',
        grade: 'EN 1.4429 / AISI 316LN Non-Magnetic Cryogenic Steel',
        type: 'Metal',
        density: '7.95 g/cm³',
        tensileStrength: '1,350 MPa (at 4.2 K cryogenic toughening)',
        yieldStrength: '920 MPa (at 4.2 K)',
        thermalConductivity: '0.3 W/(m·K) at 4.2 K',
        operatingTemp: '4.2 K (-268.95°C) Inner Core / 293 K Outer Vacuum Wall',
      },
      function:
        'A multi-layer vacuum Dewar vessel maintaining 1,500–1,800 L of liquid helium at 4.2 K (-268.95°C) with near-zero boil-off via dual-stage Gifford-McMahon cryo-recondensation, 50K/80K aluminum radiation shields, and low-conductivity Kevlar/GFRP suspension straps.',
      manufacturing: {
        process: 'Cleanroom Full-Penetration TIG/EBW Circumferential Welding, Multi-Layer Superinsulation (MLI) Wrapping, and Mass-Spec Helium Leak Testing',
        machinery: 'Orbital Cryogenic Seam Welder + Turbomolecular Vacuum Bakeout Station',
        tolerance: 'Helium hermetic vacuum leak rate < 1.0 × 10⁻⁹ mbar·L/s',
        defectRisks: ['Cryogenic vacuum soft-leak degrading hold time', 'Quench burst-disc pressure fatigue'],
        cycleTime: '18 days full Dewar fabrication & vacuum thermal cycling',
      },
      dimensions: {
        diameter: 'Ø 1,920 mm Outer Vacuum Shell × Ø 980 mm Bore Wall',
        length: '1,620 mm Vessel Length',
        thickness: '8.0 mm Pressure-Rated 316LN Inner Tank',
        weight: '1,640 kg',
        formatted: 'Ø 1,920 mm Annular Vacuum Dewar + 4.2 K GM Cold-Head Turret',
      },
      mechanicalRole: {
        forces: '1 bar continuous external atmospheric crushing load + 1.8 MPa (18 bar) emergency quench burst pressure rating',
        motion: 'Dual-stage helium cold-head pneumatic displacer strokes linearly inside top turret',
      },
      connectedTo: ['mri-superconducting-coils', 'mri-gantry-housing', 'mri-passive-shims'],
      failureModes: [
        {
          mode: 'Magnet Quench & Rapid Cryogenic Liquid-to-Gas Expansion (700:1 Volume Ratio)',
          cause: 'Cryocooler power outage exceeding hold time or mechanical conductor quench training fault',
          mitigation: 'Spring-loaded ASME quench relief disc venting 1,000+ m³ helium gas safely outdoors via insulated quench pipe',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'At 4.2 K every ordinary metal freezes air solid; 316LN keeps austenite non-magnetic even below liquid helium temperature while surviving sudden 18-bar quench overpressure.',
      dataConfidence: 'Verified',
      children: [
        {
          id: 'mri-superconducting-coils',
          name: '3.0T NbTi/Cu Superconducting Primary & Bucking Magnet Coils',
          cadId: 'MRI-02A',
          category: 'Cryogenic Superconductors',
          meshKey: 'mri-superconducting-coils',
          explodeVector: [0, 0, -0.05],
          defaultColor: '#d97706',
          material: {
            name: 'Niobium-Titanium (Nb-47wt%Ti) Filaments in OFHC Copper Stabilizer Matrix',
            grade: 'NbTi 54-Filament Wire (Tc = 9.2 K, Hc2 = 14.5 T) + Glass-Epoxy Vacuum Impregnation',
            type: 'Metal',
            density: '8.55 g/cm³',
            tensileStrength: '850 MPa (at 4.2 K)',
            electricalConductivity: 'Zero DC Resistance (R < 10⁻¹³ Ω Persistent Mode)',
            operatingTemp: '4.2 K (-268.95°C)',
          },
          function:
            'Carries 680 Amperes continuously for years without a connected power supply via a heated superconducting persistent switch, generating a 3.0 Tesla central magnetic flux density (11.2 MJ stored magnetic energy) plus outer active-shielding coils that cancel the 5-Gauss fringe field.',
          manufacturing: {
            process: 'Billet Hot Extrusion, Fine Wire Co-Drawing, Tension Layer Winding on G10 Formers, and Epoxy Vacuum-Pressure Impregnation (VPI)',
            machinery: 'Precision Multi-Axis Toroidal Winding Lathe + Autoclave Epoxy Impregnation Tank',
            tolerance: 'Coil azimuthal symmetry ±0.05 mm to limit intrinsic spherical harmonics',
            defectRisks: ['Wire micro-slip releasing frictional heat > 0.5 mJ triggering spontaneous quench'],
            cycleTime: '22 days winding, curing, and cryogenic quench training',
          },
          dimensions: {
            diameter: 'Ø 1,180 mm Primary Mandrel / Ø 1,540 mm Active Shield Ring',
            length: '1,480 mm Six-Coil Helmholtz Solenoid Geometry',
            weight: '2,420 kg',
            formatted: '6 Toroidal NbTi Solenoid Rings (~24 km Superconducting Wire)',
          },
          mechanicalRole: {
            forces: 'Outward radial Lorentz magnetic pressure P_mag = B²/(2μ₀) = 3.58 MPa (180+ metric tons hoop tension across windings!)',
            motion: 'Static persistent closed-loop DC current I = 680 A (R_loop ≈ 0 Ω)',
          },
          connectedTo: ['mri-helium-cryostat', 'mri-passive-shims'],
          failureModes: [
            {
              mode: 'Superconducting Wire Micro-Movement Quench Cascade',
              cause: 'J × B Lorentz forces cracking brittle cured epoxy bond causing local resistive heating > Tc (9.2 K)',
              mitigation: 'Pre-stressed aluminum overbanding and controlled ramp quench-training to 3.25 T prior to hospital installation',
              severity: 'Critical',
            },
          ],
          engineeringReason:
            'Co-drawing 54 microscopic NbTi filaments (~30 µm each) inside an ultra-pure OFHC copper stabilizer absorbs transient flux jumps and carries 100% current safely during quench dump.',
          dataConfidence: 'Verified',
        },
        {
          id: 'mri-passive-shims',
          name: 'B0 Field Homogeneity Passive & Superconducting Shim Tray Array',
          cadId: 'MRI-02B',
          category: 'Magnetic Field Shimming',
          meshKey: 'mri-passive-shims',
          explodeVector: [0, 0, 1.55],
          defaultColor: '#64748b',
          material: {
            name: 'High-Purity Electrical Silicon Steel Plates in Pultruded G10-FR4 Trays',
            grade: 'M-19 Electrical Steel + NEMA G10 Fiberglass Channel Rails',
            type: 'Composite',
            density: '7.65 g/cm³ (Shims) / 1.80 g/cm³ (Carrier)',
          },
          function:
            'Corrects minute manufacturing asymmetries and room structural steel magnetic distortions using 24 circumferential axial pockets populated with precision-weighed silicon-steel shim packets, converging 3.0 T uniformity to < 0.5 ppm across the 45 cm imaging sphere.',
          manufacturing: {
            process: 'High-Speed Precision Stamping, Surface Phosphate Coating, and Iterative NMR Magnetometer Convergence Mapping',
            machinery: '32-Point Hall/NMR Spherical Harmonic Field Mapping Probe Camera',
            tolerance: 'Individual shim pocket mass tolerance: ±0.05 grams',
            defectRisks: ['Tray thermal shift with gradient heating altering center frequency f₀'],
          },
          dimensions: {
            diameter: 'Ø 1,030 mm Circumferential Ring (24 Axial Pockets)',
            length: '1,420 mm',
            weight: '85 kg',
            formatted: '24 Circumferential Shim Trays (±0.05 g Mass Resolution)',
          },
          mechanicalRole: {
            forces: 'Each magnetized steel shim experiences strong inward magnetic traction (~450 N/packet)',
            motion: 'Locked mechanically via spring-detent retention keys',
          },
          connectedTo: ['mri-helium-cryostat', 'mri-gradient-coils'],
          failureModes: [
            {
              mode: 'Thermal B0 Frequency Drift (> 20 Hz/hour)',
              cause: 'Gradient eddy current heating warming nearby ferromagnetic shim packets',
              mitigation: 'Closed-loop water cooling channels sandwiched directly between gradient coil and shim rails',
              severity: 'Medium',
            },
          ],
          engineeringReason:
            'A 1 ppm magnetic inhomogeneity across 3.0 T shifts hydrogen Larmor frequency by 128 Hz—enough to warp EPI functional scans and ruin chemical fat saturation.',
          dataConfidence: 'Verified',
        },
      ],
    },
    {
      id: 'mri-gradient-coils',
      name: '3-Axis Epoxied Water-Cooled X/Y/Z Gradient Coil Cylinder',
      cadId: 'MRI-03',
      category: 'Spatial Field Encoding & Lorentz Mechanics',
      meshKey: 'mri-gradient-coils',
      explodeVector: [0, 0, 3.15],
      defaultColor: '#0f766e',
      material: {
        name: 'Vacuum-Impregnated Cu-Etp Copper Bars potted in Silica-Filled Epoxy Matrix',
        grade: 'C11000 Copper Traces + Araldite Thermal Epoxy + Hollow Water Cooling Tubing',
        type: 'Composite',
        density: '2.95 g/cm³ (Potted Bulk Assembly)',
        tensileStrength: '240 MPa (Composite Matrix)',
        thermalConductivity: '2.1 W/(m·K) (Silica-Doped Epoxy)',
        operatingTemp: '22°C Inlet to 68°C Peak Duty Coil Surface',
      },
      function:
        'Applies ultra-rapidly switching linear magnetic gradients across X, Y, and Z axes (45–80 mT/m peak @ 200 T/m/s slew rate) for 3D slice selection, phase encoding, and frequency readout k-space trajectory mapping.',
      manufacturing: {
        process: '5-Axis Waterjet Routing of Solid Copper Fingerprint Plates, Layer Interleaving with Kapton Dielectric, Dual Cooling Spiral Winding, and High-Vacuum Epoxy Pouring',
        machinery: 'High-Pressure Waterjet Cutter + Vacuum Casting Autoclave (900 kg Assembly)',
        tolerance: 'Active winding concentricity: ±0.15 mm / Dielectric Hipot > 6 kV AC',
        defectRisks: ['Epoxy micro-void partial discharge breakdown', 'Coolant loop pinhole leakage'],
        cycleTime: '14 days fabrication & curing',
      },
      dimensions: {
        diameter: 'Ø 960 mm OD × Ø 820 mm ID',
        length: '1,580 mm Cylinder',
        thickness: '70 mm High-Stiffness Potted Wall',
        weight: '890 kg',
        formatted: 'Ø 960 mm OD × 1,580 mm Liquid-Cooled Epoxy-Cu Cylinder',
      },
      mechanicalRole: {
        forces: 'Peak switched pulsed current 900 A in B₀ = 3.0 T creates massive Lorentz torque pulses (~24 kN·m!) responsible for intense MRI acoustic hammering',
        motion: 'Mounted on elastomeric isolation suspension bearings decoupled from vacuum Dewar',
      },
      connectedTo: ['mri-passive-shims', 'mri-rf-body-coil'],
      failureModes: [
        {
          mode: 'Turn-to-Turn Insulation Arcing or Cooling Blockage',
          cause: 'Thermal expansion shear fatigue between copper fingerprint conductors and silica epoxy',
          mitigation: 'Self-shielded double-layer balanced Lorentz force cancellation and deionized closed-loop chiller monitoring flow rate & ΔT',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'A gradient coil carrying 900 A inside a 3.0 Tesla field turns the entire 890 kg cylinder into a giant loudspeaker driven by F = I·L × B forces—requiring massive silica-epoxy stiffness to hit 200 T/m/s without shattering.',
      dataConfidence: 'Verified',
      children: [
        {
          id: 'mri-rf-body-coil',
          name: '16-Rung Quadrature RF Transmit Body Birdcage Resonator (127.7 MHz)',
          cadId: 'MRI-03A',
          category: 'RF Electrodynamics',
          meshKey: 'mri-rf-body-coil',
          explodeVector: [0, 0, 4.80],
          defaultColor: '#f59e0b',
          material: {
            name: 'Silver-Plated OFHC Copper Foil Ladder + High-Q Porcelain Capacitors',
            grade: 'C10100 Silver-Clad Copper + Non-Magnetic ATC 100E Multilayer Ceramics',
            type: 'Metal',
            density: '8.96 g/cm³ (Conductors)',
            electricalConductivity: '62.5 MS/m (Silver-Plated Skin Depth ~5.8 µm @ 127.7 MHz)',
          },
          function:
            'Resonates at the exact ¹H proton Larmor frequency (127.74 MHz at 3.0 T) to project circularly polarized B₁+ RF excitation pulses (up to 35 kW peak envelope power) uniformly across the patient chest/abdomen while active PIN-diode detuning isolates it during local coil reception.',
          manufacturing: {
            process: 'Precision Laser Etching of Silver-Copper Stripline Rungs, Non-Magnetic Reflow of 32 High-Voltage Tuning Caps, and Network Analyzer S-Parameter Tuning',
            machinery: 'Vector Network Analyzer (VNA) + Non-Magnetic RF Anechoic Tuning Jig',
            tolerance: 'Resonance tuning centered within ±50 kHz of 127.74 MHz; Quadrature isolation > 25 dB',
            defectRisks: ['PIN-diode bias failure causing localized B₁ hot spots / SAR burns', 'Capacitor dielectric voltage flashover'],
          },
          dimensions: {
            diameter: 'Ø 745 mm Resonator Diameter',
            length: '1,250 mm Overall Cage Length',
            weight: '38 kg',
            formatted: '16-Rung High-Pass Quadrature Birdcage, Ø 745 mm',
          },
          mechanicalRole: {
            forces: 'Concentric cylindrical shell around patient bore; carries kW-class RF current pulses with zero net force',
            motion: 'Static electromagnetic resonator tuned to orthogonal I/Q 90° phase channels',
          },
          connectedTo: ['mri-gradient-coils', 'mri-bore-liner', 'mri-head-coil'],
          failureModes: [
            {
              mode: 'Active Detuning PIN-Diode Open Fault',
              cause: 'RF reverse-bias surge breakdown coupling receive coil to transmit body coil',
              mitigation: 'Continuous DC bias current sense interlock gating transmit RF amplifier within microseconds',
              severity: 'Critical',
            },
          ],
          engineeringReason:
            'Driving the 16-rung birdcage in 90° quadrature produces a circularly polarized B₁+ magnetic field, doubling transmit efficiency and slashing patient RF heating (SAR) by 50%.',
          dataConfidence: 'Verified',
        },
      ],
    },
    {
      id: 'mri-head-coil',
      name: '32-Channel Phased-Array Head & Neck RF Receive Coil Canopy',
      cadId: 'MRI-04',
      category: 'RF Phased-Array & Cranial Imaging',
      meshKey: 'Object006_02_-_Default_0',
      explodeVector: [0, 1.48, 8.65],
      defaultColor: '#e2e8f0',
      material: {
        name: 'Biocompatible Flame-Retardant ABS/PC with 32 Overlapped Copper Loops',
        grade: 'Makrolon Medical Grade PC + Low-Input-Impedance GaAs FET LNA Preamps',
        type: 'Polymer',
        density: '1.22 g/cm³',
        tensileStrength: '62 MPa',
      },
      function:
        'Positions 32 overlapping, inductively decoupled RF pickup loops millimeters from the human cranium, boosting SNR by ~4× over the body coil and enabling SENSE/GRAPPA 4× parallel imaging acceleration via ultra-low-noise GaAs FET preamplifiers.',
      manufacturing: {
        process: 'Multi-Piece Medical Cleanroom Injection Molding, Precision Flexible PCB Array Bonding, and Geometric Overlap Decoupling Calibration',
        machinery: 'Cleanroom Injection Molders + Automated RF S21 Preamp Decoupling Test Rig',
        tolerance: 'Loop overlap inductive mutual coupling isolation > 18 dB across adjacent channels',
        defectRisks: ['Balun trap overheating (patient thermal burn risk)', 'Dropped housing cracking preamp PCB'],
      },
      dimensions: {
        length: '380 mm Depth × 290 mm Width × 310 mm Height',
        weight: '4.6 kg',
        formatted: '380 × 290 × 310 mm Anthropomorphic 32-Ch Cranial Canopy',
      },
      mechanicalRole: {
        motion: 'Removable split-top clamshell anterior dome latching securely onto posterior base cradle',
      },
      connectedTo: ['mri-head-coil-mirror', 'mri-head-coil-latches', 'mri-coil-dock-ports', 'mri-patient-mattress'],
      failureModes: [
        {
          mode: 'Channel SNR degradation / Low-Noise Preamp Burnout',
          cause: 'Transient RF leakage during failure of passive crossed-diode shunt limiters',
          mitigation: 'Redundant dual active-PIN + passive Schottky diode trap protection per channel',
          severity: 'High',
        },
      ],
      engineeringReason:
        'Overlapping adjacent copper loops by ~10% cancels mutual inductance M₁₂ = 0 between nearest neighbors, while preamp decoupling suppresses remaining cross-talk so 32 coils act as independent spatial antennas.',
      dataConfidence: 'Verified',
      children: [
        {
          id: 'mri-head-coil-mirror',
          name: 'In-Bore Optical Periscope Visor & Anterior Coil Support Arch',
          cadId: 'MRI-04A',
          category: 'Patient Ergonomics & Optics',
          meshKey: 'Line008_08_-_Default_0',
          explodeVector: [0, 1.98, 8.90],
          defaultColor: '#0ea5e9',
          material: {
            name: 'Dielectric Acrylic Optical Prism Mirror in Medical PC Arch',
            grade: 'Optically Coated Acrylic PMMA Mirror + Medical Polycarbonate Frame',
            type: 'Polymer',
            density: '1.19 g/cm³',
          },
          function:
            'Redirects the supine patient’s gaze cleanly out of the narrow bore opening toward the MRI suite observation window, mitigating acute claustrophobia and facilitating fMRI visual stimulus presentation.',
          manufacturing: {
            process: 'Injection-Molded Ergonomic Frame + Vacuum Aluminum Dielectric First-Surface Mirror Coating',
            machinery: 'Optical Coating Chamber + Precision Hinge Tooling',
            tolerance: 'Angular adjustment range: 35° to 65° tilt',
            defectRisks: ['Metallic mirror backing Eddy heating if uninsulated'],
          },
          dimensions: {
            formatted: '240 × 140 × 110 mm Ergonomic Dual-Axis Optical Visor',
            weight: '0.45 kg',
          },
          mechanicalRole: {
            motion: 'Detented pivoting optical visor mounted over eye apertures',
          },
          connectedTo: ['mri-head-coil'],
          failureModes: [
            {
              mode: 'Hinge detent wear / mirror drop',
              cause: 'Repeated clinical cleaning chemical exposure softening hinge bosses',
              mitigation: 'PEEK polymer friction clutch pins immune to alcohol/quaternary ammonium disinfectants',
              severity: 'Low',
            },
          ],
          engineeringReason:
            'Non-metallic dielectric vacuum coating eliminates Eddy current induction while preserving razor-sharp wide-field visual acuity outside the magnet.',
          dataConfidence: 'Typical',
        },
        {
          id: 'mri-head-coil-latches',
          name: 'Non-Ferromagnetic Clamshell Hinge Locks & PEEK Retention Pins',
          cadId: 'MRI-04B',
          category: 'Mechanical Fastening & Connectors',
          meshKey: 'Box012_03_-_Default_0',
          explodeVector: [0, 1.22, 8.45],
          defaultColor: '#334155',
          material: {
            name: 'Glass-Filled PEEK & Phosphor Bronze Spring Pins',
            grade: 'Victrex PEEK 450GL30 + Non-Magnetic CuSn8 Detents',
            type: 'Polymer',
            density: '1.51 g/cm³',
            tensileStrength: '165 MPa',
          },
          function:
            'Establishes simultaneous mechanical locking and blind-mate coaxial RF spring contact mating when lowering the anterior dome onto the posterior neck base.',
          manufacturing: {
            process: 'Micro-Precision Injection Molding + Swiss Screw Machined Non-Magnetic Gold Contacts',
            machinery: 'Cleanroom Micro-Molding Press + Swiss CNC Bar Turning',
            tolerance: 'Coaxial blind-mate connector pin alignment: ±0.10 mm',
            defectRisks: ['Contact pin oxidation causing RF intermittent spiking artifact'],
          },
          dimensions: {
            formatted: 'Twin Side Latch Assemblies + 32-Pin Blind-Mate Guide Pins',
            weight: '0.28 kg',
          },
          mechanicalRole: {
            motion: 'One-handed squeeze release latches locking upper dome at ±0.1 mm repeatability',
          },
          connectedTo: ['mri-head-coil', 'mri-coil-dock-ports'],
          failureModes: [
            {
              mode: 'RF image spiking / herringbone artifact',
              cause: 'Loose blind-mate latch contact sparking in 127.7 MHz receive band',
              mitigation: 'Heavy gold-plated multi-finger spring contacts with audible tactile mechanical lock verify',
              severity: 'High',
            },
          ],
          engineeringReason:
            '30% Glass-filled PEEK delivers aluminum-like stiffness with zero electrical conductivity—completely invisible to MRI gradient eddy currents.',
          dataConfidence: 'Verified',
        },
        {
          id: 'mri-coil-dock-ports',
          name: 'Direct-Connect Multi-Channel Non-Magnetic RF Coil Receptacles',
          cadId: 'MRI-04C',
          category: 'Signal Interconnect',
          meshKey: 'Box017__0',
          explodeVector: [0, 0.92, 8.65],
          defaultColor: '#334155',
          material: {
            name: 'Glass-Reinforced Polyamide + Non-Magnetic Gold-over-Copper Micro-Coax Arrays',
            grade: 'PA66-GF30 + 1.2 µm Gold-Plated Non-Magnetic Brass Contacts',
            type: 'Composite',
            density: '1.45 g/cm³',
          },
          function:
            'Eliminates heavy external coax cables along the bore by providing flush-integrated slide-in RF signal, PIN-bias DC power, and optical digital telemetry receptacles directly embedded into the patient table spine.',
          manufacturing: {
            process: 'Overmolded Sealed Connectors + Non-Magnetic Ultrasonic Welding',
            machinery: 'Vertical Insert Injection Molder + Vector Network Analyzer QC Station',
            tolerance: 'Characteristic impedance Z₀ = 50.0 ± 1.5 Ω across 32 coax lanes',
            defectRisks: ['Liquid ingress corrosion across flush tabletop socket contacts'],
          },
          dimensions: {
            formatted: '2× Flush Slide-Dock Pockets: 195 × 52 × 28 mm',
            weight: '0.85 kg',
          },
          mechanicalRole: {
            motion: 'Self-aligning floating connector blocks permitting smooth axial seating',
          },
          connectedTo: ['mri-head-coil', 'mri-patient-table', 'mri-head-coil-latches'],
          failureModes: [
            {
              mode: 'Coaxial channel reflection / floating ground artifact',
              cause: 'Pin contamination from contrast spills inside recessed tabletop pockets',
              mitigation: 'Spring-loaded dust shutter doors + hermetically potted rear coax harness',
              severity: 'Medium',
            },
          ],
          engineeringReason:
            'Integrated direct-connect sockets eliminate loose cable loops inside the bore, drastically lowering the risk of patient RF skin induction burns.',
          dataConfidence: 'Verified',
        },
      ],
    },
    {
      id: 'mri-patient-table',
      name: 'Cantilevered Carbon-Epoxy Patient Couch & Linear Drive Carriage',
      cadId: 'MRI-05',
      category: 'Patient Positioning & Kinematics',
      meshKey: 'Box011_08_-_Default_0',
      explodeVector: [0, 0, 8.65],
      defaultColor: '#f8fafc',
      material: {
        name: 'Carbon-Fiber / Kevlar Honeycombed Cantilever Board & Non-Magnetic Aluminum Tracks',
        grade: 'Non-Magnetic CFRP/Aramid Sandwich + CNC 6061-T6 Roller Carriage',
        type: 'Composite',
        density: '1.52 g/cm³ (Board Skin)',
        tensileStrength: '1,250 MPa (Longitudinal)',
        elasticModulus: '68 GPa',
      },
      function:
        'Positions patients up to 250 kg cleanly into the deep 3.0 T magnetic isocenter with ±0.25 mm optical encoder repeatability using non-magnetic ultrasonic piezo/belt actuators and cantilevered deflection compensation.',
      manufacturing: {
        process: 'Cleanroom Autoclave Honeycombed Carbon Curing + Precision Linear Guideway Milling',
        machinery: 'Composite Autoclave + Long-Bed 5-Axis CNC Machining Center',
        tolerance: 'Cantilever full-load tip deflection < 4.5 mm under 250 kg patient load',
        defectRisks: ['Eddy-current brake drag if metallic table cross-section thickness exceeds threshold'],
        cycleTime: '12 hours composite cure & precision rail mating',
      },
      dimensions: {
        length: '2,280 mm Travel Stroke × 740 mm Width',
        thickness: '185 mm Profile Depth',
        weight: '142 kg',
        formatted: '2,280 × 740 mm Cantilevered Couch (±0.25 mm Step Precision)',
      },
      mechanicalRole: {
        forces: 'Cantilever bending moment M = 2,450 N · 1.4m ≈ 3,430 N·m at full bore extension',
        motion: 'Motorized axial bore translation (up to 300 mm/s fast travel; ±0.25 mm stepping for whole-body TIM)',
      },
      connectedTo: ['mri-patient-mattress', 'mri-table-rails', 'mri-elevation-column', 'mri-coil-dock-ports', 'mri-bore-liner'],
      failureModes: [
        {
          mode: 'Optical glass scale contamination / positioning jitter',
          cause: 'Dust or debris obstructing non-magnetic optical linear encoder strip',
          mitigation: 'Encapsulated stainless-free optical reader head with dual redundant step verification',
          severity: 'High',
        },
      ],
      engineeringReason:
        'Moving metallic carriers through a 3.0 Tesla field induces opposing Lorentz Eddy forces unless the carrier board uses high-resistivity composites paired with slotted polymer bearing rollers.',
      dataConfidence: 'Verified',
      children: [
        {
          id: 'mri-patient-mattress',
          name: 'Radiolucent Viscoelastic Patient Cushion & Immobilization Pad',
          cadId: 'MRI-05A',
          category: 'Ergonomics & Patient Support',
          meshKey: 'Box011_02_-_Default_0',
          explodeVector: [0, 0.62, 8.65],
          defaultColor: '#1e293b',
          material: {
            name: 'RF-Transparent Open-Cell Viscoelastic Memory Foam in Antimicrobial TPU',
            grade: 'Medical Grade Ether Polyurethane + Seamless RF-Welded Matte TPU Cover',
            type: 'Elastomer',
            density: '0.085 g/cm³ (Foam Core)',
          },
          function:
            'Distributes patient contact pressures uniformly during 30–60 minute scans to suppress voluntary patient motion artifacts while remaining 100% hydrogen-signal-silent and RF-transparent at 127.7 MHz.',
          manufacturing: {
            process: 'Slabstock Foam CNC Contouring + High-Frequency RF-Welded Waterproof Medical Seam Sealing',
            machinery: 'RF Dielectric Perimeter Seam Welder',
            tolerance: 'Uniform thickness: 50 ± 1.5 mm compressed height',
            defectRisks: ['Trace paramagnetic fillers causing bright false signal intensity in MRI phantom scans'],
          },
          dimensions: {
            length: '2,040 mm × 650 mm Pad',
            thickness: '50 mm',
            weight: '6.8 kg',
            formatted: '2,040 × 650 × 50 mm Seamless RF-Silent Mattress',
          },
          mechanicalRole: {
            motion: 'Zero metallic zippers; secured via hook-and-loop medical micro-anchors',
          },
          connectedTo: ['mri-patient-table'],
          failureModes: [
            {
              mode: 'Cover micro-tear / fluid absorption',
              cause: 'Sharp hospital bed transfer board edge scuffing TPU skin',
              mitigation: 'Tear-resistant aliphatic medical TPU formulation passing ISO 10993 biocompatibility',
              severity: 'Low',
            },
          ],
          engineeringReason:
            'Hydrogen-rich standard foams would appear bright in high-bandwidth short-TE MRI images—so MRI mattress polymers are specially formulated with ultra-short T2 relaxation times (< 0.1 ms).',
          dataConfidence: 'Verified',
        },
        {
          id: 'mri-table-rails',
          name: 'Side Accessory Mounting Tracks & Patient Safety Restraint Rails',
          cadId: 'MRI-05B',
          category: 'Clinical Interface Hardware',
          meshKey: 'Line009_08_-_Default_0',
          explodeVector: [0, 0.30, 8.85],
          defaultColor: '#94a3b8',
          material: {
            name: 'Anodized Non-Magnetic 6063-T6 Aluminum Profile',
            grade: 'Non-Ferromagnetic EN AW-6063 Anodized Rail',
            type: 'Metal',
            density: '2.70 g/cm³',
          },
          function:
            'Runs parallel down both edges of the patient cradle to clamp physiological pulse-oximeter pods, IV transfusion poles, torso coil compression straps, and patient safety guard restraints.',
          manufacturing: {
            process: 'Precision Aluminum Extrusion + Slotted Non-Inductive Anodized Segmentation',
            machinery: 'Extrusion Die Press + Clear Sulfuric Acid Anodizer',
            tolerance: 'Accessory slot width ±0.10 mm',
            defectRisks: ['Conductive closed loops near RF transmit coils creating localized eddy currents'],
          },
          dimensions: {
            length: '2,020 mm × 2 Rails',
            formatted: '2,020 mm Slotted Non-Magnetic Dual Accessory Rails',
            weight: '4.4 kg',
          },
          mechanicalRole: {
            forces: 'Sustains lateral restraint load > 800 N without permanent track deformation',
          },
          connectedTo: ['mri-patient-table', 'mri-patient-mattress'],
          failureModes: [
            {
              mode: 'Strap cam cleat slippage under respiratory belt tension',
              cause: 'Anodized rail tooth wear from metallic clamp substitutions',
              mitigation: 'Use exclusively nylon-glass fiber interlocking accessory cleats',
              severity: 'Low',
            },
          ],
          engineeringReason:
            'Breaking metallic continuity along the rail edges prevents induction of circulating RF currents when the table traverses deep inside the high-power birdcage body coil.',
          dataConfidence: 'Verified',
        },
      ],
    },
    {
      id: 'mri-elevation-column',
      name: '4-Stage Electro-Hydraulic Telescoping Elevation Pedestal',
      cadId: 'MRI-06',
      category: 'Actuation & Load Support',
      meshKey: 'Rectangle004_08_-_Default_0',
      explodeVector: [0, -0.72, 8.65],
      defaultColor: '#475569',
      material: {
        name: 'Precision Nested Non-Magnetic Aluminum Extrusions & Brass Cylinder Actuator',
        grade: '7075-T6 Telescoping Stages + C36000 Brass Hydraulic Ram + PTFE Linear Pads',
        type: 'Metal',
        density: '2.81 g/cm³',
        tensileStrength: '510 MPa',
      },
      function:
        'Lowers the tabletop to 450 mm wheelchair-transfer height and smoothly elevates 250 kg patients up to the 920 mm bore centerline using remote non-magnetic hydraulic pressure lines driven by a screened equipment-room pump.',
      manufacturing: {
        process: 'CNC Nested Box-Way Boring + Hardcoat PTFE-Impregnated Type III Anodizing',
        machinery: 'Horizontal Machining Center + Coordinate Measuring Machine (CMM)',
        tolerance: 'Stage-to-stage vertical clearance: 0.08 mm over 470 mm vertical stroke',
        defectRisks: ['Micro-stiction vertical judder during slow load elevation'],
      },
      dimensions: {
        length: '1,040 mm × 380 mm Column / 470 mm Vertical Stroke',
        weight: '118 kg',
        formatted: '4-Stage Concentric Nested Column (450 mm ↔ 920 mm Height)',
      },
      mechanicalRole: {
        forces: 'Axial vertical thrust up to 6.5 kN with overhanging 3.4 kN·m cantilever overturning torque',
        motion: '470 mm vertical precision telescoping actuation (~35 mm/s)',
      },
      connectedTo: ['mri-patient-table', 'mri-base-plinth'],
      failureModes: [
        {
          mode: 'Hydraulic seal weeping / gradual table height drift',
          cause: 'Elastomer piston lip seal degradation under static sustained overnight test phantom loading',
          mitigation: 'Locking mechanical zero-leak check valves integrated directly inside hydraulic ram manifold',
          severity: 'Medium',
        },
      ],
      engineeringReason:
        'Keeping noisy electric servo motors outside the Faraday-shielded magnet room and pumping mineral oil into a pure brass-and-aluminum ram achieves zero RF electromagnetic noise.',
      dataConfidence: 'Verified',
      children: [
        {
          id: 'mri-base-plinth',
          name: 'Eddy-Current Isolated Stationary Base Plinth & Leveling Chassis',
          cadId: 'MRI-06A',
          category: 'Structural Foundation',
          meshKey: 'Object005_08_-_Default_0',
          explodeVector: [0, -1.55, 8.65],
          defaultColor: '#cbd5e1',
          material: {
            name: 'Cast Austentic Bronze-Aluminum Plinth with Fiberglass Shroud',
            grade: 'EN AC-42100 Non-Ferromagnetic Structural Casting + Reinforced GFRP Skirt',
            type: 'Metal',
            density: '2.68 g/cm³',
            tensileStrength: '290 MPa',
          },
          function:
            'Anchors the cantilever elevation column firmly to the shielded MRI suite floor deck across non-magnetic titanium leveling anchors, preventing tipping moments when a heavy patient traverses fully out of the bore.',
          manufacturing: {
            process: 'Sand Casting, Stress Relief Aging, CNC Anchor Pad Facing, and Vacuum-Formed Composite Shroud',
            machinery: '5-Axis Bridge Mill',
            tolerance: 'Floor anchor flatness: ±0.20 mm across 2.2 m footprint',
            defectRisks: ['Foundation vibration coupling from hospital HVAC chillers blurring micro-angiography scans'],
          },
          dimensions: {
            length: '2,230 mm × 1,000 mm Footprint',
            thickness: '260 mm Chassis Height',
            weight: '165 kg',
            formatted: '2,230 × 1,000 × 260 mm Anchored Anti-Vibration Base Plinth',
          },
          mechanicalRole: {
            forces: 'Reacts up to 14 kN·m overturning cantilever reaction moment into reinforced concrete floor anchors',
            motion: 'Rigidly anchored stationary floor datum',
          },
          connectedTo: ['mri-elevation-column', 'mri-transfer-trolley'],
          failureModes: [
            {
              mode: 'Leveling anchor creep / Bore dock misalignment',
              cause: 'Slab settling beneath heavy 6-ton magnet gantry shifting relative floor datum',
              mitigation: 'Precision differential screw leveling feet with calibrated alignment targets on base frame',
              severity: 'Medium',
            },
          ],
          engineeringReason:
            'Sub-millimeter acoustic isolation pads beneath the plinth decouple 60 Hz building floor rumble that would otherwise induce ghosting phase errors in Brain DTI sequences.',
          dataConfidence: 'Verified',
        },
        {
          id: 'mri-transfer-trolley',
          name: 'Dockable Patient Transfer Frame & Non-Magnetic Dual-Wheel Casters',
          cadId: 'MRI-06B',
          category: 'Patient Mobility & Docking',
          meshKey: 'Cylinder041_08_-_Default_0',
          explodeVector: [1.35, -0.65, 9.45],
          defaultColor: '#64748b',
          material: {
            name: '316L Stainless Non-Magnetic Rails, CNC Aluminum Hubs & Polyurethane Treads',
            grade: 'AISI 316L Solution-Annealed Tubing (μr < 1.008) + 95A Polyurethane',
            type: 'Composite',
            density: '7.98 g/cm³ (316L) / 1.20 g/cm³ (PU)',
          },
          function:
            'Supports mobile emergency patient preparation outside the 5-Gauss hazard perimeter and rolls smoothly on 8 non-magnetic dual casters to latch into the MRI bore gantry dock.',
          manufacturing: {
            process: 'Mandrel Tube Bending, Argon TIG Purged Weldments, and Dual Si₃N₄ Ceramic Bearing Caster Assembly',
            machinery: 'CNC Mandrel Tube Bender + Automated TIG Orbit Welder',
            tolerance: 'Self-centering docking cone capture tolerance: ±12 mm',
            defectRisks: ['Work-hardened martensite in cold-bent 316L creating weak magnetic attraction near bore'],
          },
          dimensions: {
            length: '2,120 mm × 980 mm Rolling Frame',
            diameter: 'Ø 150 mm Non-Magnetic Twin-Wheel Casters (×4 Corners)',
            weight: '72 kg',
            formatted: '2,120 × 980 mm Mobile 316L Frame w/ 4 Twin-Caster Pods',
          },
          mechanicalRole: {
            forces: 'Rated 300 kg rolling dynamic emergency crash load over hospital elevator thresholds',
            motion: '360° swivel total-lock directional caster kinematics',
          },
          connectedTo: ['mri-base-plinth', 'mri-patient-table'],
          failureModes: [
            {
              mode: 'Work-hardened weld zone magnetic pull',
              cause: 'Cold forming AISI 304 instead of true non-magnetic 316L transforming austenite into ferromagnetic martensite',
              mitigation: 'Mandatory post-weld full solution annealing (1,050°C quench) and 1,000-Gauss handheld magnet pass inspection',
              severity: 'Critical',
            },
          ],
          engineeringReason:
            'Every single ball inside the caster swivel races uses silicon nitride (Si₃N₄) ceramic spheres instead of chrome bearing steel so the trolley glides safely up to the 3.0 T bore mouth.',
          dataConfidence: 'Verified',
        },
      ],
    },
  ],
  materials: [
    {
      name: 'Nb-47wt%Ti Superconductor in OFHC Cu Matrix',
      percentage: 36,
      color: '#d97706',
      category: 'Cryogenic Superconductor Composite',
      usedIn: ['3.0T Superconducting Primary & Bucking Magnet Coils'],
      properties: [
        { key: 'Critical Temperature (Tc)', value: '9.2 K (-263.95°C) at 0 Tesla' },
        { key: 'Upper Critical Field (Hc2)', value: '14.5 Tesla @ 4.2 K' },
        { key: 'Persistent Current Density', value: '3,000 A/mm² @ 5 T, 4.2 K' },
        { key: 'Loop Electrical Resistance', value: '< 10⁻¹³ Ω (Zero DC Power Supply Required)' },
      ],
      advantages: [
        'Ductile metallic alloy that draws cleanly into kilometers of 54-filament wire without fracturing',
        'OFHC Copper stabilizer matrix safely conducts fault energy during accidental quench',
      ],
      disadvantages: ['Requires continuous 4.2 K liquid helium bath cooling below Tc = 9.2 K'],
      alternatives: ['MgB₂ (Magnesium Diboride, operates at 10–20 K)', 'YBCO High-Temp Superconductor Tape'],
      selectionRationale: 'NbTi remains the unrivaled clinical MRI workhorse because of its mechanical toughness against 3.5 MPa Lorentz hoop stress and ultra-stable persistent switch joints.',
    },
    {
      name: 'Nitrogen-Strengthened 316LN Cryogenic Steel',
      percentage: 25,
      color: '#94a3b8',
      category: 'Non-Magnetic Austenitic Alloy',
      usedIn: ['Liquid Helium Cryostat Dewar Vessel'],
      properties: [
        { key: 'Relative Permeability (μr)', value: '≤ 1.005 (Remains strictly non-magnetic even at 4.2 K)' },
        { key: 'Yield Strength @ 4.2 K', value: '920 MPa (doubles room temperature strength)' },
        { key: 'Charpy Impact Toughness @ 4 K', value: '> 150 Joules (immune to brittle cold fracture)' },
      ],
      advantages: ['Preserves complete austenitic non-magnetic FCC crystal phase down to near absolute zero', 'Welds cleanly to vacuum-tight (< 10⁻⁹ mbar·L/s) UHV hermetic integrity'],
      disadvantages: ['Difficult machinability and severe work hardening'],
      alternatives: ['Cryogenic Aluminum 5083-O (lighter outer shell, lower burst stiffness)'],
      selectionRationale: 'Ordinary steels turn brittle like glass and weakly magnetic at 4.2 K; Nitrogen-stabilized 316LN actually gets tougher and stays completely non-magnetic at liquid helium temperature.',
    },
    {
      name: 'Silica-Filled Epoxy & C11000 Copper Gradient Matrix',
      percentage: 16,
      color: '#0f766e',
      category: 'Electromechanical Structural Composite',
      usedIn: ['3-Axis Water-Cooled Gradient Coil Cylinder'],
      properties: [
        { key: 'Dielectric Strength', value: '> 22 kV/mm' },
        { key: 'Thermal Conductivity', value: '2.1 W/(m·K)' },
        { key: 'Acoustic Attenuation Modulus', value: '18 GPa' },
      ],
      advantages: ['High stiffness withstands 24 kN·m switched Lorentz impulse forces', 'High silica fill transfers kilowatt-level ohmic I²R gradient losses smoothly to chilled water pipes'],
      disadvantages: ['Massive 890 kg monolithic cylindrical weight'],
      alternatives: ['Glass-fiber Dry Tape Pre-preg (lower thermal dissipation density)'],
      selectionRationale: 'Vacuum-impregnated silica epoxy locks copper fingerprint plates rigidly so 900 A pulses switching at 200 T/m/s cannot fatigue or crack conductor joints.',
    },
    {
      name: 'Carbon/Kevlar/GFRP Clinical Dielectric Composites',
      percentage: 15,
      color: '#cbd5e1',
      category: 'Non-Ferromagnetic Structural Composite',
      usedIn: ['Acoustic Gantry Shroud', '70cm Bore Liner', 'Cantilever Patient Couch'],
      properties: [
        { key: 'Ferromagnetic Content', value: '0.00% (100% MR Safe Non-Magnetic)' },
        { key: 'Cantilever Stiffness', value: '68 GPa (Patient Cradle Spine)' },
      ],
      advantages: ['Complete immunity to magnetic attraction forces in the 3.0 T bore', 'Prevents metallic eddy current distortion of rapid gradient fields'],
      disadvantages: ['Carbon fiber must be carefully orientation-layered to block induced loop eddy currents'],
      alternatives: ['Non-Magnetic Titanium Alloys (expensive and electrically conductive)'],
      selectionRationale: 'Balances ultra-stiff patient weight support (> 250 kg cantilever) with acoustic damping and electromagnetic transparency.',
    },
    {
      name: 'Silver-Plated OFHC Copper & GaAs FET Electronics',
      percentage: 8,
      color: '#f59e0b',
      category: 'High-Q RF Electrodynamics',
      usedIn: ['16-Rung Birdcage Body Coil', '32-Ch Head Coil Canopy', 'Direct-Connect Docks'],
      properties: [
        { key: 'Electrical Conductivity', value: '62.5 MS/m (Silver Surface Layer)' },
        { key: 'LNA Noise Figure @ 127.7 MHz', value: '< 0.45 dB' },
      ],
      advantages: ['Minimizes skin-depth resistive losses at 127.74 MHz Larmor frequency', 'Preamplifier input decoupling isolates 32 channels simultaneously'],
      disadvantages: ['Requires careful PIN-diode protection against 35 kW transmit pulses'],
      alternatives: ['Cryogenic HTS Superconducting RF Coils (research systems only)'],
      selectionRationale: 'Maximize tissue SNR—every 0.1 dB loss saved on coil copper directly improves diagnostic clinical brain contrast resolution.',
    },
  ],
  howItWorks: [
    {
      step: 1,
      title: 'Cryogenic Persistent Polarization (B₀ = 3.0 Tesla Continuous)',
      description:
        'Immersed in 4.2 Kelvin liquid helium inside a vacuum-insulated 316LN Dewar, six NbTi/Cu superconducting solenoid coils carry 680 Amperes continuously with zero voltage drop. Hydrogen nuclei (¹H protons in patient tissue water/fat) align with the static 3.0 T field, creating a net longitudinal magnetization M₀ precessing at exactly ω₀ = γB₀ = 127.74 MHz.',
      activeComponentIds: ['mri-superconducting-coils', 'mri-helium-cryostat', 'mri-passive-shims'],
      forcesDescription: 'Magnetic flux density B₀ = 3.0 T; Stored Energy E = ½ L I² ≈ 11.2 Megajoules; Larmor ω₀/2π = 127.74 MHz.',
    },
    {
      step: 2,
      title: 'Motorized Cantilever Positioning & Optical Bore Homing',
      description:
        'Once the technologist docks the 32-channel cranial RF coil into the flush tabletop receptacles and positions the laser crosshair at the patient anatomy, the 4-stage hydraulic column raises the couch to the 70cm bore axis and the non-magnetic linear carriage steps the anatomy smoothly to magnetic isocenter.',
      activeComponentIds: ['mri-patient-table', 'mri-patient-mattress', 'mri-elevation-column', 'mri-console-left'],
      forcesDescription: 'Isocenter stepping accuracy: ±0.25 mm; Optical linear encoder tracking across 2,280 mm stroke.',
    },
    {
      step: 3,
      title: 'Quadrature RF Spin Excitation (B₁+ Tip at 127.7 MHz)',
      description:
        'A kilowatt-class circularly polarized 127.74 MHz RF pulse from the 16-rung body birdcage resonator tips the net proton magnetization vector M₀ away from the longitudinal Z-axis by a calibrated flip angle (e.g. 90° or 180° refocusing spin-echo pulse) into the transverse X-Y imaging plane.',
      activeComponentIds: ['mri-rf-body-coil', 'mri-bore-liner'],
      forcesDescription: 'Peak RF envelope: 20–35 kW pulsed; B₁+ rotating field amplitude ~18–25 µT; Specific Absorption Rate (SAR) monitored continuously.',
    },
    {
      step: 4,
      title: 'Three-Axis Gradient Spatial Encoding & Lorentz Acoustic Hammering',
      description:
        'High-current amplifiers drive 900 A switched trapezoidal waveforms through the potted X, Y, and Z gradient coils (45 mT/m @ 200 T/m/s), slightly warping the linear Larmor precession frequency and phase by exact 3D spatial position (k-space coordinate). Rapid switching against the 3.0 T magnet induces intense cyclic Lorentz forces responsible for the characteristic MRI knocking acoustics.',
      activeComponentIds: ['mri-gradient-coils', 'mri-passive-shims', 'mri-gantry-housing'],
      forcesDescription: 'Lorentz impulse force F = I(t)·L × B₀ (~24 kN·m transient torque spikes); acoustic energy attenuated by heavy GFRP gantry.',
    },
    {
      step: 5,
      title: '32-Channel Microvolt FID Signal Acquisition & Image Reconstruction',
      description:
        'While the transmit body coil is instantly PIN-diode detuned, the 32 closely spaced head-coil copper loops detect microvolt-scale Free Induction Decay (FID) RF echoes from relaxing protons. Ultra-low-noise GaAs FET preamplifiers amplify signals at 127.74 MHz for optical ADC digitization and 2D/3D Inverse Fast Fourier Transform (iFFT) tissue reconstruction.',
      activeComponentIds: ['mri-head-coil', 'mri-coil-dock-ports', 'mri-head-coil-latches'],
      forcesDescription: 'Induced proton FID signal: ~1–50 µV; Preamp LNA noise figure < 0.45 dB; Parallel imaging speedups up to 4×.',
    },
  ],
  engineeringEquations: [
    {
      id: 'eq-larmor-precession',
      title: 'Larmor Nuclear Magnetic Resonance Precession Frequency',
      discipline: 'Electrical',
      latex: '\\omega_0 = \\gamma B_0 \\quad \\Longrightarrow \\quad f_0 = \\frac{\\gamma}{2\\pi} B_0',
      explanation:
        'Governs the exact resonant radiofrequency f₀ at which hydrogen nuclei (¹H protons) absorb and emit RF photons inside a magnetic flux density B₀. For protons, γ/2π = 42.577478 MHz/Tesla.',
      variables: [
        { symbol: 'f_0', name: 'Larmor Resonance Frequency', unit: 'MHz', objectValue: '127.74 MHz (@ 3.0 T)' },
        { symbol: 'γ / 2π', name: 'Proton Gyromagnetic Ratio (¹H)', unit: 'MHz/T', objectValue: '42.577 MHz/T' },
        { symbol: 'B_0', name: 'Static Magnetic Flux Density', unit: 'Tesla', objectValue: '3.00 T (Isocenter)' },
      ],
      interactiveCalculator: {
        calculate: (inputs) => {
          const { fieldTesla } = inputs;
          const gamma = 42.577478;
          const freqMhz = gamma * fieldTesla;
          const relSnr = (fieldTesla / 1.5).toFixed(2);
          return {
            result: Number(freqMhz.toFixed(2)),
            unit: 'MHz',
            formatted: `${freqMhz.toFixed(2)} MHz (Baseline SNR Factor ≈ ${relSnr}× vs 1.5T)`,
            interpretation:
              fieldTesla >= 6.5
                ? `Ultra-High-Field (${fieldTesla} T): Extreme spatial resolution, short RF skin wavelength requires multi-transmit pTx shimming.`
                : fieldTesla >= 2.8
                ? `Clinical High-Field (${fieldTesla} T): Ideal balance of high SNR neuro/MSK imaging and uniform B₁ penetration.`
                : `Mid/Low-Field (${fieldTesla} T): Minimal SAR tissue heating & low acoustic stress, ideal near metallic orthopedic implants.`,
          };
        },
        inputs: [
          { key: 'fieldTesla', label: 'Static Magnetic Flux Density (B₀)', min: 0.5, max: 7.0, step: 0.25, default: 3.0, unit: 'T' },
        ],
      },
    },
    {
      id: 'eq-magnetic-pressure',
      title: 'Superconducting Magnet Pressure & Solenoid Hoop Stress',
      discipline: 'Mechanical',
      latex: 'P_{mag} = \\frac{B_0^2}{2 \\mu_0}, \\quad \\sigma_\\theta \\approx J \\cdot B_0 \\cdot R',
      explanation:
        'Calculates the immense outward radial magnetic pressure P_mag pushing continuously against the 4.2 K NbTi solenoid windings, defining structural hoop tension in the cryostat mandrel.',
      variables: [
        { symbol: 'P_mag', name: 'Radial Magnetic Burst Pressure', unit: 'MPa', objectValue: '3.58 MPa (35.8 bar)' },
        { symbol: 'B_0', name: 'Peak Bore Magnetic Field', unit: 'T', objectValue: '3.0 T (Inner Bore)' },
        { symbol: 'μ₀', name: 'Vacuum Permeability Constant', unit: 'N/A²', objectValue: '4π × 10⁻⁷' },
        { symbol: 'R', name: 'Magnet Coil Mean Radius', unit: 'm', objectValue: '0.59 m' },
      ],
      interactiveCalculator: {
        calculate: (inputs) => {
          const { fieldT, coilRadiusM } = inputs;
          const mu0 = 4 * Math.PI * 1e-7;
          const pMagMpa = (fieldT * fieldT) / (2 * mu0) / 1e6;
          const hoopForceKn = Math.round(pMagMpa * 1000 * coilRadiusM * 1.48);
          return {
            result: Number(pMagMpa.toFixed(2)),
            unit: 'MPa',
            formatted: `${pMagMpa.toFixed(2)} MPa (${(pMagMpa * 10).toFixed(1)} bar; Hoop Force ≈ ${hoopForceKn.toLocaleString()} kN)`,
            interpretation:
              pMagMpa > 12
                ? 'Extreme cryogenic Lorentz burst force: necessitates high-strength stainless steel structural overbanding shells.'
                : 'Managed safely by vacuum-impregnated glass-epoxy NbTi coil windings & outer 316LN containment shell.',
          };
        },
        inputs: [
          { key: 'fieldT', label: 'Peak Winding Magnetic Field', min: 1.0, max: 9.4, step: 0.25, default: 3.0, unit: 'T' },
          { key: 'coilRadiusM', label: 'Solenoid Mean Radius', min: 0.4, max: 0.85, step: 0.05, default: 0.59, unit: 'm' },
        ],
      },
    },
    {
      id: 'eq-gradient-slew',
      title: 'Gradient Slew Rate & Peripheral Nerve Stimulation dB/dt',
      discipline: 'Electrical',
      latex: 'SR = \\frac{G_{\\max}}{t_{\\text{rise}}}, \\quad \\left|\\frac{dB}{dt}\\right|_{\\max} = SR \\cdot r_{\\text{FOV}}',
      explanation:
        'Evaluates gradient slew rate speed (how rapidly spatial encoding waveforms switch) alongside peak dB/dt rate experienced at radial imaging offset r_FOV, governing echo-planar speed vs peripheral nerve safety.',
      variables: [
        { symbol: 'SR', name: 'Gradient Slew Rate', unit: 'T/m/s', objectValue: '200 T/m/s' },
        { symbol: 'G_max', name: 'Peak Gradient Amplitude', unit: 'mT/m', objectValue: '45 mT/m' },
        { symbol: 't_rise', name: 'Ramp Rise Time', unit: 'μs', objectValue: '225 μs' },
      ],
      interactiveCalculator: {
        calculate: (inputs) => {
          const { gMaxMtm, riseUs, fovRadiusM } = inputs;
          const slewRate = (gMaxMtm / 1000) / (riseUs / 1e6);
          const dbdtMax = slewRate * fovRadiusM;
          return {
            result: Math.round(slewRate),
            unit: 'T/m/s',
            formatted: `${Math.round(slewRate)} T/m/s (Peripheral |dB/dt| = ${dbdtMax.toFixed(1)} T/s)`,
            interpretation:
              dbdtMax > 45
                ? 'Approaching IEC 60601-2-33 Peripheral Nerve Stimulation (PNS) threshold: patient stimulation monitor triggers ramp derating.'
                : 'Safely within clinical PNS compliance margin while achieving fast sub-millisecond echo spacing.',
          };
        },
        inputs: [
          { key: 'gMaxMtm', label: 'Gradient Peak Amplitude (G_max)', min: 20, max: 100, step: 5, default: 45, unit: 'mT/m' },
          { key: 'riseUs', label: 'Switch Rise Time (t_rise)', min: 120, max: 600, step: 15, default: 225, unit: 'µs' },
          { key: 'fovRadiusM', label: 'Radial Offset (r_FOV)', min: 0.15, max: 0.30, step: 0.01, default: 0.22, unit: 'm' },
        ],
      },
    },
  ],
  manufacturingTimeline: [
    {
      stepNumber: 1,
      stageName: 'Multifilament NbTi Wire Drawing & Cryostat Dewar Fabrication',
      description:
        'NbTi superconductor billets inserted into pure OFHC copper cans are hot-extruded and drawn to kilometer lengths. Concurrently, 316LN cryogenic sheets are rolled and TIG welded into an annular vacuum Dewar passed through 10⁻⁹ mbar·L/s helium mass-spec leak tests.',
      machinery: 'Hydrostatic Billet Extruder + Cleanroom Orbital TIG Cryogenic Welder',
      tolerance: 'Vacuum leak rate < 1.0 × 10⁻⁹ mbar·L/s',
      materialReq: 'Nb-47wt%Ti / OFHC Cu + AISI 316LN',
      qualityChecks: ['100% Radiographic seam weld scan', 'Liquid nitrogen cold-shock thermal cycling'],
      commonDefects: ['Virtual vacuum trap pockets leading to long-term outgassing'],
    },
    {
      stepNumber: 2,
      stageName: 'Vacuum-Pressure Impregnation (VPI) of Magnet & Gradient Coils',
      description:
        'Wound superconducting coils and multi-layer etched gradient assemblies are encapsulated under high vacuum in silica-filled epoxy resin to lock every wire against micro-micron movement under extreme Lorentz impulses.',
      machinery: 'Vacuum Autoclave Impregnation Chamber',
      tolerance: 'Zero internal air voids (> 0.1 mm void free on partial-discharge test)',
      materialReq: 'Araldite Epoxy + C11000 Copper + G10 Fiberglass',
      qualityChecks: ['6 kV AC partial-discharge insulation testing', 'Thermal quench ramp cycles up to 3.25 T'],
      commonDefects: ['Resin exotherm cure cracking triggering premature quench'],
    },
    {
      stepNumber: 3,
      stageName: 'Persistent-Current Ramping & 32-Point Spherical Harmonic Shimming',
      description:
        'After magnet cool-down to 4.2 K via LHe fill and GM cryo-cooler lock-in, the magnet is ramped to 680 A, latched into persistent mode, and shimmed iteratively across 24 axial G10 trays until 45 cm spherical B₀ homogeneity hits < 0.5 ppm.',
      machinery: '680A High-Stability Magnet Power Supply + 24-Axis NMR Field Probe Camera',
      tolerance: 'VRMS Homogeneity ≤ 0.35 ppm / Peak-to-peak < 1.2 ppm over 45 cm DSV',
      materialReq: 'Silicon-Steel Precision Shim Packets',
      qualityChecks: ['48-hour persistent field drift test (< 0.05 ppm/hr)', 'NEMA MS-1 Head/Body Coil SNR Phantom Benchmark'],
      commonDefects: ['Site elevator or structural beam ferro-distortion degrading spherical harmonic symmetry'],
    },
  ],
  relationships: [
    { sourceId: 'mri-helium-cryostat', targetId: 'mri-superconducting-coils', interactionType: 'supports', description: 'Maintains 4.2 K liquid helium bath immersing the NbTi magnet coils for zero DC resistance.' },
    { sourceId: 'mri-superconducting-coils', targetId: 'mri-passive-shims', interactionType: 'couples', description: 'Static 3.0 T B₀ field is passively sculpted to sub-ppm homogeneity by 24 axial shim trays.' },
    { sourceId: 'mri-gradient-coils', targetId: 'mri-superconducting-coils', interactionType: 'pushes', description: 'Switched 900 A gradients react magnetically against B₀, generating immense cyclic Lorentz forces.' },
    { sourceId: 'mri-rf-body-coil', targetId: 'mri-head-coil', interactionType: 'transfers', description: 'Body birdcage excites ¹H protons at 127.7 MHz while active PIN detuning passes FID receive signals cleanly to the 32-channel head coil.' },
    { sourceId: 'mri-elevation-column', targetId: 'mri-patient-table', interactionType: 'supports', description: '4-stage telescopic ram raises/lowers the cantilevered patient tabletop across a 470 mm vertical stroke.' },
    { sourceId: 'mri-head-coil', targetId: 'mri-coil-dock-ports', interactionType: 'conducts', description: 'Transfers 32 low-noise coaxial RF channels directly into shielded bed interconnects without exposed bore cables.' },
  ],
  whatIfParameters: [
    {
      id: 'param-field-strength',
      label: 'Primary Magnetic Flux Density (B₀)',
      component: 'Superconducting Magnet Core',
      min: 1.5,
      max: 7.0,
      defaultValue: 3.0,
      unit: 'Tesla',
      impactMetrics: [
        {
          name: 'Baseline Nuclear Polarization Signal (SNR)',
          calculate: (val) => {
            const pct = Math.round(((val - 3.0) / 3.0) * 100);
            return {
              changePercent: pct,
              valueStr: `${(val / 1.5).toFixed(1)}× vs 1.5T Clinical Baseline`,
              status: val >= 5.0 ? 'warning' : 'optimal',
              explanation: val >= 5.0 ? 'Ultra-high resolution neuro imaging, but short RF wavelengths introduce central bright/dark dielectric shading.' : 'Strong linear gain in voxel resolution and spectroscopic peak separation.',
            };
          },
        },
        {
          name: 'RF Energy Absorption (SAR ∝ B₀²)',
          calculate: (val) => {
            const sarPct = Math.round(((val * val) / 9.0 - 1) * 100);
            return {
              changePercent: sarPct,
              valueStr: `${((val * val) / 9.0).toFixed(2)}× Peak RF Heating Load`,
              status: val > 4.5 ? 'critical' : val > 3.2 ? 'warning' : 'optimal',
              explanation: val > 4.5 ? 'Critical SAR boundary: fast spin-echo flip angles must be reduced to keep tissue rise < 1°C.' : 'Within standard IEC Normal Operating Mode SAR thermal limits (2.0 W/kg whole body).',
            };
          },
        },
      ],
    },
    {
      id: 'param-gradient-duty',
      label: 'Gradient Switching Slew Rate',
      component: 'X/Y/Z Gradient Coils',
      min: 80,
      max: 250,
      defaultValue: 200,
      unit: 'T/m/s',
      impactMetrics: [
        {
          name: 'Chamber Acoustic Sound Pressure',
          calculate: (val) => {
            const db = 104 + 20 * Math.log10(val / 80);
            const pct = Math.round(((db - 112) / 112) * 100);
            return {
              changePercent: pct,
              valueStr: `${db.toFixed(1)} dB(A) Peak`,
              status: db > 118 ? 'critical' : db > 113 ? 'warning' : 'optimal',
              explanation: db > 118 ? 'Intense Lorentz hammering > 118 dB(A): double-hearing protection (earplugs + headphones) mandatory.' : 'Managed effectively by constrained fiberglass acoustic shroud barriers.',
            };
          },
        },
      ],
    },
  ],
  didYouKnow: [
    'The superconducting magnet inside a clinical MRI is NEVER turned off at night or on weekends—even if the hospital loses wall electrical power for days, 680 Amperes continues circling endlessly through its zero-resistance NbTi niobium-titanium loops at 4.2 Kelvin.',
    'If liquid helium suddenly boils off during an emergency quench, every 1 liter of cryogenic liquid rapidly expands into roughly 700 liters of room-temperature gas within seconds—which is why MRI suites have massive roof exhaust quench vents and pressure blowout panels.',
    'The deafening knocking and hammering noises heard inside an MRI bore are literally created by Lorentz physics (F = I·L × B₀): 900-Amp gradient waveforms slam back and forth against a 3.0 Tesla field with multi-ton impact forces turning the fiberglass core into an acoustic horn.',
  ],
  engineersChoice: [
    {
      title: 'Why Austenitic 316LN Stainless Steel instead of Aluminum or Standard Steel for the Helium Tank?',
      rationale: 'Standard carbon steels become catastrophically brittle like glass at 4.2 Kelvin AND turn ferromagnetic inside a 3.0 T bore. Aluminum loses strength under cyclical fatigue pressure, whereas high-nitrogen 316LN remains 100% ductile and non-magnetic even below liquid helium boiling temperature.',
    },
    {
      title: 'Why Closed-Loop Zero-Boil-Off Cryo-Coolers Instead of Open Liquid Helium Refills?',
      rationale: 'Liquid helium is a non-renewable Earth crustal resource extracted from natural gas wells. Modern 4.2K Gifford-McMahon cryo-coolers re-condense 100% of rising helium vapor back into liquid droplets, running 10+ years without costly helium top-offs.',
    },
  ],
  redesignInsights: {
    simplify: {
      title: 'Sealed Cryogen-Conserving 7-Liter Dry Magnet Architecture (e.g. BlueSeal Class)',
      partReduction: 'Reduces 1,700 L flooded liquid helium Dewar down to < 10 L micro-channel sealed conduction loop.',
      description: 'Replaces bulky flooded helium pressure tanks, quench vent pipes, and floor-reinforcement plates with closed-circuit thermosiphon conduction cooled directly via 4 K cryocooler heads.',
      tradeoffs: 'Reduced thermal ride-through buffer during extended building power/chiller outages.',
    },
    makeItBetter: {
      title: '7.0T Ultra-High-Field Parallel-Transmit (pTx) Nb₃Sn Research System',
      upgrade: 'Moves to 7.0 Tesla (298 MHz ¹H Larmor) with 8-channel phase-shimmed multi-transmit RF arrays.',
      performanceGain: '+130% spatial voxel SNR enabling sub-0.2mm laminar fMRI brain mapping.',
      description: 'Solves RF wavelength shading artifacts in the human torso/head via dynamic real-time RF phase interference shimming.',
    },
    cheaperVersion: {
      title: '0.55T–1.5T Reduced-Aperture Permanent / Low-Cryogen Scanner',
      costReduction: 'Estimated -45% magnet & RF installation cost',
      changes: 'Halve superconducting NbTi wire mass, omit active bucking coils via room iron shielding, and eliminate multi-channel GaAs preamp cascades.',
      tradeoffs: 'Significantly lower baseline SNR and doubled clinical breath-hold/exam durations.',
    },
  },
  aiSuggestedQuestions: [
    'Why does an MRI magnet never turn off even if the hospital loses electrical power?',
    'What physically causes the loud knocking and banging noises inside the MRI bore?',
    'How does liquid helium stay at 4.2 Kelvin without constantly boiling away into the room?',
    'Why cannot ordinary steel bolts or aluminum bearings be used anywhere inside the patient table?',
    'What is Larmor precession and why does 3.0 Tesla resonate at 127.74 MHz?',
  ],
};
