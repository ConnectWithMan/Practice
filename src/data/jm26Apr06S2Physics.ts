import type { Question } from '../types/exam';

export const JEE_2026_06APR_S2_TEST_ID = 'pyq-jee-main-2026-06apr-s2';

const IMG = '/assets/jee-main-2026-06apr-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-06a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_06APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (06 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_06APR_S2_PHYSICS: Question[] = [
  {
    ...base(1, 'Units and Measurements', 'Dimensional Formulas of Fundamental Physical Constants', 'Easy'),
    prompt: 'Match List - I with List - II:',
    matchTable: {
      leftTitle: 'List - I',
      rightTitle: 'List - II (Dimensional Formula)',
      leftItems: [
        { label: 'A', text: 'Boltzmann constant' },
        { label: 'B', text: "Stefan's constant" },
        { label: 'C', text: "Planck's constant" },
        { label: 'D', text: 'Gravitational constant' },
      ],
      rightItems: [
        { label: 'I', text: '$[M L^2 T^{-2} K^{-1}]$' },
        { label: 'II', text: '$[M L^0 T^{-3} K^{-4}]$' },
        { label: 'III', text: '$[M L^2 T^{-1}]$' },
        { label: 'IV', text: '$[M^{-1} L^3 T^{-2}]$' },
      ],
    },
    options: [
      'A-I, B-II, C-III, D-IV',
      'A-IV, B-III, C-II, D-I',
      'A-III, B-IV, C-II, D-I',
      'A-II, B-I, C-IV, D-III',
    ],
    correctIndex: 0,
    explanation:
      '- Boltzmann constant $k_B = E/T \\implies [M L^2 T^{-2} K^{-1}]$ (I)\n- Stefan\'s constant $\\sigma = P/(AT^4) \\implies [M L^0 T^{-3} K^{-4}]$ (II)\n- Planck\'s constant $h = E/\\nu \\implies [M L^2 T^{-1}]$ (III)\n- Gravitational constant $G = Fr^2/(m_1 m_2) \\implies [M^{-1} L^3 T^{-2}]$ (IV)\nHence A-I, B-II, C-III, D-IV.',
  },
  {
    ...base(2, 'Units and Measurements', 'Percentage Error in Volume of a Sphere from Diameter Error', 'Easy'),
    prompt:
      'The percentage error in the calculated volume of a sphere, if there is $2\\%$ error in its diameter measurement, is ___.',
    options: ['$1$', '$2$', '$6$', '$8$'],
    correctIndex: 2,
    explanation:
      'Since $V = \\dfrac{\\pi}{6}D^3$, $\\dfrac{\\Delta V}{V} \\times 100 = 3\\left(\\dfrac{\\Delta D}{D} \\times 100\\right) = 3 \\times 2\\% = 6\\%$.',
  },
  {
    ...base(3, 'Laws of Motion', 'Atwood Machine Velocity on Striking Ground', 'Easy'),
    prompt:
      'The velocity at which $6\\text{ kg}$ mass (shown in figure) strikes the ground when it is released from a height of $6\\text{ m}$ above the ground is ___ $\\text{m/s}$. Assume pulley is massless and string is light and inextensible. (Take $g = 10\\text{ m/s}^2$)',
    imageUrl: `${IMG}/q03.png`,
    options: ['$7.74$', '$7.20$', '$6.55$', '$4.50$'],
    correctIndex: 0,
    explanation:
      'Acceleration of the Atwood system: $a = \\dfrac{(6 - 2)g}{6 + 2} = \\dfrac{g}{2} = 5\\text{ m/s}^2$.\nSpeed after descending $s = 6\\text{ m}$ from rest: $v = \\sqrt{2as} = \\sqrt{2 \\times 5 \\times 6} = \\sqrt{60} \\approx 7.74\\text{ m/s}$.',
  },
  {
    ...base(4, 'Work, Energy and Power', 'Work-Energy Theorem for Position-Dependent Velocity', 'Easy'),
    prompt:
      'A body of mass $1\\text{ kg}$ moves along a straight line with a velocity $v = 2x^2$. The work done by the body during displacement from $x = 0$ to $5\\text{ m}$ is ___ $\\text{J}$.',
    options: ['$0$', '$250$', '$1250$', '$1000$'],
    correctIndex: 2,
    explanation:
      'At $x = 0$, $v_i = 0$. At $x = 5\\text{ m}$, $v_f = 2(5)^2 = 50\\text{ m/s}$.\nBy the work-energy theorem, $W = \\Delta K = \\dfrac{1}{2}(1)(50^2 - 0^2) = 1250\\text{ J}$.',
  },
  {
    ...base(5, 'Rotational Motion', 'Trajectory of Centre of Mass of Two Accelerating Particles', 'Easy'),
    prompt:
      'Two identical bodies $A$ and $B$ of equal masses have initial velocities $\\vec{v}_1 = 4\\hat{i}\\text{ m/s}$ and $\\vec{v}_2 = 4\\hat{j}\\text{ m/s}$ respectively. The body $A$ has acceleration $\\vec{a}_1 = 6\\hat{i} + 6\\hat{j}\\text{ m/s}^2$ while the acceleration of the other body $B$ is zero. The centre of mass of the two bodies moves in ___ path.',
    options: ['circular', 'parabolic', 'straight line', 'elliptical'],
    correctIndex: 2,
    explanation:
      'Initial velocity of COM: $\\vec{v}_{\\text{cm}} = \\dfrac{4\\hat{i} + 4\\hat{j}}{2} = 2(\\hat{i} + \\hat{j})\\text{ m/s}$.\nAcceleration of COM: $\\vec{a}_{\\text{cm}} = \\dfrac{6\\hat{i} + 6\\hat{j} + 0}{2} = 3(\\hat{i} + \\hat{j})\\text{ m/s}^2$.\nSince $\\vec{v}_{\\text{cm}} \\parallel \\vec{a}_{\\text{cm}}$, the centre of mass moves along a straight line.',
  },
  {
    ...base(6, 'Rotational Motion', 'Rolling Acceleration Ratio of Solid Sphere and Spherical Shell', 'Moderate'),
    prompt:
      'A solid sphere ($A$) of mass $5m$ and a spherical shell ($B$) of mass $m$, both having same radius, are placed on a rough surface. When a force of same magnitude is applied tangentially at the highest points of $A$ and $B$, they start rolling without slipping with an acceleration of $a_A$ and $a_B$, respectively. The ratio of $a_A$ and $a_B$ is ___.',
    options: ['$5 : 21$', '$6 : 10$', '$21 : 25$', '$1 : 5$'],
    correctIndex: 0,
    explanation:
      'Taking torque about the instantaneous point of contact for a tangential force $F$ at the top ($2R$ above contact):\n$$F(2R) = (I_{\\text{cm}} + MR^2)\\frac{a}{R} \\implies a = \\frac{2F}{M(k^2/R^2 + 1)}$$\n- Solid sphere $A$ ($M = 5m,\\ k^2/R^2 = 2/5$): $a_A = \\dfrac{2F}{5m(7/5)} = \\dfrac{2F}{7m}$.\n- Spherical shell $B$ ($M = m,\\ k^2/R^2 = 2/3$): $a_B = \\dfrac{2F}{m(5/3)} = \\dfrac{6F}{5m}$.\nRatio: $\\dfrac{a_A}{a_B} = \\dfrac{2/7}{6/5} = \\dfrac{5}{21}$.',
  },
  {
    ...base(7, 'Mechanical Properties of Solids', "Young's Modulus from Extension-Load Graph", 'Easy'),
    prompt:
      "Figure represents the extension ($\\Delta l$) of a wire of length $1\\text{ meter}$, suspended from the ceiling of the room at one end with a load $W$ connected to the other end. If the cross-sectional area of the wire is $10^{-5}\\text{ m}^2$ then the Young's modulus of the wire is ___ $\\text{N/m}^2$.",
    imageUrl: `${IMG}/q07.png`,
    options: ['$1.0 \\times 10^{11}$', '$2.0 \\times 10^{10}$', '$1.0 \\times 10^{10}$', '$2.0 \\times 10^{11}$'],
    correctIndex: 2,
    explanation:
      'From the graph, at $W = 20\\text{ N}$, $\\Delta l = 2 \\times 10^{-4}\\text{ m}$.\n$$Y = \\frac{WL}{A\\Delta l} = \\frac{20 \\times 1}{10^{-5} \\times 2 \\times 10^{-4}} = 1.0 \\times 10^{10}\\text{ N/m}^2$$',
  },
  {
    ...base(8, 'Mechanical Properties of Fluids', 'Horizontal Range of Water Efflux from Elevated Cylindrical Tank', 'Moderate'),
    prompt:
      'A cylindrical vessel of $40\\text{ cm}$ radius is completely filled with water and its capacity is $528\\text{ dm}^3$ ($\\text{dm}$ : decimeter). The vessel is placed on a solid block of exactly same height as vessel. If a small hole is made at $70\\text{ cm}$ below the top of water level, then horizontal range of water falling on the ground in the beginning is ___ $\\text{cm}$.',
    options: ['$120\\sqrt{2}$', '$140\\sqrt{2}$', '$140\\sqrt{3}$', '$120\\sqrt{3}$'],
    correctIndex: 1,
    explanation:
      'Volume $V = 528\\text{ dm}^3 = 528000\\text{ cm}^3 = \\dfrac{22}{7}(40)^2 H \\implies H = 105\\text{ cm}$.\nDepth of hole below free surface: $h = 70\\text{ cm}$.\nHeight of hole above ground: $y = H + (H - h) = 105 + 35 = 140\\text{ cm}$.\nHorizontal range: $R = 2\\sqrt{hy} = 2\\sqrt{70 \\times 140} = 140\\sqrt{2}\\text{ cm}$.',
  },
  {
    ...base(9, 'Thermodynamics', 'Adiabatic Compression in a Two-Compartment Cylinder', 'Moderate'),
    prompt:
      'A cylinder with adiabatic walls is closed at both ends and is divided into two compartments by a frictionless adiabatic piston. Ideal gas is filled in both (left and right) the compartments at same $P, V, T$. Heating is started from left side until pressure changes to $\\dfrac{27P}{8}$. If Initial volume of each compartment was $9\\text{ litres}$ then the final volume in right-hand side compartment is ___ litres. (for this ideal gas $C_P/C_V = 1.5$)',
    options: ['$3$', '$4$', '$14$', '$9$'],
    correctIndex: 1,
    explanation:
      'The gas in the right compartment undergoes adiabatic compression with $\\gamma = 3/2$ from $(P, 9\\text{ L})$ to $\\left(\\dfrac{27P}{8}, V_f\\right)$.\n$$P(9)^{3/2} = \\frac{27P}{8} V_f^{3/2} \\implies 27 = \\frac{27}{8} V_f^{3/2} \\implies V_f^{3/2} = 8 \\implies V_f = 4\\text{ litres}$$',
  },
  {
    ...base(10, 'Kinetic Theory of Gases', 'Equilibrium Temperature of Mixture of Ideal Monoatomic Gases', 'Easy'),
    prompt:
      'If $2\\text{ mole}$ of an ideal monoatomic gas at temperature $T$, is mixed with $6\\text{ mole}$ of another ideal monoatomic gas at temperature $2T$ then the temperature of mixture is :',
    options: ['$\\dfrac{5}{2}T$', '$\\dfrac{5}{4}T$', '$\\dfrac{7}{2}T$', '$\\dfrac{7}{4}T$'],
    correctIndex: 3,
    explanation:
      'Since both gases are monoatomic ($C_V = \\frac{3}{2}R$), conservation of internal energy gives:\n$$T_{\\text{mix}} = \\frac{n_1 T_1 + n_2 T_2}{n_1 + n_2} = \\frac{2(T) + 6(2T)}{2 + 6} = \\frac{14}{8}T = \\frac{7}{4}T$$',
  },
  {
    ...base(11, 'Oscillations', 'Frequency and Maximum Elastic Potential Energy of a Vertical Spring', 'Easy'),
    prompt:
      'A spring stretches by $2\\text{ mm}$ when it is loaded with a mass of $200\\text{ g}$. From equilibrium position the mass is further pulled down by $2\\text{ mm}$ and released. The frequency associated with the system and maximum energy in the spring are ___ $\\text{Hz}$ and ___ $\\text{J}$, respectively. (Take $g = 10\\text{ m/s}^2$)',
    options: [
      '$\\dfrac{5\\sqrt{50}}{\\pi}$ and $8 \\times 10^{-3}$',
      '$\\dfrac{5\\sqrt{50}}{\\pi}$ and $8$',
      '$10\\sqrt{50}$ and $2 \\times 10^{-3}$',
      '$\\dfrac{5\\sqrt{50}}{\\pi}$ and $16 \\times 10^{-3}$',
    ],
    correctIndex: 0,
    explanation:
      'Spring constant $k = \\dfrac{mg}{x_0} = \\dfrac{0.2 \\times 10}{2 \\times 10^{-3}} = 1000\\text{ N/m}$.\nFrequency: $f = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{m}} = \\dfrac{1}{2\\pi}\\sqrt{5000} = \\dfrac{5\\sqrt{50}}{\\pi}\\text{ Hz}$.\nMaximum extension $x_{\\max} = x_0 + A = 4\\text{ mm}$, so maximum spring energy:\n$$U_{\\max} = \\frac{1}{2}kx_{\\max}^2 = \\frac{1}{2}(1000)(4 \\times 10^{-3})^2 = 8 \\times 10^{-3}\\text{ J}$$',
  },
  {
    ...base(12, 'Electrostatics', 'Electric Field from Scalar Potential Function', 'Easy'),
    prompt:
      'The electric potential as a function of $x, y$ is given by $V = 5(x^2 - y^2)\\text{ V}$. The electric field at a point $(2, 3)\\text{ m}$ is ___ $\\text{V/m}$.',
    options: [
      '$(-20\\hat{i} + 30\\hat{j})$',
      '$(20\\hat{i} - 30\\hat{j})$',
      '$(20\\hat{i} + 45\\hat{j})$',
      '$(-4\\hat{i} + 6\\hat{j})$',
    ],
    correctIndex: 0,
    explanation:
      '$\\vec{E} = -\\left(\\dfrac{\\partial V}{\\partial x}\\hat{i} + \\dfrac{\\partial V}{\\partial y}\\hat{j}\\right) = -10x\\hat{i} + 10y\\hat{j}$.\nAt $(2, 3)$: $\\vec{E} = -20\\hat{i} + 30\\hat{j}\\text{ V/m}$.',
  },
  {
    ...base(13, 'Electrostatic Potential and Capacitance', 'Energy Loss on Sharing Charge Between Identical Spheres', 'Easy'),
    prompt:
      'A sphere of capacitance $100\\text{ pF}$ is charged to a potential of $100\\text{ V}$. Another identical uncharged metal sphere is brought in contact with the charged sphere, then the change in the total energy stored on these spheres, when they touch is $\\alpha \\times 10^{-7}\\text{ J}$. The value of $\\alpha$ is ___. (combined capacitance of spheres is $200\\text{ pF}$)',
    options: ['$5$', '$\\dfrac{5}{2}$', '$\\dfrac{7}{2}$', '$\\dfrac{9}{2}$'],
    correctIndex: 1,
    explanation:
      'Initial energy $U_i = \\dfrac{1}{2}CV^2 = \\dfrac{1}{2}(100\\times 10^{-12})(100)^2 = 5 \\times 10^{-7}\\text{ J}$.\nAfter contact, charge is shared equally so common potential is $V\' = 50\\text{ V}$, and $U_f = \\dfrac{1}{2}(2C)(V/2)^2 = \\dfrac{1}{2}U_i = 2.5 \\times 10^{-7}\\text{ J}$.\nEnergy change $\\Delta U = 2.5 \\times 10^{-7}\\text{ J} = \\dfrac{5}{2} \\times 10^{-7}\\text{ J} \\implies \\alpha = \\dfrac{5}{2}$.',
  },
  {
    ...base(14, 'Moving Charges and Magnetism', 'Magnetic Field Midway Between Antiparallel Current-Carrying Wires', 'Easy'),
    prompt:
      'A current of $30\\text{ A}$ each flows in opposite directions in two conducting wires, placed parallel to each other at a distance of $8\\text{ cm}$. The magnetic field at the mid point between the two wires is ___ $\\mu\\text{T}$. $\\left(\\dfrac{\\mu_0}{4\\pi} = 10^{-7}\\text{ N/A}^2\\right)$',
    options: ['$30$', '$300$', '$150$', '$0.0$'],
    correctIndex: 1,
    explanation:
      'Since currents flow in opposite directions, fields at the midpoint ($r = 4\\text{ cm} = 0.04\\text{ m}$) add in the same direction:\n$$B_{\\text{net}} = 2\\cdot\\frac{\\mu_0 I}{2\\pi r} = \\frac{4 \\times 10^{-7} \\times 30}{0.04} = 300 \\times 10^{-6}\\text{ T} = 300\\ \\mu\\text{T}$$',
  },
  {
    ...base(15, 'Electromagnetic Induction', 'Maximum Induced EMF in a Square Loop in Time-Varying Field', 'Easy'),
    prompt:
      'A square loop of side $2\\text{ cm}$ is placed in a time varying magnetic field with magnitude as $B = 0.4\\sin(300t)\\text{ Tesla}$. The normal to the plane of loop makes an angle of $60^\\circ$ with the field. The maximum induced emf produced in the loop is ___ $\\text{mV}$.',
    options: ['$12$', '$18$', '$21$', '$24$'],
    correctIndex: 3,
    explanation:
      'Area $A = (2\\times 10^{-2})^2 = 4\\times 10^{-4}\\text{ m}^2$.\nFlux $\\Phi = BA\\cos 60^\\circ = 0.4\\sin(300t)(4\\times 10^{-4})(0.5) = 0.8\\times 10^{-4}\\sin(300t)\\text{ Wb}$.\nMaximum emf: $e_{\\max} = (0.8\\times 10^{-4})(300) = 24\\times 10^{-3}\\text{ V} = 24\\text{ mV}$.',
  },
  {
    ...base(16, 'Electromagnetic Waves', 'Vector Relation Between Magnetic Field, Electric Field, and Wave Vector', 'Easy'),
    prompt:
      'For an electromagnetic wave propagating through vacuum, $\\vec{k},\\ \\vec{E}$, and $\\omega$ represent propagation vector, electric field and angular frequency, respectively. The magnetic field associated with this wave is represented by :',
    options: [
      '$\\dfrac{\\vec{E} \\times \\vec{k}}{\\omega}$',
      '$\\dfrac{\\vec{k} \\times \\vec{E}}{\\omega}$',
      '$\\omega(\\vec{E} \\times \\vec{k})$',
      '$\\omega(\\vec{k} \\times \\vec{E})$',
    ],
    correctIndex: 1,
    explanation:
      'In vacuum, $\\vec{E}, \\vec{B}, \\vec{k}$ form a right-handed orthogonal triad and $B = \\dfrac{E}{c} = \\dfrac{kE}{\\omega}$, so $\\vec{B} = \\dfrac{\\vec{k} \\times \\vec{E}}{\\omega}$.',
  },
  {
    ...base(17, 'Ray Optics and Optical Instruments', 'Refractive Index of an Equilateral Prism from Minimum Deviation', 'Easy'),
    prompt:
      'Angle of minimum deviation is equal to the half of the angle of prism in an equilateral prism. The refractive index of the prism is ___.',
    options: ['$1.5$', '$\\sqrt{3}$', '$\\sqrt{2}$', '$1.65$'],
    correctIndex: 2,
    explanation:
      'For an equilateral prism, $A = 60^\\circ$ and $\\delta_m = A/2 = 30^\\circ$.\n$$\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\sqrt{2}$$',
  },
  {
    ...base(18, 'Wave Optics', 'Path Difference in YDSE When Resultant Equals Single-Slit Intensity', 'Easy'),
    prompt:
      'In a Young double slit experiment, the wavelength of incident light is $6000\\text{ \\AA}$, the separation between slits $S_1$ and $S_2$ is $5\\text{ cm}$ and the distance between slits plane and screen is $50\\text{ cm}$, as shown in the figure below. If the resultant intensity at $P$ is equal to the intensity due to individual slits, the path difference between interfering waves is ___ $\\text{\\AA}$.',
    imageUrl: `${IMG}/q18.png`,
    options: ['$4000$', '$3000$', '$2000$', '$1000$'],
    correctIndex: 2,
    acceptedIndices: [2, 0],
    explanation:
      'With $I_1 = I_2 = I_0$ and $I_R = I_0 = 2I_0(1 + \\cos\\phi)$, we get $\\cos\\phi = -\\dfrac{1}{2}$, so $\\phi = \\dfrac{2\\pi}{3}$ or $\\dfrac{4\\pi}{3}$ (within one cycle).\nThus $\\Delta x = \\dfrac{\\lambda}{3} = 2000\\text{ \\AA}$ or $\\dfrac{2\\lambda}{3} = 4000\\text{ \\AA}$. Per the official NTA key, both (C) $2000$ and (A) $4000$ are accepted.',
  },
  {
    ...base(19, 'Nuclei', 'Energy Released in Fusion of Deuterium to Helium-4', 'Easy'),
    prompt:
      'The energy released if hydrogen atoms are combined to form ${}^4_2\\text{He}$ is ___ $\\text{MeV}$. (Take binding energies per nucleon of ${}^2_1\\text{H}$ and ${}^4_2\\text{He}$ as $1.1\\text{ MeV}$ and $7.2\\text{ MeV}$, respectively)',
    options: ['$6.1$', '$24.4$', '$26.6$', '$5$'],
    correctIndex: 1,
    explanation:
      'For $2\\,{}^2_1\\text{H} \\to {}^4_2\\text{He}$:\nInitial total binding energy $= 2 \\times (2 \\times 1.1) = 4.4\\text{ MeV}$.\nFinal total binding energy $= 4 \\times 7.2 = 28.8\\text{ MeV}$.\nEnergy released $\\Delta E = 28.8 - 4.4 = 24.4\\text{ MeV}$.',
  },
  {
    ...base(20, 'Semiconductor Electronics', 'Output of a Combination Logic Gate Circuit', 'Easy'),
    prompt:
      'Refer to the logic circuit given below. For two inputs $(A = 1, B = 1)$ and $(A = 0, B = 1)$, output $(Y)$ will be ___.',
    imageUrl: `${IMG}/q20.png`,
    options: [
      '$1, 0$ respectively',
      '$0, 1$ respectively',
      '$0, 0$ respectively',
      '$1, 1$ respectively',
    ],
    correctIndex: 2,
    explanation:
      'The OR gate outputs $A + B$ and the AND gate outputs $\\bar{A}B$. Feeding both into the NOR gate gives:\n$$Y = \\overline{(A + B) + \\bar{A}B} = \\overline{A + B} = \\bar{A}\\cdot\\bar{B}$$\nFor $(A=1, B=1)$: $Y = 0$. For $(A=0, B=1)$: $Y = 0$. Hence $0, 0$ respectively.',
  },
  {
    ...base(21, 'Laws of Motion', 'Coefficient of Friction on a 45-Degree Rough Inclined Plane', 'Easy', 'numerical'),
    prompt:
      'A block takes $t$ time to slide down a plane inclined at $45^\\circ$ to the horizontal. If the surface is made smooth (frictionless), the block takes time $\\dfrac{t}{2}$ to slide down the plane. The coefficient of friction between the block and the inclined plane is $\\left(\\dfrac{\\alpha}{100}\\right)$. The value of $\\alpha$ is ___.',
    numericalAnswer: '75',
    explanation:
      'Equating distance $s = \\dfrac{1}{2}a t^2$ for smooth ($a_1 = g\\sin 45^\\circ$, time $t/2$) and rough ($a_2 = g(\\sin 45^\\circ - \\mu\\cos 45^\\circ)$, time $t$):\n$$\\frac{1}{4}\\sin 45^\\circ = \\sin 45^\\circ - \\mu\\cos 45^\\circ \\implies \\mu = 1 - \\frac{1}{4} = 0.75 = \\frac{75}{100} \\implies \\alpha = 75$$',
  },
  {
    ...base(22, 'Current Electricity', 'Parallel Cells with Reversed Polarity of One Cell', 'Moderate', 'numerical'),
    prompt:
      'Two cells of emfs $1\\text{ V}$ and $2\\text{ V}$ and internal resistance $2\\ \\Omega$ and $1\\ \\Omega$, respectively connected in parallel, gave a current of $1\\text{ A}$ through an external resistance. If the polarity of one cell is reversed, then value of current through the external resistance will be $\\dfrac{\\alpha}{5}\\text{ A}$. The value of $\\alpha$ is ___.',
    numericalAnswer: '3',
    explanation:
      'Initially: $E_{\\text{eq}} = \\dfrac{1(1) + 2(2)}{2 + 1} = \\dfrac{5}{3}\\text{ V}$ and $r_{\\text{eq}} = \\dfrac{2\\times 1}{2 + 1} = \\dfrac{2}{3}\\ \\Omega$.\nGiven $I = \\dfrac{E_{\\text{eq}}}{R + r_{\\text{eq}}} = 1 \\implies R + \\dfrac{2}{3} = \\dfrac{5}{3} \\implies R = 1\\ \\Omega$.\nWhen one cell is reversed: $E\'_{\\text{eq}} = \\dfrac{|1(1) - 2(2)|}{3} = 1\\text{ V}$, so $I\' = \\dfrac{1}{1 + 2/3} = \\dfrac{3}{5}\\text{ A} \\implies \\alpha = 3$.',
  },
  {
    ...base(23, 'Moving Charges and Magnetism', 'Galvanometer Resistance from Ammeter and Voltmeter Conversions', 'Easy', 'numerical'),
    prompt:
      'A moving coil of galvanometer when shunted with $2\\ \\Omega$ resistance gives a full scale deflection for a current of $500\\text{ mA}$. When a resistance of $470\\ \\Omega$ is connected in series it gives a full scale deflection for $10\\text{ V}$ potential applied on it. The value of resistance of galvanometer coil is ___ $\\Omega$.',
    numericalAnswer: '50',
    explanation:
      'As an ammeter ($I = 0.5\\text{ A},\\ S = 2\\ \\Omega$): $I_g G = (0.5 - I_g)(2) \\implies I_g = \\dfrac{1}{G + 2}$.\nAs a voltmeter ($V = 10\\text{ V},\\ R = 470\\ \\Omega$): $I_g = \\dfrac{10}{G + 470}$.\nEquating: $\\dfrac{1}{G + 2} = \\dfrac{10}{G + 470} \\implies G + 470 = 10G + 20 \\implies 9G = 450 \\implies G = 50\\ \\Omega$.',
  },
  {
    ...base(24, 'Ray Optics and Optical Instruments', 'Two Object Positions Giving Double-Sized Images in Concave Mirror', 'Easy', 'numerical'),
    prompt:
      'A concave mirror of focal length $10\\text{ cm}$ forms an image which is double the size of object when the object is placed at two different positions. The distance between the two positions of the object is ___ $\\text{cm}$.',
    numericalAnswer: '10',
    explanation:
      'Using $m = \\dfrac{f}{f - u}$ with $f = -10\\text{ cm}$:\n- Real image ($m = -2$): $-2 = \\dfrac{-10}{-10 - u_1} \\implies u_1 = -15\\text{ cm}$.\n- Virtual image ($m = +2$): $+2 = \\dfrac{-10}{-10 - u_2} \\implies u_2 = -5\\text{ cm}$.\nDistance between the two positions $= |-15 - (-5)| = 10\\text{ cm}$.',
  },
  {
    ...base(25, 'Dual Nature of Radiation and Matter', 'Change in Accelerating Potential for 50% Increase in de Broglie Wavelength', 'Easy', 'numerical'),
    prompt:
      'The de Broglie wavelength for an electron accelerated through the potential difference of $V_1$ volt is $\\lambda_1$. When the potential difference is changed to $V_2$ volt, the associated de Broglie wavelength is increased by $50\\%$. If $(V_1/V_2) = (9/\\alpha)$, then the value of $\\alpha$ is ___.',
    numericalAnswer: '4',
    explanation:
      'Since $\\lambda \\propto \\dfrac{1}{\\sqrt{V}}$ and $\\lambda_2 = 1.5\\lambda_1 = \\dfrac{3}{2}\\lambda_1$:\n$$\\frac{V_1}{V_2} = \\left(\\frac{\\lambda_2}{\\lambda_1}\\right)^2 = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4} \\implies \\alpha = 4$$',
  },
];
