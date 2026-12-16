import type { Question } from '../types/exam';

export const JEE_2026_23JAN_S1_TEST_ID = 'jee-pyq-2026-23jan-s1';

const IMG = '/assets/jee-main-2026-23jan-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-23j1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_23JAN_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (23 Jan Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_23JAN_S1_PHYSICS: Question[] = [
  {
    ...base(1, 'Units and Measurements', 'Error Analysis', 'Easy'),
    prompt:
      'Four persons measure the length of a rod as $20.00\\text{ cm}$, $19.75\\text{ cm}$, $17.01\\text{ cm}$ and $18.25\\text{ cm}$. The relative error in the measurement of average length of the rod is :',
    options: ['$0.08$', '$0.06$', '$0.18$', '$0.24$'],
    correctIndex: 1,
    explanation:
      'Mean length $\\bar{l} = \\dfrac{20.00 + 19.75 + 17.01 + 18.25}{4} = \\dfrac{75.01}{4} = 18.7525\\text{ cm}$. Absolute errors are $|20.00 - 18.7525| = 1.2475$, $|19.75 - 18.7525| = 0.9975$, $|17.01 - 18.7525| = 1.7425$, and $|18.25 - 18.7525| = 0.5025$. Mean absolute error $\\Delta\\bar{l} = \\dfrac{4.49}{4} = 1.1225\\text{ cm}$. Relative error $= \\dfrac{1.1225}{18.7525} \\approx 0.06$.',
  },
  {
    ...base(2, 'Kinematics', 'Projectile Motion', 'Easy'),
    prompt:
      'An object is projected with kinetic energy $K$ from a point $A$ at an angle $60^\\circ$ with the horizontal. The ratio of the difference in kinetic energies at points $B$ and $C$ to that at point $A$ (see figure), in the absence of air friction is :',
    imageUrl: `${IMG}/q02.png`,
    options: ['$1 : 4$', '$2 : 3$', '$3 : 4$', '$1 : 2$'],
    correctIndex: 2,
    explanation:
      'At $A$, $K_A = K$. At the highest point $B$, $v_B = v\\cos 60^\\circ = v/2$, so $K_B = K/4$. By conservation of mechanical energy, at $C$ (same horizontal level as $A$), $K_C = K$. Therefore $|K_B - K_C| / K_A = |K/4 - K| / K = 3/4$, i.e. $3 : 4$.',
  },
  {
    ...base(3, 'Work, Energy and Power', 'Vertical Circular Motion and Elastic Collision', 'Moderate'),
    prompt:
      'A small bob $A$ of mass $m$ is attached to a massless rigid rod of length $1\\text{ m}$ pivoted at point $P$ and kept at an angle of $60^\\circ$ with vertical as shown in figure. At distance of $1\\text{ m}$ below point $P$, an identical bob $B$ is kept at rest on a smooth horizontal surface that extends to a circular track of radius $R$ as shown in figure. If bob $B$ just manages to complete the circular path of radius $R$ upto a point $Q$ after being hit elastically by bob $A$, then radius $R$ is ____ $\\text{m}$.',
    imageUrl: `${IMG}/q03.png`,
    options: [
      '$\\dfrac{1}{5}$',
      '$\\dfrac{2 - \\sqrt{3}}{5}$',
      '$\\dfrac{3}{5}$',
      '$\\dfrac{2 + \\sqrt{3}}{5}$',
    ],
    correctIndex: 0,
    explanation:
      'Bob $A$ drops through height $h = l(1 - \\cos 60^\\circ) = 1(1 - 0.5) = 0.5\\text{ m}$, reaching the bottom with $v_A^2 = 2gh = g$. In a head-on elastic collision between identical masses, bob $A$ transfers its entire velocity to bob $B$, so $v_B^2 = g$. For bob $B$ to just complete a vertical circle of radius $R$, $v_B^2 = 5gR \\Rightarrow g = 5gR \\Rightarrow R = \\dfrac{1}{5}\\text{ m}$.',
  },
  {
    ...base(4, 'Centre of Mass and Collisions', 'Inelastic Collision and Heat Generation', 'Moderate'),
    prompt:
      'In a perfectly inelastic collision, two spheres made of the same material with masses $15\\text{ kg}$ and $25\\text{ kg}$, moving in opposite directions with speeds of $10\\text{ m/s}$ and $30\\text{ m/s}$, respectively, strike each other and stick together. The rise in temperature (in $^\\circ\\text{C}$), if all the heat produced during the collision is retained by these spheres, is : (specific heat of sphere material $31\\text{ cal/kg}\\cdot^\\circ\\text{C}$ and $1\\text{ cal} = 4.2\\text{ J}$)',
    options: ['$1.15$', '$1.75$', '$1.44$', '$1.95$'],
    correctIndex: 2,
    explanation:
      'By conservation of linear momentum, $v_f = \\dfrac{15(10) + 25(-30)}{15 + 25} = \\dfrac{-600}{40} = -15\\text{ m/s}$. Initial kinetic energy $K_i = \\frac{1}{2}(15)(10^2) + \\frac{1}{2}(25)(30^2) = 750 + 11250 = 12000\\text{ J}$. Final kinetic energy $K_f = \\frac{1}{2}(40)(15^2) = 4500\\text{ J}$. Heat generated $Q = 12000 - 4500 = 7500\\text{ J} = \\dfrac{7500}{4.2}\\text{ cal} \\approx 1785.71\\text{ cal}$. Thus $\\Delta T = \\dfrac{Q}{(m_1+m_2)c} = \\dfrac{1785.71}{40 \\times 31} \\approx 1.44\\,^\\circ\\text{C}$.',
  },
  {
    ...base(5, 'Rotational Motion', 'Moment of Inertia', 'Moderate'),
    prompt:
      'The moment of inertia of a square loop made of four uniform solid cylinders, each having radius $R$ and length $L$ ($R < L$) about an axis passing through the mid points of opposite sides, is (Take the mass of the entire loop as $M$) :',
    options: [
      '$\\dfrac{3}{4}MR^2 + \\dfrac{7}{12}ML^2$',
      '$\\dfrac{3}{8}MR^2 + \\dfrac{1}{6}ML^2$',
      '$\\dfrac{3}{4}MR^2 + \\dfrac{1}{6}ML^2$',
      '$\\dfrac{3}{8}MR^2 + \\dfrac{7}{12}ML^2$',
    ],
    correctIndex: 1,
    explanation:
      'Each cylinder has mass $m = M/4$. For the two cylinders perpendicular to the axis (bisected by it), $I_1 = m\\left(\\frac{R^2}{4} + \\frac{L^2}{12}\\right)$ each. For the two cylinders parallel to the axis at distance $L/2$, $I_2 = m\\left(\\frac{R^2}{2} + \\frac{L^2}{4}\\right)$ each. Total $I = 2(I_1 + I_2) = \\frac{M}{2}\\left(\\frac{3R^2}{4} + \\frac{L^2}{3}\\right) = \\dfrac{3}{8}MR^2 + \\dfrac{1}{6}ML^2$.',
  },
  {
    ...base(6, 'Rotational Motion', 'Angular Momentum', 'Easy'),
    prompt:
      'Two small balls with masses $m$ and $2m$ are attached to both ends of a rigid rod of length $d$ and negligible mass. If angular momentum of this system is $L$ about an axis ($A$) passing through its centre of mass and perpendicular to the rod then angular velocity of the system about $A$ is :',
    options: [
      '$\\dfrac{2L}{5md^2}$',
      '$\\dfrac{4}{3}\\dfrac{L}{md^2}$',
      '$\\dfrac{3}{2}\\dfrac{L}{md^2}$',
      '$\\dfrac{2L}{md^2}$',
    ],
    correctIndex: 2,
    explanation:
      'The centre of mass lies at distance $r_1 = \\frac{2d}{3}$ from mass $m$ and $r_2 = \\frac{d}{3}$ from mass $2m$. Moment of inertia $I_{\\text{cm}} = m\\left(\\frac{2d}{3}\\right)^2 + 2m\\left(\\frac{d}{3}\\right)^2 = \\frac{6md^2}{9} = \\frac{2}{3}md^2$. Hence $\\omega = \\dfrac{L}{I_{\\text{cm}}} = \\dfrac{3L}{2md^2}$.',
  },
  {
    ...base(7, 'Mechanical Properties of Solids', "Young's Modulus from Stress-Strain Graph", 'Easy'),
    prompt:
      "The strain-stress plot for materials $A$, $B$, $C$ and $D$ is shown in the figure. Which material has the largest Young's modulus ?",
    imageUrl: `${IMG}/q07.png`,
    options: ['$D$', '$B$', '$C$', '$A$'],
    correctIndex: 2,
    explanation:
      "Notice that strain is plotted on the y-axis and stress on the x-axis. The slope of each line is $\\dfrac{\\text{strain}}{\\text{stress}} = \\dfrac{1}{Y}$, so Young's modulus $Y$ is inversely proportional to the slope. Line $C$ has the smallest slope, hence material $C$ has the largest Young's modulus.",
  },
  {
    ...base(8, 'Oscillations', 'Simple Pendulum', 'Easy'),
    prompt:
      'A simple pendulum of string length $30\\text{ cm}$ performs $20$ oscillations in $10\\text{ s}$. The length of the string required for the pendulum to perform $40$ oscillations in the same time duration is ____ $\\text{cm}$. [Assume that the mass of the pendulum remains same.]',
    options: ['$7.5$', '$0.75$', '$120$', '$15$'],
    correctIndex: 0,
    explanation:
      'Time period $T = 2\\pi\\sqrt{L/g} \\propto \\sqrt{L}$. Doubling the number of oscillations in the same time halves the period ($T_2 = T_1/2$). Hence $L_2 = L_1 (T_2/T_1)^2 = 30 \\times \\frac{1}{4} = 7.5\\text{ cm}$.',
  },
  {
    ...base(9, 'Oscillations', 'Elastic Potential Energy in Springs', 'Easy'),
    prompt:
      'Two blocks with masses $100\\text{ g}$ and $200\\text{ g}$ are attached to the ends of springs $A$ and $B$ as shown in figure. The energy stored in $A$ is $E$. The energy stored in $B$, when spring constants $k_A, k_B$ of $A$ and $B$, respectively satisfy the relation $4k_A = 3k_B$, is :',
    imageUrl: `${IMG}/q09.png`,
    options: ['$\\dfrac{4}{3}E$', '$4E$', '$3E$', '$2E$'],
    correctIndex: 2,
    explanation:
      'At equilibrium, extension $x = mg/k$ and stored elastic energy is $U = \\frac{1}{2}kx^2 = \\dfrac{m^2 g^2}{2k}$. Therefore $\\dfrac{U_B}{U_A} = \\left(\\dfrac{m_B}{m_A}\\right)^2 \\dfrac{k_A}{k_B} = 2^2 \\times \\dfrac{3}{4} = 3$, giving $U_B = 3E$.',
  },
  {
    ...base(10, 'Electrostatics', "Gauss's Law and Electric Flux", 'Easy'),
    prompt:
      'Two point charges $2q$ and $q$ are placed at vertex $A$ and centre of face $CDEF$ of the cube as shown in figure. The electric flux passing through the cube is :',
    imageUrl: `${IMG}/q10.png`,
    options: [
      '$\\dfrac{3q}{2\\epsilon_0}$',
      '$\\dfrac{3q}{4\\epsilon_0}$',
      '$\\dfrac{q}{\\epsilon_0}$',
      '$\\dfrac{3q}{\\epsilon_0}$',
    ],
    correctIndex: 1,
    explanation:
      'A vertex is shared by $8$ identical cubes, so the charge $2q$ at vertex $A$ contributes $\\dfrac{2q}{8\\epsilon_0} = \\dfrac{q}{4\\epsilon_0}$ to the flux through this cube. A face centre is shared by $2$ cubes, so charge $q$ on face $CDEF$ contributes $\\dfrac{q}{2\\epsilon_0}$. Total flux $\\Phi = \\dfrac{q}{4\\epsilon_0} + \\dfrac{q}{2\\epsilon_0} = \\dfrac{3q}{4\\epsilon_0}$.',
  },
  {
    ...base(11, 'Current Electricity', 'Equivalent Resistance', 'Moderate'),
    prompt:
      'A wire of uniform resistance $\\lambda\\,\\Omega/\\text{m}$ is bent into a circle of radius $r$ and another piece of wire with length $2r$ is connected between points $A$ and $B$ ($AOB$) as shown in figure. The equivalent resistance between points $A$ and $B$ is ____ $\\Omega$.',
    imageUrl: `${IMG}/q11.png`,
    options: [
      '$\\dfrac{3\\pi\\lambda r}{8}$',
      '$\\dfrac{6\\pi\\lambda r}{3\\pi + 16}$',
      '$2\\pi\\lambda r$',
      '$(\\pi + 1)2r\\lambda$',
    ],
    correctIndex: 1,
    explanation:
      'Points $A$ and $B$ subtend $90^\\circ$ at the centre $O$, creating three parallel paths between $A$ and $B$: the quarter-circle arc ($R_1 = \\frac{\\pi r}{2}\\lambda$), the three-quarter-circle arc ($R_2 = \\frac{3\\pi r}{2}\\lambda$), and the bent wire $AOB$ of length $2r$ ($R_3 = 2r\\lambda$). Thus $\\dfrac{1}{R_{AB}} = \\dfrac{2}{\\pi\\lambda r} + \\dfrac{2}{3\\pi\\lambda r} + \\dfrac{1}{2\\lambda r} = \\dfrac{12 + 4 + 3\\pi}{6\\pi\\lambda r} = \\dfrac{3\\pi + 16}{6\\pi\\lambda r}$, giving $R_{AB} = \\dfrac{6\\pi\\lambda r}{3\\pi + 16}$.',
  },
  {
    ...base(12, 'Magnetism and Matter', 'Ferromagnetism and Curie Temperature', 'Easy'),
    prompt:
      'Given below are two statements: one is labelled as Assertion (A) and the other is labelled as Reason (R).\n\nConsider a ferromagnetic material :\n**Assertion (A) :** The individual atoms in a ferromagnetic material possess a magnetic dipole moment and interact with one another in such a way that they spontaneously align themselves forming domains.\n\n**Reason (R) :** At high enough temperature, the domain structure of ferromagnetic material disintegrates. Thus, magnetization will disappear at high enough temperature known as Curie temperature.\n\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      '(A) is true but (R) is false',
      'Both (A) and (R) are true but (R) is not the correct explanation of (A)',
      '(A) is false but (R) is true',
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
    ],
    correctIndex: 1,
    explanation:
      'Assertion (A) correctly describes spontaneous exchange-coupled domain formation in ferromagnets, and Reason (R) correctly describes thermal destruction of domains above the Curie temperature. However, (R) describes the high-temperature transition to paramagnetism and does not explain why atomic dipoles spontaneously align into domains. Hence both are true, but (R) is not the correct explanation of (A).',
  },
  {
    ...base(13, 'Electromagnetic Induction', 'Motional EMF', 'Easy'),
    prompt:
      'A $20\\text{ m}$ long uniform copper wire held horizontally is allowed to fall under the gravity ($g = 10\\text{ m/s}^2$) through a uniform horizontal magnetic field of $0.5\\text{ Gauss}$ perpendicular to the length of the wire. The induced EMF across the wire when it travels a vertical distance of $200\\text{ m}$ is ____ $\\text{mV}$.',
    options: ['$20\\sqrt{10}$', '$0.2\\sqrt{10}$', '$200\\sqrt{10}$', '$2\\sqrt{10}$'],
    correctIndex: 0,
    explanation:
      'After falling $h = 200\\text{ m}$, speed $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 200} = 20\\sqrt{10}\\text{ m/s}$. With $B = 0.5\\text{ G} = 0.5 \\times 10^{-4}\\text{ T}$ and $L = 20\\text{ m}$, the motional EMF is $\\mathcal{E} = BLv = (0.5 \\times 10^{-4})(20)(20\\sqrt{10}) = 2 \\times 10^{-2}\\sqrt{10}\\text{ V} = 20\\sqrt{10}\\text{ mV}$.',
  },
  {
    ...base(14, 'Electromagnetic Waves', "Maxwell's Equations", 'Easy'),
    prompt:
      'Match List - I with List - II.\n\nChoose the correct answer from the options given below :',
    matchTable: {
      leftTitle: 'List - I (Relation)',
      rightTitle: 'List - II (Law)',
      leftItems: [
        { label: 'A', text: '$\\oint \\vec{E}\\cdot d\\vec{l} = -\\dfrac{d}{dt}\\oint \\vec{B}\\cdot d\\vec{a}$' },
        { label: 'B', text: '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I + \\epsilon_0\\dfrac{d\\Phi_E}{dt}\\right)$' },
        { label: 'C', text: '$\\oint \\vec{E}\\cdot d\\vec{a} = \\dfrac{1}{\\epsilon_0}\\int_V \\rho\\,dv$' },
        { label: 'D', text: '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I$' },
      ],
      rightItems: [
        { label: 'I', text: "Ampere's circuital law" },
        { label: 'II', text: "Faraday's laws of electromagnetic induction" },
        { label: 'III', text: 'Ampere - Maxwell law' },
        { label: 'IV', text: "Gauss's law of electrostatics" },
      ],
    },
    options: [
      'A-II, B-III, C-I, D-IV',
      'A-II, B-III, C-IV, D-I',
      'A-I, B-IV, C-III, D-II',
      'A-IV, B-I, C-II, D-III',
    ],
    correctIndex: 1,
    explanation:
      "A represents Faraday's law of electromagnetic induction (II); B includes the displacement current term, which is the Ampere-Maxwell law (III); C is Gauss's law of electrostatics (IV); D is Ampere's circuital law for steady currents (I). Thus A-II, B-III, C-IV, D-I.",
  },
  {
    ...base(15, 'Ray Optics and Optical Instruments', 'Total Internal Reflection', 'Easy'),
    prompt:
      'Consider light travelling from a medium $A$ to medium $B$ separated by a plane interface. If the light undergoes total internal reflection during its travel from medium $A$ to $B$ and the speed of light in media $A$ and $B$ are $2.4 \\times 10^8\\text{ m/s}$ and $2.7 \\times 10^8\\text{ m/s}$, respectively, then the value of critical angle is :',
    options: [
      '$\\cos^{-1}\\left(\\dfrac{8}{9}\\right)$',
      '$\\sin^{-1}\\left(\\dfrac{9}{8}\\right)$',
      '$\\cot^{-1}\\left(\\dfrac{3}{\\sqrt{13}}\\right)$',
      '$\\tan^{-1}\\left(\\dfrac{8}{\\sqrt{17}}\\right)$',
    ],
    correctIndex: 3,
    explanation:
      'The critical angle satisfies $\\sin\\theta_c = \\dfrac{n_B}{n_A} = \\dfrac{v_A}{v_B} = \\dfrac{2.4}{2.7} = \\dfrac{8}{9}$. Then $\\cos\\theta_c = \\sqrt{1 - \\frac{64}{81}} = \\dfrac{\\sqrt{17}}{9}$, so $\\tan\\theta_c = \\dfrac{8}{\\sqrt{17}}$ and $\\theta_c = \\tan^{-1}\\left(\\dfrac{8}{\\sqrt{17}}\\right)$.',
  },
  {
    ...base(16, 'Ray Optics and Optical Instruments', 'Dispersion without Deviation', 'Easy'),
    prompt:
      'A thin prism with angle $5^\\circ$ of refractive index $1.72$ is combined with another prism of refractive index $1.9$ to produce dispersion without deviation. The angle of second prism is ____.',
    options: ['$6^\\circ$', '$4.5^\\circ$', '$4^\\circ$', '$5^\\circ$'],
    correctIndex: 2,
    explanation:
      'For zero net deviation, $(\\mu_1 - 1)A_1 = (\\mu_2 - 1)A_2 \\Rightarrow (1.72 - 1)(5^\\circ) = (1.9 - 1)A_2 \\Rightarrow 3.6^\\circ = 0.9 A_2 \\Rightarrow A_2 = 4^\\circ$.',
  },
  {
    ...base(17, 'Dual Nature of Radiation and Matter', 'de Broglie Wavelength of Gas Molecules', 'Moderate'),
    prompt:
      "The de Broglie wavelength of an oxygen molecule at $27^\\circ\\text{C}$ is $x \\times 10^{-12}\\text{ m}$. The value of $x$ is (take Planck's constant $= 6.63 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, Boltzmann constant $= 1.38 \\times 10^{-23}\\text{ J/K}$, mass of oxygen molecule $= 5.31 \\times 10^{-26}\\text{ kg}$)",
    options: ['$24$', '$26$', '$30$', '$20$'],
    correctIndex: 1,
    explanation:
      'Using $v_{\\text{rms}} = \\sqrt{\\dfrac{3k_B T}{m}}$, the de Broglie wavelength is $\\lambda = \\dfrac{h}{mv_{\\text{rms}}} = \\dfrac{h}{\\sqrt{3mk_B T}}$. At $T = 300\\text{ K}$, $\\lambda = \\dfrac{6.63 \\times 10^{-34}}{\\sqrt{3 \\times 5.31 \\times 10^{-26} \\times 1.38 \\times 10^{-23} \\times 300}} = \\dfrac{6.63 \\times 10^{-34}}{2.568 \\times 10^{-23}} \\approx 25.8 \\times 10^{-12}\\text{ m}$, so $x \\approx 26$.',
  },
  {
    ...base(18, 'Atoms', 'Hydrogen Spectrum', 'Easy'),
    prompt:
      'In hydrogen atom spectrum, ($R \\to$ Rydberg\'s constant)\n\nA. The maximum wavelength of the radiation of Lyman series is $\\dfrac{4}{3R}$.\nB. The Balmer series lies in the visible region of the spectrum.\nC. The minimum wavelength of the radiation of Paschen series is $\\dfrac{9}{R}$.\nD. The minimum wavelength of Lyman series is $\\dfrac{5}{4R}$.\n\nChoose the correct answer from the options given below :',
    options: ['B, D Only', 'A, B and C Only', 'A, B and D Only', 'A, B Only'],
    correctIndex: 1,
    explanation:
      'A is true: for Lyman ($n_1=1, n_2=2$), $\\frac{1}{\\lambda_{\\max}} = R(1 - \\frac{1}{4}) = \\frac{3R}{4} \\Rightarrow \\lambda_{\\max} = \\frac{4}{3R}$. B is true: Balmer series lies in the visible region. C is true: for Paschen ($n_1=3, n_2=\\infty$), $\\lambda_{\\min} = \\frac{9}{R}$. D is false: minimum wavelength of Lyman series ($n_1=1, n_2=\\infty$) is $\\frac{1}{R}$, not $\\frac{5}{4R}$. Hence A, B and C only.',
  },
  {
    ...base(19, 'Semiconductor Electronics', 'Zener Diode Voltage Regulator', 'Moderate'),
    prompt:
      'The following diagram shows a Zener diode as a voltage regulator. The Zener diode is rated at $V_z = 5\\text{ V}$ and the desired current in load is $5\\text{ mA}$. The unregulated voltage source can supply upto $25\\text{ V}$. Considering the Zener diode can withstand four times of the load current, the value of resistor $R_S$ (shown in circuit) should be ____ $\\Omega$.',
    imageUrl: `${IMG}/q19.png`,
    options: ['$100$', '$1000$', '$10$', 'None of the above'],
    correctIndex: 3,
    explanation:
      'Load current $I_L = 5\\text{ mA}$ and maximum Zener current $I_{Z,\\max} = 4 I_L = 20\\text{ mA}$. Maximum total current through $R_S$ is $I_{S,\\max} = I_{Z,\\max} + I_L = 25\\text{ mA}$. At $V_{\\text{in}} = 25\\text{ V}$, the drop across $R_S$ is $25 - 5 = 20\\text{ V}$, so $R_S = \\dfrac{20}{25 \\times 10^{-3}} = 800\\,\\Omega$, which is not among options A–C. Hence Option D (None of the above).',
  },
  {
    ...base(20, 'Units and Measurements', 'Screw Gauge and Zero Error', 'Easy'),
    prompt:
      'In a screw gauge, the zero of the circular scale lies $3$ divisions above the horizontal pitch line when their metallic studs are brought in contact. Using this instrument thickness of a sheet is measured. If pitch scale reading is $1\\text{ mm}$ and the circular scale reading is $51$ then the correct thickness of the sheet is ____ $\\text{mm}$. [Assume least count is $0.01\\text{ mm}$]',
    options: ['$1.50$', '$1.48$', '$1.54$', '$1.51$'],
    correctIndex: 2,
    explanation:
      'Since the circular scale zero lies $3$ divisions above the reference line, the zero error is negative: $e = -3 \\times 0.01 = -0.03\\text{ mm}$. Observed reading $= 1 + 51(0.01) = 1.51\\text{ mm}$. Corrected thickness $= 1.51 - (-0.03) = 1.54\\text{ mm}$.',
  },
  {
    ...base(21, 'Electrostatic Potential and Capacitance', 'Capacitor with Multiple Dielectrics', 'Moderate', 'numerical'),
    prompt:
      'The space between the plates of a parallel plate capacitor of capacitance $C$ (without any dielectric) is now filled with three dielectric slabs of dielectric constants $K_1 = 2$, $K_2 = 3$ and $K_3 = 5$ (as shown in figure). If new capacitance is $\\dfrac{n}{3}C$ then the value of $n$ is ____.',
    imageUrl: `${IMG}/q21.png`,
    numericalAnswer: '8',
    explanation:
      'Let $C = \\frac{\\epsilon_0 A}{d}$. Top slab ($K_1=2$, area $A$, thickness $d/2$) has $C_1 = \\frac{2\\epsilon_0 A}{d/2} = 4C$. Bottom left ($K_2=3$, area $A/2$, thickness $d/2$) has $C_2 = 3C$, and bottom right ($K_3=5$, area $A/2$, thickness $d/2$) has $C_3 = 5C$. $C_2$ and $C_3$ are in parallel: $C_{23} = 3C + 5C = 8C$. Putting $C_1$ in series with $C_{23}$: $C_{\\text{eq}} = \\dfrac{4C \\times 8C}{4C + 8C} = \\dfrac{32}{12}C = \\dfrac{8}{3}C$, so $n = 8$.',
  },
  {
    ...base(22, 'Electromagnetic Induction', 'Rotational EMF in Pendulum', 'Moderate', 'numerical'),
    prompt:
      'A simple pendulum made of mass $10\\text{ g}$ and a metallic wire of length $10\\text{ cm}$ is suspended vertically in a uniform magnetic field of $2\\text{ T}$. The magnetic field direction is perpendicular to the plane of oscillations of the pendulum. If the pendulum is released from an angle of $60^\\circ$ with vertical, then maximum induced EMF between the point of suspension and point of oscillation is ____ $\\text{mV}$. (Take $g = 10\\text{ m/s}^2$)',
    numericalAnswer: '100',
    explanation:
      'Maximum angular speed occurs at the lowest point: $\\frac{1}{2}m(\\omega_{\\max} l)^2 = mgl(1 - \\cos 60^\\circ) = \\frac{1}{2}mgl \\Rightarrow \\omega_{\\max} = \\sqrt{\\frac{g}{l}} = \\sqrt{\\frac{10}{0.1}} = 10\\text{ rad/s}$. Maximum rotational EMF across the wire of length $l = 0.1\\text{ m}$ is $\\mathcal{E}_{\\max} = \\frac{1}{2}B\\omega_{\\max} l^2 = \\frac{1}{2}(2)(10)(0.01) = 0.1\\text{ V} = 100\\text{ mV}$.',
  },
  {
    ...base(23, 'Alternating Current', 'Series LCR Resonance', 'Moderate', 'numerical'),
    prompt:
      'Using a variable frequency a.c. voltage source the maximum current measured in the given LCR circuit is $50\\text{ mA}$ for $V = 5\\sin(100t)$. The values of $L$ and $R$ are shown in the figure. The capacitance of the capacitor ($C$) used is ____ $\\mu\\text{F}$.',
    imageUrl: `${IMG}/q23.png`,
    numericalAnswer: '50',
    explanation:
      'Peak source voltage is $V_0 = 5\\text{ V}$ and $R = 100\\,\\Omega$, so $V_0 / R = 5 / 100 = 50\\text{ mA}$, which equals the measured peak current. Hence the circuit is at resonance at $\\omega = 100\\text{ rad/s}$: $\\omega L = \\dfrac{1}{\\omega C} \\Rightarrow C = \\dfrac{1}{\\omega^2 L} = \\dfrac{1}{100^2 \\times 2} = 5 \\times 10^{-5}\\text{ F} = 50\\,\\mu\\text{F}$.',
  },
  {
    ...base(24, 'Electromagnetic Waves', 'Average Intensity of EM Wave', 'Easy', 'numerical'),
    prompt:
      'The equation of the electric field of an electromagnetic wave propagating through free space is given by : $E = \\sqrt{377}\\sin(6.27 \\times 10^3 t - 2.09 \\times 10^{-5} x)\\text{ N/C}$. The average power per unit area (intensity) of the electromagnetic wave is $\\left(\\dfrac{1}{\\alpha}\\right)\\text{ W/m}^2$. The value of $\\alpha$ is ____. (Take $\\sqrt{\\dfrac{\\mu_0}{\\epsilon_0}} = 377$ in SI units)',
    numericalAnswer: '2',
    explanation:
      'The average intensity of an EM wave is $I_{\\text{avg}} = \\dfrac{E_0^2}{2Z_0}$, where $Z_0 = \\sqrt{\\mu_0/\\epsilon_0} = 377\\,\\Omega$ and $E_0 = \\sqrt{377}\\text{ N/C}$. Thus $I_{\\text{avg}} = \\dfrac{377}{2 \\times 377} = \\dfrac{1}{2}\\text{ W/m}^2$, giving $\\alpha = 2$.',
  },
  {
    ...base(25, 'Wave Optics', "Young's Double Slit Experiment", 'Easy', 'numerical'),
    prompt:
      "In two separate Young's double-slit experimental set-ups and two monochromatic light sources of different wavelengths are used to get fringes of equal width. The ratios of the slits separations and that of the wavelengths of light used are $2 : 1$ and $1 : 2$ respectively. The corresponding ratio of the distances between the slits and the respective screens ($D_1/D_2$) is ____.",
    numericalAnswer: '4',
    explanation:
      'Fringe width $\\beta = \\dfrac{\\lambda D}{d}$. Given $\\beta_1 = \\beta_2$, we have $\\dfrac{\\lambda_1 D_1}{d_1} = \\dfrac{\\lambda_2 D_2}{d_2} \\Rightarrow \\dfrac{D_1}{D_2} = \\dfrac{d_1}{d_2} \\cdot \\dfrac{\\lambda_2}{\\lambda_1} = 2 \\times 2 = 4$.',
  },
];
