import type { Question } from '../types/exam';

export const JEE_2026_02APR_S1_TEST_ID = 'pyq-jee-main-2026-02apr-s1';

const IMG = '/assets/jee-main-2026-02apr-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-02a1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_02APR_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (02 Apr Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_02APR_S1_PHYSICS: Question[] = [
  {
    ...base(1, 'Kinematics', 'Acceleration from a Spatial Velocity Vector Field', 'Moderate'),
    prompt:
      'The velocity of a particle is given as $\\vec{v} = -x\\hat{i} + 2y\\hat{j} - z\\hat{k}\\text{ m/s}$. The magnitude of acceleration at point $(1, 2, 4)$ is ___ $\\text{m/s}^2$.',
    options: ['$\\sqrt{6}$', '$9$', '$\\sqrt{33}$', '$0$'],
    correctIndex: 1,
    explanation:
      'Using $a_x = v_x\\dfrac{\\partial v_x}{\\partial x}$, $a_y = v_y\\dfrac{\\partial v_y}{\\partial y}$, and $a_z = v_z\\dfrac{\\partial v_z}{\\partial z}$:\n- $a_x = (-x)(-1) = x$\n- $a_y = (2y)(2) = 4y$\n- $a_z = (-z)(-1) = z$\n\nAt $(1, 2, 4)$, $\\vec{a} = \\hat{i} + 8\\hat{j} + 4\\hat{k}\\text{ m/s}^2$, so:\n$$|\\vec{a}| = \\sqrt{1^2 + 8^2 + 4^2} = \\sqrt{81} = 9\\text{ m/s}^2$$',
  },
  {
    ...base(2, 'Rotational Motion', 'Linear Momentum, Force, Angular Momentum, and Torque from Position Vector', 'Easy'),
    prompt:
      'The position of an object having mass $0.1\\text{ kg}$ as a function of time $t$ is given as $\\vec{r} = \\left(10t^2\\hat{i} + 5t^3\\hat{j}\\right)\\text{ m}$. At $t = 1\\text{ s}$, which of the following statements are correct?\nA. The linear momentum $\\vec{p} = (2\\hat{i} + 1.5\\hat{j})\\text{ kg}\\cdot\\text{m/s}$.\nB. The force acting on the object $\\vec{F} = (2\\hat{i} + 3\\hat{j})\\text{ N}$.\nC. The angular momentum of the object about its origin $\\vec{L} = 15\\hat{k}\\text{ J}\\cdot\\text{s}$.\nD. The torque acting on the object about its origin $\\vec{\\tau} = 20\\hat{k}\\text{ N}\\cdot\\text{m}$.\nChoose the correct answer from the options given below:',
    options: ['A, B and C only', 'B, C and D only', 'A, C and D only', 'A, B and D only'],
    correctIndex: 3,
    explanation:
      'At $t = 1\\text{ s}$:\n- $\\vec{r} = 10\\hat{i} + 5\\hat{j}\\text{ m}$\n- $\\vec{v} = \\dfrac{d\\vec{r}}{dt} = 20t\\hat{i} + 15t^2\\hat{j} = 20\\hat{i} + 15\\hat{j}\\text{ m/s}$\n- $\\vec{a} = \\dfrac{d\\vec{v}}{dt} = 20\\hat{i} + 30t\\hat{j} = 20\\hat{i} + 30\\hat{j}\\text{ m/s}^2$\n\nChecking each statement ($m = 0.1\\text{ kg}$):\n- **A:** $\\vec{p} = m\\vec{v} = 2\\hat{i} + 1.5\\hat{j}\\text{ kg}\\cdot\\text{m/s}$ (**Correct**).\n- **B:** $\\vec{F} = m\\vec{a} = 2\\hat{i} + 3\\hat{j}\\text{ N}$ (**Correct**).\n- **C:** $\\vec{L} = \\vec{r} \\times \\vec{p} = (10 \\times 1.5 - 5 \\times 2)\\hat{k} = 5\\hat{k}\\text{ J}\\cdot\\text{s} \\ne 15\\hat{k}$ (**Incorrect**).\n- **D:** $\\vec{\\tau} = \\vec{r} \\times \\vec{F} = (10 \\times 3 - 5 \\times 2)\\hat{k} = 20\\hat{k}\\text{ N}\\cdot\\text{m}$ (**Correct**).',
  },
  {
    ...base(3, 'Rotational Motion', 'Angular Acceleration from Angular Displacement Function', 'Easy'),
    prompt:
      'A particle is rotating in a circular path and at any instant its motion can be described as $\\theta = \\dfrac{5t^4}{40} - \\dfrac{t^3}{3}$. The angular acceleration of the particle after $10\\text{ seconds}$ is ___ $\\text{rad/s}^2$.',
    options: ['$150$', '$120$', '$130$', '$170$'],
    correctIndex: 2,
    explanation:
      'Simplifying $\\theta(t) = \\dfrac{t^4}{8} - \\dfrac{t^3}{3}$:\n$$\\omega = \\frac{d\\theta}{dt} = \\frac{t^3}{2} - t^2$$\n$$\\alpha = \\frac{d\\omega}{dt} = \\frac{3t^2}{2} - 2t$$\n\nAt $t = 10\\text{ s}$:\n$$\\alpha = \\frac{3(100)}{2} - 2(10) = 150 - 20 = 130\\text{ rad/s}^2$$',
  },
  {
    ...base(4, 'Gravitation', 'Kepler Third Law for Different Central Star Masses', 'Easy'),
    prompt:
      'A planet ($P_1$) is moving around a star of mass $2M$ in an orbit of radius $R$. Another planet ($P_2$) is moving around another star of mass $4M$ in an orbit of radius $2R$. The ratio of time periods of revolution of $P_2$ and $P_1$ is ___.',
    options: ['$\\dfrac{1}{2}$', '$2$', '$4$', '$\\dfrac{1}{4}$'],
    correctIndex: 1,
    explanation:
      'Using $T = 2\\pi\\sqrt{\\dfrac{r^3}{GM_{\\text{star}}}}$:\n$$\\frac{T_2}{T_1} = \\sqrt{\\left(\\frac{r_2}{r_1}\\right)^3 \\cdot \\frac{M_1}{M_2}} = \\sqrt{2^3 \\cdot \\frac{2M}{4M}} = \\sqrt{8 \\cdot \\frac{1}{2}} = \\sqrt{4} = 2$$',
  },
  {
    ...base(5, 'Units and Measurements', 'Absolute Error in Measuring Young Modulus of a Wire', 'Moderate'),
    prompt:
      'The diameter of a wire measured by a screw gauge of least count $0.001\\text{ cm}$ is $0.08\\text{ cm}$. The length measured by a scale of least count $0.1\\text{ cm}$ is $150\\text{ cm}$. When a weight of $100\\text{ N}$ is applied to the wire, the extension in length is $0.5\\text{ cm}$, measured by a micrometer of least count $0.001\\text{ cm}$. The error in the measured Young\'s modulus is $\\alpha \\times 10^9\\text{ N/m}^2$. The value of $\\alpha$ is ___.\n(Ignore the contribution of the load to Young\'s modulus error calculation)',
    options: ['$1.3$', '$1.65$', '$0.13$', '$0.25$'],
    correctIndex: 1,
    explanation:
      'Young\'s modulus is $Y = \\dfrac{4FL}{\\pi d^2 \\Delta L}$:\n$$Y = \\frac{4 \\times 100 \\times 1.5}{\\pi (0.08 \\times 10^{-2})^2 (0.5 \\times 10^{-2})} = \\frac{15}{8\\pi} \\times 10^{11}\\text{ N/m}^2$$\n\nThe maximum fractional error is:\n$$\\frac{\\Delta Y}{Y} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta d}{d} + \\frac{\\Delta(\\Delta L)}{\\Delta L} = \\frac{0.1}{150} + 2\\left(\\frac{0.001}{0.08}\\right) + \\frac{0.001}{0.5} = \\frac{1}{1500} + \\frac{1}{40} + \\frac{1}{500} = \\frac{83}{3000}$$\n\nThus:\n$$\\Delta Y = \\frac{15}{8\\pi} \\times 10^{11} \\times \\frac{83}{3000} = \\frac{83}{16\\pi} \\times 10^9 \\approx 1.65 \\times 10^9\\text{ N/m}^2 \\implies \\alpha = 1.65$$',
  },
  {
    ...base(6, 'Mechanical Properties of Fluids', 'Change in Surface Energy on Splitting a Liquid Drop', 'Easy'),
    prompt:
      'A liquid drop of diameter $2\\text{ mm}$ breaks into $512$ droplets. The change in surface energy is $\\alpha \\times 10^{-6}\\text{ J}$. The value of $\\alpha$ is ___. (Take surface tension of liquid $= 0.08\\text{ N/m}$)',
    options: ['$10$', '$7$', '$8$', '$11$'],
    correctIndex: 1,
    explanation:
      'Here $R = 1\\text{ mm} = 10^{-3}\\text{ m}$ and $N = 512 = 8^3$, so $r = R/8$.\n\nChange in surface energy:\n$$\\Delta U = T\\left(N \\cdot 4\\pi r^2 - 4\\pi R^2\\right) = 4\\pi R^2 T\\left(N^{1/3} - 1\\right)$$\n$$\\Delta U = 4 \\times \\frac{22}{7} \\times (10^{-3})^2 \\times 0.08 \\times (8 - 1) = 4 \\times 22 \\times 0.08 \\times 10^{-6} = 7.04 \\times 10^{-6}\\text{ J} \\approx 7 \\times 10^{-6}\\text{ J}$$',
  },
  {
    ...base(7, 'Thermodynamics', 'Ratio of Heat, Internal Energy, and Work in an Isobaric Process', 'Easy'),
    prompt:
      'Heat is supplied to a diatomic gas at constant pressure. Then the ratio of $\\Delta Q : \\Delta U : \\Delta W$ is ___.',
    options: ['$2 : 3 : 5$', '$5 : 3 : 2$', '$2 : 5 : 7$', '$7 : 5 : 2$'],
    correctIndex: 3,
    explanation:
      'For a diatomic gas ($f = 5$), $C_V = \\dfrac{5}{2}R$ and $C_P = \\dfrac{7}{2}R$. At constant pressure:\n- $\\Delta Q = nC_P\\Delta T = \\dfrac{7}{2}nR\\Delta T$\n- $\\Delta U = nC_V\\Delta T = \\dfrac{5}{2}nR\\Delta T$\n- $\\Delta W = nR\\Delta T = \\dfrac{2}{2}nR\\Delta T$\n\nTherefore, $\\Delta Q : \\Delta U : \\Delta W = 7 : 5 : 2$.',
  },
  {
    ...base(8, 'Waves', 'Wave Speed from a Plane Progressive Wave Equation', 'Easy'),
    prompt:
      'The equation of a plane progressive wave is given by $y = 5\\cos\\pi\\!\\left(200t - \\dfrac{x}{150}\\right)$ where $x$ and $y$ are in $\\text{cm}$ and $t$ is in second. The velocity of the wave is ___ $\\text{m/s}$.',
    options: ['$120$', '$150$', '$200$', '$300$'],
    correctIndex: 3,
    explanation:
      'Rewriting as $y = 5\\cos\\!\\left(200\\pi t - \\dfrac{\\pi}{150}x\\right)$, we identify $\\omega = 200\\pi\\text{ rad/s}$ and $k = \\dfrac{\\pi}{150}\\text{ cm}^{-1}$.\n\nWave speed:\n$$v = \\frac{\\omega}{k} = \\frac{200\\pi}{\\pi / 150} = 30000\\text{ cm/s} = 300\\text{ m/s}$$',
  },
  {
    ...base(9, 'Electrostatics', 'Resultant Electric Field of Two Perpendicular Short Dipoles', 'Easy'),
    prompt:
      'Two short electric dipoles $A$ and $B$ having dipole moments $p_1$ and $p_2$ respectively are placed with their axes mutually perpendicular as shown in the figure. The resultant electric field at a point $x$ is making an angle of $60^\\circ$ with the line joining points $O$ and $x$. The ratio of the dipole moments $p_2 / p_1$ is ___.',
    imageUrl: `${IMG}/q09.png`,
    options: ['$\\dfrac{\\sqrt{3}}{2}$', '$2\\sqrt{3}$', '$\\dfrac{1}{\\sqrt{3}}$', '$\\sqrt{3}$'],
    correctIndex: 1,
    explanation:
      'Point $x$ lies on the axial line of dipole $A$ and the equatorial line of dipole $B$:\n$$E_A = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p_1}{r^3} \\quad (\\text{along } Ox), \\qquad E_B = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p_2}{r^3} \\quad (\\perp Ox)$$\n\nSince the resultant field makes $60^\\circ$ with $Ox$:\n$$\\tan 60^\\circ = \\frac{E_B}{E_A} = \\frac{p_2}{2p_1} \\implies \\frac{p_2}{p_1} = 2\\sqrt{3}$$',
  },
  {
    ...base(10, 'Electrostatics', 'Surface Electric Fields of Two Connected Conducting Spheres', 'Easy'),
    prompt:
      'Two charged conducting spheres $S_1$ and $S_2$ of radii $8\\text{ cm}$ and $18\\text{ cm}$ are connected to each other by a wire. After equilibrium is established, the ratio of electric fields on $S_1$ and $S_2$ spheres are $E_{S_1}$ and $E_{S_2}$ respectively. The value of $\\dfrac{E_{S_1}}{E_{S_2}}$ is ___.',
    options: ['$\\dfrac{3}{2}$', '$\\dfrac{2}{3}$', '$\\dfrac{4}{9}$', '$\\dfrac{9}{4}$'],
    correctIndex: 3,
    explanation:
      'At electrostatic equilibrium, both spheres share the same potential $V_1 = V_2 = V$. Since the surface electric field is $E = \\dfrac{V}{R}$:\n$$\\frac{E_{S_1}}{E_{S_2}} = \\frac{R_2}{R_1} = \\frac{18}{8} = \\frac{9}{4}$$',
  },
  {
    ...base(11, 'Capacitors', 'Percentage Increase in Capacitance with Half-Filled Series Dielectric', 'Easy'),
    prompt:
      'A parallel plate air capacitor has a capacitance $C$. When it is half filled as shown in figure with a dielectric constant $K = 5$, the percentage increase in the capacitance is ___.',
    imageUrl: `${IMG}/q11.png`,
    options: ['$33.34$', '$66.67$', '$200$', '$400$'],
    correctIndex: 1,
    explanation:
      'The half-filled capacitor acts as two capacitors of thickness $d/2$ in series: $C_1 = 2KC = 10C$ and $C_2 = 2C$.\n$$C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2} = \\frac{2K}{K + 1}C = \\frac{10}{6}C = \\frac{5}{3}C$$\n\nPercentage increase:\n$$\\frac{C_{\\text{eq}} - C}{C} \\times 100\\% = \\frac{2}{3} \\times 100\\% \\approx 66.67\\%$$',
  },
  {
    ...base(12, 'Units and Measurements', 'Dimensional Formula of Electric Field Energy Density', 'Easy'),
    prompt:
      'The dimensional formula of $\\dfrac{1}{2}\\varepsilon_0 E^2$ ($\\varepsilon_0 =$ permittivity of vacuum and $E =$ electric field) is $M^a L^b T^c$. The value of $2a - b + c =$ ___.',
    options: ['$0$', '$1$', '$-1$', '$2$'],
    correctIndex: 1,
    explanation:
      'The quantity $\\dfrac{1}{2}\\varepsilon_0 E^2$ is the electrostatic energy density (energy per unit volume):\n$$\\left[\\frac{\\text{Energy}}{\\text{Volume}}\\right] = \\frac{[M L^2 T^{-2}]}{[L^3]} = [M^1 L^{-1} T^{-2}]$$\n\nHence $a = 1$, $b = -1$, $c = -2$, and:\n$$2a - b + c = 2(1) - (-1) + (-2) = 1$$',
  },
  {
    ...base(13, 'Moving Charges and Magnetism', 'Ratio of Magnetic Fields of Two Bent Current-Carrying Wire Configurations', 'Moderate'),
    prompt:
      'Two identical long current carrying wires are bent into the shapes shown in the following figures. If the magnitude of magnetic fields at the centres $P$ and $Q$ of a semicircular arc are $B_1$ and $B_2$ respectively, then the ratio $\\dfrac{B_1}{B_2}$ is ___.',
    imageUrl: `${IMG}/q13.png`,
    options: [
      '$\\dfrac{2 + \\pi}{1 + \\pi}$',
      '$\\dfrac{1 + \\pi}{1 - \\pi}$',
      '$\\dfrac{2 + \\pi}{1 - \\pi}$',
      '$\\dfrac{1 + \\pi}{2 - \\pi}$',
    ],
    correctIndex: 0,
    explanation:
      '- **Figure (I) at $P$:** Two semi-infinite straight segments each contribute $\\dfrac{\\mu_0 I}{4\\pi r}$ into the plane, and the semicircular arc contributes $\\dfrac{\\mu_0 I}{4r} = \\dfrac{\\pi \\mu_0 I}{4\\pi r}$ into the plane:\n$$B_1 = \\frac{\\mu_0 I}{4\\pi r}(2 + \\pi)$$\n- **Figure (II) at $Q$:** One horizontal semi-infinite wire contributes $\\dfrac{\\mu_0 I}{4\\pi r}$ into the plane, the semicircular arc contributes $\\dfrac{\\pi \\mu_0 I}{4\\pi r}$ into the plane, and the vertical semi-infinite wire passes along the line through $Q$ (contributing $0$):\n$$B_2 = \\frac{\\mu_0 I}{4\\pi r}(1 + \\pi)$$\n\nTherefore, $\\dfrac{B_1}{B_2} = \\dfrac{2 + \\pi}{1 + \\pi}$.',
  },
  {
    ...base(14, 'Electromagnetic Induction', 'Scaling of Power Dissipated in a Coil in a Time-Varying Magnetic Field', 'Moderate'),
    prompt:
      'When a coil is placed in a time dependent magnetic field the power dissipated in it is $P$. The number of turns, area of the coil and radius of the coil wire are $N$, $A$ and $r$ respectively. For a second coil, number of turns, area of the coil and radius of the coil wire are $2N$, $2A$ and $3r$ respectively. When the first coil is replaced with the second coil the power dissipated in it is $\\sqrt{2}\\alpha P$. The value of $\\alpha$ is ___.',
    options: ['$36$', '$128\\sqrt{2}$', '$16$', '$64$'],
    correctIndex: 0,
    explanation:
      'The induced emf is $\\mathcal{E} = NA\\dfrac{dB}{dt} \\propto NA$.\nFor a circular coil of area $A = \\pi R_c^2$, wire length is $l = N(2\\pi R_c) \\propto N\\sqrt{A}$, and cross-sectional area of the wire is $\\pi r^2$, so resistance $R = \\rho\\dfrac{l}{\\pi r^2} \\propto \\dfrac{N\\sqrt{A}}{r^2}$.\n\nHence the dissipated power scales as:\n$$P = \\frac{\\mathcal{E}^2}{R} \\propto \\frac{N^2 A^2}{N\\sqrt{A}/r^2} = N A^{3/2} r^2$$\n\nFor the second coil ($2N, 2A, 3r$):\n$$\\frac{P\'}{P} = (2)(2)^{3/2}(3)^2 = 2 \\times 2\\sqrt{2} \\times 9 = 36\\sqrt{2} \\implies \\alpha = 36$$',
  },
  {
    ...base(15, 'Electromagnetic Waves', 'Ratio of Maximum Electric and Magnetic Forces on a Moving Electron', 'Easy'),
    prompt:
      'An electromagnetic wave travelling in $x$-direction is described by field equation $E_y = 300\\sin\\omega\\!\\left(t - \\dfrac{x}{c}\\right)$. If the electron is restricted to move in $y$-direction only with speed of $1.5 \\times 10^6\\text{ m/s}$, then the ratio of maximum electric and magnetic forces acting on the electron is ___.',
    options: ['$200$', '$150$', '$400$', '$300$'],
    correctIndex: 0,
    explanation:
      'For an EM wave travelling along $+\\hat{x}$ with $\\vec{E}$ along $\\hat{y}$, $\\vec{B}$ is along $\\hat{z}$ and $E_0 / B_0 = c$. Since $\\vec{v} \\parallel \\hat{y} \\perp \\vec{B}$:\n- $F_{e,\\max} = eE_0$\n- $F_{m,\\max} = evB_0$\n\nTherefore:\n$$\\frac{F_{e,\\max}}{F_{m,\\max}} = \\frac{E_0}{vB_0} = \\frac{c}{v} = \\frac{3 \\times 10^8}{1.5 \\times 10^6} = 200$$',
  },
  {
    ...base(16, 'Ray Optics', 'Image Height Formed by Refraction at a Single Spherical Surface', 'Moderate'),
    prompt:
      'Refer to the figure given below. $\\mu_1$ and $\\mu_2$ are refractive indices of air and lens material ($\\mu_1 = 1$, $\\mu_2 = 1.5$). The height of the image will be ___ $\\text{cm}$.',
    imageUrl: `${IMG}/q16.png`,
    options: ['$1$', '$0.5$', '$1.2$', '$0.25$'],
    correctIndex: 0,
    explanation:
      'Taking pole $P$ as origin and incident light direction as positive: $u = -40\\text{ cm}$, $R = -20\\text{ cm}$, $h_o = 2\\text{ cm}$, $\\mu_1 = 1$, $\\mu_2 = 1.5$.\n\nUsing the spherical refraction formula:\n$$\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R} \\implies \\frac{1.5}{v} - \\frac{1}{-40} = \\frac{1.5 - 1}{-20} = -\\frac{1}{40}$$\n$$\\frac{1.5}{v} = -\\frac{2}{40} = -\\frac{1}{20} \\implies v = -30\\text{ cm}$$\n\nTransverse magnification:\n$$m = \\frac{\\mu_1 v}{\\mu_2 u} = \\frac{1 \\times (-30)}{1.5 \\times (-40)} = 0.5 \\implies h_i = m h_o = 0.5 \\times 2 = 1\\text{ cm}$$',
  },
  {
    ...base(17, 'Ray Optics', 'Ratio of Angle of Incidence to Minimum Deviation in a Thin Prism', 'Easy'),
    prompt:
      'For a thin symmetric prism made of glass (refractive index $1.5$), the ratio of incident angle and minimum deviation will be ___.',
    options: ['$3 : 4$', '$3 : 2$', '$2 : 1$', '$1 : 2$'],
    correctIndex: 1,
    explanation:
      'For a thin prism at minimum deviation, $\\delta_m = (\\mu - 1)A$ and $r = A/2$, so by Snell\'s law for small angles $i = \\mu r = \\dfrac{\\mu A}{2}$.\n\nRatio:\n$$\\frac{i}{\\delta_m} = \\frac{\\mu A / 2}{(\\mu - 1)A} = \\frac{\\mu}{2(\\mu - 1)} = \\frac{1.5}{2(0.5)} = \\frac{3}{2}$$',
  },
  {
    ...base(18, 'Dual Nature of Radiation and Matter', 'Threshold Wavelength from Two Stopping Potentials', 'Easy'),
    prompt:
      'For a certain metal, when monochromatic light of wavelength $\\lambda$ is incident, the stopping potential for photoelectrons is $3V_0$. When the same metal is illuminated by light of wavelength $2\\lambda$, then the stopping potential becomes $V_0$. The threshold wavelength for photoelectric emission for the given metal is $\\alpha\\lambda$. The value of $\\alpha$ is ___.',
    options: ['$1$', '$4$', '$2$', '$3$'],
    correctIndex: 1,
    explanation:
      'From Einstein\'s photoelectric equation:\n$$3eV_0 = \\frac{hc}{\\lambda} - \\phi, \\qquad eV_0 = \\frac{hc}{2\\lambda} - \\phi$$\n\nEliminating $eV_0$:\n$$\\frac{hc}{\\lambda} - \\phi = 3\\left(\\frac{hc}{2\\lambda} - \\phi\\right) \\implies 2\\phi = \\frac{hc}{2\\lambda} \\implies \\phi = \\frac{hc}{4\\lambda}$$\n\nSince $\\phi = \\dfrac{hc}{\\lambda_0}$, we get $\\lambda_0 = 4\\lambda \\implies \\alpha = 4$.',
  },
  {
    ...base(19, 'Atoms', 'Energy of an Electron in a Hydrogen Atom from Bohr Angular Momentum', 'Easy'),
    prompt:
      'Angular momentum of an electron in a hydrogen atom is $\\dfrac{3h}{\\pi}$, then the energy of the electron is ___ $\\text{eV}$.',
    options: ['$-1.51$', '$-0.85$', '$-0.38$', '$-0.28$'],
    correctIndex: 2,
    explanation:
      'By Bohr\'s quantization condition, $L = \\dfrac{nh}{2\\pi} = \\dfrac{3h}{\\pi} \\implies n = 6$.\n\nEnergy in the $6^{\\text{th}}$ orbit:\n$$E_6 = -\\frac{13.6}{6^2} = -\\frac{13.6}{36} \\approx -0.38\\text{ eV}$$',
  },
  {
    ...base(20, 'Semiconductors', 'Dual-Polarity Zener Diode Clipper Circuit Identification', 'Moderate'),
    prompt:
      'For the given circuit (shown in part (A)) the time dependent input voltage $v_{\\text{in}}(t)$ and corresponding output $v_o(t)$ are shown in part (B) and part (C), respectively. Identify the components that are used in the circuit between points $X$ and $Y$.',
    imageUrl: `${IMG}/q20.png`,
    options: ['Option (A)', 'Option (B)', 'Option (C)', 'Option (D)'],
    optionImages: [`${IMG}/q20a.png`, `${IMG}/q20b.png`, `${IMG}/q20c.png`, `${IMG}/q20d.png`],
    correctIndex: 1,
    explanation:
      'The output is clipped symmetrically at $+5\\text{ V}$ and $-5\\text{ V}$.\n- The existing branch contains an ideal diode pointing upward (cathode at top) in series with a Zener diode ($V_Z = 5\\text{ V}$, cathode at bottom). During the negative half-cycle ($v_{\\text{in}} < -5\\text{ V}$), the ideal diode is forward-biased and the Zener breaks down in reverse bias, clamping $v_o$ at $-5\\text{ V}$.\n- To clip the positive half-cycle at $+5\\text{ V}$, the branch $XY$ must conduct only when $v_{\\text{in}} > +5\\text{ V}$, requiring an ideal diode oriented from $X$ toward $Y$ in series with a reverse-oriented Zener diode (cathode toward $X$, anode toward $Y$) of $V_Z = 5\\text{ V}$, matching **Option (B)**.',
  },
  {
    ...base(21, 'Mechanical Properties of Solids', 'Stress in a Hanging Heavy Wire Supporting an End Load', 'Easy', 'numerical'),
    prompt:
      'A uniform wire of length $l$ of weight $w$ is suspended from the roof with a weight of $W$ at the other end. The stress in the wire at $\\dfrac{l}{3}$ distance from the top is $\\left(\\dfrac{W}{A} + \\dfrac{2w}{\\gamma A}\\right)$, where $A$ is the cross sectional area of the wire. The value of $\\gamma$ is ___.',
    numericalAnswer: '3',
    explanation:
      'At distance $\\dfrac{l}{3}$ from the top, the length of wire hanging below is $\\dfrac{2l}{3}$, whose weight is $\\dfrac{2w}{3}$.\n\nTension at this cross-section is $T = W + \\dfrac{2w}{3}$, so:\n$$\\text{Stress} = \\frac{T}{A} = \\frac{W}{A} + \\frac{2w}{3A} \\implies \\gamma = 3$$',
  },
  {
    ...base(22, 'Mechanical Properties of Fluids', 'Archimedes Principle for a Floating Wooden Cube Loaded with a Coin', 'Easy', 'numerical'),
    prompt:
      'A tub is filled with water and a wooden cube $10\\text{ cm} \\times 10\\text{ cm} \\times 10\\text{ cm}$ is placed in the water. The wooden cube is found to float on the water with a part of it submerged in water. When a metal coin is placed on the wooden cube, the submerged part is increased by $3.87\\text{ cm}$. The mass of the metal coin is ___ gram.\n(Take water density as $1\\text{ g/cm}^3$ and density of wood as $0.4\\text{ g/cm}^3$)',
    numericalAnswer: '387',
    explanation:
      'The weight of the metal coin equals the extra buoyant force from the additional submerged depth $\\Delta x = 3.87\\text{ cm}$:\n$$m = \\rho_w A \\Delta x = (1\\text{ g/cm}^3)(10 \\times 10\\text{ cm}^2)(3.87\\text{ cm}) = 387\\text{ g}$$',
  },
  {
    ...base(23, 'Thermodynamics', 'Work Done in an Adiabatic Expansion of an Ideal Gas', 'Moderate', 'numerical'),
    prompt:
      'A vessel contains $0.15\\text{ m}^3$ of a gas at pressure $8\\text{ bar}$ and temperature $140^\\circ\\text{C}$ with $c_p = 3R$ and $c_v = 2R$. It is expanded adiabatically till pressure falls to $1\\text{ bar}$. The work done during this process is ___ $\\text{kJ}$. ($R$ is gas constant)',
    numericalAnswer: '120',
    explanation:
      'Here $\\gamma = \\dfrac{c_p}{c_v} = \\dfrac{3R}{2R} = 1.5$. Using $P_1 V_1^\\gamma = P_2 V_2^\\gamma$:\n$$V_2 = V_1\\left(\\frac{P_1}{P_2}\\right)^{1/\\gamma} = 0.15 \\times 8^{2/3} = 0.15 \\times 4 = 0.6\\text{ m}^3$$\n\nWork done in adiabatic expansion ($1\\text{ bar} = 10^5\\text{ Pa}$):\n$$W = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\frac{(8 \\times 10^5)(0.15) - (1 \\times 10^5)(0.6)}{1.5 - 1} = \\frac{0.6 \\times 10^5}{0.5} = 1.2 \\times 10^5\\text{ J} = 120\\text{ kJ}$$',
  },
  {
    ...base(24, 'Moving Charges and Magnetism', 'Magnetic Lorentz Force Magnitude on a Moving Charge', 'Easy', 'numerical'),
    prompt:
      'A $1\\ \\mu\\text{C}$ charge is moving with velocity $\\vec{v} = (\\hat{i} - 2\\hat{j} + 3\\hat{k})\\text{ m/s}$ in the region of magnetic field $\\vec{B} = (2\\hat{i} + 3\\hat{j} - 5\\hat{k})\\text{ T}$. The magnitude of force acting on it is $\\sqrt{\\alpha} \\times 10^{-6}\\text{ N}$. The value of $\\alpha$ is ___.',
    numericalAnswer: '171',
    explanation:
      'Compute $\\vec{v} \\times \\vec{B}$:\n$$\\vec{v} \\times \\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & -2 & 3 \\\\ 2 & 3 & -5 \\end{vmatrix} = (10 - 9)\\hat{i} - (-5 - 6)\\hat{j} + (3 + 4)\\hat{k} = \\hat{i} + 11\\hat{j} + 7\\hat{k}$$\n\nMagnitude of force:\n$$|\\vec{F}| = q|\\vec{v} \\times \\vec{B}| = 10^{-6}\\sqrt{1^2 + 11^2 + 7^2} = \\sqrt{171} \\times 10^{-6}\\text{ N} \\implies \\alpha = 171$$',
  },
  {
    ...base(25, 'Wave Optics', 'Angular Width of Central Maximum in Single-Slit Diffraction', 'Easy', 'numerical'),
    prompt:
      'In a single slit diffraction pattern, the wavelength of light used is $628\\text{ nm}$ and slit width is $0.2\\text{ mm}$, the angular width of central maximum is $\\alpha \\times 10^{-2}$ degrees. The value of $\\alpha$ is ___.',
    numericalAnswer: '36',
    explanation:
      'The angular width of the central maximum is:\n$$\\Delta\\theta = \\frac{2\\lambda}{a} = \\frac{2 \\times 628 \\times 10^{-9}}{0.2 \\times 10^{-3}} = 6.28 \\times 10^{-3}\\text{ rad} = 2\\pi \\times 10^{-3}\\text{ rad}$$\n\nConverting to degrees:\n$$\\Delta\\theta = 2\\pi \\times 10^{-3} \\times \\frac{180^\\circ}{\\pi} = 0.36^\\circ = 36 \\times 10^{-2}\\text{ degrees} \\implies \\alpha = 36$$',
  },
];
