import type { Question } from '../types/exam';

export const JEE_2026_24JAN_S1_TEST_ID = 'jee-pyq-2026-24jan-s1';

const IMG = '/assets/jee-main-2026-24jan-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-24j1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_24JAN_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (24 Jan Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_24JAN_S1_PHYSICS: Question[] = [
  {
    ...base(1, 'Units and Measurements', 'Dimensional Formulas of Magnetic Quantities', 'Easy'),
    prompt: 'Match List - I with List - II.\n\nChoose the correct option:',
    matchTable: {
      leftTitle: 'List - I',
      rightTitle: 'List - II',
      leftItems: [
        { label: 'A', text: 'Magnetic induction' },
        { label: 'B', text: 'Magnetic flux' },
        { label: 'C', text: 'Magnetic permeability' },
        { label: 'D', text: 'Self inductance' },
      ],
      rightItems: [
        { label: 'I', text: '$[\\mathrm{M\\,L\\,T^{-2}\\,A^{-2}}]$' },
        { label: 'II', text: '$[\\mathrm{M\\,L^2\\,T^{-2}\\,A^{-2}}]$' },
        { label: 'III', text: '$[\\mathrm{M\\,L^0\\,T^{-2}\\,A^{-1}}]$' },
        { label: 'IV', text: '$[\\mathrm{M\\,L^2\\,T^{-2}\\,A^{-1}}]$' },
      ],
    },
    options: [
      'A-III, B-IV, C-II, D-I',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-III, C-I, D-II',
      'A-I, B-III, C-IV, D-II',
    ],
    correctIndex: 1,
    explanation:
      'From $F = I\\ell B$, $[B] = [\\mathrm{M\\,T^{-2}\\,A^{-1}}]$ (A-III). Flux $\\Phi = BA$ gives $[\\Phi] = [\\mathrm{M\\,L^2\\,T^{-2}\\,A^{-1}}]$ (B-IV). Permeability $\\mu = B/H$ gives $[\\mu] = [\\mathrm{M\\,L\\,T^{-2}\\,A^{-2}}]$ (C-I). Self-inductance $L = \\Phi/I$ gives $[L] = [\\mathrm{M\\,L^2\\,T^{-2}\\,A^{-2}}]$ (D-II).',
  },
  {
    ...base(2, 'Kinematics', 'Projectile Motion', 'Easy'),
    prompt:
      'A ball is thrown at $45^\\circ$ above the horizontal to land on a roof of height $H$. If it reaches maximum height in $2\\text{ s}$ and lands on the roof $3\\text{ s}$ after launch, find $H$ in metres ($g = 10\\text{ m/s}^2$).',
    options: ['$15$', '$20$', '$25$', '$10$'],
    correctIndex: 0,
    explanation:
      'At maximum height ($t = 2\\text{ s}$), $v_y = u_y - gt = 0 \\Rightarrow u_y = 20\\text{ m/s}$. Height at $t = 3\\text{ s}$ is $H = u_y t - \\frac{1}{2}gt^2 = 20(3) - 5(9) = 60 - 45 = 15\\text{ m}$.',
  },
  {
    ...base(3, 'Laws of Motion', 'Cutting a Spring', 'Easy'),
    prompt:
      'A spring of stiffness $15\\text{ N/m}$ is divided into two segments in the length ratio $1 : 3$. Find the force constant (in $\\text{N/m}$) of the shorter segment.',
    options: ['$60$', '$15$', '$20$', '$45$'],
    correctIndex: 0,
    explanation:
      'Spring constant is inversely proportional to length ($kL = \\text{const}$). The shorter segment has length $L/4$, so its force constant is $k_1 = 4k = 4 \\times 15 = 60\\text{ N/m}$.',
  },
  {
    ...base(4, 'Rotational Motion', 'Atwood Machine with Massive Pulley', 'Moderate'),
    prompt:
      'Masses $400\\text{ g}$ and $350\\text{ g}$ hang from a light string passing over a heavy pulley of radius $2\\text{ cm}$. Starting from rest, the heavier mass descends $81\\text{ cm}$ in $9\\text{ s}$. Find the moment of inertia of the pulley in $\\text{kg}\\cdot\\text{m}^2$ ($g = 9.8\\text{ m/s}^2$).',
    options: [
      '$4.75 \\times 10^{-3}$',
      '$9.5 \\times 10^{-3}$',
      '$1.86 \\times 10^{-2}$',
      '$8.3 \\times 10^{-3}$',
    ],
    correctIndex: 1,
    explanation:
      'Acceleration $a = \\dfrac{2s}{t^2} = \\dfrac{2(0.81)}{81} = 0.02\\text{ m/s}^2$. For an Atwood machine with pulley inertia $I$ and radius $R = 0.02\\text{ m}$: $(m_1 - m_2)g = \\left(m_1 + m_2 + \\dfrac{I}{R^2}\\right)a$. Substituting gives $0.05(9.8) = (0.75 + 2500I)(0.02) \\Rightarrow 0.49 = 0.015 + 50I \\Rightarrow I = \\dfrac{0.475}{50} = 9.5 \\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$.',
  },
  {
    ...base(5, 'Gravitation', 'Gravitational Potential Energy of Three-Mass System', 'Easy'),
    prompt:
      'Three point masses $200\\text{ kg}$, $300\\text{ kg}$, and $400\\text{ kg}$ sit at the corners of an equilateral triangle of side $20\\text{ m}$. How much external work (in $\\text{J}$) is needed to move them to the corners of a concentric equilateral triangle of side $25\\text{ m}$? ($G = 6.7 \\times 10^{-11}\\text{ N m}^2/\\text{kg}^2$)',
    options: [
      '$2.85 \\times 10^{-7}$',
      '$4.77 \\times 10^{-7}$',
      '$1.74 \\times 10^{-7}$',
      '$9.86 \\times 10^{-6}$',
    ],
    correctIndex: 2,
    explanation:
      'Pairwise product sum $S = 200(300) + 300(400) + 400(200) = 2.6 \\times 10^5\\text{ kg}^2$. External work $W = U_f - U_i = GS\\left(\\dfrac{1}{20} - \\dfrac{1}{25}\\right) = (6.7 \\times 10^{-11})(2.6 \\times 10^5)\\left(\\dfrac{1}{100}\\right) = 1.742 \\times 10^{-7}\\text{ J}$.',
  },
  {
    ...base(6, 'Thermal Properties of Matter', 'Thermal Stress in Clamped Wire', 'Easy'),
    prompt:
      'A brass wire ($L = 2\\text{ m}, r = 1\\text{ mm}$) is clamped taut between rigid supports at $27^\\circ\\text{C}$. Cooling it to $-43^\\circ\\text{C}$ builds a tension $T$. To what temperature (in $^\\circ\\text{C}$) must it be cooled to raise the tension to $1.4T$?',
    options: ['$-86$', '$-65$', '$-71$', '$-80$'],
    correctIndex: 2,
    explanation:
      'Thermal tension $T = YA\\alpha\\Delta T \\propto \\Delta T$. For $\\Delta T_1 = 27 - (-43) = 70^\\circ\\text{C}$, scaling tension by $1.4$ requires $\\Delta T_2 = 1.4 \\times 70 = 98^\\circ\\text{C}$. Final temperature $= 27 - 98 = -71^\\circ\\text{C}$.',
  },
  {
    ...base(7, 'Thermodynamics', 'Internal Energy Change of Heated Water', 'Easy'),
    prompt:
      'The density of water is $1000\\text{ kg/m}^3$ at $4^\\circ\\text{C}$ and $998\\text{ kg/m}^3$ at $20^\\circ\\text{C}$. Calculate the increase in internal energy (in $\\text{J}$) when $4\\text{ kg}$ of water is heated from $4^\\circ\\text{C}$ to $20^\\circ\\text{C}$ at $10^5\\text{ Pa}$ (specific heat of water $= 4.2\\text{ kJ kg}^{-1}\\text{ K}^{-1}$).',
    options: ['$234699.2$', '$315826.2$', '$258700.8$', '$268799.2$'],
    correctIndex: 3,
    explanation:
      'Heat absorbed $Q = mc\\Delta T = 4 \\times 4200 \\times 16 = 268800\\text{ J}$. Volume change $\\Delta V = \\dfrac{4}{998} - \\dfrac{4}{1000} \\approx 8.0 \\times 10^{-6}\\text{ m}^3$, so expansion work $W = P\\Delta V = 10^5 \\times 8.0 \\times 10^{-6} = 0.8\\text{ J}$. Hence $\\Delta U = Q - W = 268800 - 0.8 = 268799.2\\text{ J}$.',
  },
  {
    ...base(8, 'Oscillations', 'SHM of Floating Cylinder', 'Easy'),
    prompt:
      'A vertical cylinder of mass $M$ and cross-sectional area $A$ floats in a liquid of density $\\rho$. When pushed slightly downward and released, its oscillation period is :',
    options: [
      '$\\pi\\sqrt{\\dfrac{2M}{\\rho A g}}$',
      '$\\pi\\sqrt{\\dfrac{\\rho A}{Mg}}$',
      '$2\\pi\\sqrt{\\dfrac{\\rho A}{Mg}}$',
      '$2\\pi\\sqrt{\\dfrac{M}{\\rho A g}}$',
    ],
    correctIndex: 3,
    explanation:
      'A downward displacement $x$ produces an upward restoring buoyant force $F = -\\rho A g x$, giving effective spring constant $k = \\rho A g$. Hence $T = 2\\pi\\sqrt{\\dfrac{M}{\\rho A g}}$.',
  },
  {
    ...base(9, 'Electrostatics', "Gauss's Law from Spherical Potential", 'Easy'),
    prompt:
      'Inside a charged spherical region of radius $r$, the electrostatic potential is $V = ar^3 + b$ ($a, b$ constants). If the total charge enclosed in a sphere of unit radius is $\\alpha\\pi a\\epsilon_0$, find $\\alpha$.',
    options: ['$-9$', '$-12$', '$-8$', '$-6$'],
    correctIndex: 1,
    explanation:
      'Radial electric field $E = -\\dfrac{dV}{dr} = -3ar^2$. By Gauss\'s law on a sphere of radius $r$, $Q(r) = \\epsilon_0 (4\\pi r^2) E = -12\\pi a\\epsilon_0 r^4$. At $r = 1$, $Q(1) = -12\\pi a\\epsilon_0$, so $\\alpha = -12$.',
  },
  {
    ...base(10, 'Electrostatics', 'Electric Dipole Moment of Discrete Charges', 'Easy'),
    prompt:
      'Charges $+2q$, $+3q$, and $-4q$ are located at $(0, -3a)$, $(2a, 0)$, and $(-2a, 0)$ in the $xy$-plane. Find the resultant dipole moment about the origin.',
    options: [
      '$2qa(7\\hat{i} - 3\\hat{j})$',
      '$2qa(3\\hat{j} - \\hat{i})$',
      '$2qa(3\\hat{i} - 7\\hat{j})$',
      '$2qa(3\\hat{j} - 7\\hat{i})$',
    ],
    correctIndex: 0,
    explanation:
      '$\\vec{p} = \\sum q_i \\vec{r}_i = (2q)(-3a\\hat{j}) + (3q)(2a\\hat{i}) + (-4q)(-2a\\hat{i}) = 14qa\\hat{i} - 6qa\\hat{j} = 2qa(7\\hat{i} - 3\\hat{j})$.',
  },
  {
    ...base(11, 'Electrostatic Potential and Capacitance', 'Concentric Conducting Spherical Shells', 'Easy'),
    prompt:
      'Three concentric conducting shells $A, B, C$ of radii $a < b < c$ carry charges $q_1, q_2, q_3$ respectively. Find the potentials of shells $A$, $B$, and $C$ respectively.',
    options: [
      '$\\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1+q_2+q_3}{a}\\right),\\; \\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1+q_2+q_3}{b}\\right),\\; \\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1+q_2+q_3}{c}\\right)$',
      '$\\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1}{a}+\\dfrac{q_2}{b}+\\dfrac{q_3}{c}\\right),\\; \\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1+q_2+q_3}{b}\\right),\\; \\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1+q_2+q_3}{c}\\right)$',
      '$\\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1}{a}+\\dfrac{q_2}{b}+\\dfrac{q_3}{c}\\right),\\; \\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1+q_2}{b}+\\dfrac{q_3}{c}\\right),\\; \\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1+q_2+q_3}{c}\\right)$',
      '$\\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1+q_2+q_3}{a}\\right),\\; \\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1+q_2}{b}+\\dfrac{q_3}{c}\\right),\\; \\dfrac{1}{4\\pi\\epsilon_0}\\left(\\dfrac{q_1}{a}+\\dfrac{q_2}{b}+\\dfrac{q_3}{c}\\right)$',
    ],
    correctIndex: 2,
    explanation:
      'Using superposition for conducting shells (constant potential inside, $kQ/r$ outside): $V_A = k\\left(\\frac{q_1}{a} + \\frac{q_2}{b} + \\frac{q_3}{c}\\right)$, $V_B = k\\left(\\frac{q_1+q_2}{b} + \\frac{q_3}{c}\\right)$, and $V_C = k\\left(\\frac{q_1+q_2+q_3}{c}\\right)$, matching Option C.',
  },
  {
    ...base(12, 'Current Electricity', 'Voltmeter Loading Effect', 'Easy'),
    prompt:
      'Two $100\\,\\Omega$ resistors are connected in series across a $9\\text{ V}$ battery. A voltmeter of internal resistance $400\\,\\Omega$ is connected across one of the resistors. What voltage (in $\\text{V}$) does the voltmeter read?',
    options: ['$2$', '$3$', '$4$', '$4.5$'],
    correctIndex: 2,
    explanation:
      'The $400\\,\\Omega$ voltmeter in parallel with $100\\,\\Omega$ gives $R_p = \\dfrac{100 \\times 400}{500} = 80\\,\\Omega$. Total circuit resistance is $100 + 80 = 180\\,\\Omega$, so current $I = \\dfrac{9}{180} = 0.05\\text{ A}$. Voltmeter reading $= I R_p = 0.05 \\times 80 = 4\\text{ V}$.',
  },
  {
    ...base(13, 'Current Electricity', 'Meter Bridge Null Point Shift', 'Moderate'),
    prompt:
      'Resistors $2\\,\\Omega$ and $3\\,\\Omega$ occupy the two gaps of a $100\\text{ cm}$ meter bridge as shown. When an unknown resistor $R$ is shunted in parallel across the $3\\,\\Omega$ resistor, the null point shifts by $22.5\\text{ cm}$ towards $Y$. Find $R$ in $\\Omega$.',
    imageUrl: `${IMG}/q13.png`,
    options: ['$2$', '$1$', '$4$', '$3$'],
    correctIndex: 0,
    explanation:
      'Initial balance: $\\dfrac{2}{3} = \\dfrac{l_1}{100 - l_1} \\Rightarrow l_1 = 40\\text{ cm}$. After shunting $3\\,\\Omega$ with $R$, the right gap has $R_{\\text{eq}} = \\dfrac{3R}{3 + R}$ and the new null point is $l_2 = 40 + 22.5 = 62.5\\text{ cm}$. Hence $\\dfrac{2}{3R/(3+R)} = \\dfrac{62.5}{37.5} = \\dfrac{5}{3} \\Rightarrow \\dfrac{2(3+R)}{3R} = \\dfrac{5}{3} \\Rightarrow 6 + 2R = 5R \\Rightarrow R = 2\\,\\Omega$.',
  },
  {
    ...base(14, 'Alternating Current', 'Power Factor of Series LCR Circuit', 'Easy'),
    prompt:
      'For the series $LCR$ circuit connected to a $220\\text{ V}, 50\\text{ Hz}$ a.c. source shown in the figure, the power factor is $\\dfrac{\\alpha}{10}$. Find $\\alpha$.',
    imageUrl: `${IMG}/q14.png`,
    options: ['$10$', '$4$', '$6$', '$8$'],
    correctIndex: 2,
    explanation:
      'From the circuit, $X_L = 70\\,\\Omega$, $X_C = 150\\,\\Omega$, $R = 60\\,\\Omega$. Impedance $Z = \\sqrt{R^2 + (X_C - X_L)^2} = \\sqrt{60^2 + 80^2} = 100\\,\\Omega$. Power factor $\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{60}{100} = \\dfrac{6}{10}$, so $\\alpha = 6$.',
  },
  {
    ...base(15, 'Electromagnetic Waves', 'Production of Electromagnetic Waves', 'Easy'),
    prompt: 'Match List - I with List - II.\n\nChoose the correct option:',
    matchTable: {
      leftTitle: 'List - I',
      rightTitle: 'List - II',
      leftItems: [
        { label: 'A', text: 'Radio-wave' },
        { label: 'B', text: 'Micro-wave' },
        { label: 'C', text: 'Infrared-wave' },
        { label: 'D', text: 'X-ray' },
      ],
      rightItems: [
        { label: 'I', text: 'is produced by Magnetron valve' },
        { label: 'II', text: 'due to change in the vibrational modes of atoms' },
        { label: 'III', text: 'due to inner shell electrons moving from higher to lower energy level' },
        { label: 'IV', text: 'due to rapid acceleration of electrons' },
      ],
    },
    options: [
      'A-IV, B-II, C-I, D-III',
      'A-IV, B-I, C-II, D-III',
      'A-IV, B-III, C-I, D-II',
      'A-II, B-IV, C-III, D-I',
    ],
    correctIndex: 1,
    explanation:
      'Radio waves arise from rapid acceleration/deceleration of electrons in aerials (A-IV); microwaves are generated by magnetron/klystron valves (B-I); infrared radiation is linked to vibrational transitions of atoms/molecules (C-II); X-rays result from inner-shell electronic transitions (D-III).',
  },
  {
    ...base(16, 'Ray Optics and Optical Instruments', 'Compound Microscope Magnification', 'Easy'),
    prompt:
      'Two convex lenses of focal lengths $2\\text{ cm}$ and $5\\text{ cm}$ form a compound microscope of tube length $10\\text{ cm}$. In normal adjustment ($D = 25\\text{ cm}$), total magnification equals $5^k$. Find $k$.',
    options: ['$3.5$', '$2$', '$4$', '$5$'],
    correctIndex: 1,
    explanation:
      'In normal adjustment, $M = \\dfrac{L}{f_o}\\cdot\\dfrac{D}{f_e} = \\dfrac{10}{2}\\times\\dfrac{25}{5} = 5 \\times 5 = 5^2$, so $k = 2$.',
  },
  {
    ...base(17, 'Ray Optics and Optical Instruments', 'Prism at Minimum Deviation with Critical Angle', 'Easy'),
    prompt:
      'The exit face of a prism of refractive index $n$ is coated with a layer of refractive index $\\dfrac{n}{2}$. When set for minimum deviation, the ray at the exit face is exactly at the critical angle. Find the prism angle.',
    options: ['$30^\\circ$', '$15^\\circ$', '$45^\\circ$', '$60^\\circ$'],
    correctIndex: 3,
    explanation:
      'Critical angle at the exit face satisfies $\\sin\\theta_c = \\dfrac{n/2}{n} = \\dfrac{1}{2} \\Rightarrow \\theta_c = 30^\\circ$. At minimum deviation, $r_1 = r_2 = \\dfrac{A}{2} = \\theta_c = 30^\\circ$, so $A = 60^\\circ$.',
  },
  {
    ...base(18, 'Wave Optics', "Brewster's Angle Between Two Dielectrics", 'Easy'),
    prompt:
      'Unpolarised light travels from a dielectric of refractive index $2$ into a dielectric of refractive index $2\\sqrt{3}$. Find the angle of incidence for which the reflected and refracted rays are mutually perpendicular.',
    options: ['$45^\\circ$', '$60^\\circ$', '$10^\\circ$', '$30^\\circ$'],
    correctIndex: 1,
    explanation:
      'By Brewster\'s condition ($i + r = 90^\\circ$), $\\tan i = \\dfrac{n_2}{n_1} = \\dfrac{2\\sqrt{3}}{2} = \\sqrt{3} \\Rightarrow i = 60^\\circ$.',
  },
  {
    ...base(19, 'Atoms', 'Bohr Orbit Speeds and Radii', 'Easy'),
    prompt:
      'Two electrons revolve in orbits of two hydrogen-like atoms with speeds $3 \\times 10^5\\text{ m/s}$ and $2.5 \\times 10^5\\text{ m/s}$. If both orbits have nearly the same radius, possible principal quantum numbers $(n_1, n_2)$ of the two states are respectively :',
    options: ['$8$ and $10$', '$9$ and $8$', '$10$ and $12$', '$6$ and $5$'],
    correctIndex: 3,
    explanation:
      'In a Bohr orbit, angular momentum $mvr = \\dfrac{nh}{2\\pi}$, so for equal radii $n \\propto v$. Thus $\\dfrac{n_1}{n_2} = \\dfrac{v_1}{v_2} = \\dfrac{3}{2.5} = \\dfrac{6}{5}$, matching $6$ and $5$.',
  },
  {
    ...base(20, 'Nuclei', 'Binding Energy per Nucleon', 'Easy'),
    prompt:
      'Consider the two statements below:\n\n**Statement I:** For all elements, the greater the nuclear mass, the greater is the binding energy per nucleon.\n**Statement II:** For all elements, nuclei with lower binding energy per nucleon tend to transform into nuclei with higher binding energy per nucleon.\n\nChoose the correct option:',
    options: [
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      'Binding energy per nucleon peaks near $^{56}\\mathrm{Fe}$ and declines for heavier nuclei, so Statement I is false. Both nuclear fusion (light nuclei) and fission (heavy nuclei) drive nuclei toward higher binding energy per nucleon for greater stability, so Statement II is true.',
  },
  {
    ...base(21, 'Laws of Motion', 'Friction in Stacked Three-Block Pulley System', 'Moderate', 'numerical'),
    prompt:
      'Blocks $A$, $B$, and $C$ have masses $4\\text{ kg}$, $6\\text{ kg}$, and $8\\text{ kg}$ respectively, and the coefficient of sliding friction at every contact surface is $0.5$. Find the force $F$ (in $\\text{N}$) required to pull block $C$ to the left at constant velocity as shown ($g = 10\\text{ m/s}^2$).',
    imageUrl: `${IMG}/q21.png`,
    numericalAnswer: '210',
    explanation:
      'Friction between $C$ and ground: $f_g = 0.5(4 + 6 + 8)(10) = 90\\text{ N}$. Friction at the $B$–$C$ interface: $f_{BC} = 0.5(4 + 6)(10) = 50\\text{ N}$. Friction at the $A$–$B$ interface: $f_{AB} = 0.5(4)(10) = 20\\text{ N}$. Tension required to slide $B$ against both surfaces is $T = f_{AB} + f_{BC} = 70\\text{ N}$. Balancing horizontal forces on $C$: $F = T + f_{BC} + f_g = 70 + 50 + 90 = 210\\text{ N}$.',
  },
  {
    ...base(22, 'Mechanical Properties of Fluids', 'Coalescence of Raindrops', 'Easy', 'numerical'),
    prompt:
      'Sixty-four identical raindrops of radius $1\\text{ mm}$ each fall with terminal speed $10\\text{ cm/s}$ and merge into one large drop. Find the terminal speed (in $\\text{cm/s}$) of the large drop.',
    numericalAnswer: '160',
    explanation:
      'Volume conservation gives $R^3 = 64r^3 \\Rightarrow R = 4r$. Since terminal speed $v_t \\propto r^2$, the merged drop has $v_t\' = 4^2 \\times 10 = 160\\text{ cm/s}$.',
  },
  {
    ...base(23, 'Kinetic Theory of Gases', 'Isochoric Heating of Gas', 'Easy', 'numerical'),
    prompt:
      'A fixed mass of gas in a rigid closed cylinder has pressure $3.23\\text{ kPa}$ at $50^\\circ\\text{C}$. It is heated until its Celsius temperature doubles ($100^\\circ\\text{C}$) at constant volume. Find the new pressure in $\\text{Pa}$.',
    numericalAnswer: '3730',
    explanation:
      'At constant volume, $P \\propto T$ (in kelvin). With $T_1 = 323\\text{ K}$ and $T_2 = 373\\text{ K}$, $P_2 = 3.23\\text{ kPa} \\times \\dfrac{373}{323} = 3.73\\text{ kPa} = 3730\\text{ Pa}$.',
  },
  {
    ...base(24, 'Magnetism and Matter', 'Torque and Work on Bar Magnet', 'Easy', 'numerical'),
    prompt:
      'A short bar magnet placed at $30^\\circ$ to an external magnetic field of $800\\text{ Gauss}$ experiences a torque of $0.016\\text{ N}\\cdot\\text{m}$. If the work needed to rotate it from its most stable to most unstable orientation is $\\alpha \\times 10^{-3}\\text{ J}$, find $\\alpha$.',
    numericalAnswer: '64',
    explanation:
      'Here $B = 0.08\\text{ T}$. From $\\tau = mB\\sin 30^\\circ$, $mB = \\dfrac{0.016}{0.5} = 0.032\\text{ J}$. Work from $\\theta = 0^\\circ$ (most stable, $U = -mB$) to $\\theta = 180^\\circ$ (most unstable, $U = +mB$) is $W = 2mB = 0.064\\text{ J} = 64 \\times 10^{-3}\\text{ J}$, so $\\alpha = 64$.',
  },
  {
    ...base(25, 'Semiconductor Electronics', 'Zener Diode Protective Resistance', 'Easy', 'numerical'),
    prompt:
      'A Zener voltage regulator uses a $10\\text{ V}$ Zener diode rated for a maximum power dissipation of $0.4\\text{ W}$, supplied by a $15\\text{ V}$ source. Find the minimum protective series resistance in $\\Omega$.',
    numericalAnswer: '125',
    explanation:
      'Maximum safe Zener current $I_{Z,\\max} = \\dfrac{P_{\\max}}{V_Z} = \\dfrac{0.4}{10} = 0.04\\text{ A}$. Series resistance $R_s = \\dfrac{V_{\\text{in}} - V_Z}{I_{Z,\\max}} = \\dfrac{15 - 10}{0.04} = 125\\,\\Omega$.',
  },
];
