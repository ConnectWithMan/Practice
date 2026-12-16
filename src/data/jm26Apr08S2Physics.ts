import type { Question } from '../types/exam';

export const JEE_2026_08APR_S2_TEST_ID = 'pyq-jee-main-2026-08apr-s2';

const IMG = '/assets/jee-main-2026-08apr-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-08a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_08APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (08 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_08APR_S2_PHYSICS: Question[] = [
  {
    ...base(1, 'Units and Measurements', 'Dimensional Analysis of Magnetic Field Intensity Equation', 'Easy'),
    prompt:
      'Consider the equation $H = \\dfrac{x^p \\varepsilon^q E^r}{t^s}$, where $H =$ magnetic field, $E =$ electric field, $\\varepsilon =$ permittivity, $x =$ distance, $t =$ time. The values of $p, q, r$ and $s$ respectively are:',
    options: ['$1, 1, 1, 1$', '$-1, 1, 2, 1$', '$1, -1, -2, 1$', '$-1, -2, -2, 1$'],
    correctIndex: 0,
    explanation:
      'Using $[H] = [L^{-1}A]$, $[x] = [L]$, $[\\varepsilon] = [M^{-1}L^{-3}T^4 A^2]$, $[E] = [MLT^{-3}A^{-1}]$, $[t] = [T]$:\n- $M$: $-q + r = 0 \\implies q = r$\n- $A$: $2q - r = 1 \\implies q = r = 1$\n- $L$: $p - 3q + r = -1 \\implies p = 1$\n- $T$: $4q - 3r - s = 0 \\implies s = 1$\nHence $(p, q, r, s) = (1, 1, 1, 1)$.',
  },
  {
    ...base(2, 'Units and Measurements', 'Astronomical Distance in Custom Light-Speed Units', 'Easy'),
    prompt:
      'A new unit ($\\alpha$) of length is chosen such that it is equal to the speed of light in vacuum. What is the distance between Venus and Earth in terms of $\\alpha$ units if light takes $6\\text{ min. }40\\text{ s}$ to cover this distance?',
    options: ['$200\\,\\alpha$', '$400\\,\\alpha$', '$300\\,\\alpha$', '$500\\,\\alpha$'],
    correctIndex: 1,
    explanation:
      'Time $t = 6 \\times 60 + 40 = 400\\text{ s}$. With $c = 1\\ \\alpha/\\text{s}$, distance $d = c \\times t = 400\\,\\alpha$.',
  },
  {
    ...base(3, 'Kinematics', 'Height of Ascending Balloon When Dropped Stone Hits Ground', 'Easy'),
    prompt:
      'A gas balloon is going up with a constant velocity of $10\\text{ m/s}$. When this balloon reached a height of $75\\text{ m}$, a stone is dropped from it and balloon keeps moving up with the same velocity. The height of the balloon when the stone hits the ground is ___ $\\text{m}$. (Take $g = 10\\text{ m/s}^2$)',
    options: ['$85$', '$150$', '$129$', '$125$'],
    correctIndex: 3,
    explanation:
      'The stone starts with upward velocity $u = 10\\text{ m/s}$ and undergoes displacement $s = -75\\text{ m}$:\n$$-75 = 10t - 5t^2 \\implies t^2 - 2t - 15 = 0 \\implies t = 5\\text{ s}$$\nIn $5\\text{ s}$, the balloon rises by $10 \\times 5 = 50\\text{ m}$, reaching height $75 + 50 = 125\\text{ m}$.',
  },
  {
    ...base(4, 'Kinematics', 'Horizontal Range from Times of Flight at Complementary Angles', 'Easy'),
    prompt:
      'Two identical bodies, projected with the same speed at two different angles cover the same horizontal range $R$. If the time of flight of these bodies are $5\\text{ s}$ and $10\\text{ s}$, respectively, then the value of $R$ is ___ $\\text{m}$. (Take $g = 10\\text{ m/s}^2$)',
    options: ['$250$', '$25$', '$500$', '$125$'],
    correctIndex: 0,
    explanation:
      'For complementary angles $\\theta$ and $90^\\circ - \\theta$, $t_1 t_2 = \\dfrac{2u\\sin\\theta}{g}\\cdot\\dfrac{2u\\cos\\theta}{g} = \\dfrac{2R}{g}$.\n$$R = \\frac{g t_1 t_2}{2} = \\frac{10 \\times 5 \\times 10}{2} = 250\\text{ m}$$',
  },
  {
    ...base(5, 'Laws of Motion', 'Pendulum Deflection Angle in a Turning Car', 'Easy'),
    prompt:
      'A car moving with a speed of $54\\text{ km/h}$ takes a turn of radius $20\\text{ m}$. A simple pendulum is suspended from the ceiling of the car. Determine the angle made by the string of the pendulum with the vertical during the turning. (Take $g = 10\\text{ m/s}^2$)',
    options: [
      '$\\tan^{-1}(0.5)$',
      '$\\tan^{-1}(0.75)$',
      '$\\tan^{-1}(1.125)$',
      '$\\tan^{-1}(0.25)$',
    ],
    correctIndex: 2,
    explanation:
      'Speed $v = 54 \\times \\dfrac{5}{18} = 15\\text{ m/s}$.\nIn the car\'s rotating frame, $\\tan\\theta = \\dfrac{v^2}{rg} = \\dfrac{225}{20 \\times 10} = 1.125 \\implies \\theta = \\tan^{-1}(1.125)$.',
  },
  {
    ...base(6, 'Rotational Motion', 'Time Taken by a Slipping Solid Cylinder to Start Pure Rolling', 'Moderate'),
    prompt:
      'A solid cylinder having radius $R$ and length $L$ is slipping on a rough horizontal plane. At time $t = 0$ the cylinder has a translational velocity $v_0 = 49\\text{ m/s}$, perpendicular to its axis and a rotational velocity $v_0 / 4R$ about the centre. The time taken by the cylinder to start rolling is ___ seconds. (coefficient of kinetic friction $\\mu_K = 0.25$ and $g = 9.8\\text{ m/s}^2$)',
    options: ['$15$', '$5$', '$10$', '$7.5$'],
    correctIndex: 1,
    explanation:
      'Bottom-point velocity $v_0 - \\omega_0 R = \\dfrac{3v_0}{4} > 0$, so kinetic friction $f_k = \\mu_k mg$ opposes forward motion:\n- $v(t) = v_0 - \\mu_k g t$\n- $\\omega(t) = \\dfrac{v_0}{4R} + \\dfrac{\\mu_k mg R}{\\frac{1}{2}mR^2}t = \\dfrac{v_0}{4R} + \\dfrac{2\\mu_k g}{R}t$\nPure rolling begins when $v(t) = \\omega(t)R$:\n$$v_0 - \\mu_k g t = \\frac{v_0}{4} + 2\\mu_k g t \\implies 3\\mu_k g t = \\frac{3v_0}{4} \\implies t = \\frac{v_0}{4\\mu_k g} = \\frac{49}{4 \\times 0.25 \\times 9.8} = 5\\text{ s}$$',
  },
  {
    ...base(7, 'Mechanical Properties of Fluids', 'Ratio of Terminal Velocities After Breaking a Drop into 64 Droplets', 'Easy'),
    prompt:
      'A spherical liquid drop of radius $R$ acquires the terminal velocity $v_1$ when falls through a gas of viscosity $\\eta$. Now the drop is broken into $64$ identical droplets and each droplet acquires terminal velocity $v_2$ falling through the same gas. The ratio of terminal velocities $v_1 / v_2$ is ___.',
    options: ['$4$', '$0.25$', '$32$', '$16$'],
    correctIndex: 3,
    explanation:
      'By volume conservation, $R^3 = 64r^3 \\implies R = 4r$.\nSince terminal velocity $v \\propto r^2$, $\\dfrac{v_1}{v_2} = \\left(\\dfrac{R}{r}\\right)^2 = 4^2 = 16$.',
  },
  {
    ...base(8, 'Mechanical Properties of Fluids', 'Bernoulli Pressure Difference in a Horizontal Varying-Section Tube', 'Easy'),
    prompt:
      'A liquid of density $600\\text{ kg/m}^3$ flowing steadily in a tube of varying cross-section. The cross-section at a point $A$ is $1.0\\text{ cm}^2$ and that at $B$ is $20\\text{ mm}^2$. Both the points $A$ and $B$ are in same horizontal plane, the speed of the liquid at $A$ is $10\\text{ cm/s}$. The difference in pressures at $A$ and $B$ points is ___ $\\text{Pa}$.',
    options: ['$18$', '$144$', '$36$', '$72$'],
    correctIndex: 3,
    explanation:
      'By continuity, $v_B = v_A \\dfrac{A_A}{A_B} = 0.1 \\times \\dfrac{100\\text{ mm}^2}{20\\text{ mm}^2} = 0.5\\text{ m/s}$.\nBy Bernoulli\'s equation:\n$$P_A - P_B = \\frac{1}{2}\\rho(v_B^2 - v_A^2) = \\frac{1}{2}(600)(0.25 - 0.01) = 300 \\times 0.24 = 72\\text{ Pa}$$',
  },
  {
    ...base(9, 'Thermodynamics', 'Change in Internal Energy During Adiabatic Expansion of Monoatomic Gas', 'Easy'),
    prompt:
      'Initial pressure and volume of a monoatomic ideal gas are $P$ and $V$. The change in internal energy of this gas in adiabatic expansion to volume $V_{\\text{final}} = 27V$ is ___ $\\text{J}$.',
    options: ['$-2PV(3\\sqrt{3} - 1)$', '$\\dfrac{4}{3}PV$', '$-\\dfrac{4}{3}PV$', '$\\dfrac{3}{4}PV$'],
    correctIndex: 2,
    explanation:
      'For a monoatomic gas, $\\gamma = 5/3$. From $PV^{5/3} = P_2(27V)^{5/3}$, $P_2 = P(27)^{-5/3} = \\dfrac{P}{243}$.\n$$\\Delta U = \\frac{P_2 V_2 - P V}{\\gamma - 1} = \\frac{\\frac{27}{243}PV - PV}{2/3} = \\frac{-\\frac{8}{9}PV}{2/3} = -\\frac{4}{3}PV$$',
  },
  {
    ...base(10, 'Thermodynamics', 'Heat Supplied to Diatomic Gas in Cylinder-Piston System', 'Moderate'),
    prompt:
      'One mole of diatomic gas having rotational modes only is kept in a cylinder with a piston system. The cross-section area of the cylinder is $4\\text{ cm}^2$. The gas is heated slowly to raise the temperature by $1.2^\\circ\\text{C}$ during which the piston moves by $25\\text{ mm}$. The amount of heat supplied to the gas is ___ $\\text{J}$. (Atmospheric pressure $= 100\\text{ kPa}$, $R = 8.3\\text{ J/(mol K)}$) (Neglect mass of the piston)',
    options: ['$24.8$', '$25$', '$15.04$', '$29.98$'],
    correctIndex: 1,
    acceptedIndices: [1, 0],
    explanation:
      'For a diatomic gas with translational + rotational modes ($f = 5$, $C_V = \\frac{5}{2}R$): $\\Delta U = n C_V \\Delta T = 1 \\times \\frac{5}{2}(8.3)(1.2) = 24.9\\text{ J}$.\nWork done $W = P A \\Delta x = (10^5)(4\\times 10^{-4})(2.5\\times 10^{-2}) = 1\\text{ J}$, giving $Q = 25.9\\text{ J}$. Per the official NTA answer key, both (B) $25$ and (A) $24.8$ are accepted.',
  },
  {
    ...base(11, 'Oscillations', 'Oscillation Frequency Ratio When Spring Is Cut in Half', 'Easy'),
    prompt:
      'The frequency of oscillation of a mass $m$ suspended by a spring is $\\nu_1$. If the length of the spring is cut to half, the same mass oscillates with frequency $\\nu_2$. The value of $\\nu_2 / \\nu_1$ is ___.',
    options: ['$1$', '$2$', '$\\sqrt{2}$', '$\\sqrt{3}$'],
    correctIndex: 2,
    explanation:
      'Since spring constant $k \\propto 1/L$, cutting the spring in half doubles its stiffness ($k\' = 2k$). Thus $\\dfrac{\\nu_2}{\\nu_1} = \\sqrt{\\dfrac{k\'}{k}} = \\sqrt{2}$.',
  },
  {
    ...base(12, 'Electrostatics', 'Vector Coulomb Force Between Two Point Charges', 'Easy'),
    prompt:
      'Two point charges $q_1 = 3\\ \\mu\\text{C}$ and $q_2 = -4\\ \\mu\\text{C}$ are placed at points $(2\\hat{i} + 3\\hat{j} + 3\\hat{k})$ and $(\\hat{i} + \\hat{j} + \\hat{k})$ respectively. Force on charge $q_2$ is ___ $\\text{N}$. (Take $\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9$ SI Units)',
    options: [
      '$(12\\hat{i} + 24\\hat{j} + 24\\hat{k}) \\times 10^{-3}$',
      '$(4\\hat{i} + 8\\hat{j} + 8\\hat{k}) \\times 10^{-3}$',
      '$(3\\hat{i} + 6\\hat{j} + 6\\hat{k}) \\times 10^{-3}$',
      '$(-4\\hat{i} - 8\\hat{j} - 8\\hat{k}) \\times 10^{-3}$',
    ],
    correctIndex: 1,
    explanation:
      'Vector from $q_1$ to $q_2$: $\\vec{r}_{21} = \\vec{r}_2 - \\vec{r}_1 = -\\hat{i} - 2\\hat{j} - 2\\hat{k}$, with $|\\vec{r}_{21}| = 3\\text{ m}$.\n$$\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{|\\vec{r}_{21}|^3}\\vec{r}_{21} = \\frac{9\\times 10^9 (3\\times 10^{-6})(-4\\times 10^{-6})}{27}(-\\hat{i} - 2\\hat{j} - 2\\hat{k})$$\n$$= (4\\hat{i} + 8\\hat{j} + 8\\hat{k}) \\times 10^{-3}\\text{ N}$$',
  },
  {
    ...base(13, 'Moving Charges and Magnetism', 'Torque on a Tilted Current-Carrying Circular Loop', 'Moderate'),
    prompt:
      'A current carrying circular loop of radius $2\\text{ cm}$ with unit normal $\\hat{n} = \\dfrac{\\hat{k} + \\hat{i}}{\\sqrt{2}}$ is placed in a magnetic field, $\\vec{B} = B_0(3\\hat{i} + 2\\hat{k})$. If $B_0 = 4 \\times 10^{-3}\\text{ T}$ and current $I = 100\\sqrt{2}\\text{ A}$, the torque experienced by the loop is ___ $\\text{Wb}\\cdot\\text{A}$. ($\\pi = 3.14$)',
    options: [
      '$16 \\times 10^{-5}\\hat{k}$',
      '$5024 \\times 10^{-7}\\hat{k}$',
      '$5024 \\times 10^{-7}\\hat{i}$',
      '$5024 \\times 10^{-7}\\hat{j}$',
    ],
    correctIndex: 3,
    explanation:
      'Area $A = \\pi(2\\times 10^{-2})^2 = 4\\pi\\times 10^{-4}\\text{ m}^2$.\nMagnetic dipole moment: $\\vec{M} = IA\\hat{n} = (100\\sqrt{2})(4\\pi\\times 10^{-4})\\dfrac{\\hat{i}+\\hat{k}}{\\sqrt{2}} = 4\\pi\\times 10^{-2}(\\hat{i} + \\hat{k})\\text{ A}\\cdot\\text{m}^2$.\nTorque: $\\vec{\\tau} = \\vec{M} \\times \\vec{B} = (4\\pi\\times 10^{-2})(4\\times 10^{-3})(\\hat{i}+\\hat{k})\\times(3\\hat{i}+2\\hat{k})$.\nSince $(\\hat{i}+\\hat{k})\\times(3\\hat{i}+2\\hat{k}) = -2\\hat{j} + 3\\hat{j} = \\hat{j}$, we get $\\vec{\\tau} = 16\\pi\\times 10^{-5}\\hat{j} = 5024\\times 10^{-7}\\hat{j}\\text{ Wb}\\cdot\\text{A}$.',
  },
  {
    ...base(14, 'Electromagnetic Induction', 'Self-Induced EMF in a Long Solenoid', 'Easy'),
    prompt:
      'A $30\\text{ cm}$ long solenoid has $10\\text{ turns per cm}$ and area of $5\\text{ cm}^2$. The current through the solenoid coil varies from $2\\text{ A}$ to $4\\text{ A}$ in $3.14\\text{ s}$. The e.m.f. induced in the coil is $\\alpha \\times 10^{-5}\\text{ V}$. The value $\\alpha$ is ___.',
    options: ['$60$', '$12$', '$120$', '$34$'],
    correctIndex: 1,
    explanation:
      'Here $l = 0.3\\text{ m}$, $n = 1000\\text{ m}^{-1}$, $A = 5\\times 10^{-4}\\text{ m}^2$.\nSelf-inductance $L = \\mu_0 n^2 A l = (4\\pi\\times 10^{-7})(10^6)(5\\times 10^{-4})(0.3) = 6\\pi\\times 10^{-5}\\text{ H}$.\nInduced emf $e = L\\dfrac{\\Delta I}{\\Delta t} = 6\\pi\\times 10^{-5} \\times \\dfrac{2}{3.14} = 12 \\times 10^{-5}\\text{ V} \\implies \\alpha = 12$.',
  },
  {
    ...base(15, 'Electromagnetic Waves', 'Identifying EM Spectrum Region from Power and Photon Rate', 'Easy'),
    prompt:
      'A monochromatic source of light operating at $15\\text{ kW}$ emits $2.5 \\times 10^{22}\\text{ photons/s}$. The region of an electromagnetic spectrum to which the emitted electromagnetic radiation belongs to ___. (Take $h = 6.6 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$ and $c = 3 \\times 10^8\\text{ m/s}$).',
    options: ['Microwave', 'Infrared', 'Visible', 'Ultraviolet'],
    correctIndex: 3,
    explanation:
      'Energy per photon: $E = \\dfrac{P}{n} = \\dfrac{15\\times 10^3}{2.5\\times 10^{22}} = 6\\times 10^{-19}\\text{ J}$.\nWavelength: $\\lambda = \\dfrac{hc}{E} = \\dfrac{6.6\\times 10^{-34} \\times 3\\times 10^8}{6\\times 10^{-19}} = 3.3\\times 10^{-7}\\text{ m} = 330\\text{ nm}$, which lies in the ultraviolet region.',
  },
  {
    ...base(16, 'Ray Optics and Optical Instruments', 'Snell Law Applied to Vector Ray Directions at Planar Interface', 'Moderate'),
    prompt:
      'Light ray incident along a vector $\\overrightarrow{AO}$ ($\\overrightarrow{AO} = 2\\hat{i} - 3\\hat{j}$) emerges out along vector $\\overrightarrow{OB}$ ($\\overrightarrow{OB} = C\\hat{i} - 4\\hat{j}$) as shown in the figure below. The value of $C$ is ___.',
    imageUrl: `${IMG}/q16.png`,
    options: ['$1.6$', '$0.16$', '$11.6$', '$16$'],
    correctIndex: 0,
    explanation:
      'The normal lies along the $y$-axis, so $\\sin\\alpha = \\dfrac{2}{\\sqrt{2^2 + 3^2}} = \\dfrac{2}{\\sqrt{13}}$ and $\\sin\\beta = \\dfrac{C}{\\sqrt{C^2 + 16}}$.\nBy Snell\'s law, $\\mu_1 \\sin\\alpha = \\mu_2 \\sin\\beta$:\n$$1\\cdot\\frac{2}{\\sqrt{13}} = 1.5\\cdot\\frac{C}{\\sqrt{C^2 + 16}} \\implies \\frac{4}{13} = \\frac{9C^2}{4(C^2 + 16)} \\implies 101C^2 = 256 \\implies C = \\frac{16}{\\sqrt{101}} \\approx 1.6$$',
  },
  {
    ...base(17, 'Ray Optics and Optical Instruments', 'Silvered Equiconvex Lens Coincident Object and Image Position', 'Moderate'),
    prompt:
      'A thin biconvex lens is prepared from the glass ($\\mu = 1.5$) both curved surfaces of which have equal radii of $20\\text{ cm}$ each. Left side surface of the lens is silvered from outside to make it reflecting. To have the position of image and object at the same place, the object should be placed, from the lens at a distance of ___ $\\text{cm}$.',
    options: ['$10$', '$12.5$', '$13$', '$13.5$'],
    correctIndex: 0,
    explanation:
      'Lens power: $P_L = \\dfrac{1}{f_L} = (1.5 - 1)\\left(\\dfrac{2}{20}\\right) = \\dfrac{1}{20}\\text{ cm}^{-1}$.\nSilvered concave mirror power: $P_M = \\dfrac{1}{f_M} = \\dfrac{2}{R} = \\dfrac{1}{10}\\text{ cm}^{-1}$.\nEquivalent mirror power: $P_{\\text{eq}} = 2P_L + P_M = \\dfrac{2}{20} + \\dfrac{1}{10} = \\dfrac{1}{5}\\text{ cm}^{-1} \\implies F_{\\text{eq}} = 5\\text{ cm}$.\nObject and image coincide at the centre of curvature: $u = 2F_{\\text{eq}} = 10\\text{ cm}$.',
  },
  {
    ...base(18, 'Dual Nature of Radiation and Matter', 'Work Function from Photoelectric Kinetic Energies at Wavelength Ratio 2:1', 'Easy'),
    prompt:
      '$K_1$ and $K_2$ be the maximum kinetic energies of photoelectrons emitted from a surface of a given material for the light of wavelength $\\lambda_1$ and $\\lambda_2$, respectively. If $\\lambda_1 = 2\\lambda_2$ then the work function of material is given by:',
    options: ['$K_2 + 2K_1$', '$2K_2 - K_1$', '$K_1 - 2K_2$', '$K_2 - 2K_1$'],
    correctIndex: 3,
    explanation:
      'From $K_1 = \\dfrac{hc}{2\\lambda_2} - \\phi$ and $K_2 = \\dfrac{hc}{\\lambda_2} - \\phi$, multiplying the first by $2$ gives $2K_1 = (K_2 + \\phi) - 2\\phi = K_2 - \\phi \\implies \\phi = K_2 - 2K_1$.',
  },
  {
    ...base(19, 'Nuclei', 'Ratio of Alpha Particle Kinetic Energies in Spontaneous Alpha Decay', 'Easy'),
    prompt:
      'Two radioactive substances $A$ and $B$ of mass numbers $200$ and $212$ respectively, shows spontaneous $\\alpha$-decay with same $Q$ value of $1\\text{ MeV}$. The ratio of energies of $\\alpha$-rays produced by $A$ and $B$ is ___.',
    options: ['$\\dfrac{2548}{2650}$', '$\\dfrac{2706}{2646}$', '$\\dfrac{2597}{2600}$', '$\\dfrac{2862}{2499}$'],
    correctIndex: 2,
    explanation:
      'By conservation of momentum and energy, $K_\\alpha = \\dfrac{A - 4}{A}Q$.\n$$\\frac{K_{\\alpha,A}}{K_{\\alpha,B}} = \\frac{196/200}{208/212} = \\frac{49}{50} \\times \\frac{53}{52} = \\frac{2597}{2600}$$',
  },
  {
    ...base(20, 'Semiconductor Electronics', 'Output Waveform of a Logic Gate Circuit', 'Easy'),
    prompt: 'The output $Y$ for the given inputs $A$ and $B$ to the circuit is:',
    imageUrl: `${IMG}/q20.png`,
    options: ['Waveform A', 'Waveform B', 'Waveform C', 'Waveform D'],
    optionImages: [`${IMG}/q20a.png`, `${IMG}/q20b.png`, `${IMG}/q20c.png`, `${IMG}/q20d.png`],
    correctIndex: 1,
    explanation:
      'The circuit computes $Y = (A \\cdot B) + (\\bar{A} \\cdot B) = B(A + \\bar{A}) = B$.\nThus $Y$ follows input $B$ directly: $Y = 1$ for $t \\in [0, 2]\\text{ s}$ and $Y = 0$ for $t \\in [2, 3]\\text{ s}$, matching waveform (B).',
  },
  {
    ...base(21, 'Kinematics', 'Ratio of Momenta After 10 Seconds from Distance in 5th Second', 'Easy', 'numerical'),
    prompt:
      'Two masses of $3.4\\text{ kg}$ and $2.5\\text{ kg}$ are accelerated from an initial speed of $5\\text{ m/s}$ and $12\\text{ m/s}$, respectively. The distances traversed by the masses in the $5^{\\text{th}}$ second are $104\\text{ m}$ and $129\\text{ m}$, respectively. The ratio of their momenta after $10\\text{ s}$ is $\\dfrac{x}{8}$. The value of $x$ is ___.',
    numericalAnswer: '9',
    explanation:
      'Using $S_n = u + \\dfrac{a}{2}(2n - 1)$ for $n = 5$:\n- $104 = 5 + \\frac{9}{2}a_1 \\implies a_1 = 22\\text{ m/s}^2$, so $v_1(10) = 5 + 220 = 225\\text{ m/s}$, $p_1 = 3.4 \\times 225 = 765\\text{ kg}\\cdot\\text{m/s}$.\n- $129 = 12 + \\frac{9}{2}a_2 \\implies a_2 = 26\\text{ m/s}^2$, so $v_2(10) = 12 + 260 = 272\\text{ m/s}$, $p_2 = 2.5 \\times 272 = 680\\text{ kg}\\cdot\\text{m/s}$.\nRatio $\\dfrac{p_1}{p_2} = \\dfrac{765}{680} = \\dfrac{9}{8} \\implies x = 9$.',
  },
  {
    ...base(22, 'Electrostatic Potential and Capacitance', 'Relative Permittivity from Resistance-Capacitance Product', 'Easy', 'numerical'),
    prompt:
      'A parallel plate capacitor is having separation between plates $0.885\\text{ mm}$. It has a capacitance of $1\\ \\mu\\text{F}$ when the space between the plates is filled with an insulating material of resistivity $1 \\times 10^{13}\\ \\Omega\\text{m}$ and resistance $17.7 \\times 10^{14}\\ \\Omega$. Relative permittivity of the insulating material is $\\alpha \\times 10^7$. The value of $\\alpha$ is ___. (Take permittivity of free space $= 8.85 \\times 10^{-12}\\text{ F/m}$)',
    numericalAnswer: '2',
    explanation:
      'Since $R = \\dfrac{\\rho d}{A}$ and $C = \\dfrac{\\varepsilon_0 \\varepsilon_r A}{d}$, we have $RC = \\rho \\varepsilon_0 \\varepsilon_r$.\n$$\\varepsilon_r = \\frac{RC}{\\rho\\varepsilon_0} = \\frac{(17.7\\times 10^{14})(10^{-6})}{(10^{13})(8.85\\times 10^{-12})} = 2 \\times 10^7 \\implies \\alpha = 2$$',
  },
  {
    ...base(23, 'Current Electricity', 'Steady-State Charge Stored in Capacitor in Ladder Network', 'Moderate', 'numerical'),
    prompt:
      'The stored charge in the capacitor in steady state of the following circuit is ___ $\\mu\\text{C}$.',
    imageUrl: `${IMG}/q23.png`,
    numericalAnswer: '200',
    explanation:
      'In steady state, no current flows through the $100\\ \\mu\\text{F}$ capacitor or the $10\\ \\Omega$ series resistor, so $V_C$ equals the voltage across the rightmost vertical $4\\ \\Omega$ resistor.\nThe rightmost branch ($4 + 4 + 2 = 10\\ \\Omega$) is in parallel with the middle $10\\ \\Omega$ resistor, giving $R_{\\text{mid}} = 5\\ \\Omega$.\nThe main loop across the $12\\text{ V}$ battery has $R_{\\text{total}} = 5 + 5 + 2 = 12\\ \\Omega$, so $I = 1\\text{ A}$, $V_{\\text{mid}} = 5\\text{ V}$, and $I_{\\text{right}} = \\dfrac{5}{10} = 0.5\\text{ A}$.\nVoltage across the $4\\ \\Omega$ resistor $= 0.5 \\times 4 = 2\\text{ V}$, so $Q = CV = 100\\ \\mu\\text{F} \\times 2\\text{ V} = 200\\ \\mu\\text{C}$.',
  },
  {
    ...base(24, 'Moving Charges and Magnetism', 'Helical Pitch Distance Over 5 Revolutions in Magnetic Field', 'Easy', 'numerical'),
    prompt:
      'A $5\\text{ mg}$ particle carrying a charge of $5\\pi \\times 10^{-6}\\text{ C}$ is moving with velocity of $(3\\hat{i} + 2\\hat{k}) \\times 10^{-2}\\text{ m/s}$ in a region having magnetic field $\\vec{B} = 0.1\\hat{k}\\text{ Wb/m}^2$. It moves a distance of $\\alpha$ meter along $\\hat{k}$ when it completes $5$ revolutions. The value of $\\alpha$ is ___.',
    numericalAnswer: '2',
    explanation:
      'Time period of one revolution: $T = \\dfrac{2\\pi m}{qB} = \\dfrac{2\\pi (5\\times 10^{-6})}{(5\\pi\\times 10^{-6})(0.1)} = 20\\text{ s}$.\nTime for $5$ revolutions $= 100\\text{ s}$.\nDistance along $\\hat{k}$: $\\alpha = v_{\\parallel} \\cdot 5T = (2\\times 10^{-2})(100) = 2\\text{ m}$.',
  },
  {
    ...base(25, 'Wave Optics', 'Minimum Objective Diameter of Telescope for Given Angular Resolution', 'Easy', 'numerical'),
    prompt:
      'Some distant star is to be observed by some telescope of diameter of objective lens $a$, at an angular resolution of $3.0 \\times 10^{-7}\\text{ radian}$. If the wavelength of light from the star reaching the telescope is $500\\text{ nm}$, the minimum diameter of the objective lens of the telescope is ___ $\\text{cm}$. (nearest integer)',
    numericalAnswer: '203',
    explanation:
      'By Rayleigh\'s criterion, $\\Delta\\theta = \\dfrac{1.22\\lambda}{a}$:\n$$a = \\frac{1.22 \\times 500 \\times 10^{-9}}{3.0 \\times 10^{-7}} = \\frac{6.1}{3.0} \\approx 2.0333\\text{ m} = 203.33\\text{ cm} \\approx 203\\text{ cm}$$',
  },
];
