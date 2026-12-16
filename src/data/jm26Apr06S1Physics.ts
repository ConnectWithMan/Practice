import type { Question } from '../types/exam';

export const JEE_2026_06APR_S1_TEST_ID = 'pyq-jee-main-2026-06apr-s1';

const IMG = '/assets/jee-main-2026-06apr-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-06a1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_06APR_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (06 Apr Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_06APR_S1_PHYSICS: Question[] = [
  {
    ...base(1, 'Units and Measurements', 'Percentage Fractional Error in Density of a Cylinder', 'Easy'),
    prompt:
      'The density $\\rho$ of a uniform cylinder is determined by measuring its mass $m$, length $l$ and diameter $d$. The measured values of $m$, $l$ and $d$ are $97.42 \\pm 0.02\\text{ g}$, $8.35 \\pm 0.05\\text{ mm}$ and $20.20 \\pm 0.02\\text{ mm}$, respectively. Calculated percentage fractional error in $\\rho$ is ___.',
    options: ['$0.63\\%$', '$0.82\\%$', '$0.72\\%$', '$0.25\\%$'],
    correctIndex: 1,
    explanation:
      'The density of a uniform cylinder is $\\rho = \\dfrac{4m}{\\pi d^2 l}$. The maximum percentage fractional error is:\n$$\\frac{\\Delta \\rho}{\\rho} \\times 100 = \\left(\\frac{\\Delta m}{m} + 2\\frac{\\Delta d}{d} + \\frac{\\Delta l}{l}\\right) \\times 100$$\n$$= \\left(\\frac{0.02}{97.42} + 2\\times\\frac{0.02}{20.20} + \\frac{0.05}{8.35}\\right) \\times 100 \\approx (0.000205 + 0.001980 + 0.005988) \\times 100 \\approx 0.82\\%$$',
  },
  {
    ...base(2, 'Units and Measurements', 'Dimensional Analysis of Potential Energy Formula', 'Easy'),
    prompt:
      'The potential energy of a particle changes with distance $x$ from a fixed origin as $V = \\dfrac{A\\sqrt{x}}{x + B}$, where $A$ and $B$ are constant with appropriate dimensions. The dimensions of $AB$ are ___.',
    options: [
      '$[M^1 L^{5/2} T^{-2}]$',
      '$[M^{3/2} L^{5/2} T^{-2}]$',
      '$[M^1 L^2 T^{-2}]$',
      '$[M^1 L^{7/2} T^{-2}]$',
    ],
    correctIndex: 3,
    explanation:
      'By dimensional homogeneity, $[B] = [x] = [L]$. Since $[V] = [M L^2 T^{-2}]$:\n$$[V] = \\frac{[A][L]^{1/2}}{[L]} \\implies [A] = [M L^{5/2} T^{-2}]$$\nTherefore, $[AB] = [M L^{5/2} T^{-2}][L] = [M^1 L^{7/2} T^{-2}]$.',
  },
  {
    ...base(3, 'Laws of Motion', 'Two Blocks on an Accelerating Cube with Friction', 'Moderate'),
    prompt:
      'Two blocks ($P$ and $Q$) with respectively masses $2\\text{ kg}$ and $1.5\\text{ kg}$ are joined by a massless thread. These blocks are mounted on a frictionless pulley which is fixed on the edge of a cube ($S$), as shown in the figure below. Block $P$ is positioned on the top surface which has no friction and block $Q$ is in contact with side-surface, having coefficient friction $\\mu$. The cube ($S$) moves towards the right with acceleration of $\\dfrac{g}{2}$, where $g$ is gravitational acceleration. During this movement the block $P$ and $Q$ remain stationary. The value of $\\mu$ is ___. (take $g = 10\\text{ m/s}^2$)',
    imageUrl: `${IMG}/q03.png`,
    options: ['$0.33$', '$0.67$', '$1$', '$0.5$'],
    correctIndex: 1,
    explanation:
      'In the non-inertial frame of the cube moving right with $a = g/2 = 5\\text{ m/s}^2$, both blocks experience a leftward pseudo force.\nFor block $P$ ($m_P = 2\\text{ kg}$) on the smooth top surface: $T = m_P a = 2 \\times 5 = 10\\text{ N}$.\nFor block $Q$ ($m_Q = 1.5\\text{ kg}$) on the vertical side face: normal reaction $N = m_Q a = 1.5 \\times 5 = 7.5\\text{ N}$.\nFor vertical equilibrium of $Q$: $m_Q g = T + f \\implies f = 15 - 10 = 5\\text{ N}$.\nIn the limiting case, $\\mu = \\dfrac{f}{N} = \\dfrac{5}{7.5} = \\dfrac{2}{3} \\approx 0.67$.',
  },
  {
    ...base(4, 'Work, Energy and Power', 'Vertical Circular Loop Released from Inclined Plane', 'Easy'),
    prompt:
      'A smooth inclined plane ends in a vertical circular loop, as shown in the figure. A small body is released from height $h$ as shown. If the body exerts a force of three times its weight on the plane at the highest point of circle then the height $h = \\alpha R$. The value of $\\alpha$ is ___.',
    imageUrl: `${IMG}/q04.png`,
    options: ['$2$', '$4$', '$3$', '$6$'],
    correctIndex: 1,
    explanation:
      'At the highest point of the loop, $N + mg = \\dfrac{mv^2}{R}$. Given $N = 3mg$, we get $4mg = \\dfrac{mv^2}{R} \\implies v^2 = 4gR$.\nBy conservation of mechanical energy:\n$$mgh = mg(2R) + \\frac{1}{2}mv^2 = 2mgR + \\frac{1}{2}m(4gR) = 4mgR \\implies h = 4R$$\nHence $\\alpha = 4$.',
  },
  {
    ...base(5, 'Work, Energy and Power', 'Work Done by Resistive Force on Falling Raindrop', 'Easy'),
    prompt:
      'The rain drop of mass $1\\text{ g}$, starts with zero velocity from a height of $1\\text{ km}$. It hits the ground with a speed of $5\\text{ m/s}$. The work done by the unknown resistive force is ___ $\\text{J}$. (take $g = 10\\text{ m/s}^2$)',
    options: ['$-8.75$', '$-8.35$', '$-9.55$', '$-9.98$'],
    correctIndex: 3,
    explanation:
      'By the work-energy theorem, $W_g + W_r = \\Delta K = \\dfrac{1}{2}mv^2 - 0$.\nWith $m = 10^{-3}\\text{ kg}$, $h = 1000\\text{ m}$, $v = 5\\text{ m/s}$:\n$$W_g = mgh = 10^{-3} \\times 10 \\times 1000 = 10\\text{ J}, \\quad \\Delta K = \\frac{1}{2}(10^{-3})(25) = 0.0125\\text{ J}$$\n$$W_r = 0.0125 - 10 = -9.9875\\text{ J} \\approx -9.98\\text{ J}$$',
  },
  {
    ...base(6, 'Rotational Motion', 'Centre of Mass of Three Masses on an Isosceles Triangle', 'Moderate'),
    prompt:
      'The position of center of mass of three masses $2\\text{ kg}$, $3\\text{ kg}$ and $15\\text{ kg}$ placed with respect to mid point ($p$) of normal bisector, as shown in the figure is ___.',
    imageUrl: `${IMG}/q06.png`,
    options: [
      '$\\left(\\dfrac{\\sqrt{3}}{4}, 1.25\\right)$',
      '$\\left(\\dfrac{\\sqrt{3}}{4}, 1.0\\right)$',
      '$(0, 0)$',
      '$(1.25, 0)$',
    ],
    correctIndex: 0,
    explanation:
      'Take the midpoint $p$ of the altitude as the origin $(0,0)$. The triangle has two sides of $10\\text{ m}$ with vertex angle $120^\\circ$, so the altitude is $10\\cos 60^\\circ = 5\\text{ m}$ and half-base is $10\\sin 60^\\circ = 5\\sqrt{3}\\text{ m}$.\nCoordinates: $m_1 = 15\\text{ kg}$ at $(0, 2.5)$, $m_2 = 2\\text{ kg}$ at $(-5\\sqrt{3}, -2.5)$, $m_3 = 3\\text{ kg}$ at $(5\\sqrt{3}, -2.5)$.\n$$x_{\\text{cm}} = \\frac{15(0) + 2(-5\\sqrt{3}) + 3(5\\sqrt{3})}{20} = \\frac{5\\sqrt{3}}{20} = \\frac{\\sqrt{3}}{4}$$\n$$y_{\\text{cm}} = \\frac{15(2.5) + 2(-2.5) + 3(-2.5)}{20} = \\frac{25}{20} = 1.25$$',
  },
  {
    ...base(7, 'Rotational Motion', 'Retarding Torque and Rotations of a Solid Sphere', 'Easy'),
    prompt:
      'A solid sphere of radius $4\\text{ cm}$ and mass $5\\text{ kg}$ is rotating (rotation axis is passing through the centre of the sphere) with an angular velocity of $1200\\text{ rpm}$. It is brought to rest in $10\\text{ s}$ by applying a constant torque. The torque applied and the number of rotations it made before it comes to rest are ___ and ___ respectively.',
    options: [
      '$0.128\\pi\\text{ Nm},\\ 100$',
      '$0.0128\\pi\\text{ Nm},\\ 50$',
      '$0.128\\pi\\text{ Nm},\\ 50$',
      '$0.0128\\pi\\text{ Nm},\\ 100$',
    ],
    correctIndex: 3,
    explanation:
      'Initial angular speed $\\omega_0 = \\dfrac{1200 \\times 2\\pi}{60} = 40\\pi\\text{ rad/s}$. Angular deceleration $|\\alpha| = \\dfrac{40\\pi}{10} = 4\\pi\\text{ rad/s}^2$.\nMoment of inertia $I = \\dfrac{2}{5}MR^2 = \\dfrac{2}{5}(5)(0.04)^2 = 0.0032\\text{ kg}\\cdot\\text{m}^2$.\nTorque $\\tau = I|\\alpha| = 0.0032 \\times 4\\pi = 0.0128\\pi\\text{ Nm}$.\nAngle rotated $\\theta = \\dfrac{\\omega_0}{2}t = 20\\pi \\times 10 = 200\\pi\\text{ rad}$, so rotations $N = \\dfrac{200\\pi}{2\\pi} = 100$.',
  },
  {
    ...base(8, 'Mechanical Properties of Solids', 'Equal Elongation in Two Joined Wires', 'Easy'),
    prompt:
      "The two wires $A$ and $B$ of equal cross-section but of different materials are joined together. The ratio of Young's modulus of wire $A$ and wire $B$ is $20/11$. When the joined wire is kept under certain tension the elongations in the wires $A$ and $B$ are equal. If the length of wire $A$ is $2.2\\text{ m}$, then the length of wire $B$ is ___ $\\text{m}$.",
    options: ['$1.1$', '$2.22$', '$1.21$', '$4.44$'],
    correctIndex: 2,
    explanation:
      'Since $F$, $A$, and $\\Delta L = \\dfrac{FL}{AY}$ are equal for both wires:\n$$\\frac{L_A}{Y_A} = \\frac{L_B}{Y_B} \\implies L_B = L_A \\frac{Y_B}{Y_A} = 2.2 \\times \\frac{11}{20} = 1.21\\text{ m}$$',
  },
  {
    ...base(9, 'Mechanical Properties of Solids', 'Maximum Upward Acceleration of a Lift Supported by Wire', 'Easy'),
    prompt:
      'A lift of mass $1600\\text{ kg}$ is supported by thick iron wire. If the maximum stress which the wire can withstand is $4 \\times 10^8\\text{ N/m}^2$ and its radius is $4\\text{ mm}$, then maximum acceleration the lift can take is ___ $\\text{m/s}^2$. (take $g = 10\\text{ m/s}^2$ and $\\pi = 3.14$)',
    options: ['$2.56$', '$3.89$', '$4.32$', '$5.16$'],
    correctIndex: 0,
    explanation:
      'Maximum tension $T_{\\max} = \\sigma_{\\max} \\pi r^2 = (4 \\times 10^8)(3.14)(4 \\times 10^{-3})^2 = 20096\\text{ N}$.\nSince $T_{\\max} = m(g + a_{\\max})$:\n$$10 + a_{\\max} = \\frac{20096}{1600} = 12.56 \\implies a_{\\max} = 2.56\\text{ m/s}^2$$',
  },
  {
    ...base(10, 'Kinetic Theory of Gases', 'Connected Vessels at Different Temperatures', 'Easy'),
    prompt:
      'Two closed vessels of same volume are joined through a narrow tube and both vessels are filled with air of pressure $90\\text{ kPa}$ and temperature $400\\text{ K}$. Keeping the temperature of one vessel constant at $400\\text{ K}$ the second vessel temperature is raised to $500\\text{ K}$. The final pressure in the vessels is ___ $\\text{kPa}$.',
    options: ['$100$', '$120$', '$90$', '$105$'],
    correctIndex: 0,
    explanation:
      'By conservation of moles ($n_i = n_f$):\n$$\\frac{2P_i V}{R T_1} = \\frac{P_f V}{R T_1} + \\frac{P_f V}{R T_2} \\implies \\frac{2 \\times 90}{400} = P_f\\left(\\frac{1}{400} + \\frac{1}{500}\\right) = P_f\\left(\\frac{9}{2000}\\right)$$\n$$P_f = \\frac{180}{400} \\times \\frac{2000}{9} = 100\\text{ kPa}$$',
  },
  {
    ...base(11, 'Oscillations', 'Time Taken Between Two Positions in SHM', 'Easy'),
    prompt:
      'A particle is executing simple harmonic motion. Its amplitude is $A$ and time period is $5\\text{ sec}$. The time required by it to move from $x = A$ to $x = \\dfrac{A}{\\sqrt{2}}$ is ___ $\\text{sec}$.',
    options: ['$1/4$', '$5/4$', '$5/8$', '$3/8$'],
    correctIndex: 2,
    explanation:
      'Starting from $x = A$, $x = A\\cos(\\omega t)$. At $x = A/\\sqrt{2}$, $\\cos(\\omega t) = 1/\\sqrt{2} \\implies \\omega t = \\dfrac{\\pi}{4}$.\nSince $\\omega = \\dfrac{2\\pi}{T}$, $t = \\dfrac{T}{8} = \\dfrac{5}{8}\\text{ s}$.',
  },
  {
    ...base(12, 'Electrostatics', 'Electric Field at the Centre of a Uniformly Charged Half Ring', 'Easy'),
    prompt:
      'A thin half ring of radius $35\\text{ cm}$ is uniformly charged with a total charge of $Q$ coulomb. If the magnitude of the electric field at centre of the half ring is $100\\text{ V/m}$, then the value of $Q$ is ___ $\\text{nC}$. ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2/\\text{Nm}^2$ and $\\pi = 3.14$)',
    options: ['$2.14$', '$2.44$', '$3.25$', '$0.7$'],
    correctIndex: 0,
    explanation:
      'At the centre of a uniformly charged semicircular ring, $E = \\dfrac{2k\\lambda}{R} = \\dfrac{2kQ}{\\pi R^2} = \\dfrac{Q}{2\\pi^2 \\varepsilon_0 R^2}$.\nThus:\n$$Q = 2\\pi^2 \\varepsilon_0 R^2 E = 2(3.14)^2(8.85 \\times 10^{-12})(0.35)^2(100) \\approx 2.14 \\times 10^{-9}\\text{ C} = 2.14\\text{ nC}$$',
  },
  {
    ...base(13, 'Moving Charges and Magnetism', 'Magnetic Energy Stored in a Small Cube at Loop Centre', 'Easy'),
    prompt:
      'A small cube of side $1\\text{ mm}$ is placed at the centre of a circular loop of radius $10\\text{ cm}$ carrying a current of $2\\text{ A}$. The magnetic energy stored inside the cube is $\\alpha \\times 10^{-14}\\text{ J}$. The value of $\\alpha$ is ___. ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ Tm/A}$, $\\pi = 3.14$)',
    options: ['$6.28$', '$6.28 \\times 10^{-6}$', '$628$', '$6.28 \\times 10^{-4}$'],
    correctIndex: 0,
    explanation:
      'Magnetic field at the centre of the loop: $B = \\dfrac{\\mu_0 I}{2R} = \\dfrac{4\\pi \\times 10^{-7} \\times 2}{2 \\times 0.1} = 4\\pi \\times 10^{-6}\\text{ T}$.\nEnergy density $u = \\dfrac{B^2}{2\\mu_0} = \\dfrac{16\\pi^2 \\times 10^{-12}}{8\\pi \\times 10^{-7}} = 2\\pi \\times 10^{-5}\\text{ J/m}^3$.\nCube volume $V = (10^{-3})^3 = 10^{-9}\\text{ m}^3$, so $U = uV = 2\\pi \\times 10^{-14} = 6.28 \\times 10^{-14}\\text{ J}$. Hence $\\alpha = 6.28$.',
  },
  {
    ...base(14, 'Electromagnetic Induction', 'Instantaneous Voltage Across an Inductor in an LR Circuit', 'Moderate'),
    prompt:
      'An inductor of inductance $10\\text{ mH}$ having resistance of $100\\ \\Omega$ is connected to battery of E.M.F. $1.0\\text{ V}$ through a switch as shown in the figure below. After switch is closed, the ratio of instantaneous voltages across the inductor when the current passing through it is $2\\text{ mA}$ and $4\\text{ mA}$ is ___.',
    imageUrl: `${IMG}/q14.png`,
    options: ['$4/3$', '$3/4$', '$5/3$', '$3/5$'],
    correctIndex: 0,
    explanation:
      'By KVL, $E = L\\dfrac{di}{dt} + iR$, so the induced EMF across the inductive part is $V_L = E - iR$.\nFor $i_1 = 2\\text{ mA}$: $V_{L1} = 1.0 - (2 \\times 10^{-3})(100) = 0.8\\text{ V}$.\nFor $i_2 = 4\\text{ mA}$: $V_{L2} = 1.0 - (4 \\times 10^{-3})(100) = 0.6\\text{ V}$.\nRatio: $\\dfrac{V_{L1}}{V_{L2}} = \\dfrac{0.8}{0.6} = \\dfrac{4}{3}$.',
  },
  {
    ...base(15, 'Alternating Current', 'Power Factor of a Series LCR Circuit', 'Easy'),
    prompt:
      'A LCR series circuit driven with $E_{\\text{rms}} = 90\\text{ V}$ at frequency $f_d = 30\\text{ Hz}$ has resistance $R = 80\\ \\Omega$, an inductance with inductive reactance $X_L = 20.0\\ \\Omega$ and capacitance with capacitive reactance $X_C = 80.0\\ \\Omega$. The power factor of the circuit is ___.',
    options: ['$0.8$', '$0.64$', '$0.9$', '$0.5$'],
    correctIndex: 0,
    explanation:
      'Impedance $Z = \\sqrt{R^2 + (X_C - X_L)^2} = \\sqrt{80^2 + (80 - 20)^2} = \\sqrt{6400 + 3600} = 100\\ \\Omega$.\nPower factor $\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{80}{100} = 0.8$.',
  },
  {
    ...base(16, 'Electromagnetic Waves', 'Intensity of Isotropic Point Light Source on a Sphere', 'Easy'),
    prompt:
      'A point light source emits E.M. waves in free space. A detector, placed at a distance of $L\\text{ m}$, measures the intensity as $I_o$. The detector is now shifted to another location on the same spherical surface ensuring the angle between original location and new location as $45^\\circ$. The measured intensity at new location will be ___.',
    options: ['$\\dfrac{I_o}{4}$', '$I_o$', '$\\dfrac{I_o}{\\sqrt{2}}$', '$\\dfrac{I_o}{2}$'],
    correctIndex: 1,
    explanation:
      'An isotropic point source radiates uniformly in all directions with $I = \\dfrac{P}{4\\pi r^2}$. Since the detector stays on the same spherical surface of radius $L$, the intensity remains $I_o$.',
  },
  {
    ...base(17, 'Ray Optics and Optical Instruments', 'Magnification at a Single Spherical Refracting Interface', 'Moderate'),
    prompt:
      'A spherical interface lens of radius $R$ separates two media of refractive indices $1$ and $1.4$ respectively as shown in the figure below. A point source is placed at a distance of $4R$ in front of spherical interface. The magnitude of the magnification of point source image is ___.',
    imageUrl: `${IMG}/q17.png`,
    options: ['$1.66$', '$2.33$', '$2.66$', '$1.33$'],
    correctIndex: 0,
    explanation:
      'Using $\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}$ with $n_1 = 1$, $n_2 = 1.4 = 7/5$, $u = -4R$, and $+R$:\n$$\\frac{7}{5v} + \\frac{1}{4R} = \\frac{0.4}{R} = \\frac{2}{5R} \\implies \\frac{7}{5v} = \\frac{3}{20R} \\implies v = \\frac{28R}{3}$$\nTransverse magnification:\n$$m = \\frac{n_1 v}{n_2 u} = \\frac{1 \\times (28R/3)}{1.4 \\times (-4R)} = -\\frac{5}{3} \\implies |m| \\approx 1.66$$',
  },
  {
    ...base(18, 'Wave Optics', 'Intensity Ratio from Path Differences in Interference', 'Easy'),
    prompt:
      'In interference experiment the path difference between two interfering waves at a point $A$ on the screen is $\\lambda/3$, where $\\lambda$ is the wavelength of these waves, and at another point $B$ the path difference is $\\lambda/6$. The ratio of intensities at points $A$ and $B$ is ___.',
    options: ['$3$', '$4$', '$1/3$', '$1/4$'],
    correctIndex: 2,
    explanation:
      'Phase difference $\\Delta\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta x$.\nAt $A$: $\\Delta\\phi_A = \\dfrac{2\\pi}{3} \\implies I_A = I_{\\max}\\cos^2(\\pi/3) = \\dfrac{I_{\\max}}{4}$.\nAt $B$: $\\Delta\\phi_B = \\dfrac{\\pi}{3} \\implies I_B = I_{\\max}\\cos^2(\\pi/6) = \\dfrac{3I_{\\max}}{4}$.\nHence $\\dfrac{I_A}{I_B} = \\dfrac{1}{3}$.',
  },
  {
    ...base(19, 'Atoms', 'Ratio of Photon Momenta in Hydrogen Balmer Series', 'Easy'),
    prompt:
      'The ratio of momentum of the photons of the $1^{\\text{st}}$ and $2^{\\text{nd}}$ line of Balmer series of Hydrogen atoms is $\\alpha/\\beta$. The possible values of $\\alpha$ and $\\beta$ are:-',
    options: ['$27$ and $20$', '$3$ and $16$', '$5$ and $36$', '$20$ and $27$'],
    correctIndex: 3,
    explanation:
      'Photon momentum $p = \\dfrac{h}{\\lambda} = hR\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)$.\nFirst Balmer line ($3 \\to 2$): $p_1 = hR\\left(\\dfrac{1}{4} - \\dfrac{1}{9}\\right) = \\dfrac{5}{36}hR$.\nSecond Balmer line ($4 \\to 2$): $p_2 = hR\\left(\\dfrac{1}{4} - \\dfrac{1}{16}\\right) = \\dfrac{3}{16}hR$.\n$$\\frac{p_1}{p_2} = \\frac{5/36}{3/16} = \\frac{20}{27} \\implies \\alpha = 20,\\ \\beta = 27$$',
  },
  {
    ...base(20, 'Semiconductor Electronics', 'Series Limiting Resistor in an LED Diode Circuit', 'Moderate'),
    prompt:
      'The maximum rated power of the LED is $2\\text{ mW}$ and it is used in the circuit with input voltage of $5\\text{ V}$ as shown in the figure below. The current through resistance $R_S$ is $0.5\\text{ mA}$. The minimum value of the resistance of $R_S$, to ensure that the LED is not damaged is ___ $\\text{k}\\Omega$.',
    imageUrl: `${IMG}/q20.png`,
    options: ['$6$', '$2$', '$4$', '$5$'],
    correctIndex: 1,
    explanation:
      'The reverse-biased diode branch acts as an open circuit, so all $I = 0.5\\text{ mA}$ flows through the LED.\nAt maximum rated power $2\\text{ mW}$: $V_{\\text{LED}} = \\dfrac{P_{\\text{LED}}}{I} = \\dfrac{2\\text{ mW}}{0.5\\text{ mA}} = 4\\text{ V}$.\nBy KVL, $V_{R_S} = 5 - 4 = 1\\text{ V}$, so:\n$$R_S = \\frac{1\\text{ V}}{0.5 \\times 10^{-3}\\text{ A}} = 2000\\ \\Omega = 2\\text{ k}\\Omega$$',
  },
  {
    ...base(21, 'Thermodynamics', 'Work Done in Isothermal Compression Given Bulk Modulus', 'Moderate', 'numerical'),
    prompt:
      'A certain gas is isothermally compressed to $\\left(\\dfrac{1}{3}\\right)^{\\text{rd}}$ of its initial volume ($V_o = 3\\text{ litre}$) by applying required pressure. If the bulk modulus of the gas is $3 \\times 10^5\\text{ N/m}^2$, the magnitude of work done on the gas is ___ $\\text{J}$.',
    numericalAnswer: '600',
    explanation:
      'For an ideal gas, the isothermal bulk modulus equals the pressure, $B_T = P_0 = 3 \\times 10^5\\text{ N/m}^2$, with $V_0 = 3\\times 10^{-3}\\text{ m}^3$ and $V_f = 1\\times 10^{-3}\\text{ m}^3$.\nNote: Using constant-pressure approximation $P_0 \\Delta V = (3\\times 10^5)(2\\times 10^{-3}) = 600\\text{ J}$ gives the official NTA key $600$, whereas the exact isothermal integral gives $P_0 V_0 \\ln(3) \\approx 989\\text{ J}$.',
  },
  {
    ...base(22, 'Electrostatics', 'Work Done by a Non-Uniform Electric Field', 'Easy', 'numerical'),
    prompt:
      'A three coulomb charge moves from the point $(0, -2, -5)$ to the point $(5, 1, 2)$ in an electric field expressed as $\\vec{E} = 2x\\hat{i} + 3y^2\\hat{j} + 4\\hat{k}\\text{ N/C}$. The work done in moving the charge is ___ $\\text{J}$.',
    numericalAnswer: '186',
    explanation:
      'Force $\\vec{F} = q\\vec{E} = 6x\\hat{i} + 9y^2\\hat{j} + 12\\hat{k}\\text{ N}$.\n$$W = \\int_0^5 6x\\,dx + \\int_{-2}^1 9y^2\\,dy + \\int_{-5}^2 12\\,dz = [3x^2]_0^5 + [3y^3]_{-2}^1 + [12z]_{-5}^2$$\n$$= 75 + 3(1 - (-8)) + 12(7) = 75 + 27 + 84 = 186\\text{ J}$$',
  },
  {
    ...base(23, 'Current Electricity', 'Heat Generated in a Multi-Branch DC Circuit', 'Moderate', 'numerical'),
    prompt:
      'Refer to the circuit diagram given below. The heat generated across the $6\\ \\Omega$ resistance in $100\\text{ second}$ is $\\dfrac{\\alpha}{100}\\text{ J}$. The value of $\\alpha$ is ___. (Nearest integer)',
    imageUrl: `${IMG}/q23.png`,
    numericalAnswer: '3477',
    explanation:
      'Taking the right wire as $0\\text{ V}$ reference and the left junction as $V_A$, nodal analysis gives:\n$$\\frac{V_A - 0}{4} + \\frac{V_A - (-2)}{3} + \\frac{V_A - (-3)}{6} = 0 \\implies 3V_A + 4(V_A + 2) + 2(V_A + 3) = 0 \\implies V_A = -\\frac{14}{9}\\text{ V}$$\nCurrent through the $6\\ \\Omega$ resistor:\n$$I_6 = \\frac{V_A - (-3)}{6} = \\frac{13/9}{6} = \\frac{13}{54}\\text{ A}$$\nHeat in $100\\text{ s}$:\n$$H = I_6^2 R t = \\left(\\frac{13}{54}\\right)^2 \\times 6 \\times 100 = \\frac{16900}{486}\\text{ J} = \\frac{\\alpha}{100} \\implies \\alpha \\approx 3477$$',
  },
  {
    ...base(24, 'Wave Optics', 'Malus Law with an Optically Active Solution', 'Easy', 'numerical'),
    prompt:
      'An unpolarized light of intensity $I_o$ passes through polarizer and then through a certain optically active solution and finally it goes to analyser. If the angle between analyser and polariser is $0^\\circ$ and intensity of light emerged from analyser is $\\dfrac{3}{8}I_o$, the angle of rotation of the light by the solution with respect to analyser is ___ degrees.',
    numericalAnswer: '30',
    explanation:
      'After the polarizer, intensity is $I_1 = I_o/2$. If the solution rotates the plane of polarization by $\\theta$, then by Malus\'s law:\n$$I_2 = \\frac{I_o}{2}\\cos^2\\theta = \\frac{3}{8}I_o \\implies \\cos^2\\theta = \\frac{3}{4} \\implies \\cos\\theta = \\frac{\\sqrt{3}}{2} \\implies \\theta = 30^\\circ$$',
  },
  {
    ...base(25, 'Nuclei', 'Energy Released in Proton Bombardment of Lithium-7', 'Moderate', 'numerical'),
    prompt:
      'The energy released when $\\dfrac{7}{17.13}\\text{ kg}$ of ${}^7_3\\text{Li}$ is converted into ${}^4_2\\text{He}$ by proton bombardment is $\\alpha \\times 10^{32}\\text{ eV}$. The value of $\\alpha$ is ___. (Nearest Integer) (Mass of ${}^7_3\\text{Li} = 7.0183\\text{ u}$, mass of ${}^4_2\\text{He} = 4.004\\text{ u}$, mass of proton $= 1.008\\text{ u}$ and $1\\text{ u} = 931\\text{ MeV}/c^2$ and Avogadro number $= 6.0 \\times 10^{23}$)',
    numericalAnswer: '6',
    explanation:
      'For ${}^7_3\\text{Li} + {}^1_1\\text{H} \\to 2\\,{}^4_2\\text{He}$, mass defect $\\Delta m = 7.0183 + 1.008 - 2(4.004) = 0.0183\\text{ u}$.\nEnergy per reaction: $Q = 0.0183 \\times 931 = 17.0373\\text{ MeV}$.\nNumber of ${}^7_3\\text{Li}$ atoms: $N = \\dfrac{7000/17.13}{7} \\times 6.0 \\times 10^{23} = \\dfrac{6}{17.13} \\times 10^{26}$.\nTotal energy: $E = NQ = \\dfrac{6 \\times 17.0373}{17.13} \\times 10^{32}\\text{ eV} \\approx 5.97 \\times 10^{32}\\text{ eV} \\implies \\alpha = 6$.',
  },
];
