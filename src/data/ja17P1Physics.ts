import type { Question } from '../types/exam';

export const JEE_ADV_2017_P1_TEST_ID = 'jee-adv-2017-p1';

const COMMON = {
  examId: 'jee-advanced',
  testId: JEE_ADV_2017_P1_TEST_ID,
  subject: 'Physics',
  section: 'Physics',
  year: 2017,
  isPublished: true,
} as const;

const EM_MOTION_TABLE = {
  caption:
    'A charged particle (electron or proton) is introduced at the origin $(x = 0, y = 0, z = 0)$ with a given initial velocity $\\vec{v}$. A uniform electric field $\\vec{E}$ and a uniform magnetic field $\\vec{B}$ exist everywhere. The velocity $\\vec{v}$, electric field $\\vec{E}$ and magnetic field $\\vec{B}$ are given in columns 1, 2 and 3, respectively. The quantities $E_0$ and $B_0$ are positive in magnitude.',
  headers: ['Column 1', 'Column 2', 'Column 3'],
  rows: [
    [
      '(I) Electron with $\\vec{v} = 2\\dfrac{E_0}{B_0}\\hat{x}$',
      '(i) $\\vec{E} = E_0\\hat{z}$',
      '(P) $\\vec{B} = -B_0\\hat{x}$',
    ],
    [
      '(II) Electron with $\\vec{v} = \\dfrac{E_0}{B_0}\\hat{y}$',
      '(ii) $\\vec{E} = -E_0\\hat{y}$',
      '(Q) $\\vec{B} = B_0\\hat{x}$',
    ],
    [
      '(III) Proton with $\\vec{v} = 0$',
      '(iii) $\\vec{E} = -E_0\\hat{x}$',
      '(R) $\\vec{B} = B_0\\hat{y}$',
    ],
    [
      '(IV) Proton with $\\vec{v} = 2\\dfrac{E_0}{B_0}\\hat{x}$',
      '(iv) $\\vec{E} = E_0\\hat{x}$',
      '(S) $\\vec{B} = B_0\\hat{z}$',
    ],
  ],
};

const THERMO_PROCESS_TABLE = {
  caption:
    'An ideal gas is undergoing a cyclic thermodynamic process in different ways as shown in the corresponding $P\\text{–}V$ diagrams in Column 3 (see figure). Consider only the path from state $1$ to state $2$. $W$ denotes the corresponding work done on the system. The equations and plots in the table have standard notations as used in thermodynamic processes. Here $\\gamma$ is the ratio of heat capacities at constant pressure and constant volume, and $n$ is the number of moles in the gas.',
  headers: ['Column 1', 'Column 2', 'Column 3 (see figure)'],
  rows: [
    [
      '(I) $W_{1\\to 2} = \\dfrac{1}{\\gamma - 1}(P_2 V_2 - P_1 V_1)$',
      '(i) Isothermal',
      '(P) Horizontal $1 \\to 2$ path on $P\\text{–}V$ diagram',
    ],
    [
      '(II) $W_{1\\to 2} = -PV_2 + PV_1$',
      '(ii) Isochoric',
      '(Q) Steeper expansion curve $1 \\to 2$ on $P\\text{–}V$ diagram',
    ],
    [
      '(III) $W_{1\\to 2} = 0$',
      '(iii) Isobaric',
      '(R) Flatter expansion curve $1 \\to 2$ on $P\\text{–}V$ diagram',
    ],
    [
      '(IV) $W_{1\\to 2} = -nRT\\ln\\!\\left(\\dfrac{V_2}{V_1}\\right)$',
      '(iv) Adiabatic',
      '(S) Vertical $1 \\to 2$ path on $P\\text{–}V$ diagram',
    ],
  ],
};

