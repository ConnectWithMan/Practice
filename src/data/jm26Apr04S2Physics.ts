import type { Question } from '../types/exam';

export const JEE_2026_04APR_S2_TEST_ID = 'pyq-jee-main-2026-04apr-s2';

const IMG = '/assets/jee-main-2026-04apr-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-04a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_04APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (04 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_04APR_S2_PHYSICS: Question[] = [
  {
    ...base(1, 'Kinematics', 'Relative Velocity of a Stone Thrown Between Two Moving Cars', 'Easy'),
    prompt:
      'Two cars $A$ and $B$ are moving in the same direction along a straight line with speeds $100\\text{ km/h}$ and $80\\text{ km/h}$, respectively such that car $A$ is moving ahead of car $B$. A person in car $B$ throws a stone with a speed $v$ so that it hits the car $A$ with a speed of $5\\text{ m/s}$. The value of $v$ is ___ $\\text{km/h}$.',
    options: ['$18$', '$28$', '$38$', '$48$'],
    correctIndex: 2,
    explanation:
      'Speed of the stone relative to the ground is $v_S = 80 + v\\text{ km/h}$, so its speed relative to car $A$ is:\n$$v_{S/A} = (80 + v) - 100 = v - 20\\text{ km/h}$$\n\nConverting the impact speed $5\\text{ m/s} = 5 \\times \\dfrac{18}{5} = 18\\text{ km/h}$:\n$$v - 20 = 18 \\implies v = 38\\text{ km/h}$$',
  },
  {
    ...base(2, 'Kinematics', 'Angle of Projectile Velocity Vector from Parametric Coordinates', 'Easy'),
    prompt:
      'If $x$ and $y$ coordinates of a projectile as a function of time ($t$) are given as $24t$ and $43.6t - 4.9t^2$, respectively, then the angle (in degrees) made by the projectile with horizontal when $t = 2\\text{ s}$ is ___.',
    options: ['$60$', '$45$', '$30$', '$75$'],
    correctIndex: 1,
    explanation:
      'Differentiating with respect to time:\n$$v_x = \\frac{dx}{dt} = 24, \\qquad v_y = \\frac{dy}{dt} = 43.6 - 9.8t$$\n\nAt $t = 2\\text{ s}$, $v_x = 24$ and $v_y = 43.6 - 19.6 = 24$, so:\n$$\\tan\\theta = \\frac{v_y}{v_x} = \\frac{24}{24} = 1 \\implies \\theta = 45^\\circ$$',
  },
  {
    ...base(3, 'Laws of Motion', 'Position Coordinates Ratio Under a Constant Two-Dimensional Force', 'Easy'),
    prompt:
      'At $t = 0$, a body of mass $100\\text{ g}$ starts moving under the influence of a force $(5\\hat{i} + 10\\hat{j})\\text{ N}$. After $2\\text{ s}$ its position is $(2x\\hat{i} + 5y\\hat{j})\\text{ m}$. The ratio $x : y$ is ___.',
    options: ['$1 : 2$', '$2 : 5$', '$5 : 2$', '$5 : 4$'],
    correctIndex: 3,
    explanation:
      'With $m = 0.1\\text{ kg}$, acceleration is $\\vec{a} = \\dfrac{\\vec{F}}{m} = 50\\hat{i} + 100\\hat{j}\\text{ m/s}^2$.\n\nStarting from rest, after $t = 2\\text{ s}$:\n$$\\vec{r} = \\frac{1}{2}\\vec{a}t^2 = \\frac{1}{2}(50\\hat{i} + 100\\hat{j})(4) = 100\\hat{i} + 200\\hat{j}\\text{ m}$$\n\nComparing with $2x\\hat{i} + 5y\\hat{j}$ gives $x = 50$ and $y = 40$, so $x : y = 50 : 40 = 5 : 4$.',
  },
  {
    ...base(4, 'Gravitation', 'Altitude Where Acceleration Due to Gravity Drops to g/9', 'Easy'),
    prompt:
      'The height in terms of radius of the earth ($R$), at which the acceleration due to gravity becomes $\\dfrac{g}{9}$, where $g$ is acceleration due to gravity on earth\'s surface, is ___.',
    options: ['$\\sqrt{3}R$', '$2\\sqrt{2}R$', '$2R$', '$\\dfrac{4}{9}R$'],
    correctIndex: 2,
    explanation:
      'Using $g\' = \\dfrac{g}{(1 + h/R)^2}$:\n$$\\frac{g}{9} = \\frac{g}{(1 + h/R)^2} \\implies 1 + \\frac{h}{R} = 3 \\implies h = 2R$$',
  },
  {
    ...base(5, 'Mechanical Properties of Solids', 'Ratio of Elongations in Two Vertical Strings Supporting Suspended Blocks', 'Easy'),
    prompt:
      'A metal string $A$ is suspended from a rigid support and its free end is attached to a block of mass $M$. Second block having mass $2M$ is suspended at the bottom of the first block using a string $B$. The area of cross sections of strings $A$ and $B$ are same. The ratio of lengths of strings of $A$ to $B$ is $2$ and the ratio of their Young\'s moduli ($Y_A / Y_B$) is $0.5$. The ratio of elongations in $A$ to $B$ is ___.',
    options: ['$1$', '$4$', '$8$', '$6$'],
    correctIndex: 3,
    explanation:
      'Tension in string $B$ is $T_B = 2Mg$, and tension in string $A$ is $T_A = Mg + 2Mg = 3Mg$.\n\nUsing $\\Delta L = \\dfrac{TL}{AY}$ with $A_A = A_B$, $\\dfrac{L_A}{L_B} = 2$, and $\\dfrac{Y_B}{Y_A} = 2$:\n$$\\frac{\\Delta L_A}{\\Delta L_B} = \\left(\\frac{T_A}{T_B}\\right)\\left(\\frac{L_A}{L_B}\\right)\\left(\\frac{Y_B}{Y_A}\\right) = \\frac{3}{2} \\times 2 \\times 2 = 6$$',
  },
  {
    ...base(6, 'Mechanical Properties of Fluids', 'Efflux Speed Through Spray Gun Perforations by Continuity Equation', 'Easy'),
    prompt:
      'A water spray gun is attached to a hose of cross sectional area $30\\text{ cm}^2$. The gun comprises of $10$ perforations each of cross sectional area $15\\text{ mm}^2$. If the water flows in the hose with the speed of $50\\text{ cm/s}$, calculate the speed at which the water flows out from each perforation. (Neglect any edge effects)',
    options: ['$100\\text{ m/s}$', '$10\\text{ m/s}$', '$1000\\text{ m/s}$', '$15 \\times 10^2\\text{ m/s}$'],
    correctIndex: 1,
    explanation:
      'By the equation of continuity $A_1 v_1 = n A_2 v_2$:\n$$(30 \\times 10^{-4}\\text{ m}^2)(0.5\\text{ m/s}) = 10(15 \\times 10^{-6}\\text{ m}^2) v_2 \\implies v_2 = \\frac{15 \\times 10^{-4}}{1.5 \\times 10^{-4}} = 10\\text{ m/s}$$',
  },
  {
    ...base(7, 'Thermal Properties of Matter', 'Sequential Linear Thermal Expansion Over Equal Temperature Increments', 'Easy'),
    prompt:
      'The temperature of a metal strip having coefficient of linear expansion $\\alpha$ is increased from $T_1$ to $T_2$ resulting in increase of its length by $\\Delta L_1$. The temperature is further increased from $T_2$ to $T_3$ such that the increase in its length is $\\Delta L_2$. Given $T_3 + T_1 = 2T_2$ and $T_2 - T_1 = \\Delta T$, the value of $\\Delta L_2$ is ___.',
    options: [
      '$\\Delta L_1[1 + 2\\alpha^2(\\Delta T)^2]$',
      '$\\Delta L_1[1 + \\alpha^2(\\Delta T)^2]$',
      '$\\Delta L_1[1 + 2\\alpha\\Delta T]$',
      '$\\Delta L_1[1 + \\alpha\\Delta T]$',
    ],
    correctIndex: 3,
    explanation:
      'Since $T_3 + T_1 = 2T_2$, we have $T_3 - T_2 = T_2 - T_1 = \\Delta T$.\n\nStarting from $L_1$, we have $\\Delta L_1 = L_1\\alpha\\Delta T$ and $L_2 = L_1(1 + \\alpha\\Delta T)$. For the second step:\n$$\\Delta L_2 = L_2\\alpha\\Delta T = L_1(1 + \\alpha\\Delta T)\\alpha\\Delta T = \\Delta L_1[1 + \\alpha\\Delta T]$$',
  },
  {
    ...base(8, 'Kinetic Theory of Gases', 'Average Kinetic Energy and RMS Speed of Diatomic Gases H2 and O2', 'Easy'),
    prompt:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R\nAssertion A: If the average kinetic energy of $\\text{H}_2$ and $\\text{O}_2$ molecules, kept in two different sized containers are same, then their temperatures will be same.\nReason R: The r.m.s. speed of $\\text{H}_2$ and $\\text{O}_2$ molecules are same at same temperature.\nChoose the correct answer from the options given below',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is NOT the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true',
    ],
    correctIndex: 2,
    explanation:
      '- **Assertion A is true:** Both $\\text{H}_2$ and $\\text{O}_2$ are diatomic ($f = 5$), so average kinetic energy $E = \\dfrac{f}{2}k_B T$ depends solely on $T$; equal average kinetic energy implies equal temperature.\n- **Reason R is false:** $v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}$ depends inversely on molar mass $M$, so $\\text{H}_2$ ($2\\text{ g/mol}$) and $\\text{O}_2$ ($32\\text{ g/mol}$) have different rms speeds at the same temperature.',
  },
  {
    ...base(9, 'Oscillations', 'Time Period of a Uniform Disc Oscillating About a Tangential Axis in Its Plane', 'Moderate'),
    prompt:
      'A uniform disc of radius $R$ and mass $M$ is free to oscillate about the axis $A$ as shown in the figure. For small oscillations the time period is ___. ($g$ is acceleration due to gravity)',
    imageUrl: `${IMG}/q09.png`,
    options: [
      '$2\\pi\\sqrt{\\dfrac{5R}{4g}}$',
      '$2\\pi\\sqrt{\\dfrac{2R}{3g}}$',
      '$2\\pi\\sqrt{\\dfrac{3R}{2g}}$',
      '$2\\pi\\sqrt{\\dfrac{3R}{g}}$',
    ],
    correctIndex: 0,
    explanation:
      'The axis passes tangentially through $A$ in the plane of the disc (parallel to a diameter, at distance $d = R$ from the centre). By the parallel-axis theorem:\n$$I = I_{\\text{diameter}} + MR^2 = \\frac{1}{4}MR^2 + MR^2 = \\frac{5}{4}MR^2$$\n\nTime period of this physical pendulum:\n$$T = 2\\pi\\sqrt{\\frac{I}{Mgd}} = 2\\pi\\sqrt{\\frac{\\frac{5}{4}MR^2}{MgR}} = 2\\pi\\sqrt{\\frac{5R}{4g}}$$',
  },
  {
    ...base(10, 'Electrostatics', 'Net Charge Inside a Conductor and Charge Carrier Drift in a Capacitor', 'Easy'),
    prompt:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R\nAssertion A: In electrostatics, a conductor does not store any net charge inside.\nReason R: Inside the capacitor (with no dielectric medium), the free charge carriers, if placed between the plates of capacitor, experience force and drift.\nChoose the correct answer from the options given below',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is NOT the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true',
    ],
    correctIndex: 1,
    explanation:
      '- **Assertion A is true:** Inside a conductor in electrostatic equilibrium, $\\vec{E} = 0$, so by Gauss\'s law the enclosed net charge is zero.\n- **Reason R is true:** Between the plates of a charged capacitor there is a uniform electric field, so free charge carriers placed there experience $\\vec{F} = q\\vec{E}$ and drift.\n\nHowever, R describes charges in the gap of a capacitor and does not explain A.',
  },
  {
    ...base(11, 'Electrostatics', 'Percentage Change in Oscillation Frequency of an Electric Dipole in a Combined Field', 'Easy'),
    prompt:
      'A rigid dipole undergoes a simple harmonic motion about its centre in the presence of an electric field $\\vec{E}_1 = E_0\\hat{x}$. If another electric field $\\vec{E}_2 = 2E_0(\\hat{y} + \\hat{z})$ is introduced to the system, what will be the percentage change in the frequency of the oscillation (approximate)?',
    options: ['$73\\%$', '$63\\%$', '$83\\%$', '$53\\%$'],
    correctIndex: 0,
    explanation:
      'Dipole oscillation frequency scales as $f = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{pE}{I}} \\propto \\sqrt{E}$.\nInitially $E_1 = E_0$. After adding $\\vec{E}_2$, $\\vec{E}_{\\text{net}} = E_0\\hat{x} + 2E_0\\hat{y} + 2E_0\\hat{z}$, whose magnitude is:\n$$E_{\\text{net}} = E_0\\sqrt{1^2 + 2^2 + 2^2} = 3E_0$$\n\nPercentage change in frequency:\n$$\\frac{f_2 - f_1}{f_1} \\times 100\\% = (\\sqrt{3} - 1) \\times 100\\% \\approx 73.2\\% \\approx 73\\%$$',
  },
  {
    ...base(12, 'Capacitors', 'Equivalent Capacitance of a Four-Capacitor Network with Shorting Wires', 'Moderate'),
    prompt:
      'From the circuit given below, the capacitance between terminals $A$ and $B$ shown in the circuit is ___ $\\mu\\text{F}$. (take $C_1 = C_2 = C_3 = 1\\ \\mu\\text{F}$ and $C_4 = 2\\ \\mu\\text{F}$.)',
    imageUrl: `${IMG}/q12.png`,
    options: ['$2$', '$7/2$', '$7/3$', '$5/2$'],
    correctIndex: 0,
    explanation:
      'Let the junction between $C_1$ and $C_2$ be node $X$. The upper wire shorts node $A$ directly to the junction between $C_2$ and $C_3$, while the lower branch connects $X$ to $B$ through $C_4$:\n- $C_1$ and $C_2$ are in parallel between $A$ and $X$: $C_{12} = 1 + 1 = 2\\ \\mu\\text{F}$.\n- $C_{12}$ is in series with $C_4 = 2\\ \\mu\\text{F}$ between $A$ and $B$: $C_{AXB} = \\dfrac{2 \\times 2}{2 + 2} = 1\\ \\mu\\text{F}$.\n- $C_3 = 1\\ \\mu\\text{F}$ lies directly in parallel between $A$ and $B$.\n\nTotal capacitance: $C_{AB} = C_{AXB} + C_3 = 1 + 1 = 2\\ \\mu\\text{F}$.',
  },
  {
    ...base(13, 'Magnetism and Matter', 'Magnetic Intensity H Inside a Solenoid with a High-Permeability Core', 'Easy'),
    prompt:
      'A solenoid has a core made of material with relative permeability $400$. The magnetic field produced in the interior of solenoid is $1.0\\text{ T}$. The magnetic intensity in SI units is $\\alpha \\times 10^5$. The value of $\\alpha$ is ___. (Free space permeability $\\mu_0 = 4\\pi \\times 10^{-7}$ SI units.)',
    options: ['$\\dfrac{25}{\\pi}$', '$\\dfrac{1}{16\\pi}$', '$\\dfrac{1}{\\pi}$', '$\\dfrac{1}{4\\pi}$'],
    correctIndex: 1,
    explanation:
      'Using $B = \\mu_0 \\mu_r H$:\n$$H = \\frac{B}{\\mu_0 \\mu_r} = \\frac{1.0}{(4\\pi \\times 10^{-7})(400)} = \\frac{1}{16\\pi \\times 10^{-5}} = \\frac{1}{16\\pi} \\times 10^5\\text{ A/m}$$\n\nHence $\\alpha = \\dfrac{1}{16\\pi}$.',
  },
  {
    ...base(14, 'Electromagnetic Waves', 'Finding Electric Field Vector from Magnetic Field Wave Equation', 'Easy'),
    prompt:
      'A magnetic field vector in an electromagnetic wave is represented by $\\vec{B} = B_0 \\sin\\left(2\\pi\\nu t - \\dfrac{2\\pi x}{\\lambda}\\right)\\hat{j}$. Its associated electric field vector is ___.',
    options: [
      '$\\vec{E} = -\\nu\\lambda B_0 \\sin\\left(2\\pi\\nu t - \\dfrac{2\\pi x}{\\lambda}\\right)\\hat{k}$',
      '$\\vec{E} = -\\nu\\lambda B_0 \\sin\\left(2\\pi\\nu t - \\dfrac{2\\pi x}{\\lambda}\\right)\\hat{i}$',
      '$\\vec{E} = \\nu\\lambda B_0 \\sin\\left(2\\pi\\nu t - \\dfrac{2\\pi x}{\\lambda}\\right)\\hat{k}$',
      '$\\vec{E} = \\nu\\lambda B_0 \\sin\\left(2\\pi\\nu t - \\dfrac{2\\pi x}{\\lambda}\\right)\\hat{i}$',
    ],
    correctIndex: 0,
    explanation:
      'The phase $2\\pi\\nu t - \\dfrac{2\\pi x}{\\lambda}$ shows propagation along $+\\hat{i}$. Since $\\vec{E} \\times \\vec{B}$ points along $+\\hat{i}$ and $\\vec{B}$ is along $+\\hat{j}$, we need $(-\\hat{k}) \\times \\hat{j} = \\hat{i}$, so $\\vec{E}$ is along $-\\hat{k}$.\n\nWith amplitude $E_0 = cB_0 = \\nu\\lambda B_0$:\n$$\\vec{E} = -\\nu\\lambda B_0 \\sin\\left(2\\pi\\nu t - \\frac{2\\pi x}{\\lambda}\\right)\\hat{k}$$',
  },
  {
    ...base(15, 'Ray Optics', 'Ratio of Focal Length to Radius of Curvature of an Equiconvex Lens', 'Easy'),
    prompt:
      'A convex lens is made from glass material having refractive index of $1.4$ with same radius of curvature on both sides. The ratio of its focal length and radius of curvature is ___.',
    options: ['$0.5$', '$2.5$', '$0.8$', '$1.25$'],
    correctIndex: 3,
    explanation:
      'By the lens maker\'s formula with $R_1 = +R$ and $R_2 = -R$:\n$$\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R} - \\frac{1}{-R}\\right) = (1.4 - 1)\\frac{2}{R} = \\frac{0.8}{R} \\implies \\frac{f}{R} = \\frac{1}{0.8} = 1.25$$',
  },
  {
    ...base(16, 'Wave Optics', 'Ratio of Transmitted Intensities With and Without an Intermediate Polarizer', 'Easy'),
    prompt:
      'An unpolarized light of certain intensity passes through a combination of two polarizers whose transmission axes are at $30^\\circ$ and $90^\\circ$, respectively, with respect to the horizontal axis. A third polarizer with its transmission axis at $60^\\circ$ with the horizontal axis is placed between the two existing polarizers. The ratio of the output intensities with and without the third polarizer is ___.',
    options: ['$3/4$', '$4/3$', '$9/4$', '$4/9$'],
    correctIndex: 2,
    explanation:
      'After the first polarizer ($30^\\circ$), intensity is $I_1 = \\dfrac{I_0}{2}$.\n- **Without third polarizer** (angle $90^\\circ - 30^\\circ = 60^\\circ$): $I_{\\text{without}} = I_1 \\cos^2 60^\\circ = \\dfrac{I_1}{4}$.\n- **With third polarizer at $60^\\circ$** (two successive $30^\\circ$ steps): $I_{\\text{with}} = I_1 \\cos^2 30^\\circ \\cos^2 30^\\circ = I_1\\left(\\dfrac{3}{4}\\right)^2 = \\dfrac{9I_1}{16}$.\n\nRatio:\n$$\\frac{I_{\\text{with}}}{I_{\\text{without}}} = \\frac{9/16}{1/4} = \\frac{9}{4}$$',
  },
  {
    ...base(17, 'Dual Nature of Radiation and Matter', 'Ratio of de Broglie Wavelengths of an Electron and a Proton Accelerated Through Equal Potential', 'Easy'),
    prompt:
      'The de Broglie wavelength associated with an electron accelerated through a potential difference $V$ is $\\lambda_e$ and the de Broglie wavelength associated with a proton accelerated through the same potential difference is $\\lambda_p$. If their corresponding masses are $m_e$ and $m_p$, respectively, then the ratio of their de Broglie wavelengths $\\left(\\dfrac{\\lambda_e}{\\lambda_p}\\right)$ is ___.',
    options: [
      '$\\sqrt{\\dfrac{m_p}{m_e}}$',
      '$\\sqrt{\\dfrac{m_e}{m_p}}$',
      '$\\dfrac{m_p}{m_e}$',
      '$\\left(\\dfrac{m_p}{m_e}\\right)^2$',
    ],
    correctIndex: 0,
    explanation:
      'Since $\\lambda = \\dfrac{h}{\\sqrt{2mqV}}$ and both electron and proton carry charge magnitude $e$ accelerated through the same $V$:\n$$\\frac{\\lambda_e}{\\lambda_p} = \\sqrt{\\frac{m_p}{m_e}}$$',
  },
  {
    ...base(18, 'Units and Measurements', 'Dimensional Formulas of Photoelectric Effect Quantities', 'Easy'),
    prompt: 'Match List - I with List - II:\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I',
      rightTitle: 'List - II (Dimensional Formula)',
      leftItems: [
        { label: 'A.', text: 'Planck\'s constant' },
        { label: 'B.', text: 'Stopping potential' },
        { label: 'C.', text: 'Work function' },
        { label: 'D.', text: 'Threshold frequency' },
      ],
      rightItems: [
        { label: 'I.', text: '$\\text{M L}^2 \\text{T}^{-1}$' },
        { label: 'II.', text: '$\\text{M L}^2 \\text{T}^{-3} \\text{A}^{-1}$' },
        { label: 'III.', text: '$\\text{M L}^2 \\text{T}^{-2}$' },
        { label: 'IV.', text: '$\\text{T}^{-1}$' },
      ],
    },
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-I, B-II, C-III, D-IV',
      'A-IV, B-III, C-I, D-II',
      'A-I, B-IV, C-III, D-II',
    ],
    correctIndex: 1,
    explanation:
      '- **A.** Planck\'s constant ($h = E/\\nu$): $[\\text{M L}^2 \\text{T}^{-1}]$ (**I**)\n- **B.** Stopping potential ($V = W/q$): $[\\text{M L}^2 \\text{T}^{-3} \\text{A}^{-1}]$ (**II**)\n- **C.** Work function (energy): $[\\text{M L}^2 \\text{T}^{-2}]$ (**III**)\n- **D.** Threshold frequency: $[\\text{T}^{-1}]$ (**IV**)',
  },
  {
    ...base(19, 'Atoms', 'Reasons Why Only a Few Alpha Particles Rebound in Rutherford Scattering', 'Easy'),
    prompt:
      'In Rutherford\'s alpha-particle scattering experiment, only a few alpha particles rebound back because\nA. The size of gold nucleus is very small as compared to the size of gold atom.\nB. Alpha particle and gold nucleus have equal charge.\nC. The impact parameter is minimum for a few alpha particles.\nD. A few alpha particles have very high kinetic energy.\nE. Only a few alpha particles undergo head-on collision with the nuclei.\nChoose the correct answer from the options given below:',
    options: ['A, B Only', 'B, E Only', 'C, D Only', 'A, C, E Only'],
    correctIndex: 3,
    explanation:
      'Rebounding ($\\sim 180^\\circ$ deflection) requires a head-on collision (minimum impact parameter, **C** and **E**), which is rare because the gold nucleus is tiny compared to the atom (**A**). Statements B ($+2e \\ne +79e$) and D (nearly monoenergetic source) are incorrect.',
  },
  {
    ...base(20, 'Semiconductors', 'Reverse-Biased Diode Saturation Current and Breakdown', 'Easy'),
    prompt:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R\nAssertion A: A diode under reverse-biased condition provides very small current which is nearly independent of voltage until a critical limit at which the current increases drastically.\nReason R: Below the critical voltage limit, only majority charge carriers flow which increases drastically above critical voltage.\nChoose the correct answer from the options given below',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is NOT the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true',
    ],
    correctIndex: 2,
    explanation:
      '- **Assertion A is true:** A reverse-biased diode carries a tiny, nearly voltage-independent reverse saturation current until breakdown voltage, where current rises sharply.\n- **Reason R is false:** Below breakdown, the reverse saturation current is carried by **minority** charge carriers, not majority carriers.',
  },
  {
    ...base(21, 'Kinematics', 'Muzzle Speed of Bullets from Maximum Horizontal Range', 'Easy', 'numerical'),
    prompt:
      'A gun mounted on the ground fires bullets in all directions with same speed. The farthest distance the bullets could reach is $6.4\\text{ m}$. The speed of the bullets from the gun is ___ $\\text{m/s}$. (take $g = 10\\text{ m/s}^2$)',
    numericalAnswer: '8',
    explanation:
      'Maximum horizontal range is $R_{\\max} = \\dfrac{u^2}{g}$:\n$$6.4 = \\frac{u^2}{10} \\implies u^2 = 64 \\implies u = 8\\text{ m/s}$$',
  },
  {
    ...base(22, 'Magnetism and Matter', 'Resultant Magnetic Field Midway Between Two Perpendicular Bar Magnets', 'Easy', 'numerical'),
    prompt:
      'Two identical small bar magnets each of dipole moment $3\\sqrt{5}\\text{ J/T}$ are placed at a center to center separation of $10\\text{ cm}$, with their axes perpendicular to each other as shown in figure. The value of magnetic field at the point $P$ midway between the magnets is $\\alpha \\times 10^{-3}\\text{ T}$. The value of $\\alpha$ is ___. ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ Tm/A}$)',
    imageUrl: `${IMG}/q22.png`,
    numericalAnswer: '12',
    explanation:
      'Point $P$ is at $r = 5\\text{ cm} = 0.05\\text{ m}$ from each magnet, lying on the axial line of the horizontal magnet ($B_1 = \\dfrac{\\mu_0}{4\\pi}\\dfrac{2M}{r^3}$) and the equatorial line of the vertical magnet ($B_2 = \\dfrac{\\mu_0}{4\\pi}\\dfrac{M}{r^3}$), with $\\vec{B}_1 \\perp \\vec{B}_2$.\n\nResultant field:\n$$B = \\sqrt{B_1^2 + B_2^2} = \\frac{\\mu_0}{4\\pi}\\frac{\\sqrt{5}M}{r^3} = 10^{-7} \\times \\frac{\\sqrt{5}(3\\sqrt{5})}{(0.05)^3} = \\frac{15 \\times 10^{-7}}{125 \\times 10^{-6}} = 12 \\times 10^{-3}\\text{ T}$$\n\nHence $\\alpha = 12$.',
  },
  {
    ...base(23, 'Moving Charges and Magnetism', 'Torque Acting on a Current-Carrying Circular Coil in a Uniform Magnetic Field', 'Easy', 'numerical'),
    prompt:
      'A circular coil of radius $2\\text{ cm}$ and $125$ turns carries a current of $1\\text{ A}$. The coil is placed in a uniform magnetic field of magnitude $0.4\\text{ T}$. The axis of the coil makes an angle of $30^\\circ$ with the direction of the magnetic field. The torque acting on the coil is $\\alpha \\times 10^{-4}\\text{ N}\\cdot\\text{m}$. The value of $\\alpha$ is ___. ($\\pi = 3.14$)',
    numericalAnswer: '314',
    explanation:
      'Torque on the coil is $\\tau = NIAB\\sin\\theta$:\n$$\\tau = 125 \\times 1 \\times \\left(\\pi \\times (0.02)^2\\right) \\times 0.4 \\times \\sin 30^\\circ = 125 \\times 4\\pi \\times 10^{-4} \\times 0.2 = 100\\pi \\times 10^{-4} = 314 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$$\n\nHence $\\alpha = 314$.',
  },
  {
    ...base(24, 'Wave Optics', 'Thickness of a Mica Sheet Shifting the Central Fringe to the 7th Bright Fringe in YDSE', 'Easy', 'numerical'),
    prompt:
      'In a double slit experiment, when one of the slits is covered by a transparent mica sheet of refractive index $1.56$, the central fringe shifts to the position of $7^{\\text{th}}$ bright fringe, obtained with both slits uncovered. If the light source wavelength is $450\\text{ nm}$, the thickness of mica sheet is $\\alpha \\times 10^{-9}\\text{ m}$. The value of $\\alpha$ is ___.',
    numericalAnswer: '5625',
    explanation:
      'Equating optical path difference introduced by the mica sheet to $7\\lambda$:\n$$(\\mu - 1)t = 7\\lambda \\implies (1.56 - 1)t = 7 \\times 450 \\times 10^{-9} \\implies t = \\frac{3150}{0.56} \\times 10^{-9} = 5625 \\times 10^{-9}\\text{ m}$$\n\nHence $\\alpha = 5625$.',
  },
  {
    ...base(25, 'Semiconductors', 'Minimum Series Protection Resistor for a Zener Diode Voltage Regulator', 'Easy', 'numerical'),
    prompt:
      'A diode has Zener voltage of $10\\text{ V}$ and maximum power dissipation of $0.5\\text{ W}$, then the minimum resistance to be used in series with this diode for safety when it is connected to a $25\\text{ V}$ power supply is ___ $\\Omega$.',
    numericalAnswer: '300',
    explanation:
      'Maximum safe Zener current: $I_{\\max} = \\dfrac{P_{\\max}}{V_Z} = \\dfrac{0.5}{10} = 0.05\\text{ A}$.\n\nVoltage across the series resistor: $V_R = 25 - 10 = 15\\text{ V}$, so:\n$$R_{\\min} = \\frac{V_R}{I_{\\max}} = \\frac{15}{0.05} = 300\\ \\Omega$$',
  },
];
