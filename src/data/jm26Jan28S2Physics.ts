import type { Question } from '../types/exam';

export const JEE_2026_28JAN_S2_TEST_ID = 'jee-pyq-2026-28jan-s2';

const IMG = '/assets/jee-main-2026-28jan-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-28j2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_28JAN_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (28 Jan Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_28JAN_S2_PHYSICS: Question[] = [
  {
    ...base(1, 'Units and Measurements', 'Dimensional Formulas of Physical Quantities', 'Easy'),
    prompt: 'Match List - I with List - II. Choose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I',
      rightTitle: 'List - II',
      leftItems: [
        { label: 'A', text: 'Coefficient of viscosity' },
        { label: 'B', text: 'Surface tension' },
        { label: 'C', text: 'Pressure' },
        { label: 'D', text: 'Surface energy' },
      ],
      rightItems: [
        { label: 'I', text: '$[\\mathrm{ML}^{-1}\\mathrm{T}^{-1}]$' },
        { label: 'II', text: '$[\\mathrm{ML}^0\\mathrm{T}^{-2}]$' },
        { label: 'III', text: '$[\\mathrm{ML}^{-1}\\mathrm{T}^{-2}]$' },
        { label: 'IV', text: '$[\\mathrm{ML}^2\\mathrm{T}^{-2}]$' },
      ],
    },
    options: [
      'A-I, B-II, C-IV, D-III',
      'A-IV, B-I, C-II, D-III',
      'A-I, B-II, C-III, D-IV',
      'A-I, B-III, C-II, D-IV',
    ],
    correctIndex: 2,
    explanation:
      '- Coefficient of viscosity $\\eta = \\dfrac{F\\,dx}{A\\,dv} \\to [\\mathrm{ML}^{-1}\\mathrm{T}^{-1}]$ (**I**)\n- Surface tension $S = \\dfrac{F}{L} \\to [\\mathrm{ML}^0\\mathrm{T}^{-2}]$ (**II**)\n- Pressure $P = \\dfrac{F}{A} \\to [\\mathrm{ML}^{-1}\\mathrm{T}^{-2}]$ (**III**)\n- Surface energy $E = S \\cdot A \\to [\\mathrm{ML}^2\\mathrm{T}^{-2}]$ (**IV**)\n\nHence A-I, B-II, C-III, D-IV.',
  },
  {
    ...base(2, 'Kinematics', 'One-Dimensional Motion Analysis from Position-Time Function', 'Easy'),
    prompt:
      'A particle starts moving from time $t = 0$ and its coordinate is given as $x(t) = 4t^3 - 3t$.\nA. The particle returns to its original position (origin) $0.866$ units later.\nB. The particle is $1$ unit away from origin at its turning point.\nC. Acceleration of the particle is non-negative.\nD. The particle is $0.5$ units away from origin at its turning point.\nE. Particle never turns back as acceleration is non-negative.\nChoose the correct answer from the options given below:',
    options: ['A, B, C Only', 'C, E Only', 'A, C Only', 'A, C, D Only'],
    correctIndex: 0,
    explanation:
      'Given $x(t) = 4t^3 - 3t$ for $t \\ge 0$:\n- $v(t) = 12t^2 - 3$ and $a(t) = 24t \\ge 0$ (**C is true**).\n- Returning to origin ($x = 0$): $t(4t^2 - 3) = 0 \\implies t = \\dfrac{\\sqrt{3}}{2} \\approx 0.866$ (**A is true**).\n- Turning point ($v = 0$): $12t^2 = 3 \\implies t = 0.5$, where $x(0.5) = 4(0.125) - 1.5 = -1$, i.e. $1$ unit from origin (**B is true**, **D and E are false**).\n\nHence **A, B, C only** are correct.',
  },
  {
    ...base(3, 'Laws of Motion', 'Block Sliding Down an Accelerating Wedge', 'Moderate'),
    prompt:
      'A small block of mass $m$ slides down from the top of a frictionless inclined surface, while the inclined plane is moving towards left with constant acceleration $a_0$. The angle between the inclined plane and ground is $\\theta$ and its base length is $L$. Assuming that initially the small block is at the top of the inclined plane, the time it takes to reach the lowest point of the inclined plane is ___.',
    imageUrl: `${IMG}/q03.png`,
    options: [
      '$\\sqrt{\\dfrac{2L}{g\\sin\\theta - a_0\\cos\\theta}}$',
      '$\\sqrt{\\dfrac{4L}{g\\cos^2\\theta - a_0\\sin\\theta\\cos\\theta}}$',
      '$\\sqrt{\\dfrac{2L}{g\\sin 2\\theta - a_0(1 + \\cos 2\\theta)}}$',
      '$\\sqrt{\\dfrac{4L}{g\\sin 2\\theta - a_0(1 + \\cos 2\\theta)}}$',
    ],
    correctIndex: 3,
    explanation:
      'In the non-inertial frame of the wedge accelerating left with $a_0$, a pseudo-force $ma_0$ acts to the right. The net acceleration of the block down the incline is:\n$$a_{\\text{rel}} = g\\sin\\theta - a_0\\cos\\theta$$\n\nThe length of the incline is $s = \\dfrac{L}{\\cos\\theta}$. Starting from rest:\n$$\\frac{L}{\\cos\\theta} = \\frac{1}{2}(g\\sin\\theta - a_0\\cos\\theta)t^2 \\implies t^2 = \\frac{2L}{g\\sin\\theta\\cos\\theta - a_0\\cos^2\\theta}$$\n\nUsing $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ and $2\\cos^2\\theta = 1 + \\cos 2\\theta$:\n$$t = \\sqrt{\\frac{4L}{g\\sin 2\\theta - a_0(1 + \\cos 2\\theta)}}$$',
    explanationImageUrl: `${IMG}/q03-sol.png`,
  },
  {
    ...base(4, 'Rotational Motion', 'Polar vs Axial Vectors Under Spatial Inversion', 'Easy'),
    prompt:
      'When the position vector $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$ changes sign as $-\\vec{r}$, which one of the following vectors will not flip under sign change?',
    options: ['Angular momentum', 'Velocity', 'Acceleration', 'Linear momentum'],
    correctIndex: 0,
    explanation:
      'Under parity inversion $\\vec{r} \\to -\\vec{r}$, polar vectors flip sign: $\\vec{v} \\to -\\vec{v}$, $\\vec{a} \\to -\\vec{a}$, and $\\vec{p} \\to -\\vec{p}$. Angular momentum is an axial vector (pseudovector):\n$$\\vec{L}\' = (-\\vec{r}) \\times (-\\vec{p}) = \\vec{r} \\times \\vec{p} = \\vec{L}$$\n\nThus angular momentum does not change sign.',
  },
  {
    ...base(5, 'Kinetic Theory of Gases', 'Mean Free Path of Gas Molecules', 'Easy'),
    prompt:
      'The mean free path of a molecule of diameter $5 \\times 10^{-10}\\text{ m}$ at the temperature $41^\\circ\\text{C}$ and pressure $1.38 \\times 10^5\\text{ Pa}$, is given as ___ $\\text{m}$. (Given $k_B = 1.38 \\times 10^{-23}\\text{ J/K}$)',
    options: [
      '$10\\sqrt{2} \\times 10^{-8}$',
      '$2\\sqrt{2} \\times 10^{-8}$',
      '$2\\sqrt{2} \\times 10^{-10}$',
      '$2 \\times 10^{-8}$',
    ],
    correctIndex: 1,
    explanation:
      'Mean free path is given by $\\lambda = \\dfrac{k_B T}{\\sqrt{2}\\,\\pi d^2 P}$. With $T = 41 + 273 = 314\\text{ K}$ (note $T/\\pi \\approx 100$) and $k_B/P = 10^{-28}$:\n$$\\lambda = \\frac{1.38 \\times 10^{-23} \\times 314}{\\sqrt{2} \\times 3.14 \\times (5 \\times 10^{-10})^2 \\times 1.38 \\times 10^5} = \\frac{100 \\times 10^{-28}}{\\sqrt{2} \\times 25 \\times 10^{-20}} = 2\\sqrt{2} \\times 10^{-8}\\text{ m}$$',
  },
  {
    ...base(6, 'Oscillations', 'Angular Frequency of a Two-Block Spring System', 'Easy'),
    prompt:
      'As shown in the figure, a spring is kept in a stretched position with some extension by holding the masses $1\\text{ kg}$ and $0.2\\text{ kg}$ with a separation more than spring natural length and are released. Assuming the horizontal surface to be frictionless, the angular frequency (in SI unit) of the system is: ($k = 150\\text{ N/m}$)',
    imageUrl: `${IMG}/q06.png`,
    options: ['$5$', '$27$', '$20$', '$30$'],
    correctIndex: 3,
    explanation:
      'The reduced mass of the two-block system is:\n$$\\mu = \\frac{m_1 m_2}{m_1 + m_2} = \\frac{1 \\times 0.2}{1 + 0.2} = \\frac{1}{6}\\text{ kg}$$\n\nAngular frequency of oscillation:\n$$\\omega = \\sqrt{\\frac{k}{\\mu}} = \\sqrt{\\frac{150}{1/6}} = \\sqrt{900} = 30\\text{ rad/s}$$',
  },
  {
    ...base(7, 'Units and Measurements', 'Percentage Error in Spring Constant from SHM Time Period', 'Easy'),
    prompt:
      'The time period of a simple harmonic oscillator is $T = 2\\pi\\sqrt{\\dfrac{m}{k}}$. Measured value of mass ($m$) of the object is $10\\text{ g}$ with an accuracy of $10\\text{ mg}$ and time for $50$ oscillations of the spring is found to be $60\\text{ s}$ using a watch of $2\\text{ s}$ resolution. Percentage error in determination of spring constant ($k$) is ___ $\\%$.',
    options: ['$7.60$', '$3.35$', '$3.43$', '$6.76$'],
    correctIndex: 3,
    explanation:
      'Since $k = \\dfrac{4\\pi^2 m}{T^2}$, the maximum fractional error in $k$ is:\n$$\\frac{\\Delta k}{k} = \\frac{\\Delta m}{m} + 2\\frac{\\Delta t}{t}$$\n\nSubstituting $\\Delta m = 0.01\\text{ g}$, $m = 10\\text{ g}$, $\\Delta t = 2\\text{ s}$, $t = 60\\text{ s}$:\n$$\\%\\text{ error} = \\left(\\frac{0.01}{10} + 2 \\times \\frac{2}{60}\\right) \\times 100\\% = (0.1 + 6.667)\\% \\approx 6.76\\%$$',
  },
  {
    ...base(8, 'Waves', 'Longitudinal Wave Speed in a Solid Rod', 'Easy'),
    prompt:
      'The speed of a longitudinal wave in a metallic bar is $400\\text{ m/s}$. If the density and Young\'s modulus of the bar material are increased by $0.5\\%$ and $1\\%$, respectively then the speed of the wave is changed approximately to ___ $\\text{m/s}$.',
    options: ['$398$', '$401$', '$399$', '$402$'],
    correctIndex: 1,
    explanation:
      'Since $v = \\sqrt{\\dfrac{Y}{\\rho}}$, for small percentage changes:\n$$\\frac{\\Delta v}{v} \\approx \\frac{1}{2}\\left(\\frac{\\Delta Y}{Y} - \\frac{\\Delta\\rho}{\\rho}\\right) = \\frac{1}{2}(1\\% - 0.5\\%) = +0.25\\%$$\n\nTherefore:\n$$v\' = 400\\left(1 + \\frac{0.25}{100}\\right) = 401\\text{ m/s}$$',
  },
  {
    ...base(9, 'Electric Charges and Fields', 'Properties of Electrostatic Field Lines and Central Force', 'Easy'),
    prompt:
      'Identify the correct statements:\nA. Electrostatic field lines form closed loops.\nB. The electric field lines point radially outward when charge is greater than zero.\nC. The Gauss-Law is valid only for inverse-square force.\nD. The work done in moving a charged particle in a static electric field around a closed path is zero.\nE. The motion of a particle under Coulomb\'s force must take place in a plane.\nChoose the correct answer from the options given below:',
    options: ['A, B, D, E Only', 'A, C, E Only', 'A, B, C, D Only', 'B, C, D, E Only'],
    correctIndex: 3,
    explanation:
      '- **A is false:** Electrostatic field lines never form closed loops because $\\oint \\vec{E}\\cdot d\\vec{l} = 0$.\n- **B, C, D, E are all true:** Positive charges produce radially outward field lines; Gauss\'s law requires the $1/r^2$ law; electrostatic fields are conservative; and central forces conserve angular momentum, confining motion to a plane.\n\nHence **B, C, D, E only** are correct.',
  },
  {
    ...base(10, 'Electrostatic Potential and Capacitance', 'Capacitors, Dielectrics, and Equipotential Surfaces', 'Easy'),
    prompt:
      'Identify the correct statements:\nA. Effective capacitance of a series combination of capacitors is always smaller than the smallest capacitance of the capacitor in the combination.\nB. When a dielectric medium is placed between the charged plates of a capacitor, displacement of charges cannot occur due to insulation property of dielectric.\nC. Increasing of area of capacitor plate or decreasing of thickness of dielectric is an alternate method to increase the capacitance.\nD. For a point charge, concentric spherical shells centered at the location of the charge are equipotential surfaces.\nChoose the correct answer from the options given below:',
    options: ['B and D Only', 'A, B and C Only', 'C and D Only', 'A, C and D Only'],
    correctIndex: 3,
    explanation:
      '- **A is true:** $C_{\\text{eq}} < C_{\\min}$ in series.\n- **B is false:** Dielectrics undergo bound-charge displacement (polarization) in an electric field.\n- **C is true:** $C = \\dfrac{K\\varepsilon_0 A}{d}$ increases with larger $A$ or smaller $d$.\n- **D is true:** Potential $V = \\dfrac{kq}{r}$ depends only on radial distance $r$, so concentric spheres are equipotential surfaces.\n\nHence **A, C and D only** are correct.',
  },
  {
    ...base(11, 'Current Electricity', 'Unbalanced Wheatstone Bridge Potential Difference', 'Easy'),
    prompt:
      'A Wheatstone bridge is initially at room temperature and all arms of the bridge have same value of resistances ($R_1 = R_2 = R_3 = R_4$). When $R_3$ resistance is heated to some temperature, its resistance value has gone up by $10\\%$. The potential difference $(V_a - V_b)$ (after $R_3$ is heated) is ___ $\\text{V}$.',
    imageUrl: `${IMG}/q11.png`,
    options: ['$1.05$', '$0.95$', '$0$', '$2$'],
    correctIndex: 1,
    explanation:
      'Let each initial resistance be $R$, with bottom node at $0\\text{ V}$ and top node at $40\\text{ V}$.\n- Left branch: $V_a = 40 \\times \\dfrac{R}{2R} = 20\\text{ V}$.\n- Right branch ($R_3 = 1.1R$): $V_b = 40 \\times \\dfrac{R}{2.1R} \\approx 19.048\\text{ V}$.\n\nTherefore $V_a - V_b = 20 - 19.048 \\approx 0.95\\text{ V}$.',
  },
  {
    ...base(12, 'Current Electricity', 'Measurable Electrical Quantities', 'Easy'),
    prompt: 'Which one of the following is not a measurable quantity?',
    options: ['Voltage', 'Resistance', 'Displacement current', 'Voltage difference'],
    correctIndex: 0,
    explanation:
      'Absolute electric potential (voltage at a single point) depends on an arbitrary reference zero and cannot be measured directly; only **voltage difference** (potential difference) between two points is physically measurable.',
  },
  {
    ...base(13, 'Moving Charges and Magnetism', 'Magnetic Field Inside a Uniform Current-Carrying Cylinder', 'Easy'),
    prompt:
      'A long cylindrical conductor with large cross section carries an electric current distributed uniformly over its cross-section. Magnetic field due to this current is:\nA. maximum at either ends of the conductor and minimum at the midpoint\nB. maximum at the axis of the conductor\nC. minimum at the surface of the conductor\nD. minimum at the axis of the conductor\nE. same at all points in the cross-section of the conductor\nChoose the correct answer from the options given below:',
    options: ['A, D Only', 'D Only', 'E Only', 'B, C Only'],
    correctIndex: 1,
    explanation:
      'Inside a long uniform current-carrying cylinder of radius $R$, Ampere\'s law gives $B(r) = \\dfrac{\\mu_0 I r}{2\\pi R^2} \\propto r$. Thus $B = 0$ (minimum) at the axis ($r = 0$) and maximum at the surface ($r = R$). Only statement **D** is correct.',
  },
  {
    ...base(14, 'Electromagnetic Waves', 'Magnetic Field Vector of a Plane Electromagnetic Wave', 'Easy'),
    prompt:
      'A plane electromagnetic wave is moving in free space with velocity $c = 3 \\times 10^8\\text{ m/s}$ and its electric field is given as $\\vec{E} = 54\\sin(kz - \\omega t)\\,\\hat{j}\\text{ V/m}$, where $\\hat{j}$ is the unit vector along $y$-axis. The magnetic field vector $\\vec{B}$ of the wave is:',
    options: [
      '$+1.8 \\times 10^{-7}\\sin(kz - \\omega t)\\,\\hat{i}\\text{ T}$',
      '$1.4 \\times 10^{-7}\\sin(kz - \\omega t)\\,\\hat{k}\\text{ T}$',
      '$-1.8 \\times 10^{-7}\\sin(kz - \\omega t)\\,\\hat{i}\\text{ T}$',
      '$1.4 \\times 10^{-7}\\sin(kz - \\omega t)\\,\\hat{i}\\text{ T}$',
    ],
    correctIndex: 2,
    explanation:
      'Magnetic field amplitude $B_0 = \\dfrac{E_0}{c} = \\dfrac{54}{3 \\times 10^8} = 1.8 \\times 10^{-7}\\text{ T}$.\n\nWave propagates in $+\\hat{k}$ with $\\vec{E}$ along $+\\hat{j}$. Since $\\hat{j} \\times (-\\hat{i}) = \\hat{k}$, $\\vec{B} = -1.8 \\times 10^{-7}\\sin(kz - \\omega t)\\,\\hat{i}\\text{ T}$.',
  },
  {
    ...base(15, 'Ray Optics and Optical Instruments', 'Refractive Index Range When Minimum Deviation Equals Prism Angle', 'Moderate'),
    prompt:
      'For a transparent prism, if the angle of minimum deviation is equal to its refracting angle, the refractive index $n$ of the prism satisfies:',
    options: ['$1 < n < 2$', '$\\sqrt{2} < n < 2\\sqrt{2}$', '$\\sqrt{2} < n < 2$', '$n \\ge 2$'],
    correctIndex: 2,
    explanation:
      'Setting $\\delta_m = A$ gives $n = \\dfrac{\\sin A}{\\sin(A/2)} = 2\\cos(A/2)$. Since angle of incidence $i = \\dfrac{A + \\delta_m}{2} = A < 90^\\circ$, we have $0 < A/2 < 45^\\circ \\implies \\dfrac{1}{\\sqrt{2}} < \\cos(A/2) < 1 \\implies \\sqrt{2} < n < 2$.',
  },
  {
    ...base(16, 'Ray Optics and Optical Instruments', 'Magnification by a Composite Biconvex Lens', 'Moderate'),
    prompt:
      'A biconvex lens is formed by using two thin plano-convex lenses, as shown in the figure. The refractive index and radius of curved surfaces are also mentioned in figure. When an object is placed on the left side of lens at a distance of $30\\text{ cm}$ from the biconvex lens, the magnification of the image will be:',
    imageUrl: `${IMG}/q16.png`,
    options: ['$-2$', '$+2.5$', '$-2.5$', '$+2$'],
    correctIndex: 0,
    explanation:
      'Equivalent focal length:\n$$\\frac{1}{F} = \\frac{1.5 - 1}{15} + \\frac{1.2 - 1}{12} = \\frac{1}{30} + \\frac{1}{60} = \\frac{1}{20}\\text{ cm}^{-1} \\implies F = +20\\text{ cm}$$\n\nFor $u = -30\\text{ cm}$, $\\dfrac{1}{v} = \\dfrac{1}{20} - \\dfrac{1}{30} = \\dfrac{1}{60} \\implies v = +60\\text{ cm}$, so $m = \\dfrac{v}{u} = -2$.',
  },
  {
    ...base(17, 'Dual Nature of Radiation and Matter', 'Number of Photons Emitted per Second by a Laser', 'Easy'),
    prompt:
      'Number of photons of equal energy emitted per second by a $6\\text{ mW}$ laser source operating at $663\\text{ nm}$ is ___. (Given: $h = 6.63 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$ and $c = 3 \\times 10^8\\text{ m/s}$)',
    options: ['$2 \\times 10^{16}$', '$10 \\times 10^{15}$', '$5 \\times 10^{15}$', '$5 \\times 10^{16}$'],
    correctIndex: 0,
    explanation:
      'Energy per photon: $E = \\dfrac{hc}{\\lambda} = \\dfrac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{663 \\times 10^{-9}} = 3 \\times 10^{-19}\\text{ J}$.\n\nPhotons per second: $N = \\dfrac{6 \\times 10^{-3}}{3 \\times 10^{-19}} = 2 \\times 10^{16}$.',
  },
  {
    ...base(18, 'Nuclei', 'Ratio of Nuclear Radii from Mass Numbers', 'Easy'),
    prompt:
      'A nucleus has mass number $\\alpha$ and radius $R_\\alpha$. Another nucleus has mass number $\\beta$ and radius $R_\\beta$. If $\\beta = 8\\alpha$, then $R_\\alpha / R_\\beta$ is:',
    options: ['$8$', '$0.5$', '$2$', '$1$'],
    correctIndex: 1,
    explanation:
      'Since $R = R_0 A^{1/3}$, $\\dfrac{R_\\alpha}{R_\\beta} = \\left(\\dfrac{\\alpha}{\\beta}\\right)^{1/3} = \\left(\\dfrac{1}{8}\\right)^{1/3} = 0.5$.',
  },
  {
    ...base(19, 'Semiconductor Electronics', 'Diode Logic Gate Identification', 'Easy'),
    prompt:
      'Two p-n junction diodes $D_1$ and $D_2$ are connected as shown in figure. $A$ and $B$ are input signals and $C$ is the output. The given circuit will function as a ___.',
    imageUrl: `${IMG}/q19.png`,
    options: ['NOR Gate', 'NAND Gate', 'OR Gate', 'AND Gate'],
    correctIndex: 3,
    explanation:
      'If either input $A$ or $B$ is LOW ($0\\text{ V}$), its diode conducts and pulls $C$ to $0\\text{ V}$. Only when both $A$ and $B$ are HIGH ($5\\text{ V}$) are both diodes reverse biased, leaving $C = 5\\text{ V}$ (logic $1$). Thus it functions as an **AND gate**.',
  },
  {
    ...base(20, 'Units and Measurements', 'Least Count from a Set of Experimental Readings', 'Easy'),
    prompt:
      'In an experiment, a set of readings are obtained as follows — $1.24\\text{ mm},\\; 1.25\\text{ mm},\\; 1.23\\text{ mm},\\; 1.21\\text{ mm}$. The expected least count of the instrument used in recording these readings is ___ $\\text{mm}$.',
    options: ['$0.001$', '$0.1$', '$0.01$', '$0.05$'],
    correctIndex: 2,
    explanation:
      'All measurements are recorded to two decimal places with minimum difference $0.01\\text{ mm}$, corresponding to a least count of $0.01\\text{ mm}$.',
  },
  {
    ...base(21, 'Rotational Motion', 'Kinetic Energy of a Flywheel Driven by a Falling Mass', 'Easy', 'numerical'),
    prompt:
      'A flywheel having mass $3\\text{ kg}$ and radius $5\\text{ m}$ is free to rotate about a horizontal axis. A string having negligible mass is wound around the wheel and the loose end of the string is connected to $3\\text{ kg}$ mass. The mass is kept at rest initially and released. Kinetic energy of the wheel when the mass descends by $3\\text{ m}$ is ___ $\\text{J}$. ($g = 10\\text{ m/s}^2$)',
    numericalAnswer: '30',
    explanation:
      'With $I = \\dfrac{1}{2}MR^2$, $M = m = 3\\text{ kg}$, and $v = R\\omega$: $K_{\\text{wheel}} = \\dfrac{1}{4}Mv^2$ and $K_{\\text{mass}} = \\dfrac{1}{2}mv^2 = 2K_{\\text{wheel}}$.\n\nBy energy conservation, $mgh = 3 \\times 10 \\times 3 = 90\\text{ J} = 3K_{\\text{wheel}} \\implies K_{\\text{wheel}} = 30\\text{ J}$.',
  },
  {
    ...base(22, 'Thermodynamics', 'Work Done in a Triangular Cyclic Process on a P-V Graph', 'Easy', 'numerical'),
    prompt:
      'A thermodynamic system is taken through the cyclic process $ABC$ as shown in the figure. The total work done by the system during the cycle $ABC$ is ___ $\\text{J}$.',
    imageUrl: `${IMG}/q22.png`,
    numericalAnswer: '300',
    explanation:
      'The cycle $A \\to B \\to C \\to A$ is clockwise on the $P$–$V$ graph, so total work equals the area of triangle $ABC$:\n$$W = \\frac{1}{2}(5 - 2)(300 - 100) = 300\\text{ J}$$',
  },
  {
    ...base(23, 'Waves', 'Beat Frequency with Wax-Loaded Tuning Fork', 'Easy', 'numerical'),
    prompt:
      'Two tuning forks $A$ and $B$ are sounded together giving rise to $8$ beats in $2\\text{ s}$. When fork $A$ is loaded with wax, the beat frequency is reduced to $4$ beats in $2\\text{ s}$. If the original frequency of tuning fork $B$ is $380\\text{ Hz}$, then original frequency of tuning fork $A$ is ___ $\\text{Hz}$.',
    numericalAnswer: '384',
    explanation:
      'Initial beat frequency $= 4\\text{ Hz} \\implies f_A = 380 \\pm 4 = 384\\text{ Hz}$ or $376\\text{ Hz}$. Loading fork $A$ with wax decreases $f_A$ and lowers the beat frequency to $2\\text{ Hz}$, so $f_A = 384\\text{ Hz}$.',
  },
  {
    ...base(24, 'Alternating Current', 'Ratio of Inductive Reactance to Resistance of an Inductor', 'Easy', 'numerical'),
    prompt:
      'An inductor stores $16\\text{ J}$ of magnetic field energy and dissipates $32\\text{ W}$ of thermal energy due to its resistance when an a.c. current of $2\\text{ A}$ (rms) and frequency $50\\text{ Hz}$ flows through it. The ratio of inductive reactance to its resistance is ___. ($\\pi = 3.14$)',
    numericalAnswer: '314',
    explanation:
      'From $\\dfrac{1}{2}LI_{\\text{rms}}^2 = 16 \\implies L = 8\\text{ H}$, and $I_{\\text{rms}}^2 R = 32 \\implies R = 8\\,\\Omega$.\n\nTherefore $\\dfrac{X_L}{R} = \\dfrac{2\\pi f L}{R} = 2 \\times 3.14 \\times 50 = 314$.',
  },
  {
    ...base(25, 'Wave Optics', 'Coincidence of Bright Fringes in Two-Wavelength YDSE', 'Easy', 'numerical'),
    prompt:
      'A beam of light consisting of wavelengths $650\\text{ nm}$ and $550\\text{ nm}$ illuminates the Young\'s double slits with separation of $2\\text{ mm}$ such that the interference fringes are formed on a screen, placed at a distance of $1.2\\text{ m}$ from the slits. The least distance of a point from the central maximum, where the bright fringes due to both the wavelengths coincide, is ___ $\\times 10^{-5}\\text{ m}$.',
    numericalAnswer: '429',
    explanation:
      'For coincidence, $n_1 \\lambda_1 = n_2 \\lambda_2 \\implies \\dfrac{n_1}{n_2} = \\dfrac{550}{650} = \\dfrac{11}{13}$, so least $n_1 = 11$.\n\n$$y = \\frac{11 \\times 650 \\times 10^{-9} \\times 1.2}{2 \\times 10^{-3}} = 429 \\times 10^{-5}\\text{ m}$$',
  },
];