export const JA17_P1_PHYSICS_QUESTIONS: Question[] = [
  {
    ...COMMON,
    id: 'ja17-p1-phy-01',
    chapter: 'Kinetic Theory of Gases',
    topic: 'Molecular Collisions & Drag Force in Low-Pressure Gas',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Moderate',
    prompt:
      'A flat plate is moving normal to its plane through a gas under the action of a constant force $F$. The gas is kept at a very low pressure. The speed $v$ of the plate is much less than the average speed $u$ of the gas molecules. Which of the following options is/are true?',
    options: [
      'At a later time the external force $F$ balances the resistive force',
      'The resistive force experienced by the plate is proportional to $v$',
      'The plate will continue to move with constant non-zero acceleration, at all times',
      'The pressure difference between the leading and trailing faces of the plate is proportional to $uv$',
    ],
    correctIndex: 0,
    correctIndices: [0, 1, 3],
    explanation:
      'Molecules strike the leading face with relative speed $(u + v)$ and the trailing face with $(u - v)$. The net pressure difference is $\\Delta P = P_{\\text{front}} - P_{\\text{back}} \\propto \\rho[(u+v)^2 - (u-v)^2] = 4\\rho uv \\propto uv$. Hence the resistive force $F_r = A\\Delta P \\propto v$ grows linearly with $v$ until at terminal velocity $F = F_r$, making (A), (B), and (D) correct.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-02',
    chapter: 'Centre of Mass & Momentum',
    topic: 'Conservation of Linear Momentum & Energy',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Moderate',
    prompt:
      'A block of mass $M$ has a circular cut with a frictionless surface as shown. The block rests on the horizontal frictionless surface of a fixed table. Initially the right edge of the block is at $x = 0$, in a coordinate system fixed to the table. A point mass $m$ is released from rest at the topmost point of the path as shown and it slides down. When the mass loses contact with the block, its position is $x$ and its velocity is $v$. At that instant, which of the following options is/are correct?',
    imageUrl: '/assets/jee-adv-2017-p1/q02.png',
    options: [
      'The velocity of the point mass $m$ is $v = \\sqrt{\\dfrac{2gR}{1 + \\dfrac{m}{M}}}$',
      'The velocity of the block $M$ is $V = -\\dfrac{m}{M}\\sqrt{2gR}$',
      'The position of the point mass is $x = -\\sqrt{2}\\dfrac{mR}{m + M}$',
      'The $x$-component of displacement of the centre of mass of the block $M$ is $-\\dfrac{mR}{m + M}$',
    ],
    correctIndex: 0,
    correctIndices: [0, 3],
    explanation:
      'Since there is no external horizontal force, $\\Delta x_{\\text{cm}} = 0$, so $M\\Delta x_M + m(\\Delta x_M + R) = 0 \\Rightarrow \\Delta x_M = -\\frac{mR}{m+M}$, proving (D). Also $mv = MV$ and $\\frac{1}{2}mv^2 + \\frac{1}{2}MV^2 = mgR$ give $\\frac{1}{2}mv^2(1 + m/M) = mgR \\Rightarrow v = \\sqrt{\\frac{2gR}{1 + m/M}}$, proving (A).',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-03',
    chapter: 'Mechanical Waves',
    topic: 'Transverse Wave Pulse on a Massive Hanging Rope',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Moderate',
    prompt:
      'A block $M$ hangs vertically at the bottom end of a uniform rope of constant mass per unit length. The top end of the rope is attached to a fixed rigid support at $O$. A transverse wave pulse (Pulse 1) of wavelength $\\lambda_0$ is produced at point $O$ on the rope. The pulse takes time $T_{OA}$ to reach point $A$. If the wave pulse of wavelength $\\lambda_0$ is produced at point $A$ (Pulse 2) without disturbing the position of $M$ it takes time $T_{AO}$ to reach point $O$. Which of the following options is/are correct?',
    imageUrl: '/assets/jee-adv-2017-p1/q03.png',
    options: [
      'The velocity of any pulse along the rope is independent of its frequency and wavelength',
      'The velocities of the two pulses are the same at the midpoint of the rope',
      'The wavelength of pulse 1 becomes longer when it reaches point $A$',
      'The time $T_{AO} = T_{OA}$',
    ],
    correctIndex: 0,
    correctIndices: [0, 3],
    explanation:
      'At height $y$ above $A$, the tension is $T(y) = (M + \\mu y)g$, so the speed $v(y) = \\sqrt{T(y)/\\mu}$ depends only on position (independent of frequency and wavelength). Thus $T_{OA} = T_{AO} = \\int_0^L \\frac{dy}{v(y)}$. Note that velocity is a vector, so at the midpoint the two pulses have equal speeds but opposite velocities (making (B) false), and as Pulse 1 travels down to lower tension its wavelength shortens (making (C) false).',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-04',
    chapter: 'Thermal Physics',
    topic: 'Stefan–Boltzmann Law & Thermal Radiation',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Challenging',
    prompt:
      'A human body has a surface area of approximately $1\\text{ m}^2$. The normal body temperature is $10\\text{ K}$ above the surrounding room temperature $T_0$. Take the room temperature to be $T_0 = 300\\text{ K}$. For $T_0 = 300\\text{ K}$, the value of $\\sigma T_0^4 = 460\\text{ W m}^{-2}$ (where $\\sigma$ is the Stefan–Boltzmann constant). Which of the following options is/are correct?',
    options: [
      'If the surrounding temperature reduces by a small amount $\\Delta T_0 \\ll T_0$, then to maintain the same body temperature the same (living) human being needs to radiate $\\Delta W = 4\\sigma T_0^3\\Delta T_0$ more energy per unit time',
      'Reducing the exposed surface area of the body (e.g. by curling up) allows humans to maintain the same body temperature while reducing the energy lost by radiation',
      'If the body temperature rises significantly then the peak in the spectrum of electromagnetic radiation emitted by the body would shift to longer wavelengths',
      'The amount of energy radiated by the body in $1$ second is close to $60\\text{ Joules}$',
    ],
    correctIndex: 1,
    correctIndices: [1],
    explanation:
      'Net radiated power is $P = e\\sigma A(T^4 - T_0^4)$. Reducing the exposed area $A$ (such as by curling up) directly decreases heat loss by radiation, so (B) is true. By Wien\'s law, rising temperature shifts the peak to shorter wavelengths, so (C) is false. Because the human body is not an ideal black body ($e < 1$, and total emission is $e\\sigma AT^4 \\approx e \\times 525\\text{ W}$ while net loss is $e \\times 61\\text{ W}$), (A) and (D) do not hold.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-05',
    chapter: 'Electromagnetic Induction',
    topic: 'Rotating Twisted Loop in Uniform Magnetic Field',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Moderate',
    prompt:
      'A circular insulated copper wire loop is twisted to form two loops of area $A$ and $2A$ as shown in the figure. At the point of crossing the wires remain electrically insulated from each other. The entire loop lies in the plane (of the paper). A uniform magnetic field $\\vec{B}$ points into the plane of the paper. At $t = 0$, the loop starts rotating about the common diameter as axis with a constant angular velocity $\\omega$ in the magnetic field. Which of the following options is/are correct?',
    imageUrl: '/assets/jee-adv-2017-p1/q05.png',
    options: [
      'The net emf induced due to both the loops is proportional to $\\cos\\omega t$',
      'The amplitude of the maximum net emf induced due to both the loops is equal to the amplitude of maximum emf induced in the smaller loop alone',
      'The rate of change of the flux is maximum when the plane of the loops is perpendicular to the plane of the paper',
      'The emf induced in the loop is proportional to the sum of the areas of the two loops',
    ],
    correctIndex: 1,
    correctIndices: [1, 2],
    explanation:
      'Because the wire is twisted into a figure-eight, the induced emfs in the two loops oppose each other, so the net flux is $\\Phi = B(2A - A)\\cos\\omega t = BA\\cos\\omega t$. Therefore $|\\varepsilon| = \\left|\\frac{d\\Phi}{dt}\\right| = BA\\omega\\sin\\omega t$. Its amplitude $BA\\omega$ equals that of the smaller loop alone (B), and $\\left|\\frac{d\\Phi}{dt}\\right|$ is maximum when $\\omega t = \\pi/2$, i.e., when the loop plane is perpendicular to the plane of the paper (C).',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-06',
    chapter: 'Alternating Current',
    topic: 'Series RLC Circuit & Resonance',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Easy',
    prompt:
      'In the circuit shown, $L = 1\\ \\mu\\text{H}$, $C = 1\\ \\mu\\text{F}$ and $R = 1\\text{ k}\\Omega$. They are connected in series with an a.c. source $V = V_0\\sin\\omega t$ as shown. Which of the following options is/are correct?',
    imageUrl: '/assets/jee-adv-2017-p1/q06.png',
    options: [
      'At $\\omega \\gg 10^6\\text{ rad s}^{-1}$, the circuit behaves as a capacitor',
      'The frequency at which the current will be in phase with the voltage is independent of $R$',
      'The current will be in phase with the voltage if $\\omega = 10^4\\text{ rad s}^{-1}$',
      'At $\\omega \\to 0$ the current flowing through the circuit becomes nearly zero',
    ],
    correctIndex: 1,
    correctIndices: [1, 3],
    explanation:
      'Resonant angular frequency is $\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{10^{-6}\\times 10^{-6}}} = 10^6\\text{ rad s}^{-1}$, which is independent of $R$, so (B) is true and (C) is false. For $\\omega \\gg 10^6\\text{ rad s}^{-1}$, $X_L \\gg X_C$, so the circuit behaves inductively (A false). As $\\omega \\to 0$, $X_C = \\frac{1}{\\omega C} \\to \\infty$, so current $I \\to 0$ (D true).',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-07',
    chapter: 'Ray Optics',
    topic: 'Refraction Through an Isosceles Prism',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Challenging',
    prompt:
      'For an isosceles prism of angle $A$ and refractive index $\\mu$, it is found that the angle of minimum deviation $\\delta_m = A$. Which of the following options is/are correct?',
    options: [
      'For the angle of incidence $i_1 = \\sin^{-1}\\!\\left[\\sin A\\sqrt{4\\cos^2\\!\\left(\\dfrac{A}{2}\\right) - 1} - \\cos A\\right]$, the emergent ray at the second surface will be tangential to the surface',
      'For the angle of incidence $i_1 = A$, the ray inside the prism is parallel to the base of the prism',
      'At minimum deviation, the incident angle $i_1$ and the refracting angle $r_1$ at the first refracting surface are related by $r_1 = \\dfrac{i_1}{2}$',
      'For this prism, the refracting angle $A$ and refractive index $\\mu$ are related as $A = \\dfrac{1}{2}\\cos^{-1}\\!\\left(\\dfrac{\\mu}{2}\\right)$',
    ],
    correctIndex: 0,
    correctIndices: [0, 1, 2],
    explanation:
      'At minimum deviation, $\\delta_m = 2i_1 - A = A \\Rightarrow i_1 = A$ and $r_1 = A/2 = i_1/2$, so (B) and (C) hold. Also $\\mu = \\frac{\\sin A}{\\sin(A/2)} = 2\\cos(A/2) \\Rightarrow A = 2\\cos^{-1}(\\mu/2)$, so (D) is false. For grazing emergence, $r_2 = C$ where $\\sin C = 1/\\mu$, so $r_1 = A - C$ and $\\sin i_1 = \\mu\\sin(A - C) = \\sin A\\sqrt{\\mu^2 - 1} - \\cos A = \\sin A\\sqrt{4\\cos^2(A/2) - 1} - \\cos A$, verifying (A).',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-08',
    chapter: 'Properties of Matter',
    topic: 'Surface Tension & Splitting of Liquid Drop',
    questionType: 'numerical',
    questionFormatLabel: 'Section 2 · Single-Digit Integer',
    positiveMarks: 3,
    negativeMarks: 0,
    difficulty: 'Easy',
    prompt:
      'A drop of liquid of radius $R = 10^{-2}\\text{ m}$ having surface tension $S = \\dfrac{0.1}{4\\pi}\\text{ N m}^{-1}$ divides itself into $K$ identical drops. In this process the total change in the surface energy is $\\Delta U = 10^{-3}\\text{ J}$. If $K = 10^{\\alpha}$, then the value of $\\alpha$ is:',
    options: ['', '', '', ''],
    correctIndex: 0,
    numericalAnswer: '6',
    explanation:
      'Volume conservation gives $r = R K^{-1/3}$. The increase in surface energy is $\\Delta U = 4\\pi R^2 S (K^{1/3} - 1)$. Substituting $R = 10^{-2}\\text{ m}$ and $4\\pi S = 0.1\\text{ N m}^{-1}$ yields $10^{-3} = 10^{-4}(0.1)(K^{1/3} - 1) \\Rightarrow K^{1/3} - 1 = 100 \\approx 10^2 \\Rightarrow K \\approx 10^6$, so $\\alpha = 6$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-09',
    chapter: 'Atomic Physics',
    topic: 'Bohr Model & Potential Energy Ratio',
    questionType: 'numerical',
    questionFormatLabel: 'Section 2 · Single-Digit Integer',
    positiveMarks: 3,
    negativeMarks: 0,
    difficulty: 'Easy',
    prompt:
      'An electron in a hydrogen atom undergoes a transition from an orbit with quantum number $n_i$ to another with quantum number $n_f$. $V_i$ and $V_f$ are respectively the initial and final potential energies of the electron. If $\\dfrac{V_i}{V_f} = 6.25$, then the smallest possible value of $n_f$ is:',
    options: ['', '', '', ''],
    correctIndex: 0,
    numericalAnswer: '5',
    explanation:
      'In the Bohr model, potential energy $V \\propto -\\frac{1}{n^2}$. Hence $\\frac{V_i}{V_f} = \\left(\\frac{n_f}{n_i}\\right)^2 = 6.25 = \\left(\\frac{5}{2}\\right)^2 \\Rightarrow \\frac{n_f}{n_i} = \\frac{5}{2}$. Since $n_i$ and $n_f$ are positive integers, the smallest possible value of $n_f$ is $5$ (with $n_i = 2$).',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-10',
    chapter: 'Ray Optics',
    topic: 'Snell\'s Law in Layered Media',
    questionType: 'numerical',
    questionFormatLabel: 'Section 2 · Single-Digit Integer',
    positiveMarks: 3,
    negativeMarks: 0,
    difficulty: 'Easy',
    prompt:
      'A monochromatic light is travelling in a medium of refractive index $n = 1.6$. It enters a stack of glass layers from the bottom side at an angle $\\theta = 30^\\circ$. The interfaces of the glass layers are parallel to each other. The refractive indices of different glass layers are monotonically decreasing as $n_m = n - m\\Delta n$, where $n_m$ is the refractive index of the $m^{\\text{th}}$ slab and $\\Delta n = 0.1$ (see the figure). The ray is refracted out parallel to the interface between the $(m - 1)^{\\text{th}}$ and $m^{\\text{th}}$ slabs from the right side of the stack. What is the value of $m$?',
    imageUrl: '/assets/jee-adv-2017-p1/q10.png',
    options: ['', '', '', ''],
    correctIndex: 0,
    numericalAnswer: '8',
    explanation:
      'Because all interfaces are parallel, Snell\'s law gives $n\\sin\\theta = n_m \\sin 90^\\circ$. Thus $1.6 \\times \\sin 30^\\circ = 0.8 = n - m\\Delta n = 1.6 - 0.1m \\Rightarrow m = 8$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-11',
    chapter: 'Sound Waves',
    topic: 'Doppler Effect & Beat Frequency',
    questionType: 'numerical',
    questionFormatLabel: 'Section 2 · Single-Digit Integer',
    positiveMarks: 3,
    negativeMarks: 0,
    difficulty: 'Easy',
    prompt:
      'A stationary source emits sound of frequency $f_0 = 492\\text{ Hz}$. The sound is reflected by a large car approaching the source with a speed of $2\\text{ m s}^{-1}$. The reflected signal is received by the source and superposed with the original. What will be the beat frequency of the resulting signal in $\\text{Hz}$? (Given that the speed of sound in air is $330\\text{ m s}^{-1}$ and the car reflects the sound at the frequency it has received.)',
    options: ['', '', '', ''],
    correctIndex: 0,
    numericalAnswer: '6',
    explanation:
      'The frequency of the reflected wave received back at the source is $f\' = f_0 \\left(\\frac{c + v}{c - v}\\right) = 492 \\times \\frac{332}{328} = 498\\text{ Hz}$. Hence the beat frequency is $f\' - f_0 = 498 - 492 = 6\\text{ Hz}$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-12',
    chapter: 'Nuclear Physics',
    topic: 'Radioactive Decay & Dilution Technique',
    questionType: 'numerical',
    questionFormatLabel: 'Section 2 · Single-Digit Integer',
    positiveMarks: 3,
    negativeMarks: 0,
    difficulty: 'Moderate',
    prompt:
      '$^{131}\\text{I}$ is an isotope of Iodine that $\\beta$-decays to an isotope of Xenon with a half-life of $8\\text{ days}$. A small amount of a serum labelled with $^{131}\\text{I}$ is injected into the blood of a person. The activity of the amount of $^{131}\\text{I}$ injected was $2.4 \\times 10^5\\text{ Becquerel (Bq)}$. It is known that the injected serum will get distributed uniformly in the blood stream in less than half an hour. After $11.5\\text{ hours}$, $2.5\\text{ ml}$ of blood is drawn from the person\'s body, and gives an activity of $115\\text{ Bq}$. The total volume of blood in the person\'s body, in litres, is approximately (you may use $e^x \\approx 1 + x$ for $|x| \\ll 1$ and $\\ln 2 \\approx 0.7$):',
    options: ['', '', '', ''],
    correctIndex: 0,
    numericalAnswer: '5',
    explanation:
      'Here $\\lambda t = \\frac{\\ln 2}{8 \\times 24\\text{ h}} \\times 11.5\\text{ h} \\approx \\frac{0.7 \\times 11.5}{192} \\approx 0.0419$. Total activity after $11.5\\text{ h}$ is $A = A_0 e^{-\\lambda t} \\approx \\frac{2.4 \\times 10^5}{1 + 0.0419} \\approx 2.30 \\times 10^5\\text{ Bq}$. By uniform dilution, $V_{\\text{total}} = 2.5\\text{ mL} \\times \\frac{2.30 \\times 10^5}{115} = 5000\\text{ mL} = 5\\text{ L}$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-13',
    chapter: 'Moving Charges & Magnetism',
    topic: 'Lorentz Force & Velocity Selector',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Moderate',
    prompt:
      'Based on the given table of $\\vec{v}$, $\\vec{E}$, and $\\vec{B}$, in which case will the particle move in a straight line with constant velocity?',
    dataTable: EM_MOTION_TABLE,
    options: [
      '(II) (iii) (S)',
      '(IV) (i) (S)',
      '(III) (ii) (R)',
      '(III) (iii) (P)',
    ],
    correctIndex: 0,
    explanation:
      'Constant velocity requires zero net Lorentz force $\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B}) = \\vec{0}$. For (II)(iii)(S): electron ($q = -e$) with $\\vec{v} = \\frac{E_0}{B_0}\\hat{y}$, $\\vec{E} = -E_0\\hat{x}$, $\\vec{B} = B_0\\hat{z}$ gives $\\vec{v}\\times\\vec{B} = E_0\\hat{x}$, so $\\vec{E} + \\vec{v}\\times\\vec{B} = \\vec{0}$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-14',
    chapter: 'Moving Charges & Magnetism',
    topic: 'Helical Trajectory in Uniform E and B Fields',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Moderate',
    prompt:
      'Based on the given table of $\\vec{v}$, $\\vec{E}$, and $\\vec{B}$, in which case will the particle describe a helical path with axis along the positive $z$-direction?',
    dataTable: EM_MOTION_TABLE,
    options: [
      '(II) (ii) (R)',
      '(IV) (i) (S)',
      '(III) (ii) (R)',
      '(IV) (ii) (R)',
    ],
    correctIndex: 1,
    explanation:
      'For (IV)(i)(S): a proton has $\\vec{v} = 2\\frac{E_0}{B_0}\\hat{x}$, $\\vec{E} = E_0\\hat{z}$, and $\\vec{B} = B_0\\hat{z}$. The magnetic force turns the particle in a circle in the $xy$-plane while the electric field accelerates it along $+\\hat{z}$, producing a helix with axis along $+z$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-15',
    chapter: 'Thermodynamics',
    topic: 'First Law & Isobaric Work',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Easy',
    prompt:
      'Using the table and the Column 3 $P\\text{–}V$ diagrams shown, which of the following options is the only correct representation of a process in which $\\Delta U = \\Delta Q - P\\Delta V$?',
    dataTable: THERMO_PROCESS_TABLE,
    imageUrl: '/assets/jee-adv-2017-p1/q15-17-col3.png',
    options: [
      '(II) (iv) (R)',
      '(III) (iii) (P)',
      '(II) (iii) (S)',
      '(II) (iii) (P)',
    ],
    correctIndex: 3,
    explanation:
      '$\\Delta U = \\Delta Q - P\\Delta V$ represents an isobaric process (iii), where the work done on the gas is $W_{1\\to 2} = -P(V_2 - V_1) = -PV_2 + PV_1$ (II) and the $P\\text{–}V$ path is horizontal (P). Thus (II)(iii)(P) is correct.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-16',
    chapter: 'Thermodynamics',
    topic: 'Isochoric Process on P-V Diagram',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Easy',
    prompt:
      'For the thermodynamic process shown in the top $P\\text{–}V$ diagram (path $1 \\to 2$), which one of the following options is the correct combination from the table and Column 3 diagrams below?',
    dataTable: THERMO_PROCESS_TABLE,
    imageUrl: '/assets/jee-adv-2017-p1/q16.png',
    options: [
      '(IV) (ii) (S)',
      '(III) (ii) (S)',
      '(I) (ii) (Q)',
      '(III) (iv) (R)',
    ],
    correctIndex: 1,
    explanation:
      'The vertical path $1 \\to 2$ keeps volume constant, so it is an isochoric process (ii), has zero work done $W_{1\\to 2} = 0$ (III), and corresponds to diagram (S). Hence (III)(ii)(S) is correct.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-17',
    chapter: 'Thermodynamics',
    topic: 'Laplace Correction & Adiabatic Process',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Easy',
    prompt:
      'Using the table and the Column 3 $P\\text{–}V$ diagrams shown, which one of the following options correctly represents a thermodynamic process that is used as a correction in the determination of the speed of sound in an ideal gas?',
    dataTable: THERMO_PROCESS_TABLE,
    imageUrl: '/assets/jee-adv-2017-p1/q15-17-col3.png',
    options: [
      '(I) (ii) (Q)',
      '(IV) (ii) (R)',
      '(III) (iv) (R)',
      '(I) (iv) (Q)',
    ],
    correctIndex: 3,
    explanation:
      'Laplace\'s correction treats sound propagation in an ideal gas as an adiabatic process (iv). Work done on the gas is $W_{1\\to 2} = \\frac{1}{\\gamma - 1}(P_2V_2 - P_1V_1)$ (I), and on a $P\\text{–}V$ diagram the adiabatic curve is steeper than the isothermal curve, matching (Q).',
  },
  {
    ...COMMON,
    id: 'ja17-p1-phy-18',
    chapter: 'Moving Charges & Magnetism',
    topic: 'Straight-Line Acceleration in Parallel E and B Fields',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Easy',
    prompt:
      'Based on the given table of $\\vec{v}$, $\\vec{E}$, and $\\vec{B}$, in which case would the particle move in a straight line along the negative direction of the $y$-axis (i.e., move along $-\\hat{y}$)?',
    dataTable: EM_MOTION_TABLE,
    options: [
      '(IV) (ii) (S)',
      '(III) (ii) (P)',
      '(II) (iii) (Q)',
      '(III) (ii) (R)',
    ],
    correctIndex: 3,
    explanation:
      'For (III)(ii)(R): a proton starts from rest ($\\vec{v} = 0$) in $\\vec{E} = -E_0\\hat{y}$ and $\\vec{B} = B_0\\hat{y}$. The electric force accelerates it along $-\\hat{y}$, which is anti-parallel to $\\vec{B}$, so $\\vec{v}\\times\\vec{B} = \\vec{0}$ at all times and it moves straight along $-\\hat{y}$.',
  },
];
