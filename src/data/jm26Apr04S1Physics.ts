import type { Question } from '../types/exam';

export const JEE_2026_04APR_S1_TEST_ID = 'pyq-jee-main-2026-04apr-s1';

const IMG = '/assets/jee-main-2026-04apr-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-04a1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_04APR_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (04 Apr Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_04APR_S1_PHYSICS: Question[] = [
  {
    ...base(1, 'Kinematics', 'Ratio of Horizontal Ranges of Two Projectiles', 'Easy'),
    prompt:
      'Two projectiles are projected with the same initial velocities at the $15^\\circ$ and $30^\\circ$ with respect to the horizontal. The ratio of their ranges is $1 : x$. The value of $x$ is:',
    options: ['$\\sqrt{2}$', '$\\sqrt{3}$', '$2\\sqrt{3}$', '$\\dfrac{1}{\\sqrt{2}}$'],
    correctIndex: 1,
    explanation:
      'The horizontal range is $R = \\dfrac{u^2 \\sin(2\\theta)}{g}$. For equal initial speeds:\n$$\\frac{R_1}{R_2} = \\frac{\\sin(2 \\times 15^\\circ)}{\\sin(2 \\times 30^\\circ)} = \\frac{\\sin 30^\\circ}{\\sin 60^\\circ} = \\frac{1/2}{\\sqrt{3}/2} = \\frac{1}{\\sqrt{3}}$$\n\nComparing with $1 : x$, we get $x = \\sqrt{3}$.',
  },
  {
    ...base(2, 'Laws of Motion', 'Coefficient of Kinetic Friction on a Rough Inclined Plane', 'Easy'),
    prompt:
      'The time taken by a block of mass $m$ to slide down from the highest point to the lowest point on a rough inclined plane is $50\\%$ more compared to the time taken by the same block on identical inclined smooth plane. Both inclined planes are at $45^\\circ$ with the horizontal. The coefficient of kinetic friction between the rough inclined surface and block is ___.',
    options: ['$3/4$', '$2/3$', '$5/9$', '$4/9$'],
    correctIndex: 2,
    explanation:
      'On a smooth incline of length $s$, $a_1 = g\\sin\\theta$ and $t_1 = \\sqrt{\\dfrac{2s}{a_1}}$. On the rough incline, $a_2 = g(\\sin\\theta - \\mu_k\\cos\\theta)$ and $t_2 = \\sqrt{\\dfrac{2s}{a_2}}$.\n\nGiven $t_2 = 1.5 t_1 = \\dfrac{3}{2}t_1$:\n$$\\frac{a_1}{a_2} = \\left(\\frac{t_2}{t_1}\\right)^2 = \\frac{9}{4} \\implies \\frac{\\sin\\theta}{\\sin\\theta - \\mu_k\\cos\\theta} = \\frac{9}{4}$$\n$$4\\sin\\theta = 9\\sin\\theta - 9\\mu_k\\cos\\theta \\implies \\mu_k = \\frac{5}{9}\\tan\\theta = \\frac{5}{9}\\tan 45^\\circ = \\frac{5}{9}$$',
  },
  {
    ...base(3, 'Rotational Motion', 'Ratio of Moments of Inertia of Recast Sphere and Disc', 'Moderate'),
    prompt:
      'A solid sphere of mass $M$ and radius $R$ is divided into two unequal parts. The smaller part having mass $M/8$ is converted into a sphere of radius $r$ and the larger part is converted into a circular disc of thickness $t$ and radius $2R$. If $I_1$ is moment of inertia of a sphere having radius $r$ about an axis through its centre and $I_2$ is the moment of inertia of a disc about its diameter, the ratio of their moment of inertia $I_2 / I_1 =$ ___.',
    options: ['$35$', '$70$', '$140$', '$210$'],
    correctIndex: 1,
    explanation:
      'Since density is uniform, volume scales with mass. For the smaller sphere ($m_1 = M/8$):\n$$\\frac{4}{3}\\pi r^3 = \\frac{1}{8}\\left(\\frac{4}{3}\\pi R^3\\right) \\implies r = \\frac{R}{2}$$\n$$I_1 = \\frac{2}{5} m_1 r^2 = \\frac{2}{5}\\left(\\frac{M}{8}\\right)\\left(\\frac{R}{2}\\right)^2 = \\frac{MR^2}{80}$$\n\nFor the disc of mass $m_2 = M - \\dfrac{M}{8} = \\dfrac{7M}{8}$ and radius $2R$, the moment of inertia about its diameter is:\n$$I_2 = \\frac{1}{4} m_2 (2R)^2 = \\frac{1}{4}\\left(\\frac{7M}{8}\\right)(4R^2) = \\frac{7MR^2}{8}$$\n\nHence $\\dfrac{I_2}{I_1} = \\dfrac{7/8}{1/80} = 70$.',
  },
  {
    ...base(4, 'Mechanical Properties of Solids', 'Elongation of Two Strings Connected in Series Under a Load', 'Easy'),
    prompt:
      'A string $A$ of length $0.314\\text{ m}$ and Young\'s modulus $2 \\times 10^{10}\\text{ N/m}^2$ is connected to another string $B$ of length and Young\'s modulus both twice of those of $A$. This series combination of strings is then suspended from a rigid support and its free end is fixed to a load of mass $0.8\\text{ kg}$. The net change in length of the combination is ___ $\\text{mm}$. (radius of both the strings is $0.2\\text{ mm}$ and acceleration due to gravity $= 10\\text{ m/s}^2$) (Mass of both strings is to be neglected as compared to the mass of load)',
    options: ['$3$', '$2$', '$1.9$', '$1$'],
    correctIndex: 1,
    explanation:
      'Tension in both strings is $T = mg = 0.8 \\times 10 = 8\\text{ N}$, and cross-sectional area is $A = \\pi r^2 = 3.14 \\times (2 \\times 10^{-4})^2 = 4 \\times 3.14 \\times 10^{-8}\\text{ m}^2$.\n\nElongation in string $A$:\n$$\\Delta L_A = \\frac{T L_A}{A Y_A} = \\frac{8 \\times 0.314}{4 \\times 3.14 \\times 10^{-8} \\times 2 \\times 10^{10}} = 10^{-3}\\text{ m} = 1\\text{ mm}$$\n\nSince $L_B = 2L_A$ and $Y_B = 2Y_A$:\n$$\\Delta L_B = \\frac{T(2L_A)}{A(2Y_A)} = \\Delta L_A = 1\\text{ mm}$$\n\nNet elongation $= \\Delta L_A + \\Delta L_B = 2\\text{ mm}$.',
  },
  {
    ...base(5, 'Mechanical Properties of Fluids', 'Percentage Decrease in Volume of Water from Bulk Modulus', 'Easy'),
    prompt:
      'The increase in the pressure required to decrease the volume ($\\Delta V$) of water is $6.3 \\times 10^7\\text{ N/m}^2$. The percentage decrease in the volume is ___. (Bulk modulus of water $= 2.1 \\times 10^9\\text{ N/m}^2$.)',
    options: ['$2\\%$', '$3\\%$', '$6\\%$', '$4\\%$'],
    correctIndex: 1,
    explanation:
      'From bulk modulus $B = -\\dfrac{\\Delta P}{\\Delta V / V}$:\n$$-\\frac{\\Delta V}{V} = \\frac{\\Delta P}{B} = \\frac{6.3 \\times 10^7}{2.1 \\times 10^9} = 3 \\times 10^{-2}$$\n\nPercentage decrease in volume $= 3 \\times 10^{-2} \\times 100\\% = 3\\%$.',
  },
  {
    ...base(6, 'Thermodynamics', 'Temperature Difference of Two Ideal Gas Samples on a Non-Standard P-V Curve', 'Moderate'),
    prompt:
      'An ideal gas undergoes a process maintaining relation between pressure ($P$) and volume ($V$) as $P = P_o \\left(1 + \\left(\\dfrac{V_o}{V}\\right)^2\\right)^{-1}$, where $P_o$ and $V_o$ are constants. If two samples $A$ and $B$ (two moles each) with initial volumes $V_o$ and $3V_o$ respectively undergo above mentioned process and attain same pressure, then the difference at the temperatures of these samples, $T_B - T_A$ is ___. ($R =$ gas constant)',
    options: [
      '$\\dfrac{9P_o V_o}{8R}$',
      '$\\dfrac{11P_o V_o}{10R}$',
      '$\\dfrac{7P_o V_o}{6R}$',
      '$\\dfrac{13P_o V_o}{11R}$',
    ],
    correctIndex: 1,
    isDropped: true,
    explanation:
      'Note: NTA officially dropped this question in its final answer key and awarded full marks to all candidates (due to ambiguity between initial vs. final states at equal pressure).\n\nEvaluating the initial states ($n = 2$ moles):\n- Sample $A$ ($V_A = V_o$): $P_A = P_o(1 + 1)^{-1} = \\dfrac{P_o}{2} \\implies T_A = \\dfrac{P_A V_A}{2R} = \\dfrac{P_o V_o}{4R}$.\n- Sample $B$ ($V_B = 3V_o$): $P_B = P_o\\left(1 + \\dfrac{1}{9}\\right)^{-1} = \\dfrac{9P_o}{10} \\implies T_B = \\dfrac{P_B V_B}{2R} = \\dfrac{27P_o V_o}{20R}$.\n\nHence $T_B - T_A = \\dfrac{27 - 5}{20}\\dfrac{P_o V_o}{R} = \\dfrac{11P_o V_o}{10R}$.',
  },
  {
    ...base(7, 'Kinetic Theory of Gases', 'Temperature of an Ideal Gas Mixture by Mole Conservation', 'Easy'),
    prompt:
      'One gas of $n_1$ mole of molecules at temperature $T_1$, volume $V_1$, and pressure $P_1$, and another gas of $n_2$ mole of molecules at temperature $T_2$, volume $V_2$, and pressure $P_2$, are mixed resulting in pressure $P$ and volume $V$ of the mixture. The temperature of the mixture is ___.',
    options: [
      '$(T_1 + T_2)/2$',
      '$T_1 T_2 PV / (T_2 P_1 V_1 + T_1 P_2 V_2)$',
      '$(T_2 P_1 V_1 + T_1 P_2 V_2) / (T_1 T_2 PV)$',
      '$|T_1 - T_2|/2$',
    ],
    correctIndex: 1,
    explanation:
      'Total moles are conserved: $n = n_1 + n_2$, where $n_1 = \\dfrac{P_1 V_1}{R T_1}$ and $n_2 = \\dfrac{P_2 V_2}{R T_2}$.\n\nFrom the ideal gas law for the mixture, $\\dfrac{PV}{RT} = \\dfrac{P_1 V_1}{R T_1} + \\dfrac{P_2 V_2}{R T_2}$, giving:\n$$T = \\frac{T_1 T_2 PV}{T_2 P_1 V_1 + T_1 P_2 V_2}$$',
  },
  {
    ...base(8, 'Semiconductors', 'RC Time Constant of a Circuit Containing Parallel Opposite Diodes', 'Easy'),
    prompt:
      'Consider a circuit consisting of a capacitor ($20\\ \\mu\\text{F}$), resistor ($100\\ \\Omega$) and two identical diodes as shown in figure. The resistance of diode under forward biasing condition is $10\\ \\Omega$. The time constant of the circuit is $\\alpha \\times 10^{-3}\\text{ s}$. The value of $\\alpha$ is ___.',
    imageUrl: `${IMG}/q08.png`,
    options: ['$2.2$', '$2.0$', '$2.1$', '$2.4$'],
    correctIndex: 0,
    explanation:
      'During charging, current flows clockwise from the positive (upper) terminal of the battery through the $100\\ \\Omega$ resistor toward the parallel diode pair. The left diode (pointing downward) is forward-biased with resistance $10\\ \\Omega$, while the right diode (pointing upward) is reverse-biased and acts as an open circuit.\n\nEquivalent resistance: $R_{\\text{eq}} = 100 + 10 = 110\\ \\Omega$.\nTime constant:\n$$\\tau = R_{\\text{eq}} C = 110 \\times 20 \\times 10^{-6}\\text{ s} = 2.2 \\times 10^{-3}\\text{ s} \\implies \\alpha = 2.2$$',
  },
  {
    ...base(9, 'Capacitors', 'Rate of Change of Electrostatic Energy of a Constant-Voltage Capacitor', 'Easy'),
    prompt:
      'A parallel plate air capacitor is connected to a battery. The plates are pulled apart at uniform speed $v$. If $x$ is the separation between the plates at any instant, then the time rate of change of electrostatic energy of the capacitor is proportional to $x^\\alpha$, where $\\alpha$ is ___.',
    options: ['$-2$', '$1$', '$-1$', '$2$'],
    correctIndex: 0,
    explanation:
      'With the battery connected, voltage $V$ remains constant, so:\n$$U = \\frac{1}{2}CV^2 = \\frac{\\varepsilon_0 A V^2}{2x}$$\n\nDifferentiating with respect to time ($dx/dt = v$):\n$$\\frac{dU}{dt} = -\\frac{\\varepsilon_0 A V^2 v}{2x^2} \\propto x^{-2} \\implies \\alpha = -2$$',
  },
  {
    ...base(10, 'Current Electricity', 'Thevenin Equivalent Voltage and Current in a Multi-Branch Cell Network', 'Moderate'),
    prompt: 'The voltage and the current between $A$ and $B$ points shown in the circuit are ___.',
    imageUrl: `${IMG}/q10.png`,
    options: [
      '$24\\text{ V},\\ 12\\text{ A}$',
      '$24\\text{ V},\\ 4\\text{ A}$',
      '$18\\text{ V},\\ 12\\text{ A}$',
      '$27\\text{ V},\\ 4\\text{ A}$',
    ],
    correctIndex: 1,
    explanation:
      'The four horizontal branches between the left bus ($A$) and right bus ($B$) each have net emf $27\\text{ V}$ (including the third branch with $14\\text{ V} + 13\\text{ V} = 27\\text{ V}$) in series with $3\\ \\Omega$.\n\nTheir Thevenin equivalent is $V_{\\text{th}} = 27\\text{ V}$ and $R_{\\text{th}} = \\dfrac{3}{4} = 0.75\\ \\Omega$.\n\nThe diagonal branch connecting $A$ and $B$ has load resistance $R_L = 3 + 3 = 6\\ \\Omega$, so:\n$$I = \\frac{V_{\\text{th}}}{R_{\\text{th}} + R_L} = \\frac{27}{0.75 + 6} = 4\\text{ A}, \\qquad V_{AB} = I R_L = 4 \\times 6 = 24\\text{ V}$$',
  },
  {
    ...base(11, 'Current Electricity', 'Extending the Measuring Range of a Voltmeter with a Series Resistor', 'Easy'),
    prompt:
      'A voltmeter with internal resistance of $x\\ \\Omega$ can be used to measure upto $20\\text{ V}$. In order to increase its measuring range to $30\\text{ V}$, the required modification is to ___.',
    options: [
      'connect resistor of $\\dfrac{x}{2}\\ \\Omega$, in series with voltmeter.',
      'connect resistor of $\\dfrac{x}{2}\\ \\Omega$, in parallel to voltmeter.',
      'connect a resistor of $x\\ \\Omega$ in series with voltmeter.',
      'connect resistor of $2x\\ \\Omega$ in parallel to voltmeter.',
    ],
    correctIndex: 0,
    explanation:
      'Full-scale deflection current is $I_g = \\dfrac{20}{x}$. To extend the range to $30\\text{ V}$, add resistance $R$ in series:\n$$30 = I_g(x + R) = \\frac{20}{x}(x + R) \\implies 3x = 2x + 2R \\implies R = \\frac{x}{2}\\ \\Omega$$',
  },
  {
    ...base(12, 'Moving Charges and Magnetism', 'Magnetic Dipole Moment of a Flat Spiral Coil', 'Moderate'),
    prompt:
      'An insulated wire is wound so that it forms a flat coil with $N = 200$ turns. The radius of the innermost turn is $r_1 = 3\\text{ cm}$, and of the outermost turn $r_2 = 6\\text{ cm}$. If $20\\text{ mA}$ current flows in it then the magnetic moment will be $\\alpha \\times 10^{-2}\\text{ A}\\cdot\\text{m}^2$. The value of $\\alpha$ is ___.',
    options: ['$4.4$', '$2.64$', '$3.25$', '$1.2$'],
    correctIndex: 1,
    explanation:
      'Turns per unit radial width is $n = \\dfrac{N}{r_2 - r_1}$. Integrating $dM = I(\\pi r^2)(n\\,dr)$ from $r_1$ to $r_2$:\n$$M = \\frac{\\pi I N}{3(r_2 - r_1)}\\left(r_2^3 - r_1^3\\right) = \\frac{\\pi I N}{3}\\left(r_1^2 + r_1 r_2 + r_2^2\\right)$$\n\nSubstituting $I = 20 \\times 10^{-3}\\text{ A}$, $N = 200$, $r_1 = 0.03\\text{ m}$, $r_2 = 0.06\\text{ m}$:\n$$M = \\frac{\\pi (0.02)(200)}{3}(0.0009 + 0.0018 + 0.0036) = \\frac{4\\pi}{3}(0.0063) = 0.0084\\pi \\approx 2.64 \\times 10^{-2}\\text{ A}\\cdot\\text{m}^2$$\n\nHence $\\alpha = 2.64$.',
  },
  {
    ...base(13, 'Ray Optics', 'Length of Image of an Axial Rod in a Concave Mirror', 'Easy'),
    prompt:
      'A rod of length $10\\text{ cm}$ lies along the principle axis of a concave mirror of focal length $10\\text{ cm}$ as shown in figure. The length of the image is ___ $\\text{cm}$.',
    imageUrl: `${IMG}/q13.png`,
    options: ['$2.5$', '$5$', '$7.5$', '$7$'],
    correctIndex: 1,
    explanation:
      'Here $f = -10\\text{ cm}$. The near end $A$ is at $u_A = -20\\text{ cm}$ (centre of curvature $2f$), so its image forms at $v_A = -20\\text{ cm}$.\n\nThe far end $B$ is at $u_B = -30\\text{ cm}$. Using $\\dfrac{1}{v_B} + \\dfrac{1}{u_B} = \\dfrac{1}{f}$:\n$$\\frac{1}{v_B} = -\\frac{1}{10} + \\frac{1}{30} = -\\frac{2}{30} \\implies v_B = -15\\text{ cm}$$\n\nImage length $= |v_A - v_B| = |-20 - (-15)| = 5\\text{ cm}$.',
  },
  {
    ...base(14, 'Wave Optics', 'Reflected Electromagnetic Wave Expression at Brewster Angle', 'Moderate'),
    prompt:
      'An unpolarized light is incident on the plane interface of air-dielectric medium shown in figure. If the incident angle is equal to Brewster angle, identify the expression representing reflected wave.',
    imageUrl: `${IMG}/q14.png`,
    options: [
      '$(E_x\\hat{i} + E_y\\hat{j})\\sin(kx - kz - \\omega t)$',
      '$(E_x\\hat{i} + E_z\\hat{k})\\sin(kx + ky - \\omega t)$',
      '$(E_y\\hat{j} + E_z\\hat{k})\\sin(ky + kz - \\omega t)$',
      '$(E_x\\hat{i} + E_y\\hat{j} + E_z\\hat{k})\\sin(kx + ky - kz - \\omega t)$',
    ],
    correctIndex: 0,
    explanation:
      'The incident ray lies in the $xz$-plane travelling in the $+x$ and $+z$ directions toward the medium. Upon reflection back into air, the wave travels in the $+x$ and $-z$ directions, so its phase must have the form $kx - kz - \\omega t$.\n\nOnly Option (A) has the correct propagation phase $(kx - kz - \\omega t)$, and transversality ($\\vec{k}_r \\cdot \\vec{E} = 0$) enforces $E_x = 0$, leaving pure $y$-polarization perpendicular to the plane of incidence as required at Brewster\'s angle.',
  },
  {
    ...base(15, 'Wave Optics', 'Objective Diameter of a Telescope from Rayleigh Resolution Limit', 'Easy'),
    prompt:
      'A telescope with objective diameter $R$ is used to observe a distant star emitting light of wavelength $500\\text{ nm}$, at a resolution of $5 \\times 10^{-7}\\text{ radian}$. The value of $R$ is ___ $\\text{cm}$.',
    options: ['$61$', '$122$', '$244$', '$305$'],
    correctIndex: 1,
    explanation:
      'Using Rayleigh\'s criterion $\\Delta\\theta = \\dfrac{1.22\\lambda}{R}$:\n$$R = \\frac{1.22\\lambda}{\\Delta\\theta} = \\frac{1.22 \\times 500 \\times 10^{-9}}{5 \\times 10^{-7}} = 1.22\\text{ m} = 122\\text{ cm}$$',
  },
  {
    ...base(16, 'Wave Optics', 'Linear Separation Between First and Third Minima in Single-Slit Diffraction', 'Easy'),
    prompt:
      'A slit of width $a$ is illuminated by light of wavelength $\\lambda$. The linear separation between $1^{\\text{st}}$ and $3^{\\text{rd}}$ minima in the diffraction pattern produced on a screen placed at a distance $D$ from the slit system is ___.',
    options: [
      '$\\dfrac{D\\lambda}{a}$',
      '$1.5\\dfrac{D\\lambda}{a}$',
      '$2\\dfrac{D\\lambda}{a}$',
      '$3\\dfrac{D\\lambda}{a}$',
    ],
    correctIndex: 2,
    explanation:
      'The $n^{\\text{th}}$ minimum in single-slit diffraction is located at $y_n = \\dfrac{nD\\lambda}{a}$.\n\nSeparation between the $1^{\\text{st}}$ and $3^{\\text{rd}}$ minima on the same side:\n$$\\Delta y = y_3 - y_1 = \\frac{3D\\lambda}{a} - \\frac{D\\lambda}{a} = 2\\frac{D\\lambda}{a}$$',
  },
  {
    ...base(17, 'Dual Nature of Radiation and Matter', 'Comparing Maximum Kinetic Energy from Stopping Potential Graphs', 'Easy'),
    prompt:
      'The graph shows variation of stopping potential $V_o$ with the frequency $\\nu$ of the incident radiation for three photosensitive metals $X_1$, $X_2$ and $X_3$. Which metal will give out electrons with greater kinetic energy, for the same wavelength of incident radiation?',
    imageUrl: `${IMG}/q17.png`,
    options: [
      '$X_1$',
      '$X_2$',
      '$X_3$',
      'All the metals will give out photo electrons with same kinetic energies.',
    ],
    correctIndex: 0,
    explanation:
      'From $K_{\\max} = \\dfrac{hc}{\\lambda} - h\\nu_0$, for the same wavelength $\\lambda$, the metal with the lowest threshold frequency $\\nu_0$ (smallest horizontal intercept) has the smallest work function and emits electrons with the greatest kinetic energy. From the graph, $\\nu_0(X_1) < \\nu_0(X_2) < \\nu_0(X_3)$, so **$X_1$** gives the highest kinetic energy.',
  },
  {
    ...base(18, 'Nuclei', 'Mass-Energy Change in a Nuclear Fusion Reaction from Binding Energy per Nucleon', 'Easy'),
    prompt:
      'Two nuclei of mass number $3$ combine with another nucleus of mass number $4$ to yield a nucleus of mass number $10$. If the binding energy per nucleon for the mass numbers $3$, $4$ and $10$ are $5.6\\text{ MeV}$, $7.4\\text{ MeV}$ and $6.1\\text{ MeV}$, respectively, then in the process, $\\Delta Mc^2 =$ ___ $\\text{MeV}$.',
    options: ['$6.9$', '$7.9$', '$2.2$', '$4.3$'],
    correctIndex: 2,
    explanation:
      'Total binding energy of reactants:\n$$BE_{\\text{reactants}} = 2(3 \\times 5.6) + (4 \\times 7.4) = 33.6 + 29.6 = 63.2\\text{ MeV}$$\n\nTotal binding energy of product:\n$$BE_{\\text{product}} = 10 \\times 6.1 = 61.0\\text{ MeV}$$\n\nChange in mass-energy:\n$$\\Delta Mc^2 = |63.2 - 61.0| = 2.2\\text{ MeV}$$',
  },
  {
    ...base(19, 'Semiconductors', 'Bitwise Output of a NOT-NAND Logic Gate Circuit for 4-Bit Inputs', 'Easy'),
    prompt:
      'Two 4 bits binary numbers, $A = 1101$ and $B = 1010$ are given in the inputs of a logic circuit shown in figure below. The output ($Y$) will be:',
    imageUrl: `${IMG}/q19.png`,
    options: ['$Y = 1101$', '$Y = 0010$', '$Y = 0111$', '$Y = 1000$'],
    correctIndex: 0,
    explanation:
      'Input $A$ passes through a NOT gate giving $\\overline{A}$, which enters a NAND gate with $B$:\n$$Y = \\overline{\\overline{A} \\cdot B} = A + \\overline{B}$$\n\nBitwise evaluation for $A = 1101$ and $B = 1010$ ($\\overline{B} = 0101$):\n$$Y = 1101 \\text{ OR } 0101 = 1101$$',
  },
  {
    ...base(20, 'Units and Measurements', 'Least Count of a Screw Gauge from Multi-Rotation Pitch', 'Easy'),
    prompt:
      'In a screw gauge when the circular scale is given five complete rotations it moves linearly by $2.5\\text{ mm}$. If the circular scale has $100$ divisions, the least count of screw gauge is ___ $\\text{mm}$.',
    options: ['$1 \\times 10^{-2}$', '$1 \\times 10^{-3}$', '$5 \\times 10^{-2}$', '$5 \\times 10^{-3}$'],
    correctIndex: 3,
    explanation:
      'Pitch $= \\dfrac{2.5\\text{ mm}}{5} = 0.5\\text{ mm}$.\n\nLeast count:\n$$\\text{LC} = \\frac{\\text{Pitch}}{\\text{Number of circular divisions}} = \\frac{0.5}{100} = 0.005\\text{ mm} = 5 \\times 10^{-3}\\text{ mm}$$',
  },
  {
    ...base(21, 'Work, Energy and Power', 'Instantaneous Power Delivered by a Time-Dependent Force', 'Easy', 'numerical'),
    prompt:
      'A body of mass $2\\text{ kg}$ begins to move under the influence of time dependent force $\\vec{F} = (2t\\hat{i} + 6t^2\\hat{j})\\text{ N}$, where $\\hat{i}$ and $\\hat{j}$ are unit vectors along $x$ and $y$-axis respectively. The power produced by the force at $t = 2\\text{ s}$ is ___ $\\text{W}$.',
    numericalAnswer: '200',
    explanation:
      'Acceleration: $\\vec{a} = \\dfrac{\\vec{F}}{m} = t\\hat{i} + 3t^2\\hat{j}\\text{ m/s}^2$.\nStarting from rest:\n$$\\vec{v}(t) = \\int_0^t \\vec{a}\\,dt = \\frac{t^2}{2}\\hat{i} + t^3\\hat{j}\\text{ m/s}$$\n\nAt $t = 2\\text{ s}$, $\\vec{F} = 4\\hat{i} + 24\\hat{j}\\text{ N}$ and $\\vec{v} = 2\\hat{i} + 8\\hat{j}\\text{ m/s}$, so:\n$$P = \\vec{F} \\cdot \\vec{v} = (4)(2) + (24)(8) = 8 + 192 = 200\\text{ W}$$',
  },
  {
    ...base(22, 'Work, Energy and Power', 'Work Done by Two Simultaneous Forces Along a Given Direction', 'Easy', 'numerical'),
    prompt:
      'A $1\\text{ kg}$ block subjected to two simultaneous forces $(2\\hat{i} + 3\\hat{j} + 4\\hat{k})\\text{ N}$ and $(3\\hat{i} - \\hat{j} - 2\\hat{k})\\text{ N}$ is moved a distance of $25\\text{ m}$ along $(3\\hat{i} - 4\\hat{j})$ direction. The work done in this process is ___ $\\text{J}$.',
    numericalAnswer: '35',
    explanation:
      'Net force: $\\vec{F} = (2 + 3)\\hat{i} + (3 - 1)\\hat{j} + (4 - 2)\\hat{k} = 5\\hat{i} + 2\\hat{j} + 2\\hat{k}\\text{ N}$.\nDisplacement vector:\n$$\\vec{s} = 25\\left(\\frac{3\\hat{i} - 4\\hat{j}}{\\sqrt{3^2 + (-4)^2}}\\right) = 15\\hat{i} - 20\\hat{j}\\text{ m}$$\n\nWork done:\n$$W = \\vec{F} \\cdot \\vec{s} = (5)(15) + (2)(-20) + (2)(0) = 75 - 40 = 35\\text{ J}$$',
  },
  {
    ...base(23, 'Mechanical Properties of Fluids', 'Work Required to Expand a Soap Bubble', 'Easy', 'numerical'),
    prompt:
      'The surface tension of a soap solution is $3.5 \\times 10^{-2}\\text{ N/m}$. The work required to increase the radius of a soap bubble from $1\\text{ cm}$ to $2\\text{ cm}$ is $\\alpha \\times 10^{-6}\\text{ J}$. The value of $\\alpha$ is ___. ($\\pi = 22/7$)',
    numericalAnswer: '264',
    explanation:
      'A soap bubble has two free surfaces, so:\n$$W = T \\cdot 2 \\cdot 4\\pi(r_2^2 - r_1^2) = 3.5 \\times 10^{-2} \\times 8 \\times \\frac{22}{7} \\times (4 - 1) \\times 10^{-4} = 264 \\times 10^{-6}\\text{ J}$$\n\nHence $\\alpha = 264$.',
  },
  {
    ...base(24, 'Oscillations', 'Time Period of Simple Harmonic Motion from Velocity-Displacement Equation', 'Easy', 'numerical'),
    prompt:
      'The velocity of a particle executing simple harmonic motion along $x$-axis is described as $v^2 = 50 - x^2$, where $x$ represents displacement. If the time period of motion is $\\dfrac{x}{7}\\text{ s}$, the value of $x$ is ___.',
    numericalAnswer: '44',
    explanation:
      'Comparing $v^2 = 50 - x^2$ with the SHM relation $v^2 = \\omega^2(A^2 - x^2)$ gives $\\omega^2 = 1 \\implies \\omega = 1\\text{ rad/s}$.\n\nTime period:\n$$T = \\frac{2\\pi}{\\omega} = 2 \\times \\frac{22}{7} = \\frac{44}{7}\\text{ s}$$\n\nComparing with $\\dfrac{x}{7}\\text{ s}$ gives $x = 44$.',
  },
  {
    ...base(25, 'Alternating Current', 'Net Reactance of a Series LCR Circuit from Power Factor', 'Easy', 'numerical'),
    prompt:
      'An inductor of $10\\text{ mH}$, capacitor of $0.1\\ \\mu\\text{F}$ and a resistor of $100\\ \\Omega$ are connected in series across an a.c power supply $220\\text{ V},\\ 70\\text{ Hz}$. The power factor of the given circuit is $0.5$. The difference in the inductive reactance and capacitance reactance is $\\sqrt{3}\\alpha\\ \\Omega$. The value of $\\alpha$ is ___.',
    numericalAnswer: '100',
    explanation:
      'From power factor $\\cos\\phi = \\dfrac{R}{Z} = 0.5$ with $R = 100\\ \\Omega$, we get $Z = 200\\ \\Omega$.\n\nSince $Z^2 = R^2 + (X_L - X_C)^2$:\n$$|X_L - X_C| = \\sqrt{200^2 - 100^2} = \\sqrt{30000} = 100\\sqrt{3}\\ \\Omega \\implies \\alpha = 100$$',
  },
];
