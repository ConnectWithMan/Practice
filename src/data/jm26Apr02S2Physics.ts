import type { Question } from '../types/exam';

export const JEE_2026_02APR_S2_TEST_ID = 'pyq-jee-main-2026-02apr-s2';

const IMG = '/assets/jee-main-2026-02apr-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-02a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_02APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (02 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_02APR_S2_PHYSICS: Question[] = [
  {
    ...base(1, 'Units and Measurements', 'Dimensions of Universal Gravitational Constant in Terms of Planck Constant', 'Easy'),
    prompt:
      'Dimensions of universal gravitational constant ($G$) in terms of Planck\'s constant ($h$), distance ($L$), mass ($M$) and time ($T$) are ___.',
    options: [
      '$[h T L M^{-2}]$',
      '$[h T^{-1} L M^{-2}]$',
      '$[h T L^2 M^{-2}]$',
      '$[h^{-1} T^{-1} L M^{-2}]$',
    ],
    correctIndex: 1,
    explanation:
      'We have $[G] = [M^{-1} L^3 T^{-2}]$ and $[h] = [M L^2 T^{-1}]$. Dividing $[G]$ by $[h]$:\n$$\\frac{[G]}{[h]} = \\frac{[M^{-1} L^3 T^{-2}]}{[M L^2 T^{-1}]} = [M^{-2} L T^{-1}] \\implies [G] = [h T^{-1} L M^{-2}]$$',
  },
  {
    ...base(2, 'Laws of Motion', 'Minimum Coefficient of Friction Inside a Rotating Cylindrical Drum', 'Easy'),
    prompt:
      'A $0.5\\text{ kg}$ mass is in contact against the inner wall of a cylindrical drum of radius $4\\text{ m}$ rotating about its vertical axis. The minimum rotational speed of the drum to enable the mass to remain stuck to the wall (without falling) is $5\\text{ rad/s}$. The coefficient of friction between the drum\'s inner wall surface and mass is ___. (Take $g = 10\\text{ m/s}^2$)',
    options: ['$0.1$', '$0.5$', '$0.7$', '$0.3$'],
    correctIndex: 0,
    explanation:
      'Normal force provides centripetal acceleration: $N = m\\omega^2 R$. To prevent falling, $\\mu N \\ge mg$:\n$$\\mu = \\frac{g}{\\omega^2 R} = \\frac{10}{5^2 \\times 4} = \\frac{10}{100} = 0.1$$',
  },
  {
    ...base(3, 'Work, Energy and Power', 'Average Resistive Force of Sand on a Falling Ball via Work-Energy Theorem', 'Easy'),
    prompt:
      'A spherical ball of mass $2\\text{ kg}$ falls from a height of $10\\text{ m}$ and is brought to rest after penetrating $10\\text{ cm}$ into sand. The average force exerted by sand on the ball is ___ $\\text{N}$. (Take $g = 10\\text{ m/s}^2$)',
    options: ['$1980$', '$2020$', '$2000$', '$1000$'],
    correctIndex: 1,
    explanation:
      'By the work-energy theorem from release to rest ($h = 10\\text{ m}$, $d = 0.1\\text{ m}$):\n$$mg(h + d) - F d = 0 \\implies F = \\frac{mg(h + d)}{d} = \\frac{2 \\times 10 \\times (10 + 0.1)}{0.1} = 2020\\text{ N}$$',
  },
  {
    ...base(4, 'Centre of Mass', 'Distance Traversed by the Centre of Mass of an Atwood Machine', 'Easy'),
    prompt:
      'Two blocks of masses $2\\text{ kg}$ and $1\\text{ kg}$ respectively, are tied to the ends of a string which passes over a light frictionless pulley as shown in the figure below. The masses are held at rest at the same horizontal level and then released. The distance traversed by the centre of mass in $2\\text{ s}$ is ___ $\\text{m}$. (Take $g = 10\\text{ m/s}^2$)',
    imageUrl: `${IMG}/q04.png`,
    options: ['$3.33$', '$3.12$', '$2.22$', '$1.42$'],
    correctIndex: 2,
    explanation:
      'For an Atwood machine released from rest, the downward acceleration of the centre of mass is:\n$$a_{\\text{cm}} = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)^2 g = \\left(\\frac{2 - 1}{2 + 1}\\right)^2 (10) = \\frac{10}{9}\\text{ m/s}^2$$\n\nDistance traversed in $t = 2\\text{ s}$:\n$$S_{\\text{cm}} = \\frac{1}{2}a_{\\text{cm}}t^2 = \\frac{1}{2}\\left(\\frac{10}{9}\\right)(4) = \\frac{20}{9} \\approx 2.22\\text{ m}$$',
  },
  {
    ...base(5, 'Gravitation', 'Velocity and Kinetic Energy of a Body Falling from Infinity to Earth', 'Easy'),
    prompt:
      'If a body of mass $1\\text{ kg}$ falls on the earth from infinity, it attains velocity ($v$) and kinetic energy ($k$) on reaching the surface of earth. The values of $v$ and $k$ respectively are ___. (Take radius of earth to be $6400\\text{ km}$ and $g = 9.8\\text{ m/s}^2$)',
    options: [
      '$11.2\\text{ km/s};\\; 6.27 \\times 10^7\\text{ J}$',
      '$11.2\\text{ km/s};\\; 12.54 \\times 10^7\\text{ J}$',
      '$8.8\\text{ km/s};\\; 6.27 \\times 10^7\\text{ J}$',
      '$8.8\\text{ km/s};\\; 12.54 \\times 10^7\\text{ J}$',
    ],
    correctIndex: 0,
    explanation:
      'By conservation of mechanical energy ($E = 0$ at infinity):\n$$k = \\frac{GMm}{R} = mgR = 1 \\times 9.8 \\times 6.4 \\times 10^6 = 6.272 \\times 10^7\\text{ J}$$\n$$v = \\sqrt{2gR} = \\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^6} = 11.2 \\times 10^3\\text{ m/s} = 11.2\\text{ km/s}$$',
  },
  {
    ...base(6, 'Mechanical Properties of Fluids', 'Viscosity of a Liquid from Terminal Speed of a Rising Air Bubble', 'Easy'),
    prompt:
      'If an air bubble of diameter $2\\text{ mm}$ rises steadily through a liquid of density $2000\\text{ kg/m}^3$ at a rate of $0.5\\text{ cm/s}$, then the coefficient of viscosity of liquid is ___ Poise. (Take $g = 10\\text{ m/s}^2$)',
    options: ['$0.88$', '$8.8$', '$88.8$', '$0.088$'],
    correctIndex: 1,
    explanation:
      'By Stokes\' law (neglecting air density relative to liquid density), with $r = 1\\text{ mm} = 10^{-3}\\text{ m}$ and $v = 5 \\times 10^{-3}\\text{ m/s}$:\n$$\\eta = \\frac{2 r^2 \\rho g}{9 v} = \\frac{2 \\times 10^{-6} \\times 2000 \\times 10}{9 \\times 5 \\times 10^{-3}} = \\frac{8}{9}\\text{ Pa}\\cdot\\text{s} = \\frac{80}{9}\\text{ Poise} \\approx 8.8\\text{ Poise}$$',
  },
  {
    ...base(7, 'Mechanical Properties of Fluids', 'Work Done in Expanding a Soap Bubble', 'Easy'),
    prompt:
      'The surface tension of a soap bubble is $0.03\\text{ N/m}$. The work done in increasing the diameter of bubble from $2\\text{ cm}$ to $6\\text{ cm}$ is $\\alpha\\pi \\times 10^{-4}\\text{ J}$. The value of $\\alpha$ is ___. (Take $\\pi = 3.14$)',
    options: ['$0.86$', '$0.64$', '$1.92$', '$7.68$'],
    correctIndex: 2,
    explanation:
      'A soap bubble has two free surfaces. With $r_1 = 1\\text{ cm} = 10^{-2}\\text{ m}$ and $r_2 = 3\\text{ cm} = 3 \\times 10^{-2}\\text{ m}$:\n$$W = 2T \\cdot 4\\pi(r_2^2 - r_1^2) = 8\\pi(0.03)(9 - 1) \\times 10^{-4} = 1.92\\pi \\times 10^{-4}\\text{ J} \\implies \\alpha = 1.92$$',
  },
  {
    ...base(8, 'Kinetic Theory of Gases', 'Moles of CO2 and O2 in an Ideal Gas Mixture', 'Easy'),
    prompt:
      'A mixture of carbon dioxide and oxygen has volume $8310\\text{ cm}^3$, temperature $300\\text{ K}$, pressure $100\\text{ kPa}$ and mass $13.2\\text{ g}$. The number of moles of carbon dioxide and oxygen gases in the mixture respectively are ___.\n(Assume both carbon dioxide and oxygen gases behave like ideal gases) [$R = 8.31\\text{ J/mol}\\cdot\\text{K}$]',
    options: ['$0.15$ and $0.18$', '$0.25$ and $0.08$', '$0.21$ and $0.12$', '$0.13$ and $0.20$'],
    correctIndex: 2,
    explanation:
      'Total moles of mixture:\n$$n = \\frac{PV}{RT} = \\frac{10^5 \\times 8.31 \\times 10^{-3}}{8.31 \\times 300} = \\frac{1}{3}\\text{ mol}$$\n\nLet $n_1$ and $n_2 = \\dfrac{1}{3} - n_1$ be the moles of $\\text{CO}_2$ ($44\\text{ g/mol}$) and $\\text{O}_2$ ($32\\text{ g/mol}$):\n$$44n_1 + 32\\left(\\frac{1}{3} - n_1\\right) = 13.2 \\implies 12n_1 = 13.2 - \\frac{32}{3} = \\frac{7.6}{3} \\implies n_1 = \\frac{19}{90} \\approx 0.21\\text{ mol}$$\n$$n_2 = \\frac{1}{3} - \\frac{19}{90} = \\frac{11}{90} \\approx 0.12\\text{ mol}$$',
  },
  {
    ...base(9, 'Oscillations', 'First Times of Zero Velocity and Zero Acceleration in SHM', 'Easy'),
    prompt:
      'The equation of motion of a particle is given by $x = a\\sin\\!\\left(50t + \\dfrac{\\pi}{3}\\right)\\text{ cm}$. The particle will come to rest at time $t_1$ and it will have zero acceleration at time $t_2$. The $t_1$ and $t_2$ respectively are ___.',
    options: [
      '$\\dfrac{\\pi}{300}\\text{ s},\\; \\dfrac{\\pi}{75}\\text{ s}$',
      '$\\dfrac{\\pi}{75}\\text{ s},\\; \\dfrac{\\pi}{300}\\text{ s}$',
      '$\\dfrac{\\pi}{300}\\text{ s},\\; \\dfrac{\\pi}{25}\\text{ s}$',
      '$\\dfrac{\\pi}{50}\\text{ s},\\; \\dfrac{\\pi}{100}\\text{ s}$',
    ],
    correctIndex: 0,
    explanation:
      '- Velocity $v = 50a\\cos\\left(50t + \\dfrac{\\pi}{3}\\right) = 0$ first occurs at $50t_1 + \\dfrac{\\pi}{3} = \\dfrac{\\pi}{2} \\implies 50t_1 = \\dfrac{\\pi}{6} \\implies t_1 = \\dfrac{\\pi}{300}\\text{ s}$.\n- Acceleration $A = -2500a\\sin\\left(50t + \\dfrac{\\pi}{3}\\right) = 0$ first occurs at $50t_2 + \\dfrac{\\pi}{3} = \\pi \\implies 50t_2 = \\dfrac{2\\pi}{3} \\implies t_2 = \\dfrac{\\pi}{75}\\text{ s}$.',
  },
  {
    ...base(10, 'Electrostatics', 'Ratio of Electric Flux Through Two Concentric Spheres Using Gauss Law', 'Easy'),
    prompt:
      'Two point charges $8\\ \\mu\\text{C}$ and $-2\\ \\mu\\text{C}$ are located at $x = 2\\text{ cm}$ and $x = 4\\text{ cm}$, respectively on the $x$-axis. The ratio of electric flux due to these charges through two spheres of radii $3\\text{ cm}$ and $5\\text{ cm}$ with their centers at the origin is ___.',
    options: ['$4 : 1$', '$3 : 4$', '$4 : 3$', '$4 : 5$'],
    correctIndex: 2,
    explanation:
      'By Gauss\'s law, $\\Phi = q_{\\text{enc}}/\\varepsilon_0$:\n- Sphere of radius $3\\text{ cm}$ encloses only $8\\ \\mu\\text{C}$ ($x = 2\\text{ cm}$).\n- Sphere of radius $5\\text{ cm}$ encloses both charges: $8 - 2 = 6\\ \\mu\\text{C}$.\n\nRatio: $\\dfrac{\\Phi_1}{\\Phi_2} = \\dfrac{8}{6} = \\dfrac{4}{3}$.',
  },
  {
    ...base(11, 'Electrostatics', 'Plate Potentials Required to Suspend Charged Oil Droplets Against Gravity', 'Moderate'),
    prompt:
      'Two metal plates ($A, B$) are kept horizontally with separation of $\\left(\\dfrac{12}{\\pi}\\right)\\text{ cm}$, with plate $A$ on the top. An atomizer jet sprays oil (density $1.5\\text{ g/cm}^3$) droplets of radius $1\\text{ mm}$ horizontally. All oil droplets carry a charge $5\\text{ nC}$. The potentials $V_A$ and $V_B$ are required on plates $A$ and $B$ respectively in order to ensure the droplets do not descend. The values of $V_A$ and $V_B$ are ___. (Neglect the air resistance to the droplets and take $g = 10\\text{ m/s}^2$)',
    options: [
      '$100\\text{ V}$ and $580\\text{ V}$',
      '$580\\text{ V}$ and $100\\text{ V}$',
      '$60\\text{ V}$ and $400\\text{ V}$',
      '$0\\text{ V}$ and $-200\\text{ V}$',
    ],
    correctIndex: 0,
    explanation:
      'Mass of each droplet ($r = 10^{-3}\\text{ m}$, $\\rho = 1500\\text{ kg/m}^3$):\n$$m = \\frac{4}{3}\\pi r^3 \\rho = \\frac{4}{3}\\pi (10^{-9})(1500) = 2\\pi \\times 10^{-6}\\text{ kg}$$\n\nFor equilibrium ($qE = mg$ upward on positive charge $q = 5 \\times 10^{-9}\\text{ C}$):\n$$E = \\frac{mg}{q} = \\frac{2\\pi \\times 10^{-6} \\times 10}{5 \\times 10^{-9}} = 4000\\pi\\text{ V/m}$$\n\nSince the upward field points from lower plate $B$ to upper plate $A$ ($V_B > V_A$):\n$$V_B - V_A = Ed = (4000\\pi)\\left(\\frac{12}{\\pi} \\times 10^{-2}\\right) = 480\\text{ V}$$\n\nOption (A) satisfies $V_B - V_A = 580 - 100 = 480\\text{ V}$.',
  },
  {
    ...base(12, 'Current Electricity', 'Potential Drop Across a Bulb Connected in Parallel with a Series Resistor', 'Easy'),
    prompt:
      'Two resistors of $200\\ \\Omega$ and $400\\ \\Omega$ are connected in series with a battery of $100\\text{ V}$. A bulb rated at $200\\text{ V},\\; 100\\text{ W}$ is connected across the $400\\ \\Omega$ resistance. The potential drop across the bulb is ___ $\\text{V}$.',
    options: ['$25$', '$50$', '$66.6$', '$100$'],
    correctIndex: 1,
    explanation:
      'Bulb resistance: $R_b = \\dfrac{V^2}{P} = \\dfrac{200^2}{100} = 400\\ \\Omega$.\nIn parallel with the $400\\ \\Omega$ resistor, $R_p = \\dfrac{400 \\times 400}{400 + 400} = 200\\ \\Omega$.\n\nThis $200\\ \\Omega$ combination is in series with the other $200\\ \\Omega$ resistor across $100\\text{ V}$, so voltage divides equally:\n$$V_{\\text{bulb}} = \\frac{200}{200 + 200} \\times 100 = 50\\text{ V}$$',
  },
  {
    ...base(13, 'Moving Charges and Magnetism', 'Velocity of a Charged Particle from Total Lorentz Force in Crossed E and B Fields', 'Easy'),
    prompt:
      'A particle having charge $10^{-9}\\text{ C}$ moving in $x$-$y$ plane in fields of $0.4\\hat{j}\\text{ N/C}$ and $4 \\times 10^{-3}\\hat{k}\\text{ T}$ experiences a force of $(4\\hat{i} + 2\\hat{j}) \\times 10^{-10}\\text{ N}$. The velocity of the particle at that instant is ___ $\\text{m/s}$.',
    options: [
      '$50\\hat{i} + 100\\hat{j}$',
      '$100\\hat{i} + 50\\hat{j}$',
      '$-50\\hat{i} + 100\\hat{j}$',
      '$50\\hat{i} - 100\\hat{j}$',
    ],
    correctIndex: 0,
    explanation:
      'Let $\\vec{v} = v_x\\hat{i} + v_y\\hat{j}$. Using $\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$:\n$$(0.4\\hat{i} + 0.2\\hat{j}) = 0.4\\hat{j} + (v_y\\hat{i} - v_x\\hat{j})(4 \\times 10^{-3})$$\n\nComparing components:\n- $\\hat{i}$: $4 \\times 10^{-3} v_y = 0.4 \\implies v_y = 100\\text{ m/s}$\n- $\\hat{j}$: $0.4 - 4 \\times 10^{-3} v_x = 0.2 \\implies v_x = 50\\text{ m/s}$\n\nHence $\\vec{v} = 50\\hat{i} + 100\\hat{j}\\text{ m/s}$.',
  },
  {
    ...base(14, 'Electromagnetic Induction', 'Mutual Inductance of a Small Circular Loop Coplanar Inside a Large Square Loop', 'Easy'),
    prompt:
      'A circular current loop of radius $R$ is placed inside a square loop of side length $L$ ($L \\gg R$) such that they are co-planar and their centers coincide. The permeability of free space is $\\mu_0$. The mutual inductance between circular loop and square loop is ___.',
    options: [
      '$2\\sqrt{2}\\dfrac{\\mu_0 L^2}{R}$',
      '$\\sqrt{2}\\dfrac{\\mu_0 L^2}{R}$',
      '$\\sqrt{2}\\dfrac{\\mu_0 R^2}{L}$',
      '$2\\sqrt{2}\\dfrac{\\mu_0 R^2}{L}$',
    ],
    correctIndex: 3,
    explanation:
      'Passing current $I$ in the square loop of side $L$, the magnetic field at its centre due to all $4$ sides is:\n$$B = 4 \\cdot \\frac{\\mu_0 I}{4\\pi(L/2)}(\\sin 45^\\circ + \\sin 45^\\circ) = \\frac{2\\sqrt{2}\\mu_0 I}{\\pi L}$$\n\nSince $L \\gg R$, flux through the circular loop is $\\Phi = B(\\pi R^2)$, giving:\n$$M = \\frac{\\Phi}{I} = 2\\sqrt{2}\\frac{\\mu_0 R^2}{L}$$',
  },
  {
    ...base(15, 'Alternating Current', 'Series LCR Circuit Phase Angles Under Switch Short-Circuiting of Inductors', 'Moderate'),
    prompt:
      'The figure given below shows an $LCR$ series circuit with two switches $S_1$ and $S_2$. When switch $S_1$ is closed keeping $S_2$ open, the phase difference ($\\phi$) between the current and source voltage is $30^\\circ$ and phase difference is $60^\\circ$ when $S_2$ is closed keeping $S_1$ open. The value of $(3L_1 - L_2)$ is ___ $\\text{H}$.',
    imageUrl: `${IMG}/q15.png`,
    options: ['$\\dfrac{9}{2}$', '$\\dfrac{2}{9}$', '$\\dfrac{1}{3}$', '$3$'],
    correctIndex: 1,
    explanation:
      'Here $\\omega = 300\\text{ rad/s}$ and $C = 100\\ \\mu\\text{F} = 10^{-4}\\text{ F}$, so $X_C = \\dfrac{1}{\\omega C} = \\dfrac{100}{3}\\ \\Omega$.\n- Closing $S_1$ shorts $L_2$: $\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}} = \\dfrac{\\omega L_1 - X_C}{R} \\implies R = \\sqrt{3}(\\omega L_1 - X_C)$.\n- Closing $S_2$ shorts $L_1$: $\\tan 60^\\circ = \\sqrt{3} = \\dfrac{\\omega L_2 - X_C}{R} \\implies \\omega L_2 - X_C = \\sqrt{3}R = 3(\\omega L_1 - X_C)$.\n\nRearranging:\n$$\\omega(3L_1 - L_2) = 2X_C = \\frac{2}{\\omega C} \\implies 3L_1 - L_2 = \\frac{2}{\\omega^2 C} = \\frac{2}{(300)^2(10^{-4})} = \\frac{2}{9}\\text{ H}$$',
  },
  {
    ...base(16, 'Electromagnetic Waves', 'Electric Field Vector from Magnetic Field Vector and Propagation Direction', 'Easy'),
    prompt:
      'An electromagnetic wave travels in free space along the $x$-direction. At a particular point in space and time, $\\vec{B} = 2 \\times 10^{-7}\\hat{j}\\text{ T}$ is associated with this wave. The value of corresponding electric field $\\vec{E}$ at this point is ___ $\\text{V/m}$.',
    options: ['$60\\hat{k}$', '$-60\\hat{k}$', '$30\\hat{k}$', '$-600\\hat{k}$'],
    correctIndex: 1,
    explanation:
      'Magnitude: $E = cB = (3 \\times 10^8)(2 \\times 10^{-7}) = 60\\text{ V/m}$.\nDirection: $\\hat{E} \\times \\hat{B} = \\hat{i}$ with $\\hat{B} = \\hat{j}$, which requires $\\hat{E} = -\\hat{k}$ since $(-\\hat{k}) \\times \\hat{j} = \\hat{i}$.\n\nHence $\\vec{E} = -60\\hat{k}\\text{ V/m}$.',
  },
  {
    ...base(17, 'Ray Optics', 'Total Internal Reflection at the Painted Face of an Equilateral Prism', 'Easy'),
    prompt:
      'One side of an equilateral prism is painted by a transparent material of refractive index $n_2$. The refractive index of prism is $1.6$. The minimum value of $n_2$ required for total internal reflection from painted face is ___.',
    imageUrl: `${IMG}/q17.png`,
    options: ['$3\\sqrt{3}/1.6$', '$\\sqrt{3}$', '$3.2/\\sqrt{3}$', '$4\\sqrt{3}/5$'],
    correctIndex: 3,
    explanation:
      'The ray enters one face of the equilateral prism normally ($i_1 = 0^\\circ$) and strikes the painted base at an angle of incidence $i = 60^\\circ$.\n\nFor total internal reflection at the prism–paint boundary ($n_1 = 1.6$):\n$$n_1 \\sin 60^\\circ \\ge n_2 \\implies n_2 \\le 1.6 \\times \\frac{\\sqrt{3}}{2} = \\frac{4\\sqrt{3}}{5}$$\n\nThus the limiting refractive index value is $\\dfrac{4\\sqrt{3}}{5}$.',
  },
  {
    ...base(18, 'Nuclei', 'Binding Energy per Nucleon of Bismuth-209', 'Easy'),
    prompt:
      'The binding energy per nucleon of ${}^{209}_{83}\\text{Bi}$ is ___ $\\text{MeV}$.\n[Take $m({}^{209}_{83}\\text{Bi}) = 208.980388\\text{ u}$, $m_p = 1.007825\\text{ u}$, $m_n = 1.008665\\text{ u}$, $1\\text{ u} = 931\\text{ MeV}/c^2$]',
    options: ['$7.48$', '$7.84$', '$8.79$', '$6.94$'],
    correctIndex: 1,
    explanation:
      'For ${}^{209}_{83}\\text{Bi}$, $Z = 83$ protons and $N = 209 - 83 = 126$ neutrons:\n$$\\Delta m = 83(1.007825) + 126(1.008665) - 208.980388 = 210.741265 - 208.980388 = 1.760877\\text{ u}$$\n\nBinding energy per nucleon:\n$$\\frac{BE}{A} = \\frac{1.760877 \\times 931}{209} \\approx \\frac{1639.38}{209} \\approx 7.84\\text{ MeV}$$',
  },
  {
    ...base(19, 'Semiconductors', 'Logic Gate Equivalence of a Four-NAND-Gate Network', 'Easy'),
    prompt: 'If $X$ and $Y$ are the inputs, the given circuit works as ___.',
    imageUrl: `${IMG}/q19.png`,
    options: ['OR gate', 'AND gate', 'NAND gate', 'NOR gate'],
    correctIndex: 3,
    explanation:
      'The first two NAND gates act as inverters producing $\\overline{X}$ and $\\overline{Y}$. The third NAND gate outputs $\\overline{\\overline{X} \\cdot \\overline{Y}} = X + Y$ (OR). The fourth NAND gate inverts this output to give $\\overline{X + Y}$, which is a **NOR gate**.',
  },
  {
    ...base(20, 'Units and Measurements', 'Screw Gauge Diameter Measurement with Positive Zero Error', 'Easy'),
    prompt:
      'In a screw gauge the zero of main scale reference line coincides with the fifth division of the circular scale when two studs are in contact. There are $100$ divisions in circular scale and pitch of screw gauge is $0.1\\text{ mm}$. When diameter of a sphere is measured, the reading of main scale is $5\\text{ mm}$ and $50^{\\text{th}}$ division of circular scale coincides with the reference line of main scale. The diameter of sphere is ___ $\\text{mm}$.',
    options: ['$5.045$', '$5.055$', '$5.450$', '$5.550$'],
    correctIndex: 0,
    explanation:
      'Least count $= \\dfrac{0.1\\text{ mm}}{100} = 0.001\\text{ mm}$.\n- Positive zero error $= +5 \\times 0.001 = +0.005\\text{ mm}$.\n- Observed reading $= 5 + 50 \\times 0.001 = 5.050\\text{ mm}$.\n\nTrue diameter $= 5.050 - 0.005 = 5.045\\text{ mm}$.',
  },
  {
    ...base(21, 'Rotational Motion', 'Equating Moments of Inertia of a Rod and a Solid Sphere', 'Moderate', 'numerical'),
    prompt:
      'Moment of inertia about an axis $AB$ for a rod of mass $40\\text{ kg}$ and length $3\\text{ m}$ is same as that of a solid sphere of mass of $10\\text{ kg}$ and radius $R$ about an axis parallel to $AB$ axis with separation of $3\\text{ m}$ as shown in figure below. The value of $R$ is given as $\\sqrt{\\dfrac{\\alpha}{2}}$. The value of $\\alpha$ is ___.',
    imageUrl: `${IMG}/q21.png`,
    numericalAnswer: '60',
    explanation:
      'Moment of inertia of the uniform rod ($M = 40\\text{ kg}$, $L = 3\\text{ m}$) about axis $AB$ passing through one end:\n$$I_{\\text{rod}} = \\frac{ML^2}{3} = \\frac{40 \\times 3^2}{3} = 120\\text{ kg}\\cdot\\text{m}^2$$\n\nAs shown in the figure, the axis parallel to $AB$ at separation $3\\text{ m}$ passes through the centre (diameter) of the solid sphere ($m = 10\\text{ kg}$):\n$$I_{\\text{sphere}} = \\frac{2}{5}mR^2 = \\frac{2}{5}(10)R^2 = 4R^2$$\n\nEquating $I_{\\text{sphere}} = I_{\\text{rod}}$:\n$$4R^2 = 120 \\implies R^2 = 30 = \\frac{60}{2} \\implies R = \\sqrt{\\frac{60}{2}} \\implies \\alpha = 60$$',
  },
  {
    ...base(22, 'Thermodynamics', 'Change in Internal Energy of an Ideal Gas Heated at Constant Volume', 'Easy', 'numerical'),
    prompt:
      '$5$ moles of unknown gas is heated at constant volume from $10^\\circ\\text{C}$ to $20^\\circ\\text{C}$. The molar specific heat of this gas at constant pressure $c_p = 8\\text{ cal/mol}\\cdot^\\circ\\text{C}$ and $R = 8.36\\text{ J/mol}\\cdot^\\circ\\text{C}$. The change in the internal energy of the gas is ___ calorie.',
    numericalAnswer: '300',
    explanation:
      'Converting $R = \\dfrac{8.36}{4.18} = 2\\text{ cal/mol}\\cdot^\\circ\\text{C}$. By Mayer\'s relation:\n$$c_v = c_p - R = 8 - 2 = 6\\text{ cal/mol}\\cdot^\\circ\\text{C}$$\n\nChange in internal energy ($\\Delta T = 20 - 10 = 10^\\circ\\text{C}$):\n$$\\Delta U = n c_v \\Delta T = 5 \\times 6 \\times 10 = 300\\text{ cal}$$',
  },
  {
    ...base(23, 'Ray Optics', 'Refractive Index of an Equiconvex Lens Focusing Sunlight', 'Easy', 'numerical'),
    prompt:
      'If sunlight is focused on a paper using a convex lens, it starts burning the paper in shortest time when the lens is kept at $30\\text{ cm}$ above the paper. If the radius of curvature of the lens is $60\\text{ cm}$ then the refractive index of the lens material is $\\dfrac{\\alpha}{10}$. The value of $\\alpha$ is ___.',
    numericalAnswer: '20',
    explanation:
      'Parallel rays from the sun focus at the focal point, so $f = 30\\text{ cm}$. For an equiconvex lens ($R_1 = +60\\text{ cm}$, $R_2 = -60\\text{ cm}$):\n$$\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) \\implies \\frac{1}{30} = (\\mu - 1)\\frac{2}{60} = \\frac{\\mu - 1}{30} \\implies \\mu = 2$$\n\nHence $\\dfrac{\\alpha}{10} = 2 \\implies \\alpha = 20$.',
  },
  {
    ...base(24, 'Wave Optics', 'Path Difference in YDSE for Intensity Equal to Three-Fourths of Maximum', 'Easy', 'numerical'),
    prompt:
      'In a Young\'s double slit experiment, the intensity at some point on the screen is found to be $\\dfrac{3}{4}$ times of the maximum of the interference pattern. The path difference between the interfering waves at this point is $\\dfrac{\\lambda}{x}$ where $\\lambda$ is wavelength of the incident light. The value of $x$ is ___.',
    numericalAnswer: '6',
    explanation:
      'Using $I = I_{\\max}\\cos^2\\left(\\dfrac{\\phi}{2}\\right) = \\dfrac{3}{4}I_{\\max}$:\n$$\\cos\\left(\\frac{\\phi}{2}\\right) = \\frac{\\sqrt{3}}{2} \\implies \\frac{\\phi}{2} = \\frac{\\pi}{6} \\implies \\phi = \\frac{\\pi}{3}$$\n\nPath difference:\n$$\\Delta x = \\frac{\\lambda}{2\\pi}\\phi = \\frac{\\lambda}{2\\pi}\\cdot\\frac{\\pi}{3} = \\frac{\\lambda}{6} \\implies x = 6$$',
  },
  {
    ...base(25, 'Atoms', 'Ratio of Orbital Magnetic Fields in the Second and Fourth Bohr Orbits', 'Easy', 'numerical'),
    prompt:
      'Using Bohr\'s model, calculate the ratio of the magnetic fields generated due to the motion of the electrons in the $2^{\\text{nd}}$ and $4^{\\text{th}}$ orbits of hydrogen atom ___.',
    numericalAnswer: '32',
    explanation:
      'At the nucleus, $B = \\dfrac{\\mu_0 I}{2r} = \\dfrac{\\mu_0 e v}{4\\pi r^2}$. In Bohr\'s model, $v \\propto n^{-1}$ and $r \\propto n^2$, so:\n$$B \\propto \\frac{1/n}{(n^2)^2} = \\frac{1}{n^5}$$\n\nTherefore:\n$$\\frac{B_2}{B_4} = \\left(\\frac{4}{2}\\right)^5 = 2^5 = 32$$',
  },
];
