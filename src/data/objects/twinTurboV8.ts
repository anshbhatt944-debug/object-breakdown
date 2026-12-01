import { ObjectBreakdownData } from '../../types/objectData';

export const twinTurboV8Data: ObjectBreakdownData = {
  id: 'twin-turbo-v8',
  name: 'Twin-Turbo V8',
  category: 'Motorsport Propulsion & Forced Induction',
  subtitle: '7.0L (427 cu in) CNC Billet 90° V8 w/ Symmetrical Twin 76mm Turbos & Dual-Fuel Octane-on-Demand',
  heroTagline: 'Counter-rotating mirror twin-turbochargers, 16-injector dual-fuel sheet plenum, and 2,040 HP billet rotating core.',
  thumbnail: 'engine',
  complexityScore: {
    overall: 9.9,
    mechanical: 9.9,
    electrical: 9.1,
    material: 9.8,
    manufacturing: 9.9,
    assembly: 9.8,
  },
  stats: {
    componentCount: 23,
    materialCount: 6,
    manufacturingStages: 38,
    movingParts: 214,
    approxCostUsd: '$58,000 - $88,000',
    productionVolume: 'Bespoke Motorsport Crate Builds (~85 units/year)',
  },
  summary:
    'A championship-grade Twin-Turbo 427-cubic-inch (7.0L) Billet Aluminum 90° V8 powertrain engineered for sustained 2,000+ brake horsepower at 26 PSI manifold boost while retaining pump-gas streetability. Unlike staggered aftermarket setups, mirror-image clockwise and counter-clockwise 76mm ceramic ball-bearing turbochargers eliminate asymmetric charge routing—delivering dense, balanced intake flow into a fabricated sheet-metal Alien plenum armed with 16 staged fuel injectors (8 primary 91-octane cruise + 8 secondary high-flow E85 boost injectors). Beneath billet finned valve covers and CNC-ported 6-bolt decks, a cryogenic Bryant 4340 billet crankshaft, forged 2618 dish pistons, titanium/chromoly H-beam rods, hollow solid-roller camshaft, and 5-stage dry-sump scavenge architecture sustain 185+ bar cylinder firing loads past 7,800 RPM.',
  engineeringDisciplines: [
    'Symmetrical Mirror-Image Twin-Turbo Gas Dynamics & Compressible Boost Flow',
    'Dual-Fuel Octane-on-Demand Combustion Chemistry (91 Octane + E85 Injection)',
    'High-Speed Reciprocating Rotordynamics (2,600+ G Piston & H-Beam Rod Loads)',
    '5-Axis Billet Aluminum Block Mechanics & Vacuum-Scavenged Dry-Sump Tribology',
  ],
  rootComponents: [
    {
      id: 'v8-billet-block',
      name: '427 CNC Billet 6061-T6 Cylinder Block & Crankcase Core',
      cadId: 'TTV8-01',
      category: 'Structural Engine Core & Cylinder Decks',
      meshKey: 'Billet_V8_Engine_Block',
      explodeVector: [0, 0, 0],
      defaultColor: '#d8e0ea',
      material: {
        name: '5-Axis CNC Forged Billet 6061-T6 Aluminum & Darton Ductile Sleeves',
        grade: 'AMS 4027 6061-T6 Plate Forging + Darton MID Modular Wet/Dry Liners',
        type: 'Metal',
        density: '2.70 g/cm³',
        tensileStrength: '310 MPa',
        yieldStrength: '276 MPa',
        thermalConductivity: '167 W/(m·K)',
        operatingTemp: '88°C Coolant Jacket / 135°C Main Webbing',
      },
      function:
        'Forms the monolithic 90° V8 structural backbone housing 8 honed Darton ductile-iron Ø 104.78 mm cylinder sleeves, central lifter valley & cam tunnel, cross-bolted 6-bolt billet main bearing caps with ARP L19 studs, and zero-porosity billet deck faces.',
      manufacturing: {
        process:
          '64-Hour 5-Axis Contour Milling from Solid 6061-T6 Billet Plate, Press-Fit Ductile Cylinder Sleeving, and Torque-Plate Diamond Plateau Line Honing',
        machinery: 'Haas UMC-1000 5-Axis Mill + Sunnen Line-Bore Honing Tunnel',
        tolerance: 'Deck flatness ±0.012 mm / Main bearing bore coaxality ±0.004 mm',
        defectRisks: ['Main cap fretting under 1,650 lb·ft peak crank load', 'Sleeve vertical deck sink under detonation spikes'],
        cycleTime: '64 machine hours (billet slab to finish hone)',
      },
      dimensions: {
        length: '495 mm Block Bulkhead × 480 mm Deck Span × 370 mm Height',
        thickness: '18 mm Dry-Deck Wall / 104.78 mm Bore × 101.60 mm Stroke',
        weight: '48.5 kg (Bare Machined Billet Block w/ Sleeves & Caps)',
        formatted: '427 cu in (7.00 L) Dry-Deck 6061-T6 Billet V8 Crankcase Core',
      },
      mechanicalRole: {
        forces: 'Resists ~185 bar peak cylinder combustion firing tension (~145 kN/cylinder upward deck separation force)',
        motion: 'Stationary central structural datum housing crank, camshaft, and V-bank sleeves',
      },
      connectedTo: [
        'v8-intake-plenum',
        'v8-cylinder-head-left',
        'v8-cylinder-head-right',
        'v8-valve-cover-left',
        'v8-valve-cover-right',
        'v8-front-serpentine',
        'v8-rear-bellhousing',
        'v8-dry-sump-pan',
        'v8-billet-crankshaft',
        'v8-timing-gear-set',
      ],
      failureModes: [
        {
          mode: 'Head-gasket combustion chamber blow-by / sleeve fret',
          cause: 'Boost detonation exceeding 220 bar peak pressure lifting cylinder deck sealing fire-ring',
          mitigation: '6-bolt-per-cylinder ARP L19 clamping studs + stainless receiver wire-ring cylinder grooves',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'CNC machining out of aerospace 6061-T6 plate forging guarantees uniform isotropic grain strength while slashing 55+ kg off the vehicle front axle compared to cast iron.',
      dataConfidence: 'Verified',
      assemblyDepth: 0,
      revealThreshold: 0.00,
      technicalNotes: [
        'Dry-deck configuration routes coolant externally via AN fittings to remove water ports from the high-stress deck parting seam.',
        'Cross-bolted main webbing locks main bearings laterally against 2,300+ N·m crank whip torque.',
      ],
      inspectionPoints: [
        'CMM line-bore coaxality audit with ARP studs torqued to 200 N·m.',
        'Helium pressure decay test across billet coolant galleries at 4.5 bar.',
      ],
      interfaces: [
        '±45° V-bank deck faces receiving 6-bolt cylinder heads & MLS gaskets',
        'Bottom pan rail datum sealing baffled dry-sump oil pan',
      ],
      designPrinciples: [
        'Eliminate cast thin-wall variance and decouple thermal deck passages from combustion clamping bolts.',
      ],
    },
    {
      id: 'v8-intake-plenum',
      name: 'Alien Sheet-Metal Intake Plenum & 105mm Billet Throttle Body',
      cadId: 'TTV8-02',
      category: 'Forced-Induction Air Distribution',
      meshKey: 'Intake_Plenum_Throttle',
      explodeVector: [0, 0.66, 0],
      defaultColor: '#eef3f8',
      material: {
        name: 'CNC-Formed 6061-T6 Sheet Aluminum Plenum w/ Billet Flange & 105mm Drive-by-Wire Blade',
        grade: 'AMS 4027 6061-T6 Rolled Plate + CNC Billet Velocity Stacks',
        type: 'Metal',
        density: '2.70 g/cm³',
        tensileStrength: '310 MPa',
        thermalConductivity: '167 W/(m·K)',
        operatingTemp: '28°C to 58°C (Post-Intercooler Charge Stream)',
      },
      function:
        'Receives cooled compressed charge air through a forward-mounted Ø 105 mm CNC throttle bore and equalizes acoustic pressure waves across internal tapered velocity stacks so cylinders 1–8 receive uniform boost distribution within ±1.5% above 2,000 HP.',
      manufacturing: {
        process: 'Laser-Cut 4mm 6061 Sheet Contouring, Press-Brake Taper Forming, Precision CNC Port Runner Flanges, and Purge TIG Structural Bead Welding',
        machinery: 'Trumpf Fiber Laser Cutter + Precision Cleanroom TIG Cell',
        tolerance: 'Runner-to-port mismatch < 0.15 mm; Pressure decay tested to 60 PSI (4.1 bar)',
        defectRisks: ['Plenum roof weld fatigue flex under 32 PSI cyclic boost/vacuum switching'],
      },
      dimensions: {
        length: '510 mm × 335 mm × 225 mm Plenum Envelope (Ø 105 mm Throttle Mouth)',
        weight: '8.4 kg',
        formatted: '510 × 335 × 225 mm Fabricated 6061 Sheet Plenum (6.8 L Volume)',
      },
      mechanicalRole: {
        forces: 'Cyclic internal pneumatic burst pressure up to 2.2 bar gauge (32 PSI) vs -0.7 bar idle vacuum',
        motion: 'Stationary boost manifold housing motorized drive-by-wire brass/billet throttle plate',
      },
      connectedTo: ['v8-billet-block', 'v8-dual-fuel-rails', 'v8-turbo-header-left', 'v8-turbo-header-right'],
      failureModes: [
        {
          mode: 'Weld seam cracking at top plenum spine during backfire/surge pressure spike',
          cause: 'Unreinforced flat aluminum roof oil-canning under 50 PSI transient BOV closure slam',
          mitigation: 'Internal billet aluminum tension tie-posts bolted from runner floor to plenum crown',
          severity: 'High',
        },
      ],
      engineeringReason:
        'A progressive tapered plenum volume with internal spun bellmouths prevents high-velocity intake air from starving front cylinders #1 and #2 at high airflow rates.',
      dataConfidence: 'Verified',
      assemblyDepth: 0,
      revealThreshold: 0.00,
    },
    {
      id: 'v8-valve-cover-left',
      name: 'Left Bank (-45°) CNC Billet Valve Cover & Coil-Near-Plug Cover',
      cadId: 'TTV8-03L',
      category: 'Gas Exchange & Valvetrain Enclosure',
      meshKey: 'Valve_Cover_Left',
      explodeVector: [-0.46, 0.44, 0],
      defaultColor: '#dc2626',
      material: {
        name: 'Crimson Anodized 6061-T6 Billet Valve Cover + Dry-Sump Baffles',
        grade: 'MIL-A-8625 Type-II Crimson 6061-T6 + Viton O-Ring Perimeter Seal',
        type: 'Metal',
        density: '2.70 g/cm³',
        tensileStrength: '310 MPa',
        thermalConductivity: '167 W/(m·K)',
        operatingTemp: '112°C Overhead Valvetrain Oil Spray Enclosure',
      },
      function:
        'Seals high-pressure left-bank overhead rocker lubrication inside a vacuum-tight (-12 inHg) crimson-anodized billet enclosure while shielding smart coil-near-plug ignition packs and dry-sump return breather baffles atop Cylinders 1-3-5-7.',
      manufacturing: {
        process: '5-Axis Pocketed Billet Milling, Internal Windage Baffle Fastening, and Type-II Crimson Anodizing',
        machinery: 'Haas VF-4 5-Axis CNC Mill + Laser Logo Engraving',
        tolerance: 'Flange gasket groove ±0.03 mm; Breather -10AN ORB ports',
        defectRisks: ['Perimeter Viton seal pinch blowing oil mist under vacuum leak'],
      },
      dimensions: {
        length: '485 mm × 165 mm × 98 mm Left Bank Upper Enclosure',
        weight: '2.9 kg',
        formatted: '485 × 165 × 98 mm Left (-45°) Crimson Billet Valve Cover',
      },
      mechanicalRole: {
        forces: 'Maintains -12 inHg internal dry-sump vacuum & contains 95 PSI rocker spray bar oil',
        motion: 'Stationary valvetrain dust, acoustic & vacuum barrier atop left CNC cylinder head',
      },
      connectedTo: ['v8-cylinder-head-left', 'v8-dual-fuel-rails'],
      failureModes: [
        {
          mode: 'Vacuum perimeter leak past high-lift Jesel rocker clearance pad',
          cause: 'Incorrect bolt torque sequence warping O-ring channel',
          mitigation: 'Captive Buna/Viton molded carrier gasket & billet perimeter stiffener rail',
          severity: 'Medium',
        },
      ],
      engineeringReason:
        'Thick pocketed 6061-T6 billet walls act as a stiff acoustic and vacuum barrier over tall shaft-mount roller rockers where thin stamped steel covers flex and leak.',
      dataConfidence: 'Verified',
      assemblyDepth: 0,
      revealThreshold: 0.00,
    },
    {
      id: 'v8-valve-cover-right',
      name: 'Right Bank (+45°) CNC Billet Valve Cover & Coil-Near-Plug Cover',
      cadId: 'TTV8-03R',
      category: 'Gas Exchange & Valvetrain Enclosure',
      meshKey: 'Valve_Cover_Right',
      explodeVector: [0.46, 0.44, 0],
      defaultColor: '#dc2626',
      material: {
        name: 'Crimson Anodized 6061-T6 Billet Valve Cover + Oil Return Baffles',
        grade: 'MIL-A-8625 Type-II Crimson 6061-T6 + Viton Carrier Seal',
        type: 'Metal',
        density: '2.70 g/cm³',
        tensileStrength: '310 MPa',
        thermalConductivity: '167 W/(m·K)',
        operatingTemp: '112°C Overhead Valvetrain Oil Spray Enclosure',
      },
      function:
        'Symmetrically encloses Cylinders 2-4-6-8 along the +45° right V-bank deck, capturing windage mist from the overhead shaft-rockers and mounting four direct coil-on-plug harnesses.',
      manufacturing: {
        process: 'Symmetrical 5-Axis Billet Milling + Type-II Crimson Anodizing',
        machinery: 'Haas VF-4 5-Axis CNC Mill',
        tolerance: 'Gasket flange flatness ±0.04 mm',
        defectRisks: ['Loose breather baffle screw loosening into valve springs'],
      },
      dimensions: {
        length: '485 mm × 165 mm × 98 mm Right Bank Upper Enclosure',
        weight: '2.9 kg',
        formatted: '485 × 165 × 98 mm Right (+45°) Crimson Billet Valve Cover',
      },
      mechanicalRole: {
        forces: 'Identical -12 inHg dry-sump containment across right-bank valvetrain',
        motion: 'Stationary vacuum enclosure sealing right cylinder head deck',
      },
      connectedTo: ['v8-cylinder-head-right', 'v8-dual-fuel-rails'],
      failureModes: [
        {
          mode: 'Dry-sump vacuum pull past coil harness grommet',
          cause: 'Heat-hardened ignition boot',
          mitigation: 'Sealed Deutsch DTM bulkhead connector + billet oil fill cap w/ dual O-ring',
          severity: 'Low',
        },
      ],
      engineeringReason:
        'Twin breather bosses allow bilateral vacuum venting back to the remote dry-sump tank without saturating catch cans on sustained high-G runs.',
      dataConfidence: 'Verified',
      assemblyDepth: 0,
      revealThreshold: 0.00,
    },
    {
      id: 'v8-turbo-header-left',
      name: 'Left Bank 321SS Equal-Length Tubular Exhaust Header',
      cadId: 'TTV8-04L',
      category: 'Mirror-Image Forced Induction & Exhaust',
      meshKey: 'Turbo_Header_Left',
      explodeVector: [-0.46, 0.06, 0.08],
      defaultColor: '#e09145',
      material: {
        name: '321 Titanium-Stabilized Stainless Steel Tubular Primaries',
        grade: 'AISI 321 Stainless (.065 in Wall) + Satin Bronze Ceramic Thermal Coat',
        type: 'Metal',
        density: '7.90 g/cm³',
        tensileStrength: '620 MPa',
        operatingTemp: '920°C Continuous Exhaust Manifold Stream',
      },
      function:
        'Routes incandescent exhaust gas pulses cleanly from Cylinders 1-3-5-7 through swept equal-length 321SS primaries into a T4 V-band collector feeding the left rear mirror 76mm turbocharger housing.',
      manufacturing: {
        process: 'Mandrel Bent Thin-Wall 321SS Primaries, Argon Back-Purged TIG Collector Welding & Ceramic Thermal Coating',
        machinery: 'CNC Mandrel Tube Bender + Orbital Argon Purge Weld Cell',
        tolerance: 'Divided T4 V-band collector flatness ±0.03 mm',
        defectRisks: ['Intergranular collector cracking from rapid EGT cooldown cycles'],
      },
      dimensions: {
        length: '535 mm Swept Primaries × 215 mm Width × 345 mm Height',
        weight: '11.8 kg (Tubular Primaries & T4 Collector Flange)',
        formatted: '535 × 215 × 345 mm Left 321SS Equal-Length Header Primaries',
      },
      mechanicalRole: {
        forces: '2.8 bar exhaust pre-turbine backpressure + thermal expansion cycling up to 920°C',
        motion: 'Static pressure conduit scavenging exhaust jets into LH mirror turbo volute',
      },
      connectedTo: ['v8-cylinder-head-left', 'v8-turbo-housing-left'],
      failureModes: [
        {
          mode: 'Header slip-joint carbon seize / V-band blowby leak',
          cause: '920°C differential expansion distorting thin collector divider',
          mitigation: 'Titanium-stabilized 321SS metallurgy + CNC tapered V-band Marman clamp rings',
          severity: 'High',
        },
      ],
      engineeringReason:
        'Separating the equal-length 321SS tubular primaries cleanly at the rear T4 V-band joint lets you inspect both header routing and the twin rear mirror turbo scrolls independently.',
      dataConfidence: 'Verified',
      assemblyDepth: 0,
      revealThreshold: 0.00,
    },
    {
      id: 'v8-turbo-header-right',
      name: 'Right Bank 321SS Equal-Length Tubular Exhaust Header',
      cadId: 'TTV8-04R',
      category: 'Mirror-Image Forced Induction & Exhaust',
      meshKey: 'Turbo_Header_Right',
      explodeVector: [0.46, 0.06, 0.08],
      defaultColor: '#e09145',
      material: {
        name: '321 Titanium-Stabilized Stainless Steel Equal-Length Primaries',
        grade: 'AISI 321 Stainless + 2000°F Ceramic Thermal Coat',
        type: 'Metal',
        density: '7.90 g/cm³',
        tensileStrength: '620 MPa',
        operatingTemp: '920°C Exhaust Stream',
      },
      function:
        'Mirrors the left tubular primaries across the longitudinal engine centerline for Cylinders 2-4-6-8, matching pipe runner length within 15 mm to synchronize bilateral twin-turbo spool-up.',
      manufacturing: {
        process: 'Opposite-Hand CNC Tube Bending, Argon-Purged TIG Welding & Optical Flange Indexing',
        machinery: 'CNC Pipe Bender + Precision Optical Fixture',
        tolerance: 'Mirror-axis positional symmetry ±0.50 mm',
        defectRisks: ['Collector weld fatigue under extended anti-lag EGT spikes'],
      },
      dimensions: {
        length: '535 mm × 215 mm × 345 mm Right Bank Symmetrical Primaries',
        weight: '11.8 kg',
        formatted: '535 × 215 × 345 mm Right 321SS Equal-Length Header Primaries',
      },
      mechanicalRole: {
        forces: 'Cancels left-bank exhaust backpressure asymmetry across twin banks',
        motion: 'Static high-temperature manifold routing gas into RH mirror turbo scroll',
      },
      connectedTo: ['v8-cylinder-head-right', 'v8-turbo-housing-right'],
      failureModes: [
        {
          mode: 'Primary flange thermal warp at rear #8 port',
          cause: 'Uneven cylinder clamp torque during installation',
          mitigation: 'Thick 1/2" stainless CNC port flanges + Stage-8 locking header bolts',
          severity: 'Medium',
        },
      ],
      engineeringReason:
        'Equalizing left- and right-bank primary volume guarantees symmetric boost transient response to the millisecond between V8 banks.',
      dataConfidence: 'Verified',
      assemblyDepth: 0,
      revealThreshold: 0.00,
    },
    {
      id: 'v8-turbo-housing-left',
      name: 'Left Mirror 76mm HK30 Turbine & Polished Compressor Scroll',
      cadId: 'TTV8-05L',
      category: 'Mirror-Image Forced Induction & Exhaust',
      meshKey: 'Mirror_Turbo_Left',
      explodeVector: [-0.50, -0.02, -0.34],
      defaultColor: '#94a3b8',
      material: {
        name: 'Investment-Cast HK30 Turbine Volute & A356-T6 Polished Compressor Snail',
        grade: 'HK30 Austenitic Ni-Cr Steel (Turbine) + A356-T6 Aluminum (Compressor)',
        type: 'Metal',
        density: '7.90 g/cm³ / 2.68 g/cm³',
        tensileStrength: '980 MPa (HK30)',
        operatingTemp: '920°C Turbine / 165°C Compressor Outlet',
      },
      function:
        'Left-hand mirror-cast turbocharger snail housing mounting behind the left header collector, pairing an austenitic HK30 divided turbine volute with a mirrored A356 compressor discharge scroll.',
      manufacturing: {
        process: 'Patented LH Mirror Investment Casting, 5-Axis V-Band Volute Profiling & Show-Polish Volute Finishing',
        machinery: '5-Axis Mill-Turn Center + Ultrasonic Flow Wall Audit',
        tolerance: 'Wheel-to-shroud volute clearance ±0.12 mm',
        defectRisks: ['Turbine housing heat soak creep under sustained max boost'],
      },
      dimensions: {
        length: '235 mm × 215 mm × 245 mm LH Mirror Dual-Scroll Housing',
        weight: '10.6 kg',
        formatted: '76/75mm Mirror-LH HK30 Turbine & A356 Compressor Housing',
      },
      mechanicalRole: {
        forces: '2.8 bar exhaust nozzle acceleration + 32 PSI compressor diffuser containment',
        motion: 'Static pressure snail enclosing rotating 76mm LH ceramic CHRA cartridge',
      },
      connectedTo: ['v8-turbo-header-left', 'v8-turbo-cartridge-left', 'v8-intake-plenum'],
      failureModes: [
        {
          mode: 'V-band flange distortion or wastegate valve stem carbon stick',
          cause: 'Thermal shock during wet-track or abrupt cooldown',
          mitigation: 'Austenitic HK30 stainless casting & water-cooled wastegate valve guides',
          severity: 'High',
        },
      ],
      engineeringReason:
        'Patented mirror-image LH tooling mirrors compressor and turbine clockings symmetrically across the rear engine plane without crossed intercooler plumbing.',
      dataConfidence: 'Verified',
      assemblyDepth: 0,
      revealThreshold: 0.00,
    },
    {
      id: 'v8-turbo-housing-right',
      name: 'Right Mirror Counter-Rotating 76mm Turbine & Compressor Scroll',
      cadId: 'TTV8-05R',
      category: 'Mirror-Image Forced Induction & Exhaust',
      meshKey: 'Mirror_Turbo_Right',
      explodeVector: [0.50, -0.02, -0.34],
      defaultColor: '#94a3b8',
      material: {
        name: 'Investment-Cast HK30 Turbine Volute & A356-T6 Compressor Housing',
        grade: 'HK30 Heat-Resisting Steel + A356-T6 Aluminum',
        type: 'Metal',
        density: '7.90 g/cm³ / 2.68 g/cm³',
        tensileStrength: '980 MPa',
        operatingTemp: '920°C Turbine / 165°C Compressor Outlet',
      },
      function:
        'Counter-rotating right-hand mirror turbocharger scroll paired identically behind the right 321SS collector to cancel asymmetric packaging and balance intake charge paths into the forward Alien plenum.',
      manufacturing: {
        process: 'Opposite-Hand Investment Casting & CNC V-Band Volute Profiling',
        machinery: '5-Axis Mill-Turn Center',
        tolerance: 'Mirror-axis positional symmetry ±0.50 mm',
        defectRisks: ['CO₂ boost wastegate diaphragm thermal hardening'],
      },
      dimensions: {
        length: '235 mm × 215 mm × 245 mm RH Counter-Rotating Scroll',
        weight: '10.6 kg',
        formatted: '76/75mm Mirror-RH HK30 Turbine & A356 Compressor Housing',
      },
      mechanicalRole: {
        forces: 'Identical pneumatic diffusion matching LH boost mass flow ±1.0%',
        motion: 'Static counter-rotating volute enclosing RH mirror rotating CHRA core',
      },
      connectedTo: ['v8-turbo-header-right', 'v8-turbo-cartridge-right', 'v8-intake-plenum'],
      failureModes: [
        {
          mode: 'Compressor surge scuffing on sudden throttle snap shut',
          cause: 'Insufficient dual 50mm blow-off venting on deceleration',
          mitigation: 'Twin high-flow vacuum-referenced BOVs & 46mm dual wastegates',
          severity: 'High',
        },
      ],
      engineeringReason:
        'True counter-rotating snail housings mirror airflow vectors down both chassis frame rails cleanly.',
      dataConfidence: 'Verified',
      assemblyDepth: 0,
      revealThreshold: 0.00,
    },
    {
      id: 'v8-front-serpentine',
      name: 'Front Billet Serpentine Pulley System, Water Pump & Timing Front',
      cadId: 'TTV8-05',
      category: 'Front Accessory & Coolant Circulation',
      meshKey: 'Front_Serpentine_Drive',
      explodeVector: [0, 0, 0.58],
      defaultColor: '#7b8a9c',
      material: {
        name: 'Hardcoat 7075-T6 CNC Pulleys, Billet Timing Cover & High-Flow Water Pump',
        grade: '7075-T6 Aerospace Aluminum + Kevlar 8-Rib Serpentine Belt + Si₃N₄ Seals',
        type: 'Metal',
        density: '2.81 g/cm³',
        tensileStrength: '570 MPa',
        operatingTemp: '88°C Coolant Circulation Flow',
      },
      function:
        'Packages the CNC front timing cover, double-row roller chain tunnel, high-flow billet reverse-impeller water pump, high-output 220A hairpin alternator, and spring-loaded billet belt tensioners into a compact 8-rib serpentine drive plane.',
      manufacturing: {
        process: 'Multi-Axis Billet Bracket Contouring, Type-III Gunmetal Hard-Anodizing, and High-Speed Precision Sealed Bearing Pressing',
        machinery: '4-Axis Horizontal CNC Mill',
        tolerance: 'Belt pulley co-planarity within ±0.10 mm across 6 sheaves',
        defectRisks: ['High-RPM serpentine belt throw during sudden 7,800 RPM gearshift snaps'],
      },
      dimensions: {
        length: '205 mm Axial Depth × 645 mm Span × 365 mm Height',
        weight: '14.2 kg',
        formatted: '645 × 365 × 205 mm 8-Rib Billet Accessory & Coolant Front Drive',
      },
      mechanicalRole: {
        forces: 'Transfers ~22 HP peak accessory drive torque & 110 GPM high-flow pressurized coolant circulation',
        motion: 'Coaxial belt rotation across crank, water pump, alternator & tensioner sheaves',
      },
      connectedTo: ['v8-billet-block', 'v8-crank-damper-pulley', 'v8-dry-sump-drive'],
      failureModes: [
        {
          mode: 'Water pump cavitation above 7,000 RPM',
          cause: 'Impeller tip speed outrunning coolant suction fill pressure',
          mitigation: 'Large underdriven CNC billet pulley slowing pump peak RPM by 25% + curved vane diffuser',
          severity: 'High',
        },
      ],
      engineeringReason:
        'Co-planar rigid billet alternator and pump plates stop bracket deflection under sudden turbo deceleration shocks that fling standard OEM V-belts.',
      dataConfidence: 'Verified',
      assemblyDepth: 0,
      revealThreshold: 0.00,
    },
    {
      id: 'v8-rear-bellhousing',
      name: 'Rear CNC Bellhousing Adapter Bulkhead & Starter Index Plate',
      cadId: 'TTV8-06',
      category: 'Rear Driveline Mounting Interface',
      meshKey: 'Rear_Bellhousing_Flywheel',
      explodeVector: [0, 0, -0.46],
      defaultColor: '#5b6878',
      material: {
        name: 'CNC Billet 6061-T6 Mid-Plate & Rear Main Seal Retainer Flange',
        grade: 'AMS 4027 6061-T6 + Viton Double-Lip Vacuum-Rated Crank Seal',
        type: 'Metal',
        density: '2.70 g/cm³',
        tensileStrength: '310 MPa',
      },
      function:
        'Maintains coaxial dowel alignment within 0.05 mm between crankshaft axis and transmission input shaft, anchors a high-torque gear-reduction starter, and seals -12 inHg dry-sump vacuum along the rear main journal flange.',
      manufacturing: {
        process: 'CNC Precision Bore & Dowel Pin Jig Grinding',
        machinery: '3-Axis CNC Bridge Mill',
        tolerance: 'Bellhousing bore concentricity runout ≤ 0.05 mm TIR',
        defectRisks: ['Dowel pin offset binding transmission pilot bearing & cracking input shaft'],
      },
      dimensions: {
        length: '95 mm Rear Bulkhead Flange × 510 mm Width × 365 mm Height',
        weight: '6.8 kg',
        formatted: '510 × 365 × 95 mm CNC Dowel-Indexed Transmission Bulkhead',
      },
      mechanicalRole: {
        forces: 'Reacts 2,300+ N·m clutch & transmission chassis reaction torque cleanly into rear motor mounts',
        motion: 'Stationary housing sealing rotating rear crankshaft seal surface',
      },
      connectedTo: ['v8-billet-block', 'v8-flywheel-clutch', 'v8-billet-crankshaft'],
      failureModes: [
        {
          mode: 'Vacuum seal lip inversion under excess dry-sump suction',
          cause: 'OEM positive-pressure seal flipping inward at -14 inHg crankcase vacuum',
          mitigation: 'Reverse-installed PTFE/Viton double-lip vacuum seal + external regulator poppet',
          severity: 'Medium',
        },
      ],
      engineeringReason:
        'Rigid billet mid-plate indexing keeps clutch hubs concentric past 7,800 RPM so high-speed sequential shifts never rattle input bearing races.',
      dataConfidence: 'Verified',
      assemblyDepth: 0,
      revealThreshold: 0.00,
    },
    {
      id: 'v8-dry-sump-pan',
      name: 'Baffled Low-Profile Dry-Sump Aluminum Pan & Scavenge Tray',
      cadId: 'TTV8-07',
      category: 'Lubrication & Crankcase Vacuum Containment',
      meshKey: 'Dry_Sump_Oil_Pan',
      explodeVector: [0, -0.68, 0],
      defaultColor: '#3d4a5c',
      material: {
        name: 'TIG-Welded CNC Billet 6061-T6 Sump Housing w/ Hardcoat Anti-Windage Baffles',
        grade: '6061-T6 Precision Rail + -12AN PTFE Scavenge Manifold Screens',
        type: 'Metal',
        density: '2.70 g/cm³',
        thermalConductivity: '167 W/(m·K)',
        operatingTemp: '104°C Bulk Hot Oil Sump Stream',
      },
      function:
        'Seals the bottom crankcase skirt while channeling spinning oil sling cleanly off Teflon/billet windage scrapers into 4 screened -12AN bottom scavenge pickups connected to the external 5-stage dry-sump oil pump.',
      manufacturing: {
        process: 'CNC Rail Flange Milling, Internal Kickout Louver TIG Welding, and Dark Hard-Anodized Passivation',
        machinery: 'CNC Milling Center + Vacuum Tightness Inspection Fixture',
        tolerance: 'Pan-to-block rail flatness ±0.08 mm',
        defectRisks: ['Screen clogging by RTV sealant crumbs starving pressure pump'],
      },
      dimensions: {
        length: '735 mm × 490 mm × 165 mm Swept Sump & Wing Reservoir',
        weight: '9.4 kg',
        formatted: '735 × 490 × 165 mm 4-Bay Scavenge Dry-Sump Pan w/ Windage Louvers',
      },
      mechanicalRole: {
        forces: 'Withstands -12 inHg continuous internal pan vacuum & 2G cornering splash loads',
        motion: 'Stationary vacuum sump basin enclosing lower crank & piston pack',
      },
      connectedTo: ['v8-billet-block', 'v8-billet-crankshaft', 'v8-forged-pistons-rods', 'v8-dry-sump-drive'],
      failureModes: [
        {
          mode: 'Aeration oil starvation at 2G braking/cornering',
          cause: 'Blocked scavenge mesh screen trapping foam in shallow sump trough',
          mitigation: 'Zero-RTV reusable Viton carrier rail gasket + 4-stage oversized wire-mesh pickups',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'Replacing deep wet oil pools with flat -12 inHg evacuated dry-sump scraping frees +35 parasitic horsepower while lowering engine CG by 95 mm.',
      dataConfidence: 'Verified',
      assemblyDepth: 0,
      revealThreshold: 0.00,
    },
    // =========================================================================
    // PRECISION INTERNAL SUBSYSTEMS REVEALED INSIDE OPENED ENGINE CORE
    // =========================================================================
    {
      id: 'v8-cylinder-head-left',
      name: 'Left Bank (-45°) CNC Billet 6-Bolt Head, Titanium Valves & MLS Gasket',
      cadId: 'TTV8-08L',
      category: 'Cylinder Heads & Valvetrain',
      meshKey: 'v8-cylinder-head-left',
      explodeVector: [-0.24, 0.23, 0],
      defaultColor: '#e2e8f0',
      material: {
        name: 'CNC 6061-T6 Billet Head + Ti-6Al-4V / Inconel 751 Valves + 5-Layer MLS Copper Gasket',
        grade: 'AMS 4027 6061-T6 + Ti-6Al-4V 2.25 in Intake / Inconel 751 Exhaust + C110 Copper Rings',
        type: 'Metal',
        density: '2.70 g/cm³ (Casting) / 4.43 g/cm³ (Ti Valves)',
        tensileStrength: '1,100 MPa (Inconel/Ti Valvetrain)',
        thermalConductivity: '152 W/(m·K)',
        operatingTemp: '240°C Port Floor / 860°C Exhaust Valve Seats',
      },
      function:
        'Flows 420 CFM per port into Cylinders 1-3-5-7 through CNC-profiled oval runners, housing 16 lightweight Titanium intake & Inconel exhaust valves under PAC-1225 dual conical springs, crimson Jesel-style shaft rockers, and a copper-ringed MLS head gasket sealing 185-bar boost firing pressure.',
      manufacturing: {
        process: '5-Axis CNC Porting, Beryllium-Copper Seat Shrink-Fit Insertion, Stellite Tip Grinds & Multi-Layer Stainless Fire-Ring Embossing',
        machinery: 'Rottler P69 5-Axis CNC Port Mill + Serdi Valve Seat Machine',
        tolerance: 'Combustion chamber volume ±0.3 cc; Valve guide clearance 0.032 mm',
        defectRisks: ['Exhaust seat heat recession under continuous boost', 'Valvetrain harmonic float above 7,800 RPM'],
      },
      dimensions: {
        length: '485 mm × 195 mm × 138 mm Left Bank CNC Head Assembly',
        weight: '16.9 kg (Bare CNC Casting + Valves, Springs, Rockers & MLS Gasket)',
        formatted: '485 × 195 × 138 mm Left (-45°) CNC 6-Bolt Head (420 CFM)',
      },
      mechanicalRole: {
        forces: '980 lbf open spring pressure + 185 bar MLS copper fire-ring clamping force',
        motion: '0.720 in valve reciprocation actuated via Jesel shaft roller rockers at 0.5× crank RPM',
      },
      connectedTo: ['v8-billet-block', 'v8-valve-cover-left', 'v8-solid-roller-camshaft', 'v8-dual-fuel-rails', 'v8-turbo-header-left'],
      failureModes: [
        {
          mode: 'MLS fire-ring combustion blowby or valve spring surge float',
          cause: 'Boost detonation exceeding 220 bar or intake pressure lifting heavy steel valves off seat',
          mitigation: '6-bolt-per-cylinder ARP L19 clamping studs + 2.25 in Ti-6Al-4V intake valves w/ PAC-1225 dual springs',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'Separating the CNC cylinder head cleanly between the block sleeves and crimson valve covers reveals the multi-layer copper fire rings, valvetrain springs, and rocker geometry responsible for 2,040+ HP volumetric efficiency.',
      dataConfidence: 'Verified',
      assemblyDepth: 1,
      revealThreshold: 0.12,
    },
    {
      id: 'v8-cylinder-head-right',
      name: 'Right Bank (+45°) CNC Billet 6-Bolt Head, Titanium Valves & MLS Gasket',
      cadId: 'TTV8-08R',
      category: 'Cylinder Heads & Valvetrain',
      meshKey: 'v8-cylinder-head-right',
      explodeVector: [0.24, 0.23, 0],
      defaultColor: '#e2e8f0',
      material: {
        name: 'CNC 6061-T6 Billet Head + Ti-6Al-4V / Inconel 751 Valves + 5-Layer MLS Copper Gasket',
        grade: 'AMS 4027 6061-T6 + Ti-6Al-4V / Inconel 751 + C110 Copper Combustion Rings',
        type: 'Metal',
        density: '2.70 g/cm³',
        tensileStrength: '1,100 MPa (Valves)',
        thermalConductivity: '152 W/(m·K)',
        operatingTemp: '240°C Port Floor / 860°C Exhaust Seats',
      },
      function:
        'Symmetrically mirrors left-bank intake and exhaust gas dynamics across Cylinders 2-4-6-8 (+45°), pairing 420 CFM CNC runners, Beryllium-Copper seats, and crimson roller rockers with a 5-layer MLS copper-ring head gasket.',
      manufacturing: {
        process: 'Symmetrical 5-Axis CNC Port Milling, Manganese-Bronze Guide Honing & Spring Pressure Shim Balancing',
        machinery: 'Rottler P69 5-Axis CNC Port Mill',
        tolerance: 'Bank-to-bank port flow variance < 0.8%',
        defectRisks: ['Rocker shaft trunnion oil starvation on cold dry-sump priming'],
      },
      dimensions: {
        length: '485 mm × 195 mm × 138 mm Right Bank CNC Head Assembly',
        weight: '16.9 kg',
        formatted: '485 × 195 × 138 mm Right (+45°) CNC 6-Bolt Head (420 CFM)',
      },
      mechanicalRole: {
        forces: 'Identical 6-bolt deck clamping against 185 bar peak boost firing pulses',
        motion: '0.720 in valve lift actuated coaxially to right-bank cam lobes',
      },
      connectedTo: ['v8-billet-block', 'v8-valve-cover-right', 'v8-solid-roller-camshaft', 'v8-dual-fuel-rails', 'v8-turbo-header-right'],
      failureModes: [
        {
          mode: 'Rockershaft trunnion needle galling',
          cause: 'Delayed cold oil pressure ramp into overhead spray restrictors',
          mitigation: 'DLC-hardened chromoly rocker shafts & pressurized overhead spray bar lubrication',
          severity: 'High',
        },
      ],
      engineeringReason:
        'Equalizing left- and right-bank volumetric efficiency within 0.8% keeps cylinder EGTs dead even across the V8 at 26 PSI boost.',
      dataConfidence: 'Verified',
      assemblyDepth: 1,
      revealThreshold: 0.12,
    },
    {
      id: 'v8-dual-fuel-rails',
      name: '16-Injector CNC Dual-Fuel Rails (91 Oct + E85 Octane-on-Demand)',
      cadId: 'TTV8-09',
      category: 'Dual-Fuel Injection Architecture',
      meshKey: 'v8-dual-fuel-rails',
      explodeVector: [0, 0.36, 0],
      defaultColor: '#ef4444',
      material: {
        name: 'Type-III Crimson Anodized 6061-T6 Fuel Rails + 16 Flow-Matched Injectors',
        grade: 'MIL-A-8625 6061-T6 (-8AN ORB) + E85-Compatible Viton O-Rings',
        type: 'Metal',
        density: '2.70 g/cm³',
      },
      function:
        'Floats between the V-valley and Alien plenum carrying 8 primary cruise injectors (91 octane pump fuel) and 8 massive secondary injectors (220 lb/hr E85) that stage automatically above 6 PSI boost for instant evaporative charge cooling.',
      manufacturing: {
        process: 'Extruded Bore Broaching, -8AN CNC Boss Threading & Ultrasonic Injector Flow Calibration',
        machinery: '4-Axis Horizontal Mill + ASNU Injector Flow Bench',
        tolerance: 'Dynamic flow match ±0.8% across all 16 injectors',
        defectRisks: ['Fuel pressure drop across #7/#8 cylinders during E85 secondary stage-in'],
      },
      dimensions: {
        length: '445 mm Parallel Dual-Injector Rails (Ø 19 mm Fuel Gallery)',
        weight: '3.2 kg',
        formatted: 'Dual-Stage -8AN CNC Billet Rails w/ 16 Solenoid Injectors',
      },
      mechanicalRole: {
        forces: 'Contains 4.0 bar base + 1:1 boost-referenced fuel pressure (up to 6.2 bar / 90 PSI)',
        motion: 'High-speed PWM fuel metering solenoids opening inside 0.65 ms latency',
      },
      connectedTo: ['v8-intake-plenum', 'v8-valve-cover-left', 'v8-valve-cover-right'],
      failureModes: [
        {
          mode: 'Secondary rail transient lean spike at boost tip-in',
          cause: 'Unprimed vapor pocket in secondary manifold crossover line',
          mitigation: 'Continuous deadhead-bypass pressure regulation across secondary rails',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'Combining pump gas cruise economy with high-latent-heat E85 boost fueling unlocks 2,040 HP without toxic race-fuel everyday commuting costs.',
      dataConfidence: 'Verified',
      assemblyDepth: 1,
      revealThreshold: 0.18,
    },
    {
      id: 'v8-solid-roller-camshaft',
      name: 'Gun-Drilled 8620 Tool-Steel Solid-Roller Camshaft & Lifter Set',
      cadId: 'TTV8-10',
      category: 'Valvetrain Timing & Phasing',
      meshKey: 'v8-solid-roller-camshaft',
      explodeVector: [0, 0.16, 0],
      defaultColor: '#94a3b8',
      material: {
        name: 'Carburized SAE 8620 Tool Steel Core w/ 62 HRC Superfinished Lobes',
        grade: '8620 Core Carburized Case + DLC Roller Lifter Axles',
        type: 'Metal',
        density: '7.85 g/cm³',
        tensileStrength: '1,180 MPa',
        hardness: '62 HRC (Lobes)',
      },
      function:
        'Rotates coaxially down the center V-cam tunnel at precisely 0.5× crankshaft speed with custom low-overlap twin-turbo lobe phasing (238°/242° @ .050", .720" lift, 115° LSA) preventing pressurized exhaust gas reversion.',
      manufacturing: {
        process: 'Centerless Grinding, Landis LT2 Continuous CNC Cam Lobe Grinding & Deep Cryogenic Heat Treat',
        machinery: 'Landis LT2 CNC Cam Grinder + Adcole Lobe Metrology Bench',
        tolerance: 'Lobe profile tolerance ±0.004 mm / Phasing accuracy ±0.10°',
        defectRisks: ['Lifter needle roller spalling under 980 lbf valve spring open loads'],
      },
      dimensions: {
        length: '535 mm × Ø 55 mm Roller Journal Core',
        weight: '4.1 kg',
        formatted: '535 mm Hollow 8620 Billet Solid-Roller Camshaft (.720 in Lift)',
      },
      mechanicalRole: {
        forces: '1,900 MPa Hertzian rolling lobe contact resisting 980 lbf spring pressure',
        motion: 'Synchronous rotary timing at 0.5× crank RPM (400–3,900 RPM cam speed)',
      },
      connectedTo: ['v8-billet-crankshaft', 'v8-timing-gear-set', 'v8-cylinder-head-left', 'v8-cylinder-head-right'],
      failureModes: [
        {
          mode: 'Hot-idle roller pin axle brinelling',
          cause: 'Insufficient zinc-phosphate extreme-pressure film at low pump speeds',
          mitigation: 'Dedicated pressurized lifter pin oil squirt orifices + DLC axle pins',
          severity: 'High',
        },
      ],
      engineeringReason:
        'Wide 115° lobe separation shuts overlap tight before pressurized 45 PSI pre-turbine exhaust gas can contaminate fresh intake charge.',
      dataConfidence: 'Verified',
      assemblyDepth: 2,
      revealThreshold: 0.20,
    },
    {
      id: 'v8-timing-gear-set',
      name: 'Billet 9-Keyway Double-Row Timing Chain & Cam/Crank Gear Set',
      cadId: 'TTV8-11',
      category: 'Camshaft-to-Crank Synchronization',
      meshKey: 'v8-timing-gear-set',
      explodeVector: [0, 0, 0.24],
      defaultColor: '#94a3b8',
      material: {
        name: 'Induction-Hardened SAE 8620 Crank & Cam Sprockets + Dual Pre-Stretched Alloy Roller Chain',
        grade: '8620 Case-Hardened Gears (58 HRC) + Billet Torrington Thrust Bearing',
        type: 'Metal',
        density: '7.85 g/cm³',
        tensileStrength: '1,240 MPa',
        hardness: '58 HRC',
      },
      function:
        'Indexes camshaft rotation at an exact 0.500× 4-stroke gear ratio behind the front timing cover via an 18-tooth steel crank gear, 36-tooth 9-keyway adjustable cam sprocket, double-row roller chain, and damped nylon guide rail.',
      manufacturing: {
        process: 'CNC Gear-Hobbed Involute Profile, Induction Tooth Hardening, Torrington Thrust Grinding & Pre-Stretch Chain Cycling',
        machinery: 'Liebherr CNC Gear Hobber + Induction Quench Cell',
        tolerance: 'Timing phase indexing ±0.25° crank angle; End-play 0.08 mm',
        defectRisks: ['Harmonic cam chain whip above 7,600 RPM without front tensioner'],
      },
      dimensions: {
        length: '165 mm Center-to-Center × 138 mm Width × 26 mm Stack',
        weight: '1.85 kg',
        formatted: '18T/36T 2:1 Billet Double-Row Roller Timing Set & Thrust Plate',
      },
      mechanicalRole: {
        forces: 'Absorbs peak 980 lbf valvetrain reverse torsion pulses & snap-shift decel transients',
        motion: 'Exact 2:1 crank-to-cam gear reduction locked coaxially along engine front nose',
      },
      connectedTo: ['v8-billet-crankshaft', 'v8-solid-roller-camshaft', 'v8-front-serpentine'],
      failureModes: [
        {
          mode: 'Chain harmonic lash jump or Torrington thrust washer galling',
          cause: 'Unchecked crankshaft torsional whip above 7,800 RPM',
          mitigation: 'ATI Super Damper nose isolation + billet Torrington roller thrust plate behind cam sprocket',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'A pre-stretched double-row billet roller chain with Torrington thrust backing absorbs violent valvetrain harmonics without adding heavy spur-gear backlash noise to dual knock sensors.',
      dataConfidence: 'Verified',
      assemblyDepth: 2,
      revealThreshold: 0.14,
    },
    {
      id: 'v8-billet-crankshaft',
      name: 'Bryant 4340 Billet Counterweighted Cross-Plane Crankshaft',
      cadId: 'TTV8-12',
      category: 'Rotating Powertrain & Torque Conversion',
      meshKey: 'v8-billet-crankshaft',
      explodeVector: [0, -0.44, 0],
      defaultColor: '#cbd5e1',
      material: {
        name: 'Vacuum-Melted AISI 4340 VAR Billet Steel (Plasma Nitrided)',
        grade: 'AMS 6414 VAR 4340 + 62 HRC Deep Nitride Journals',
        type: 'Metal',
        density: '7.85 g/cm³',
        tensileStrength: '1,380 MPa',
        yieldStrength: '1,210 MPa',
        hardness: '62 HRC',
      },
      function:
        'Converts 185-bar downward combustion forces across eight cross-plane offset pins into > 1,650 lb·ft driveline torque using eight knife-edge center counterweights to cancel torsional flexing at 7,800 RPM.',
      manufacturing: {
        process: 'Solid VAR 4340 Bar Turning, Gun-Drilled Cross Feeds, Deep-Fillet Rolling, Plasma Nitriding & Tungsten Mallory Balancing',
        machinery: 'Landis Orbital Crankpin Grinder + Schenck Rotational Balancer',
        tolerance: 'Journal roundness ≤ 0.0025 mm; Stroke indexing ±0.015°',
        defectRisks: ['Torsional whip harmonic fracture without tuned front elastomer damper'],
      },
      dimensions: {
        length: '618 mm (101.60 mm / 4.000 in Stroke)',
        diameter: 'Ø 64.77 mm Mains / Ø 53.34 mm Rod Journals',
        weight: '23.8 kg',
        formatted: '618 mm Bryant VAR 4340 Center-Counterweighted Billet Crank',
      },
      mechanicalRole: {
        forces: '2,300+ N·m twist torque & > 90 kN per-journal combustion bearing shock',
        motion: 'High-speed balanced crank rotation (800 – 7,800 RPM) on 5 main bearings',
      },
      connectedTo: ['v8-billet-block', 'v8-forged-pistons-rods', 'v8-flywheel-clutch', 'v8-crank-damper-pulley'],
      failureModes: [
        {
          mode: 'Rear flange torsional shear fatigue',
          cause: 'Abrupt clutch dump combined with high-order harmonic resonance',
          mitigation: '8-counterweight inertia symmetry + double-keyed ATI Super Damper snout',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'Solid billet VAR 4340 grain flow remains continuous through every fillet cheek—delivering 3× factory fatigue life.',
      dataConfidence: 'Verified',
      assemblyDepth: 1,
      revealThreshold: 0.16,
    },
    {
      id: 'v8-forged-pistons-rods',
      name: '8× Forged 2618 Dish Pistons & Titanium/4340 H-Beam Rods',
      cadId: 'TTV8-13',
      category: 'Reciprocating Combustion Assembly',
      meshKey: 'v8-forged-pistons-rods',
      explodeVector: [0, -0.24, 0],
      defaultColor: '#e2e8f0',
      material: {
        name: 'Forged 2618-T61 Pistons + H-Beam 4340/Ti Rods + ARP 625+ Bolts',
        grade: 'AA 2618-T61 Forging + Thermal-Barrier Ceramic Crown Coating',
        type: 'Metal',
        density: '2.76 g/cm³ (Pistons) / 7.85 g/cm³ (Rods)',
        tensileStrength: '1,790 MPa (Rod Bolts)',
      },
      function:
        'Captures 185-bar combustion expansion across Ø 104.78 mm crowns coated in ceramic thermal barrier and drives crankpins via 6.125-inch H-beam rods enduring 2,690+ Gs of upward reversal tension at TDC.',
      manufacturing: {
        process: 'Closed-Die Forging, 5-Axis Valve Relief CNC Milling, Skirt Moly Coating & Gram Weight-Matching',
        machinery: 'Mazak Multi-Tasking Center + H-Beam Rod Hone',
        tolerance: 'Piston-to-wall honed clearance 0.115 mm; Assembly weight match ±0.5 g',
        defectRisks: ['Top ring gap end-butting breaking ring land under extended 30 PSI pulls'],
      },
      dimensions: {
        diameter: 'Ø 104.78 mm (4.125 in) Pistons / 155.58 mm Center-to-Center Rods',
        weight: '8.4 kg (Full 8-Cylinder Reciprocating Kit)',
        formatted: '8× Ø 104.8 mm Forged 2618 Boost Pistons + 155.6 mm H-Beam Rods',
      },
      mechanicalRole: {
        forces: '145 kN downward firing push & ~31 kN upward TDC tensile stretch per cylinder',
        motion: '101.60 mm linear bore stroke articulated across ±45° V8 banks',
      },
      connectedTo: ['v8-billet-crankshaft', 'v8-billet-block', 'v8-dry-sump-pan'],
      failureModes: [
        {
          mode: 'Top piston ring butt-weld lockup',
          cause: 'Extreme high-boost heat expanding steel ring circumference completely shut',
          mitigation: 'Precision-filed 0.028 in (0.71 mm) top ring end-gap + thick 0.250 in crown land',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'Malleable low-silicon 2618 alloy flexes slightly under transient detonation heat shocks instead of shattering like brittle hypereutectic pistons.',
      dataConfidence: 'Verified',
      assemblyDepth: 1,
      revealThreshold: 0.20,
    },
    {
      id: 'v8-turbo-cartridge-left',
      name: 'Left Mirror 76mm Ceramic CHRA, Billet Wheel & 46mm Wastegate',
      cadId: 'TTV8-14L',
      category: 'Turbocharger Rotordynamics',
      meshKey: 'v8-turbo-cartridge-left',
      explodeVector: [-0.64, -0.02, -0.58],
      defaultColor: '#38bdf8',
      material: {
        name: 'Forged 2618 LH Impeller, Inconel 713C Turbine & Si₃N₄ Ceramic Bearings',
        grade: 'AMS 4132 Forging + Inconel 713C Superalloy + Angular Ceramic Cage',
        type: 'Metal',
        density: '2.76 g/cm³ / 7.91 g/cm³',
        tensileStrength: '1,050 MPa',
        operatingTemp: '920°C Turbine / 28°C Comp Inlet',
      },
      function:
        'Extracts exhaust jet energy inside the left mirror housing up to 135,000 RPM on dual ceramic ball-bearing races, accelerating charge air to supersonic tip speeds via a 5-axis reverse-cut 10-blade forged 2618 compressor wheel.',
      manufacturing: {
        process: '5-Axis Point-Milled Left-Hand Compressor Foil + EBW Inconel Shaft Weld + VSR G0.4 Balancing',
        machinery: 'Hermle C32U 5-Axis Mill + Schenck VSR Balancer',
        tolerance: 'VSR balance < 0.002 mg·mm; Blade-tip gap 0.20 mm',
        defectRisks: ['Supersonic compressor surge wheel flutter on abrupt throttle shut'],
      },
      dimensions: {
        diameter: 'Ø 76 mm Inducer / Ø 102 mm Exducer Billet Wheel',
        weight: '4.6 kg (Rotating CHRA Cartridge)',
        formatted: '76/75mm Mirror-LH Ceramic Ball-Bearing Billet CHRA Core',
      },
      mechanicalRole: {
        forces: '850 N axial compressor-to-turbine thrust carried by dual ceramic ball bearings',
        motion: 'High-speed rotation (up to 135,000 RPM) paired mirror-opposite RH cartridge',
      },
      connectedTo: ['v8-turbo-header-left'],
      failureModes: [
        {
          mode: 'Hot shutdown oil coking seizure',
          cause: 'Heat soak baking stagnant bearing oil into carbon varnish',
          mitigation: 'Cross-flow 7075 billet water-cooled CHRA jacket',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'Ceramic Si₃N₄ ball bearings drop rotating friction torque by 40% vs oil bushings—cutting boost spool threshold nearly 500 RPM.',
      dataConfidence: 'Verified',
      assemblyDepth: 2,
      revealThreshold: 0.24,
    },
    {
      id: 'v8-turbo-cartridge-right',
      name: 'Right Mirror Counter-Rotating 76mm Ceramic CHRA & 46mm Wastegate',
      cadId: 'TTV8-14R',
      category: 'Turbocharger Rotordynamics',
      meshKey: 'v8-turbo-cartridge-right',
      explodeVector: [0.64, -0.02, -0.58],
      defaultColor: '#38bdf8',
      material: {
        name: 'Forged 2618 RH Counter-Cut Impeller & Inconel 713C Turbine',
        grade: 'AMS 4132 Billet + Inconel 713C + Si₃N₄ Bearing Stack',
        type: 'Metal',
        density: '2.76 g/cm³ / 7.91 g/cm³',
        tensileStrength: '1,050 MPa',
      },
      function:
        'Counter-rotates symmetrically opposite the left-hand turbo up to 135,000 RPM, canceling net gyroscopic torque while matching compressor airflow curves within ±1.2% across the 427 V8 plenum.',
      manufacturing: {
        process: 'Opposite-Helix 5-Axis Impeller Milling + Dynamic Flow Calibration',
        machinery: 'Hermle C32U 5-Axis Mill + VSR Rig',
        tolerance: 'Flow curve match ±1.2% against LH twin',
        defectRisks: ['Bearing contamination from metallic oil pan debris'],
      },
      dimensions: {
        diameter: 'Ø 76 mm Inducer / Ø 102 mm Exducer Counter-Rotating',
        weight: '4.6 kg',
        formatted: '76/75mm Mirror-RH Counter-Rotating Ball-Bearing CHRA',
      },
      mechanicalRole: {
        forces: 'Balanced equal & opposite aerodynamic swirl canceling shaft precession',
        motion: 'Counter-rotating 135,000 RPM wheel & shaft assembly',
      },
      connectedTo: ['v8-turbo-header-right'],
      failureModes: [
        {
          mode: 'Exducer blade fatigue from unmetered boost spikes',
          cause: 'Boost controller solenoid line leak driving > 36 PSI shaft overspeed',
          mitigation: 'Twin 46mm pneumatic wastegates + ECU overboost fuel cut @ 33 PSI',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'Opposite compressor blade curl pulls fresh air smoothly along an exact bilateral path matching the left bank.',
      dataConfidence: 'Verified',
      assemblyDepth: 2,
      revealThreshold: 0.24,
    },
    {
      id: 'v8-crank-damper-pulley',
      name: 'ATI Super Damper Harmonic Balancer & 8-Rib Pulley Hub',
      cadId: 'TTV8-15',
      category: 'Torsional Damping & Snout Drive',
      meshKey: 'v8-crank-damper-pulley',
      explodeVector: [0, 0, 0.86],
      defaultColor: '#0ea5e9',
      material: {
        name: 'SFI 18.1 4140 Steel Inertia Ring w/ 7075-T6 Hardcoat Outer Shell',
        grade: '4140 Inertia Ring + Durometer Elastomer Rings + 7075-T6',
        type: 'Metal',
        density: '5.40 g/cm³ (Composite Mass)',
        tensileStrength: '570 MPa',
      },
      function:
        'Suppresses destructive crank snout torsional vibration harmonics past 7,800 RPM via enclosed steel inertia rings floating inside tuned elastomer O-rings behind the 8-rib serpentine nose drive.',
      manufacturing: {
        process: 'CNC Billet Turning, Dynamic Grooving, Laser Timing Index & SFI 18.1 Balance',
        machinery: 'Mazak Multi-Axis Lathe',
        tolerance: 'Press interference 0.025 mm; Runout ≤ 0.02 mm',
        defectRisks: ['Hub spin on snout under high accessory torque shocks'],
      },
      dimensions: {
        diameter: 'Ø 180 mm (7.074 in) SFI 18.1 Elastomeric Inertia Damper',
        weight: '4.6 kg',
        formatted: 'Ø 180 mm ATI Super Damper & 8-Rib Billet Pulley Hub',
      },
      mechanicalRole: {
        forces: 'Shears 3rd- and 4th-order torsional crank impulses into heat inside tuned O-rings',
        motion: 'Coaxial 1:1 rotation locked on double-keyed crankshaft snout',
      },
      connectedTo: ['v8-billet-crankshaft', 'v8-front-serpentine'],
      failureModes: [
        {
          mode: 'Crank snout keyway shear / timing ring slip',
          cause: 'High-grip alternator & oil drive transient load slamming single key',
          mitigation: 'Dual 1/4-inch chromoly snout keys + 240 lb·ft ARP crank bolt',
          severity: 'High',
        },
      ],
      engineeringReason:
        'Elastomer-decoupled inertia rings protect oil pump mandrels and gearsets from snapping under sudden boosted RPM jumps.',
      dataConfidence: 'Verified',
      assemblyDepth: 1,
      revealThreshold: 0.16,
    },
    {
      id: 'v8-dry-sump-drive',
      name: '5-Stage Billet Dry-Sump Scavenge Pump & HTD Cogged Drive',
      cadId: 'TTV8-16',
      category: 'Dry-Sump Pump Kinematics',
      meshKey: 'v8-dry-sump-drive',
      explodeVector: [0, 0, 0.40],
      defaultColor: '#f59e0b',
      material: {
        name: 'Type-III Hardcoat 7075-T6 Curvilinear HTD Gear Sprocket',
        grade: '7075-T6 Hard Anodized (8mm HTD Tooth Profile)',
        type: 'Metal',
        density: '2.81 g/cm³',
      },
      function:
        'Turns the 5-stage external dry-sump vacuum & pressure pump synchronously from the crank snout without slip across 8mm Kevlar-cord HTD cog teeth.',
      manufacturing: {
        process: 'CNC Gear-Hobbed Curvilinear Profile + Laser Balanced Billet Hub',
        machinery: 'CNC Gear Hobbing Center',
        tolerance: 'Tooth pitch error ≤ 0.015 mm',
        defectRisks: ['FOD gravel snipping cogged belt cogs'],
      },
      dimensions: {
        diameter: 'Ø 96 mm 28-Tooth Billet HTD Drive Hub',
        weight: '0.85 kg',
        formatted: 'Ø 96 mm Hardcoat HTD Dry-Sump Mandrel Sprocket',
      },
      mechanicalRole: {
        motion: 'Zero-slip cog drive driving 5-stage oil scavenge pump',
      },
      connectedTo: ['v8-front-serpentine', 'v8-dry-sump-pan'],
      failureModes: [
        {
          mode: 'Dry-sump drive belt derailment',
          cause: 'Misaligned pump bracket shims on track curbs',
          mitigation: 'Flanged dual guide rims & rigid billet pump mount',
          severity: 'Critical',
        },
      ],
      engineeringReason:
        'Positive-tooth HTD drive preserves 95 PSI oiling and -12 inHg pan vacuum even when cold viscous oil loads surge.',
      dataConfidence: 'Verified',
      assemblyDepth: 2,
      revealThreshold: 0.24,
    },
    {
      id: 'v8-flywheel-clutch',
      name: 'SFI 29.1 Billet Chromoly Flywheel & Twin Carbon Clutch',
      cadId: 'TTV8-17',
      category: 'Driveline Torque Coupling',
      meshKey: 'v8-flywheel-clutch',
      explodeVector: [0, 0, -0.82],
      defaultColor: '#dc2626',
      material: {
        name: 'SFI Certified 4140 Billet Steel Flywheel & Carbon-Carbon Twin Discs',
        grade: '4140 Chromoly + Aerospace CVI Carbon-Carbon Friction Packs',
        type: 'Composite',
        density: '6.20 g/cm³',
        tensileStrength: '1,020 MPa',
      },
      function:
        'Smooths crank combustion harmonics and transmits over 1,650 lb·ft torque into the sequential transmission spline through twin high-thermal-capacity carbon-carbon plates.',
      manufacturing: {
        process: 'CNC Turret Turning, Ring Gear Induction Hardening & SFI 9,000 RPM Burst Certification',
        machinery: 'CNC Lathe + SFI Spin-Pit Containment Cell',
        tolerance: 'Face runout ≤ 0.05 mm',
        defectRisks: ['Spline fretting or pressure-hat warpage on drag slip launches'],
      },
      dimensions: {
        diameter: 'Ø 358 mm (168-Tooth Ring Gear) / Twin Ø 240 mm Carbon Discs',
        weight: '11.6 kg',
        formatted: 'Ø 358 mm SFI Chromoly Flywheel & Twin Carbon Clutch',
      },
      mechanicalRole: {
        forces: 'Holds > 2,200 N·m driveline shock torque with 18 kN diaphragm clamp force',
        motion: 'Coaxial high-RPM clutch power coupling behind crankshaft',
      },
      connectedTo: ['v8-rear-bellhousing', 'v8-billet-crankshaft'],
      failureModes: [
        {
          mode: 'Centrifugal diaphragm lever lockout',
          cause: 'Unbalanced high-RPM centrifugal weights fighting release fork',
          mitigation: 'Low-profile counterweighted crimson billet diaphragm assembly',
          severity: 'High',
        },
      ],
      engineeringReason:
        'Carbon-carbon friction actually gains coefficient (μ = 0.45 → 0.58) as launch slip temperatures rise—refusing to fade.',
      dataConfidence: 'Verified',
      assemblyDepth: 1,
      revealThreshold: 0.16,
    },
  ],
  materials: [
    {
      name: 'CNC Forged Billet 6061-T6 Aluminum',
      percentage: 42,
      color: '#d8e0ea',
      category: 'Structural Engine & Plenum Billet',
      usedIn: ['427 Billet V8 Block', 'Alien Sheet Plenum', 'Finned Valve Covers', 'Dry-Sump Oil Pan'],
      properties: [
        { key: 'Tensile Strength', value: '310 MPa (T6 Aged Plate Forging)' },
        { key: 'Thermal Conductivity', value: '167 W/(m·K)' },
        { key: 'Density', value: '2.70 g/cm³ (-55 kg vs Cast Iron)' },
      ],
      advantages: ['100% porosity-free billet forging survives 32 PSI continuous boost pressure', 'High heat conductivity sheds combustion soak quickly'],
      disadvantages: ['Requires cold piston-to-wall honed clearance calibration during thermal warmup'],
      alternatives: ['Compacted Graphite Iron (CGI) for 3,500+ HP dedicated drag racing'],
      selectionRationale: 'Billet 6061-T6 cuts crucial front-axle nose weight while exceeding factory sand-cast block fatigue margins.',
    },
    {
      name: 'AISI 321 Stainless & HK30 Heat-Resisting Steel',
      percentage: 22,
      color: '#e09145',
      category: '920°C Exhaust & Mirror Scrolls',
      usedIn: ['Left/Right 321SS Headers & Mirror 76mm Scrolls'],
      properties: [
        { key: 'Continuous EGT Ceiling', value: '950°C Titanium-Stabilized Carbide Lattice' },
        { key: 'Yield @ 750°C', value: '> 340 MPa' },
      ],
      advantages: ['Resists intergranular thermal cracking along high-stress header collectors'],
      disadvantages: ['Significant longitudinal thermal expansion requiring V-band/slip decoupling'],
      alternatives: ['Inconel 625 Thin-Wall Hydroformed Headers (Formula/WEC cost tier)'],
      selectionRationale: 'Titanium-stabilized 321 stainless withstands thousands of extreme boost heat cycles cleanly.',
    },
    {
      name: 'Vacuum-Melted AISI 4340 & 8620 Alloy Steels',
      percentage: 20,
      color: '#94a3b8',
      category: 'High-Fatigue Rotating Core',
      usedIn: ['Bryant Billet Crankshaft', 'H-Beam Connecting Rods', 'Solid-Roller Camshaft', 'SFI Flywheel'],
      properties: [
        { key: 'Yield Strength (4340 VAR)', value: '1,210 MPa' },
        { key: 'Surface Case Hardness', value: '62 HRC Plasma Nitride' },
      ],
      advantages: ['Absorbs 2,690 G piston reversals & 2,300+ N·m twist load without cracking'],
      disadvantages: ['High machining hardness requires orbital cryo grinding'],
      alternatives: ['300M Maraging Billet Crankshaft'],
      selectionRationale: 'VAR 4340 provides uninterrupted grain continuity around high-stress crank fillets.',
    },
    {
      name: 'Forged 2618-T61 Aluminum & Ti-6Al-4V',
      percentage: 10,
      color: '#38bdf8',
      category: 'Reciprocating & Compressor Impellers',
      usedIn: ['8× Forged Boost Pistons', 'Dual 76mm Impeller Wheels', '2.25" Intake Valves'],
      properties: [
        { key: 'Ductility (2618 Alloy)', value: '10% Elongation Absorbs Detonation Shock' },
        { key: 'Mass Reduction (Ti-6Al-4V)', value: '-43% Lower Valve Reciprocating Inertia' },
      ],
      advantages: ['Prevents brittle ring-land fracture & expands safe RPM valve ceiling past 7,800 RPM'],
      disadvantages: ['Higher thermal expansion coefficient'],
      alternatives: ['4032 Street Forged Pistons (lower boost headroom)'],
      selectionRationale: 'Essential ductility and lightness inside high-boost 7,800 RPM combustion chambers.',
    },
    {
      name: 'Inconel 713C & Carbon-Carbon Composite',
      percentage: 6,
      color: '#dc2626',
      category: 'Superalloy Turbines & Driveline Friction',
      usedIn: ['76mm Turbine Wheels', 'Exhaust Valves', 'Twin-Disc Carbon Clutch'],
      properties: [
        { key: 'Turbine Spin Velocity', value: '135,000 RPM @ 920°C Continuous Gas Flow' },
        { key: 'Clutch Thermal Friction', value: 'μ = 0.45 → 0.58 Under Load Heat' },
      ],
      advantages: ['Immune to creep deformation & high-torque launch fade'],
      disadvantages: ['Costly vacuum investment casting & EBW welding'],
      alternatives: ['TiAl Gamma Aluminide Wheels (ultralight pro builds)'],
      selectionRationale: 'Guaranteed survivability inside white-hot exhaust turbines and 1,650 lb·ft launches.',
    },
  ],
  howItWorks: [
    {
      step: 1,
      title: 'Symmetrical Twin-Turbo Enthalpy Extraction (Up to 135,000 RPM)',
      description:
        'Exhaust pulses from left & right CNC heads route identically down 321SS equal-length headers into counter-rotating 76mm Inconel turbines, compressing clean intake air up to 26–32 PSI boost with mirror symmetry.',
      activeComponentIds: ['v8-turbo-header-left', 'v8-turbo-header-right', 'v8-turbo-housing-left', 'v8-turbo-housing-right', 'v8-turbo-cartridge-left', 'v8-turbo-cartridge-right'],
      forcesDescription: 'Turbine inlet pressure ~2.8 bar; Impeller exducer tip velocity > 460 m/s.',
    },
    {
      step: 2,
      title: 'Dual-Fuel Stratified Injection Inside the Alien Plenum',
      description:
        'Pressurized charge floods the tapered 6061 sheet-metal plenum. At cruise, 8 Primary injectors spray 91-octane fuel; above 6 PSI boost, 8 Secondary E85 injectors surge on, drop charge heat by 35°C chemically, and support 2,040+ HP.',
      activeComponentIds: ['v8-intake-plenum', 'v8-dual-fuel-rails', 'v8-cylinder-head-left', 'v8-cylinder-head-right', 'v8-valve-cover-left', 'v8-valve-cover-right'],
      forcesDescription: '4.0–6.2 bar boost-referenced differential rail pressure.',
    },
    {
      step: 3,
      title: 'High-Pressure Four-Stroke Cycle (1-8-7-2-6-5-4-3) & Cam Phasing',
      description:
        'An 8620 billet roller camshaft phases titanium intake & Inconel exhaust valves tightly at 0.5× crank speed along the 1-8-7-2-6-5-4-3 cross-plane LS firing order, sealing 185-bar combustion atop forged 2618 dish pistons reciprocating across ±45° Darton sleeves.',
      activeComponentIds: ['v8-solid-roller-camshaft', 'v8-timing-gear-set', 'v8-forged-pistons-rods', 'v8-billet-block'],
      forcesDescription: '~145 kN downward combustion thrust per Ø 104.8 mm piston.',
    },
    {
      step: 4,
      title: 'Crankshaft Torque Conversion & -12 inHg Dry-Sump Scavenging',
      description:
        'The Bryant VAR 4340 billet crank delivers > 1,650 lb·ft through an ATI Super Damper and SFI Twin-Carbon clutch while the HTD-driven 5-stage dry-sump pulls -12 inHg pan vacuum, recovering +35 HP of oil windage drag.',
      activeComponentIds: ['v8-billet-crankshaft', 'v8-flywheel-clutch', 'v8-rear-bellhousing', 'v8-crank-damper-pulley', 'v8-dry-sump-drive', 'v8-front-serpentine', 'v8-dry-sump-pan'],
      forcesDescription: '2,040 BHP @ 7,200 RPM; Crank torsional output ~2,300 N·m.',
    },
  ],
  engineeringEquations: [
    {
      id: 'eq-ttv8-horsepower',
      title: 'Twin-Turbo V8 Boost-Normalized Horsepower & Torque',
      discipline: 'Thermal',
      latex: 'P_{\\text{BHP}} = \\frac{\\tau \\cdot N}{5252}, \\quad \\tau \\propto \\frac{V_d \\cdot \\text{PR} \\cdot \\eta_v \\cdot \\text{BMEP}_{\\text{base}}}{4\\pi}',
      explanation:
        'Calculates boosted crankshaft output across 427 cu in (7.00 L) displacement, pressure ratio PR, and high-RPM CNC head flow volumetric efficiency.',
      variables: [
        { symbol: 'P_BHP', name: 'Crankshaft Brake Horsepower', unit: 'HP', objectValue: '2,040 HP (@ 26 PSI, 7,200 RPM)' },
        { symbol: 'τ', name: 'Peak Shaft Torque', unit: 'lb·ft', objectValue: '1,650 lb·ft (@ 6,200 RPM)' },
        { symbol: 'PR', name: 'Manifold Pressure Ratio', unit: 'ratio', objectValue: '2.77 : 1 (26 PSI Boost)' },
      ],
      interactiveCalculator: {
        calculate: (inputs) => {
          const { boostPsi, rpm } = inputs;
          const pr = (14.7 + boostPsi) / 14.7;
          const naTorque = 565;
          const volFactor = 0.88 + 0.14 * Math.sin(Math.min(1, rpm / 7400) * Math.PI);
          const torqueLbFt = naTorque * pr * 1.07 * volFactor;
          const bhp = (torqueLbFt * rpm) / 5252;
          return {
            result: Math.round(bhp),
            unit: 'HP',
            formatted: `${Math.round(bhp).toLocaleString()} HP (${Math.round(torqueLbFt).toLocaleString()} lb·ft; PR = ${pr.toFixed(2)}:1)`,
            interpretation:
              bhp >= 2000
                ? 'Dual-Fuel E85 Full Hypercar Boost Band (>2,000 HP): requires secondary 220 lb/hr rails & dry-sump vacuum regulation.'
                : 'Responsive Street/Track Twin-76mm Powerband.',
          };
        },
        inputs: [
          { key: 'boostPsi', label: 'Twin-Turbo Boost Gauge Pressure', min: 7, max: 32, step: 1, default: 26, unit: 'PSI' },
          { key: 'rpm', label: 'Crankshaft Speed', min: 3000, max: 7800, step: 200, default: 7200, unit: 'RPM' },
        ],
      },
    },
    {
      id: 'eq-ttv8-piston-g',
      title: 'Mean Piston Speed & Peak TDC Rod Tensile Acceleration',
      discipline: 'Mechanical',
      latex: '\\bar{v}_p = 2 \\cdot S \\cdot \\frac{N}{60}, \\quad G_{\\max} \\approx \\frac{r \\omega^2 (1 + r/L)}{g}',
      explanation:
        'Evaluates boundary lubrication velocity limit and upward inertial G-forces stressing forged pistons and ARP 625+ connecting rod bolts at Top Dead Center.',
      variables: [
        { symbol: 'v_p', name: 'Mean Piston Velocity', unit: 'm/s', objectValue: '24.38 m/s (@ 7,200 RPM)' },
        { symbol: 'S', name: 'Crankshaft Stroke', unit: 'mm', objectValue: '101.60 mm (4.000 in)' },
        { symbol: 'G_max', name: 'Peak TDC Acceleration', unit: 'G', objectValue: '~2,690 Gs (@ 7,200 RPM)' },
      ],
      interactiveCalculator: {
        calculate: (inputs) => {
          const { strokeMm, rpm } = inputs;
          const strokeM = strokeMm / 1000;
          const rM = strokeM / 2;
          const rodM = 0.15558;
          const omega = (2 * Math.PI * rpm) / 60;
          const meanSpeed = (2 * strokeM * rpm) / 60;
          const peakGs = (rM * omega * omega * (1 + rM / rodM)) / 9.80665;
          return {
            result: Math.round(peakGs),
            unit: 'Gs',
            formatted: `${Math.round(peakGs).toLocaleString()} Gs (Piston Velocity = ${meanSpeed.toFixed(1)} m/s)`,
            interpretation:
              meanSpeed > 26
                ? 'Extreme reciprocating speed > 26 m/s: demands Ti/4340 H-beam rods and cryo-plasma oil-film retention.'
                : 'Balanced forged rotating endurance margin.',
          };
        },
        inputs: [
          { key: 'strokeMm', label: 'Crankshaft Stroke', min: 88, max: 108, step: 2, default: 101.6, unit: 'mm' },
          { key: 'rpm', label: 'Redline Speed', min: 5500, max: 8200, step: 100, default: 7200, unit: 'RPM' },
        ],
      },
    },
    {
      id: 'eq-ttv8-compressor-temp',
      title: 'Adiabatic Compressor Charge-Air Discharge Temperature',
      discipline: 'Thermal',
      latex: 'T_{2} = T_1 \\left[ 1 + \\frac{\\text{PR}^{(\\gamma - 1)/\\gamma} - 1}{\\eta_c} \\right]',
      explanation:
        'Models compressed charge heat leaving the mirror 76mm compressors prior to intercooling and E85 secondary rail vaporization.',
      variables: [
        { symbol: 'T_1', name: 'Ambient Compressor Entry', unit: 'K', objectValue: '298 K (25°C)' },
        { symbol: 'PR', name: 'Compressor Pressure Ratio', unit: 'ratio', objectValue: '2.77 : 1' },
        { symbol: 'η_c', name: 'Adiabatic Efficiency', unit: '%', objectValue: '78%' },
      ],
      interactiveCalculator: {
        calculate: (inputs) => {
          const { boostPsi, efficiencyPct } = inputs;
          const pr = (14.7 + boostPsi) / 14.7;
          const eta = efficiencyPct / 100;
          const gamma = 1.4;
          const t2K = 298.15 * (1 + (Math.pow(pr, (gamma - 1) / gamma) - 1) / eta);
          const t2C = t2K - 273.15;
          return {
            result: Math.round(t2C),
            unit: '°C',
            formatted: `${Math.round(t2C)}°C (${Math.round(t2C * 1.8 + 32)}°F) Compressor Outlet`,
            interpretation:
              t2C > 165
                ? 'High charge heat: requires dual air-to-water intercooling + secondary E85 evaporative intake cooling.'
                : 'Cool high-density intake charge inside efficient 76mm island.',
          };
        },
        inputs: [
          { key: 'boostPsi', label: 'Manifold Boost Gauge', min: 8, max: 34, step: 1, default: 26, unit: 'PSI' },
          { key: 'efficiencyPct', label: 'Wheel Adiabatic Efficiency', min: 65, max: 82, step: 1, default: 78, unit: '%' },
        ],
      },
    },
  ],
  manufacturingTimeline: [
    {
      stepNumber: 1,
      stageName: '5-Axis Billet 6061-T6 Crankcase & Head Machining',
      description:
        'Aerospace 6061-T6 plate forgings receive 64 hours of 5-axis CNC roughing and finish contouring, Darton MID ductile sleeves, and torque-plate diamond honing.',
      machinery: '5-Axis CNC Machining Center + Sunnen Torque-Plate Hone',
      tolerance: 'Line-bore coaxality ±0.004 mm / Deck flatness ±0.012 mm',
      materialReq: 'AMS 4027 6061-T6 Forging + Ductile Liners',
      qualityChecks: ['CMM line-bore cylindricity audit', '4.5 bar helium water-jacket pressure test'],
      commonDefects: ['Sleeve vertical deck drop under uneven clamping torque'],
    },
    {
      stepNumber: 2,
      stageName: 'Mirror-Image 321SS Header Fabrication & Dual-Fuel Plenum Welding',
      description:
        'Back-purged 321 stainless primaries mate cleanly to mirrored LH/RH T4 collector flanges while the 6061 Alien plenum receives 16 precision fuel injector bosses.',
      machinery: 'Mandrel Tube Bender + Orbital Argon Purge TIG + Schenck VSR Balancer',
      tolerance: 'Mirror-pair flow match ±1.2% / VSR turbo balance < 0.002 mg·mm',
      materialReq: 'AISI 321 Stainless + Billet 2618 Wheels + Inconel 713C',
      qualityChecks: ['140,000 RPM VSR spin balance', '90 PSI fuel rail pressure integrity'],
      commonDefects: ['Assymetric collector swirl driving uneven bank EGT'],
    },
    {
      stepNumber: 3,
      stageName: 'Blueprint Rotating Balancing & Full-Boost Dyno Validation',
      description:
        'Pistons, rods, and the VAR 4340 billet crank are weight-matched within 0.5 g, dry-sump vacuum primed to -12 inHg, and pull-tested to 2,040+ HP under closed-loop wideband control.',
      machinery: 'SuperFlow SF-902 Engine Dynamometer + Closed-Loop CO₂ Boost Rig',
      tolerance: 'Dynamic assembly unbalance < 0.5 g·in',
      materialReq: 'VAR 4340 Billet Crank + Forged 2618 Kit',
      qualityChecks: ['Per-cylinder EGT trim verification', 'Zero leakdown blow-by past 26 PSI'],
      commonDefects: ['Cold ring-gap pinch during high-load thermal stabilization'],
    },
  ],
  relationships: [
    { sourceId: 'v8-cylinder-head-left', targetId: 'v8-turbo-header-left', interactionType: 'transfers', description: 'Channels 920°C exhaust gas from cylinders 1-3-5-7 directly into left mirror 76mm turbine.' },
    { sourceId: 'v8-cylinder-head-right', targetId: 'v8-turbo-header-right', interactionType: 'transfers', description: 'Channels exhaust pulses symmetrically from cylinders 2-4-6-8 into right counter-rotating scroll.' },
    { sourceId: 'v8-dual-fuel-rails', targetId: 'v8-intake-plenum', interactionType: 'conducts', description: 'Injects staged 91-octane cruise and high-flow E85 charge cooling cleanly into Alien runners.' },
    { sourceId: 'v8-billet-crankshaft', targetId: 'v8-timing-gear-set', interactionType: 'transfers', description: 'Indexes 2:1 double-row roller chain drive phasing solid-roller camshaft lobes to within ±0.25°.' },
    { sourceId: 'v8-forged-pistons-rods', targetId: 'v8-billet-crankshaft', interactionType: 'pushes', description: 'Translates 185-bar combustion pushes into >1,650 lb·ft shaft torque.' },
    { sourceId: 'v8-billet-crankshaft', targetId: 'v8-flywheel-clutch', interactionType: 'transfers', description: 'Delivers continuous rotating engine torque across SFI twin carbon discs.' },
    { sourceId: 'v8-dry-sump-drive', targetId: 'v8-dry-sump-pan', interactionType: 'supports', description: 'Synchronizes 5-stage scavenge pumping maintaining -12 inHg pan vacuum.' },
  ],
  whatIfParameters: [
    {
      id: 'param-ttv8-boost',
      label: 'Twin-Turbo Boost Gauge Pressure',
      component: 'Mirror 76mm Twin Turbos & Fuel Rails',
      min: 8,
      max: 32,
      defaultValue: 26,
      unit: 'PSI',
      impactMetrics: [
        {
          name: 'Estimated Crank Output',
          calculate: (val) => {
            const hp = Math.round(730 * ((14.7 + val) / 14.7));
            const pct = Math.round(((hp - 2020) / 2020) * 100);
            return {
              changePercent: pct,
              valueStr: `${hp.toLocaleString()} HP / ${Math.round(hp * 0.81).toLocaleString()} lb·ft`,
              status: val >= 29 ? 'warning' : 'optimal',
              explanation: val >= 29 ? 'High-boost ceiling: secondary E85 injectors & CO₂ dome boost control active.' : 'Balanced dual-fuel street/track equilibrium.',
            };
          },
        },
        {
          name: 'Peak Cylinder Firing Pressure',
          calculate: (val) => {
            const bar = Math.round(72 * ((14.7 + val) / 14.7));
            const pct = Math.round(((bar - 185) / 185) * 100);
            return {
              changePercent: pct,
              valueStr: `${bar} bar (${Math.round(bar * 14.5)} PSI)`,
              status: bar > 205 ? 'critical' : bar > 175 ? 'warning' : 'optimal',
              explanation: bar > 205 ? 'Extreme combustion clamping pressure: requires 6-bolt billet head studs.' : 'Safely clamped across copper/MLS O-ring decks.',
            };
          },
        },
      ],
    },
    {
      id: 'param-ttv8-rpm',
      label: 'Crankshaft Redline Speed',
      component: 'Bryant Crank & Valvetrain',
      min: 5500,
      max: 8200,
      defaultValue: 7200,
      unit: 'RPM',
      impactMetrics: [
        {
          name: 'TDC Piston Inertial Load',
          calculate: (val) => {
            const g = Math.round(2690 * Math.pow(val / 7200, 2));
            const pct = Math.round(((g - 2690) / 2690) * 100);
            return {
              changePercent: pct,
              valueStr: `${g.toLocaleString()} Gs`,
              status: val > 7800 ? 'critical' : val > 7300 ? 'warning' : 'optimal',
              explanation: val > 7800 ? 'Approaching rod-bolt inertial threshold (~3,300 Gs): demands ARP 625+ fasteners.' : 'Safely within forged 2618 / VAR 4340 fatigue curve.',
            };
          },
        },
      ],
    },
  ],
  didYouKnow: [
    'Counter-rotating mirror turbochargers spin in opposite directions left vs right—eliminating gyroscopic torque bias while routing compressor outlets identically into the plenum.',
    'With 16 injectors split between pump gasoline and E85 tanks, the Twin-Turbo V8 cruises quietly through city traffic on 91 octane and unleashes 2,040 HP seamlessly on boost onset.',
    'A 5-stage dry-sump pump pulling -12 inHg inside the crankcase strips oil mist away from the spinning crankshaft throws, freeing ~35 parasitic horsepower.',
  ],
  engineersChoice: [
    {
      title: 'Why Counter-Rotating Mirror Turbos Instead of Twin Identical Units?',
      rationale: 'Standard clockwise twin setups force awkward reversed exhaust/charge plumbing on one side. True left/right mirror housings equalize flow impedance, heat rejection, and boost response.',
    },
    {
      title: 'Why 5-Axis CNC Billet Aluminum Instead of Cast Iron?',
      rationale: 'CNC 6061-T6 plate forgings eliminate internal core shifts and hidden porosity while saving 55+ kg off the vehicle nose—turning a 2,000 HP powertrain into a sharp handling build.',
    },
  ],
  redesignInsights: {
    simplify: {
      title: 'Single 98mm Pro-Mod Frame Turbo w/ Single Injector Row',
      partReduction: '-1 turbocharger, -1 wastegate, -8 secondary injectors & fuel rails',
      description: 'Consolidates twin mirror turbocharging and dual-fuel Octane-on-Demand rails into one big single turbocharger and large single injectors.',
      tradeoffs: 'Substantially slower spool-up response and rougher low-RPM street manners.',
    },
    makeItBetter: {
      title: 'Twin 88mm TiAl Turbine Pair w/ Billet 7075 Crankcase',
      upgrade: 'Shifts to higher-strength 7075-T6 billet crankcase and lightweight Titanium-Aluminide turbine wheels.',
      performanceGain: '+450 RPM quicker turbo response & 2,800+ HP structural capability.',
      description: 'Cuts turbine wheel rotational mass by 38% while pushing crankcase tensile margin near 500 MPa.',
    },
    cheaperVersion: {
      title: 'Iron LSX Cast-Block Twin-66mm Build (1,150 HP Street Tier)',
      costReduction: 'Estimated -58% build cost (~$24,000)',
      changes: 'Swaps CNC billet block and dry-sump for LSX cast iron, wet oil pan, and single pump-fuel injector bank capped near 16 PSI.',
      tradeoffs: '+65 kg front-end weight penalty & lower hard-cornering oil pressure margin.',
    },
  },
  aiSuggestedQuestions: [
    'Why do mirror-image Twin-Turbo V8 builds use opposite-rotation turbochargers on left and right banks?',
    'How does dual-fuel 16-injector Octane-on-Demand combine 91-octane cruise with E85 boost cooling?',
    'Why is CNC 6061-T6 billet aluminum paired with Darton ductile iron sleeves for 2,000+ HP?',
    'How does a -12 inHg dry-sump vacuum pan add both horsepower and piston-ring sealing?',
    'Why are forged 2618 pistons required instead of quiet 4032 street alloy past 1,500 HP?',
  ],
};
