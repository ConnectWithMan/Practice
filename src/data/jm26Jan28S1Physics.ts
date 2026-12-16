import type { Question } from '../types/exam';

export const JEE_2026_28JAN_S1_TEST_ID = 'jee-pyq-2026-28jan-s1';

const IMG = '/assets/jee-main-2026-28jan-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-28j1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_28JAN_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (28 Jan Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_28JAN_S1_PHYSICS: Question[] = [
  {
    ...base(1, 'Kinematics', 'Free Fall at Regular Time Intervals', 'Easy'),
    prompt:
      'Water drops fall from a tap on the floor, $5\\text{ m}$ below, at regular intervals of time; the first drop strikes the floor when the sixth drop begins to fall. The height at which the fourth drop will be from ground, at the instant when the first drop strikes the ground is ___ $\\text{m}$. ($g = 10\\text{ m/s}^2$)',
    options: ['$4.2$', '$2.5$', '$4.0$', '$3.8$'],
    correctIndex: 0,
    explanation:
      'Time taken by the first drop to fall $5\\text{ m}$:\n$$5 = \\frac{1}{2}(10)t^2 \\implies t = 1\\text{ s}$$\n\nSince the first drop strikes when the sixth drop starts, there are $5$ equal intervals, so each interval is $T = \\dfrac{1}{5} = 0.2\\text{ s}$.\n\nWhen the first drop hits the floor, the fourth drop has fallen for $t_4 = 2T = 0.4\\text{ s}$, covering distance:\n$$s_4 = \\frac{1}{2}(10)(0.4)^2 = 0.8\\text{ m}$$\n\nHeight of the fourth drop above the ground $= 5 - 0.8 = 4.2\\text{ m}$.',
  },
  {
    ...base(2, 'Laws of Motion', 'Friction on an Inclined Plane', 'Easy'),
    prompt:
      'A block of mass $5\\text{ kg}$ is moving on an inclined plane which makes an angle of $30^\\circ$ with the horizontal. Friction coefficient between the block and inclined plane surface is $\\dfrac{\\sqrt{3}}{2}$. The force to be applied on the block so that the block will move down without acceleration is ___ $\\text{N}$. ($g = 10\\text{ m/s}^2$)',
    options: ['$25$', '$7.5$', '$12.5$', '$15$'],
    correctIndex: 2,
    explanation:
      'Downward component of weight along the incline:\n$$mg\\sin 30^\\circ = 5 \\times 10 \\times 0.5 = 25\\text{ N}$$\n\nNormal reaction and kinetic friction opposing downward motion:\n$$N = mg\\cos 30^\\circ = 50 \\times \\frac{\\sqrt{3}}{2} = 25\\sqrt{3}\\text{ N}$$\n$$f = \\mu N = \\frac{\\sqrt{3}}{2} \\times 25\\sqrt{3} = 37.5\\text{ N}$$\n\nFor uniform downward velocity (zero acceleration), an additional downward force $F$ must satisfy:\n$$mg\\sin 30^\\circ + F = f \\implies 25 + F = 37.5 \\implies F = 12.5\\text{ N}$$',
  },
  {
    ...base(3, 'Laws of Motion', 'Motion in a Resistive Medium and Terminal Velocity', 'Easy'),
    prompt:
      'A particle of mass $m$ falls from rest through a resistive medium having resistive force, $F = -kv$, where $v$ is the velocity of the particle and $k$ is a constant. Which of the following graphs represents velocity ($v$) versus time ($t$)?',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    optionImages: [`${IMG}/q03a.png`, `${IMG}/q03b.png`, `${IMG}/q03c.png`, `${IMG}/q03d.png`],
    correctIndex: 0,
    explanation:
      'The equation of motion is:\n$$m\\frac{dv}{dt} = mg - kv \\implies v(t) = \\frac{mg}{k}\\left(1 - e^{-(k/m)t}\\right)$$\n\nAt $t = 0$, $v = 0$ and the slope $dv/dt = g$ is maximum. As $t$ increases, the velocity increases with decreasing slope and asymptotically approaches the terminal velocity $v_t = mg/k$, matching Graph (A).',
  },
  {
    ...base(4, 'Rotational Motion', 'Moment of Inertia and Angular Acceleration of Two-Disc System', 'Moderate'),
    prompt:
      'Two circular discs of radius each $10\\text{ cm}$ are joined at their centres by a rod of length $30\\text{ cm}$ and mass $600\\text{ gm}$ as shown in figure. If the mass of each disc is $600\\text{ gm}$ and applied torque between two discs is $43 \\times 10^5\\text{ dyne}\\cdot\\text{cm}$, the angular acceleration of the discs about the given axis $AB$ is ___ $\\text{rad/s}^2$.',
    imageUrl: `${IMG}/q04.png`,
    options: ['$11$', '$22$', '$100$', '$27$'],
    correctIndex: 0,
    explanation:
      'Here $m = 600\\text{ g}$ for each disc and the rod, disc radius $R = 10\\text{ cm}$, and rod length $L = 30\\text{ cm} = 3R$. The axis $AB$ lies perpendicular to the rod at $d_1 = 10\\text{ cm} = R$ from the left disc, $d_2 = 20\\text{ cm} = 2R$ from the right disc, and $d_{\\text{rod}} = 5\\text{ cm} = R/2$ from the rod centre.\n\nTotal moment of inertia about $AB$:\n$$I = \\left(\\frac{1}{4}mR^2 + mR^2\\right) + \\left(\\frac{1}{4}mR^2 + m(2R)^2\\right) + \\left(\\frac{m(3R)^2}{12} + m\\left(\\frac{R}{2}\\right)^2\\right)$$\n$$I = \\left(\\frac{5}{4} + \\frac{17}{4} + 1\\right)mR^2 = \\frac{13}{2}mR^2 = \\frac{13}{2} \\times 600 \\times 10^2 = 39 \\times 10^4\\text{ g}\\cdot\\text{cm}^2$$\n\nAngular acceleration:\n$$\\alpha = \\frac{\\tau}{I} = \\frac{43 \\times 10^5}{39 \\times 10^4} = \\frac{430}{39} \\approx 11\\text{ rad/s}^2$$',
  },
  {
    ...base(5, 'Mechanical Properties of Solids', "Young's Modulus Comparison", 'Easy'),
    prompt:
      'Two wires $A$ and $B$ made of different materials of lengths $6.0\\text{ cm}$ and $5.4\\text{ cm}$, respectively and area of cross sections $3.0 \\times 10^{-5}\\text{ m}^2$ and $4.5 \\times 10^{-5}\\text{ m}^2$, respectively are stretched by the same magnitude under a given load. The ratio of the Young\'s modulus of $A$ to that of $B$ is $x : 3$. The value of $x$ is ___.',
    options: ['$2$', '$1$', '$4$', '$5$'],
    correctIndex: 3,
    explanation:
      'Since $Y = \\dfrac{FL}{A\\Delta L}$ and both load $F$ and extension $\\Delta L$ are identical:\n$$\\frac{Y_A}{Y_B} = \\frac{L_A}{L_B} \\cdot \\frac{A_B}{A_A} = \\frac{6.0}{5.4} \\times \\frac{4.5 \\times 10^{-5}}{3.0 \\times 10^{-5}} = \\frac{10}{9} \\times \\frac{3}{2} = \\frac{5}{3}$$\n\nComparing with $x : 3$ gives $x = 5$.',
  },
  {
    ...base(6, 'Thermal Properties of Matter', 'Calorimetry and Phase Change of Ice-Water Mixture', 'Easy'),
    prompt:
      '$10\\text{ kg}$ of ice at $-10^\\circ\\text{C}$ is added to $100\\text{ kg}$ of water to lower its temperature from $25^\\circ\\text{C}$. Consider no heat exchange to surroundings. The decrement to the temperature of water is ___ $^\\circ\\text{C}$. (specific heat of ice $= 2100\\text{ J/kg}\\cdot^\\circ\\text{C}$, specific heat of water $= 4200\\text{ J/kg}\\cdot^\\circ\\text{C}$, latent heat of fusion of ice $= 3.36 \\times 10^5\\text{ J/kg}$)',
    options: ['$6.67$', '$11.6$', '$15$', '$10$'],
    correctIndex: 3,
    explanation:
      'Heat available if $100\\text{ kg}$ of water cools from $25^\\circ\\text{C}$ to $0^\\circ\\text{C}$:\n$$Q_{\\text{avail}} = 100 \\times 4200 \\times 25 = 10.5 \\times 10^6\\text{ J}$$\n\nHeat required to warm $10\\text{ kg}$ ice from $-10^\\circ\\text{C}$ to $0^\\circ\\text{C}$ and melt it completely:\n$$Q_{\\text{req}} = 10 \\times 2100 \\times 10 + 10 \\times 3.36 \\times 10^5 = (0.21 + 3.36) \\times 10^6 = 3.57 \\times 10^6\\text{ J}$$\n\nRemaining heat warms the combined $110\\text{ kg}$ of water from $0^\\circ\\text{C}$ to final temperature $T_f$:\n$$T_f = \\frac{(10.5 - 3.57) \\times 10^6}{110 \\times 4200} = \\frac{6.93 \\times 10^6}{4.62 \\times 10^5} = 15^\\circ\\text{C}$$\n\nDecrement in water temperature $= 25 - 15 = 10^\\circ\\text{C}$.',
  },
  {
    ...base(7, 'Thermal Properties of Matter', 'Heating Curve of Water', 'Easy'),
    prompt:
      'Which of the following best represents the temperature versus heat supplied graph for water, in the range of $-20^\\circ\\text{C}$ to $120^\\circ\\text{C}$?',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    optionImages: [`${IMG}/q07a.png`, `${IMG}/q07b.png`, `${IMG}/q07c.png`, `${IMG}/q07d.png`],
    correctIndex: 3,
    explanation:
      'From $-20^\\circ\\text{C}$ to $0^\\circ\\text{C}$, ice warms linearly; at $0^\\circ\\text{C}$, temperature remains constant (horizontal plateau) during melting; from $0^\\circ\\text{C}$ to $100^\\circ\\text{C}$, liquid water warms linearly; at $100^\\circ\\text{C}$, temperature stays constant (second horizontal plateau) during boiling; above $100^\\circ\\text{C}$, steam warms linearly up to $120^\\circ\\text{C}$. Graph (D) displays both horizontal plateaus at $0^\\circ\\text{C}$ and $100^\\circ\\text{C}$ starting below $0^\\circ\\text{C}$.',
  },
  {
    ...base(8, 'Thermodynamics', 'Work Done in a Cyclic Process from p-V Equation', 'Moderate'),
    prompt:
      'In the following $p - V$ diagram the equation of state along the curved path is given by $(V - 2)^2 = 4ap$ where $a$ is a constant. The total work done in the closed path is:',
    imageUrl: `${IMG}/q08.png`,
    options: ['$+\\dfrac{1}{3a}$', '$-\\dfrac{1}{3a}$', '$\\dfrac{1}{2a}$', '$-\\dfrac{1}{a}$'],
    correctIndex: 1,
    explanation:
      'Along the curved path $A \\to B \\to C$, $p = \\dfrac{(V - 2)^2}{4a}$, with $p = \\dfrac{1}{4a}$ at both $V = 1$ and $V = 3$.\n\nWork done along $A \\to B \\to C$:\n$$W_{ABC} = \\int_{1}^{3} \\frac{(V - 2)^2}{4a}\\,dV = \\frac{1}{4a}\\left[\\frac{(V - 2)^3}{3}\\right]_{1}^{3} = \\frac{1}{4a} \\cdot \\frac{2}{3} = \\frac{1}{6a}$$\n\nWork done along the isobaric return path $C \\to A$:\n$$W_{CA} = \\frac{1}{4a}(1 - 3) = -\\frac{1}{2a}$$\n\nTotal work in the cycle:\n$$W_{\\text{total}} = \\frac{1}{6a} - \\frac{1}{2a} = -\\frac{1}{3a}$$',
  },
  {
    ...base(9, 'Electrostatic Potential and Capacitance', 'Electrostatic Potential Energy of Three Point Charges', 'Easy'),
    prompt:
      'Two point charges of $1\\text{ nC}$ and $2\\text{ nC}$ are placed at the two corners of an equilateral triangle of side $3\\text{ cm}$. The work done in bringing a charge of $3\\text{ nC}$ from infinity to the third corner of the triangle is ___ $\\mu\\text{J}$. $\\left(\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2\\right)$',
    options: ['$27$', '$5.4$', '$2.7$', '$3.3$'],
    correctIndex: 2,
    explanation:
      'Potential at the third corner (distance $r = 0.03\\text{ m}$ from both charges):\n$$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 + q_2}{r} = 9 \\times 10^9 \\times \\frac{(1 + 2) \\times 10^{-9}}{0.03} = 900\\text{ V}$$\n\nWork done in bringing $q_3 = 3\\text{ nC}$ from infinity:\n$$W = q_3 V = 3 \\times 10^{-9} \\times 900 = 2.7 \\times 10^{-6}\\text{ J} = 2.7\\,\\mu\\text{J}$$',
  },
  {
    ...base(10, 'Current Electricity', 'Internal Resistance of a Cell Using Potentiometer', 'Easy'),
    prompt:
      'In a potentiometer, when the cell in the secondary circuit is shunted with $4\\,\\Omega$ resistance, the balance is obtained at the length $120\\text{ cm}$ of wire. Now when the same cell is shunted with $12\\,\\Omega$ resistance, the balance is shifted to a length of $180\\text{ cm}$. The internal resistance of cell is ___ $\\Omega$.',
    options: ['$4$', '$12$', '$6$', '$3$'],
    correctIndex: 0,
    explanation:
      'When shunted by resistance $R$, the terminal voltage is $V = \\dfrac{ER}{R + r} \\propto l$. Therefore:\n$$\\frac{l_2}{l_1} = \\frac{R_2(R_1 + r)}{R_1(R_2 + r)} \\implies \\frac{180}{120} = \\frac{12(4 + r)}{4(12 + r)}$$\n$$\\frac{3}{2} = \\frac{3(4 + r)}{12 + r} \\implies 12 + r = 8 + 2r \\implies r = 4\\,\\Omega$$',
  },
  {
    ...base(11, 'Current Electricity', 'Series and Parallel Grouping of Identical Cells', 'Easy'),
    prompt:
      'For the two cells having same EMF $E$ and internal resistance $r$, the current passing through the external resistor $6\\,\\Omega$ is same when both the cells are connected either in parallel or in series. The value of internal resistance $r$ is ___ $\\Omega$.',
    options: ['$6$', '$3$', '$4$', '$9$'],
    correctIndex: 0,
    explanation:
      'Current in series combination: $I_s = \\dfrac{2E}{2r + 6}$.\nCurrent in parallel combination: $I_p = \\dfrac{E}{r/2 + 6} = \\dfrac{2E}{r + 12}$.\n\nSetting $I_s = I_p$:\n$$2r + 6 = r + 12 \\implies r = 6\\,\\Omega$$',
  },
  {
    ...base(12, 'Moving Charges and Magnetism', 'Magnetic Field on the Axis of a Circular Loop', 'Easy'),
    prompt:
      'The magnetic field at the centre of a current carrying circular loop of radius $R$ is $16\\,\\mu\\text{T}$. The magnetic field at a distance $x = \\sqrt{3}R$ on its axis from the centre is ___ $\\mu\\text{T}$.',
    options: ['$4$', '$2$', '$2\\sqrt{2}$', '$8$'],
    correctIndex: 1,
    explanation:
      'Magnetic field on the axis of a circular loop:\n$$B(x) = \\frac{B_{\\text{centre}} R^3}{(R^2 + x^2)^{3/2}}$$\n\nAt $x = \\sqrt{3}R$, $(R^2 + 3R^2)^{3/2} = (4R^2)^{3/2} = 8R^3$, so:\n$$B(\\sqrt{3}R) = \\frac{B_{\\text{centre}}}{8} = \\frac{16}{8} = 2\\,\\mu\\text{T}$$',
  },
  {
    ...base(13, 'Moving Charges and Magnetism', 'Magnetic Force Between Three Parallel Current-Carrying Wires', 'Easy'),
    prompt:
      'Three long straight wires carrying current are arranged mutually parallel as shown in the figure. The force experienced by $15\\text{ cm}$ length of wire $Q$ is ___.',
    imageUrl: `${IMG}/q13.png`,
    options: [
      '$6 \\times 10^{-6}\\text{ N}$ towards $P$',
      '$6 \\times 10^{-7}\\text{ N}$ towards $P$',
      '$6 \\times 10^{-7}\\text{ N}$ towards $R$',
      '$6 \\times 10^{-6}\\text{ N}$ towards $R$',
    ],
    correctIndex: 3,
    explanation:
      'Wires $P$ ($3\\text{ A}$ upward) and $Q$ ($1\\text{ A}$ downward) carry opposite currents, so $P$ repels $Q$ towards $R$:\n$$\\frac{F_{QP}}{L} = \\frac{\\mu_0 I_P I_Q}{2\\pi d_{PQ}} = \\frac{2 \\times 10^{-7} \\times 3 \\times 1}{0.03} = 2 \\times 10^{-5}\\text{ N/m}$$\n\nWires $Q$ ($1\\text{ A}$ downward) and $R$ ($2\\text{ A}$ downward) carry currents in the same direction, so $R$ attracts $Q$ towards $R$:\n$$\\frac{F_{QR}}{L} = \\frac{\\mu_0 I_Q I_R}{2\\pi d_{QR}} = \\frac{2 \\times 10^{-7} \\times 1 \\times 2}{0.02} = 2 \\times 10^{-5}\\text{ N/m}$$\n\nBoth forces point towards $R$, giving net force on $L = 0.15\\text{ m}$:\n$$F = (2 + 2) \\times 10^{-5} \\times 0.15 = 6 \\times 10^{-6}\\text{ N towards } R$$',
  },
  {
    ...base(14, 'Alternating Current', 'RMS Value of a Linearly Varying Current', 'Easy'),
    prompt:
      'The electric current in the circuit is given as $i = i_0 (t / T)$. The r.m.s current for the period $t = 0$ to $t = T$ is ___.',
    options: ['$i_0$', '$\\dfrac{i_0}{\\sqrt{6}}$', '$\\dfrac{i_0}{\\sqrt{3}}$', '$\\dfrac{i_0}{\\sqrt{2}}$'],
    correctIndex: 2,
    explanation:
      'Using the definition of RMS current:\n$$I_{\\text{rms}} = \\sqrt{\\frac{1}{T}\\int_0^T i_0^2 \\left(\\frac{t}{T}\\right)^2 dt} = i_0 \\sqrt{\\frac{1}{T^3}\\left[\\frac{t^3}{3}\\right]_0^T} = \\frac{i_0}{\\sqrt{3}}$$',
  },
  {
    ...base(15, 'Electromagnetic Waves', 'Refractive Index from Electric Field Wave Equation', 'Easy'),
    prompt:
      'The electric field of an electromagnetic wave travelling through a medium is given by $\\vec{E}(x, t) = 25\\sin(2.0 \\times 10^{15} t - 10^7 x)\\,\\hat{n}$, then the refractive index of the medium is ___. (All given measurements are in SI units)',
    options: ['$1.5$', '$1.2$', '$1.7$', '$2$'],
    correctIndex: 0,
    explanation:
      'Comparing with $E = E_0\\sin(\\omega t - kx)$, we have $\\omega = 2.0 \\times 10^{15}\\text{ rad/s}$ and $k = 10^7\\text{ m}^{-1}$.\n\nWave speed in the medium:\n$$v = \\frac{\\omega}{k} = \\frac{2.0 \\times 10^{15}}{10^7} = 2.0 \\times 10^8\\text{ m/s}$$\n\nRefractive index:\n$$n = \\frac{c}{v} = \\frac{3.0 \\times 10^8}{2.0 \\times 10^8} = 1.5$$',
  },
  {
    ...base(16, 'Ray Optics and Optical Instruments', 'Lens Maker Formula and Equal Power Lenses', 'Moderate'),
    prompt:
      'The magnitudes of power of a biconvex lens (refractive index $1.5$) and that of a plano-concave lens (refractive index $= 1.7$) are same. If the curvature of plano-concave lens exactly matches with the curvature of back surface of the biconvex lens, then ratio of radius of curvature of front and back surface of the biconvex lens is ___.',
    options: ['$5 : 12$', '$12 : 5$', '$5 : 2$', '$2 : 5$'],
    correctIndex: 2,
    explanation:
      'Let $R_1$ and $R_2$ be the magnitudes of the radii of curvature of the front and back surfaces of the biconvex lens.\n\nMagnitude of power of the biconvex lens:\n$$|P_1| = (1.5 - 1)\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right) = 0.5\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right)$$\n\nMagnitude of power of the plano-concave lens (curved surface radius $R_2$):\n$$|P_2| = (1.7 - 1)\\frac{1}{R_2} = \\frac{0.7}{R_2}$$\n\nEquating $|P_1| = |P_2|$:\n$$\\frac{0.5}{R_1} + \\frac{0.5}{R_2} = \\frac{0.7}{R_2} \\implies \\frac{0.5}{R_1} = \\frac{0.2}{R_2} \\implies \\frac{R_1}{R_2} = \\frac{5}{2}$$',
  },
  {
    ...base(17, 'Wave Optics', 'Wavefronts Passing Through Prism, Pinhole, and Slit', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement I: A plane wave after passing through prism remains as plane wave but passing through small pin hole may become spherical wave.\nStatement II: The curvature of a spherical wave emerging from a slit will increase for increasing slit width.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
    ],
    correctIndex: 3,
    explanation:
      'Statement I is true: a plane wavefront refracting through the flat faces of a prism remains a tilted plane wavefront, whereas passing through a tiny pinhole (comparable to wavelength) produces spherical Huygens wavelets.\n\nStatement II is false: as slit width increases, diffraction spreads less and the emerging wavefront becomes flatter, so its curvature decreases rather than increases.',
  },
  {
    ...base(18, 'Nuclei', 'Nuclear Surface Area Scaling with Mass Number', 'Easy'),
    prompt:
      'An atom ${}^{8}_{3}X$ is bombarded by shower of fundamental particles and in $10\\text{ s}$ this atom absorbed $10$ electrons, $10$ protons and $9$ neutrons. The percentage growth in the surface area of the nucleons is recorded by:',
    options: ['$250\\%$', '$150\\%$', '$900\\%$', '$125\\%$'],
    correctIndex: 3,
    explanation:
      'Nuclear radius scales as $R = R_0 A^{1/3}$, so nuclear surface area $S = 4\\pi R^2 \\propto A^{2/3}$.\n\nInitially $A_i = 8$. Electrons do not reside in the nucleus, so after absorbing $10$ protons and $9$ neutrons:\n$$A_f = 8 + 10 + 9 = 27$$\n\nTherefore:\n$$\\frac{S_f}{S_i} = \\left(\\frac{27}{8}\\right)^{2/3} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4} = 2.25$$\n\nPercentage growth in surface area $= (2.25 - 1) \\times 100\\% = 125\\%$.',
  },
  {
    ...base(19, 'Semiconductor Electronics', 'Current Through Parallel Silicon Diodes', 'Moderate'),
    prompt:
      'Assuming in forward bias condition there is a voltage drop of $0.7\\text{ V}$ across a silicon diode, the current through diode $D_1$ in the circuit is ___ $\\text{mA}$. (Assume all diodes in the given circuit are identical)',
    imageUrl: `${IMG}/q19.png`,
    options: ['$17.6$', '$18.8$', '$11.7$', '$20.15$'],
    correctIndex: 1,
    explanation:
      'Diodes $D_1$ and $D_3$ are forward biased (voltage drop $0.7\\text{ V}$ each), while diode $D_2$ is reverse biased and acts as an open circuit.\n\nTotal current through the series resistor $R_1 = 0.3\\text{ k}\\Omega = 300\\,\\Omega$:\n$$I = \\frac{12 - 0.7}{300} = \\frac{11.3}{300}\\text{ A} = 37.67\\text{ mA}$$\n\nSince $D_1$ and $D_3$ are identical and connected in parallel, the current divides equally between them:\n$$I_{D_1} = \\frac{I}{2} = \\frac{37.67}{2} \\approx 18.8\\text{ mA}$$',
  },
  {
    ...base(20, 'Units and Measurements', 'Vernier Callipers with Positive Zero Error', 'Easy'),
    prompt:
      'When both jaws of vernier callipers touch each other, zero mark of the vernier scale is right to zero mark of main scale, $4^{\\text{th}}$ mark on vernier scale coincides with certain mark on the main scale. While measuring the length of a cylinder, observer observes $15$ divisions on main scale and $5^{\\text{th}}$ division of vernier scale coincides with a main scale division. Measured length of cylinder is ___ $\\text{mm}$. (Least count of Vernier calliper $= 0.1\\text{ mm}$)',
    options: ['$15.5$', '$15.9$', '$15.1$', '$15.4$'],
    correctIndex: 2,
    explanation:
      'Since the vernier zero lies to the right of the main scale zero, the zero error is positive:\n$$e = +4 \\times \\text{LC} = +4 \\times 0.1 = +0.4\\text{ mm}$$\n\nObserved reading (with $1\\text{ MSD} = 1\\text{ mm}$):\n$$\\text{OR} = 15 + 5 \\times 0.1 = 15.5\\text{ mm}$$\n\nTrue measured length:\n$$L = \\text{OR} - e = 15.5 - 0.4 = 15.1\\text{ mm}$$',
  },
  {
    ...base(21, 'Rotational Motion', 'Radius of Gyration Using Parallel Axis Theorem', 'Easy', 'numerical'),
    prompt:
      'A solid sphere of radius $10\\text{ cm}$ is rotating about an axis which is at a distance $15\\text{ cm}$ from its centre. The radius of gyration about this axis is $\\sqrt{n}\\text{ cm}$. The value of $n$ is ___.',
    numericalAnswer: '265',
    explanation:
      'By the parallel-axis theorem, $I = I_{\\text{cm}} + Md^2$, so the radius of gyration $k$ satisfies:\n$$k^2 = k_{\\text{cm}}^2 + d^2 = \\frac{2}{5}R^2 + d^2$$\n\nSubstituting $R = 10\\text{ cm}$ and $d = 15\\text{ cm}$:\n$$k^2 = \\frac{2}{5}(10)^2 + 15^2 = 40 + 225 = 265\\text{ cm}^2$$\n\nThus $k = \\sqrt{265}\\text{ cm}$, giving $n = 265$.',
  },
  {
    ...base(22, 'Oscillations', 'Time of Maximum Potential Energy in SHM', 'Easy', 'numerical'),
    prompt:
      'The displacement of a particle, executing simple harmonic motion with time period $T$, is expressed as $x(t) = A\\sin\\omega t$, where $A$ is the amplitude. The maximum value of potential energy of this oscillator is found at $t = T / 2\\beta$. The value of $\\beta$ is ___.',
    numericalAnswer: '2',
    explanation:
      'Potential energy in SHM is $U = \\dfrac{1}{2}m\\omega^2 x^2 = \\dfrac{1}{2}m\\omega^2 A^2 \\sin^2(\\omega t)$.\n\nIt first reaches its maximum when $\\sin(\\omega t) = 1$, i.e.:\n$$\\omega t = \\frac{\\pi}{2} \\implies \\frac{2\\pi}{T} t = \\frac{\\pi}{2} \\implies t = \\frac{T}{4}$$\n\nComparing $\\dfrac{T}{4} = \\dfrac{T}{2\\beta}$ gives $\\beta = 2$.',
  },
  {
    ...base(23, 'Current Electricity', 'Equivalent Resistance of an Unbalanced Wheatstone Bridge', 'Moderate', 'numerical'),
    prompt:
      'The equivalent resistance between the points $A$ and $B$ in the following circuit is $\\dfrac{x}{5}\\,\\Omega$. The value of $x$ is ___.',
    imageUrl: `${IMG}/q23.png`,
    numericalAnswer: '21',
    explanation:
      'The circuit is a symmetric unbalanced bridge with top-left $6\\,\\Omega$, top-right $3\\,\\Omega$, bottom-left $3\\,\\Omega$, bottom-right $6\\,\\Omega$, and central diagonal resistor $3\\,\\Omega$.\n\nApply nodal symmetry: let $V_A = V$, $V_B = 0$, top middle node $= V_1$, bottom middle node $= V_2$. By antisymmetry, $V_1 + V_2 = V$.\n\nKCL at node $1$:\n$$\\frac{V_1 - V}{6} + \\frac{V_1 - 0}{3} + \\frac{V_1 - (V - V_1)}{3} = 0$$\n$$\\frac{V_1 - V}{6} + \\frac{3V_1 - V}{3} = 0 \\implies 7V_1 = 3V \\implies V_1 = \\frac{3}{7}V,\\; V_2 = \\frac{4}{7}V$$\n\nTotal current entering $A$:\n$$I = \\frac{V - V_1}{6} + \\frac{V - V_2}{3} = \\frac{4V}{42} + \\frac{3V}{21} = \\frac{10V}{42} = \\frac{5V}{21}$$\n\nHence $R_{AB} = \\dfrac{V}{I} = \\dfrac{21}{5}\\,\\Omega$, so $x = 21$.',
  },
  {
    ...base(24, 'Ray Optics and Optical Instruments', 'Focal Length of Convex Lens Immersed in Water', 'Easy', 'numerical'),
    prompt:
      'A convex lens of refractive index $1.5$ and focal length $f = 18\\text{ cm}$ is immersed in water. The difference in focal lengths of the given lens when it is in water and in air is $\\alpha \\times f$. The value of $\\alpha$ is ___. (refractive index of water $= 4/3$)',
    numericalAnswer: '3',
    explanation:
      'By the lens maker\'s formula:\n$$\\frac{f_{\\text{water}}}{f_{\\text{air}}} = \\frac{n_g - 1}{(n_g / n_w) - 1} = \\frac{1.5 - 1}{\\frac{1.5}{4/3} - 1} = \\frac{0.5}{1.125 - 1} = \\frac{0.5}{0.125} = 4$$\n\nSo $f_{\\text{water}} = 4f$, and the difference is:\n$$f_{\\text{water}} - f_{\\text{air}} = 4f - f = 3f \\implies \\alpha = 3$$',
  },
  {
    ...base(25, 'Dual Nature of Radiation and Matter', 'de Broglie Wavelength Ratio of Deuteron and Alpha Particle', 'Easy', 'numerical'),
    prompt:
      'The ratio of de Broglie wavelength of a deuteron with kinetic energy $E$ to that of an alpha particle with kinetic energy $2E$, is $n : 1$. The value of $n$ is ___. (Assume mass of proton $=$ mass of neutron)',
    numericalAnswer: '2',
    explanation:
      'Using $\\lambda = \\dfrac{h}{\\sqrt{2mK}}$, with $m_d = 2m_p$, $K_d = E$ and $m_\\alpha = 4m_p$, $K_\\alpha = 2E$:\n$$\\frac{\\lambda_d}{\\lambda_\\alpha} = \\sqrt{\\frac{m_\\alpha K_\\alpha}{m_d K_d}} = \\sqrt{\\frac{(4m_p)(2E)}{(2m_p)(E)}} = \\sqrt{4} = 2$$\n\nThus $n = 2$.',
  },
];
