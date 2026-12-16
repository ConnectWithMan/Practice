import type { Question } from '../types/exam';

export const JEE_2026_24JAN_S2_TEST_ID = 'jee-pyq-2026-24jan-s2';

const IMG = '/assets/jee-main-2026-24jan-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-24j2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_24JAN_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (24 Jan Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_24JAN_S2_PHYSICS: Question[] = [
  {
    ...base(1, 'Kinematics', 'Velocity-Position to Acceleration-Position Graph', 'Easy'),
    prompt:
      'The velocity ($v$) – distance ($x$) graph is shown in the figure. Which graph represents the acceleration ($a$) versus distance ($x$) variation of this system?',
    imageUrl: `${IMG}/q01.png`,
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    optionImages: [`${IMG}/q01a.png`, `${IMG}/q01b.png`, `${IMG}/q01c.png`, `${IMG}/q01d.png`],
    correctIndex: 0,
    explanation:
      'From the given $v$–$x$ plot, velocity decreases linearly with distance: $v = v_0 - kx$, where $v_0 > 0$ and $k > 0$.\n\nUsing $a = v\\dfrac{dv}{dx}$:\n$$a = (v_0 - kx)(-k) = -kv_0 + k^2 x$$\n\nThis is a straight line with a negative vertical intercept ($-kv_0$) and a positive slope ($k^2 > 0$), crossing the $x$-axis at $x = v_0/k$. Hence Graph (A) is correct.',
  },
  {
    ...base(2, 'Laws of Motion', 'Equilibrium of Hanging Chain', 'Easy'),
    prompt:
      'A flexible chain of mass $m$ hangs between two fixed points at the same level. The inclination of the chain with the horizontal at the two points of support is $30^\\circ$. Considering the equilibrium of each half of the chain, the tension of the chain at the lowest point is:',
    options: ['$\\dfrac{\\sqrt{3}}{2}mg$', '$mg$', '$\\dfrac{1}{2}mg$', '$\\sqrt{3}mg$'],
    correctIndex: 0,
    explanation:
      'Consider the equilibrium of one symmetric half of the chain (mass $m/2$). Let $T_1$ be the tension at the support and $T_0$ be the horizontal tension at the lowest point.\n\nVertical equilibrium:\n$$T_1 \\sin 30^\\circ = \\frac{mg}{2} \\implies T_1 \\cdot \\frac{1}{2} = \\frac{mg}{2} \\implies T_1 = mg$$\n\nHorizontal equilibrium:\n$$T_0 = T_1 \\cos 30^\\circ = mg \\cdot \\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{3}}{2}mg$$',
  },
  {
    ...base(3, 'Work, Energy and Power', 'Vertical Circular Motion', 'Moderate'),
    prompt:
      'In case of vertical circular motion of a particle by a thread of length $r$, if the tension in the thread is zero at an angle $30^\\circ$ as shown in the figure, the velocity at the bottom point ($A$) of the circular path is ($g =$ gravitational acceleration):',
    imageUrl: `${IMG}/q03.png`,
    options: [
      '$\\sqrt{\\dfrac{7}{2}gr}$',
      '$\\sqrt{5gr}$',
      '$\\sqrt{4gr}$',
      '$\\sqrt{\\dfrac{5}{2}gr}$',
    ],
    correctIndex: 0,
    explanation:
      'At the indicated position ($30^\\circ$ above the horizontal, i.e. $60^\\circ$ from the upper vertical), setting string tension $T = 0$ gives the radial equation:\n$$mg \\sin 30^\\circ = \\frac{mv^2}{r} \\implies v^2 = \\frac{gr}{2}$$\n\nThe vertical height raised from the lowest point $A$ is $h = r + r\\sin 30^\\circ = \\dfrac{3r}{2}$. By conservation of mechanical energy:\n$$\\frac{1}{2}mu^2 = \\frac{1}{2}mv^2 + mgh$$\n$$u^2 = \\frac{gr}{2} + 2g\\left(\\frac{3r}{2}\\right) = \\frac{7}{2}gr \\implies u = \\sqrt{\\frac{7}{2}gr}$$',
  },
  {
    ...base(4, 'Rotational Motion', 'Energy Conservation of a Pivoted Rod', 'Moderate'),
    prompt:
      'A thin uniform rod ($X$) of mass $M$ and length $L$ is pivoted at a height $\\left(\\dfrac{L}{3}\\right)$ as shown in the figure. The rod is allowed to fall from a vertical position and lie horizontally on the table. The angular velocity of this rod when it hits the table top is ($g =$ gravitational acceleration):',
    imageUrl: `${IMG}/q04.png`,
    options: [
      '$\\dfrac{3}{\\sqrt{2}}\\sqrt{\\dfrac{g}{L}}$',
      '$\\dfrac{1}{\\sqrt{2}}\\sqrt{\\dfrac{g}{L}}$',
      '$\\sqrt{\\dfrac{3g}{2L}}$',
      '$\\sqrt{\\dfrac{3g}{L}}$',
    ],
    correctIndex: 3,
    explanation:
      'The centre of mass lies at distance $d = \\dfrac{L}{2} - \\dfrac{L}{3} = \\dfrac{L}{6}$ above the pivot when vertical.\n\nMoment of inertia about the pivot (parallel-axis theorem):\n$$I = \\frac{ML^2}{12} + M\\left(\\frac{L}{6}\\right)^2 = ML^2\\left(\\frac{1}{12} + \\frac{1}{36}\\right) = \\frac{ML^2}{9}$$\n\nWhen the rod becomes horizontal, the centre of mass descends by $\\Delta h = d = L/6$. By energy conservation:\n$$Mg\\frac{L}{6} = \\frac{1}{2}I\\omega^2 = \\frac{1}{2}\\left(\\frac{ML^2}{9}\\right)\\omega^2 \\implies \\omega^2 = \\frac{3g}{L} \\implies \\omega = \\sqrt{\\frac{3g}{L}}$$',
  },
  {
    ...base(5, 'Mechanical Properties of Fluids', 'Buoyancy and Flotation', 'Easy'),
    prompt:
      'A cubical block of density $\\rho_b = 600\\text{ kg/m}^3$ floats in a liquid of density $\\rho_e = 900\\text{ kg/m}^3$. If the height of the block is $H = 8.0\\text{ cm}$, then the height of the submerged part is ___ $\\text{cm}$.',
    options: ['$6.3$', '$4.3$', '$5.3$', '$7.3$'],
    correctIndex: 2,
    explanation:
      'For flotation equilibrium, weight equals buoyant force:\n$$\\rho_b A H g = \\rho_e A h_s g \\implies h_s = \\frac{\\rho_b}{\\rho_e} H$$\n$$h_s = \\frac{600}{900} \\times 8.0 = \\frac{16}{3} \\approx 5.3\\text{ cm}$$',
  },
  {
    ...base(6, 'Thermodynamics', 'Isochoric Process on P-V Diagram', 'Easy'),
    prompt:
      '$10\\text{ mole}$ of an ideal gas is undergoing the process shown in the figure. The heat involved in the process from $P_1$ to $P_2$ is $\\alpha\\text{ Joule}$ ($P_1 = 21.7\\text{ Pa}$ and $P_2 = 30\\text{ Pa}$, $C_v = 21\\text{ J/K}\\cdot\\text{mol}$, $R = 8.3\\text{ J/mol}\\cdot\\text{K}$). The value of $\\alpha$ is:',
    imageUrl: `${IMG}/q06.png`,
    options: ['$21$', '$15$', '$28$', '$24$'],
    correctIndex: 0,
    explanation:
      'From the $P$–$V$ diagram, the transition from $P_1$ to $P_2$ occurs at constant volume $V = 1\\text{ m}^3$ (isochoric process), so $W = 0$.\n\nBy the first law of thermodynamics:\n$$Q = \\Delta U = nC_v \\Delta T = C_v \\frac{V(P_2 - P_1)}{R}$$\n$$Q = 21 \\times \\frac{1 \\times (30 - 21.7)}{8.3} = 21 \\times \\frac{8.3}{8.3} = 21\\text{ J}$$\n\nThus $\\alpha = 21$.',
  },
  {
    ...base(7, 'Waves', 'Organ Pipes and Harmonics', 'Easy'),
    prompt:
      'The fifth harmonic of a closed organ pipe is found to be in unison with the first harmonic of an open pipe. The ratio of lengths of the closed pipe to that of the open pipe is $5/x$. The value of $x$ is:',
    options: ['$3$', '$4$', '$1$', '$2$'],
    correctIndex: 3,
    explanation:
      'Equating the fifth harmonic of the closed pipe and the fundamental (first harmonic) of the open pipe:\n$$\\frac{5v}{4L_c} = \\frac{v}{2L_o} \\implies \\frac{L_c}{L_o} = \\frac{5}{2}$$\n\nComparing with $\\dfrac{5}{x}$ gives $x = 2$.',
  },
  {
    ...base(8, 'Waves', 'Intensity of a Point Source', 'Easy'),
    prompt:
      'A point source is kept at the center of a spherically enclosed detector. If the volume of the detector is increased by $8$ times, the intensity will:',
    options: [
      'increase by $64$ times',
      'increase by $8$ times',
      'decrease by $4$ times',
      'decrease by $8$ times',
    ],
    correctIndex: 2,
    explanation:
      'Since volume $V = \\dfrac{4}{3}\\pi r^3$, an $8$-fold increase in volume doubles the radius: $r\' = 2r$.\n\nFor a point source of power $P$, intensity at distance $r$ is $I = \\dfrac{P}{4\\pi r^2} \\propto \\dfrac{1}{r^2}$. Doubling $r$ reduces the intensity to $I/4$, i.e., it decreases by $4$ times.',
  },
  {
    ...base(9, 'Electrostatic Potential and Capacitance', 'Capacitors with Composite Dielectrics', 'Moderate'),
    prompt:
      'Three parallel plate capacitors each with area $A$ and separation $d$ are filled with two dielectrics ($k_1$ and $k_2$) in the following fashion. Which of the following is true? ($k_1 > k_2$)',
    imageUrl: `${IMG}/q09.png`,
    explanationImageUrl: `${IMG}/q09-sol.png`,
    options: [
      '$C_C > C_A > C_B$',
      '$C_C > C_B > C_A$',
      '$C_A > C_C > C_B$',
      '$C_B > C_C > C_A$',
    ],
    correctIndex: 2,
    explanation:
      'Let $C = \\dfrac{\\varepsilon_0 A}{d}$. Each quadrant has area $A/2$ and thickness $d/2$, giving capacitance $kC$ for dielectric constant $k$.\n\n- **Capacitor (A):** Left column has $k_1C$ in series with $k_1C$ ($= \\frac{1}{2}k_1 C$); right column has $k_1C$ in series with $k_2C$ ($= \\frac{k_1k_2}{k_1+k_2}C$). Thus:\n$$C_A = \\left(\\frac{k_1}{2} + \\frac{k_1 k_2}{k_1 + k_2}\\right)C$$\n\n- **Capacitor (B):** Left column gives $\\frac{k_1k_2}{k_1+k_2}C$ and right column gives $\\frac{k_2}{2}C$:\n$$C_B = \\left(\\frac{k_2}{2} + \\frac{k_1 k_2}{k_1 + k_2}\\right)C$$\n\n- **Capacitor (C):** Both columns have $k_1C$ and $k_2C$ in series:\n$$C_C = \\frac{2k_1 k_2}{k_1 + k_2}C$$\n\nBecause $k_1 > k_2$, the harmonic mean $\\dfrac{2k_1k_2}{k_1+k_2}$ lies strictly between $k_2$ and $k_1$, so $\\dfrac{k_1}{2} > \\dfrac{k_1k_2}{k_1+k_2} > \\dfrac{k_2}{2}$. Therefore $C_A > C_C > C_B$.',
  },
  {
    ...base(10, 'Current Electricity', 'Symmetry in Resistor Networks', 'Moderate'),
    prompt:
      'A regular hexagon is formed by six wires each of resistance $r\\,\\Omega$ and the corners are joined to the centre by wires of the same resistance. If the current enters at one corner and leaves at the opposite corner, the equivalent resistance of the hexagon between the two opposite corners will be:',
    explanationImageUrl: `${IMG}/q10-sol.png`,
    options: ['$\\dfrac{3}{4}r$', '$\\dfrac{4}{5}r$', '$\\dfrac{3}{5}r$', '$\\dfrac{5}{8}r$'],
    correctIndex: 1,
    explanation:
      'Fold the hexagon along the axis of symmetry joining the entry corner $A$, the centre $O$, and the opposite exit corner $B$. Pairs of symmetric branches become parallel, halving their resistances to $r/2$, while the two collinear central radii $AO$ and $OB$ remain $r$ each.\n\nIn the folded network, the side parallel to the central axis has resistance $r/2$, connected across two symmetric nodes that are also linked to $O$ by $r/2$ each. The sub-loop between those two symmetric nodes reduces to:\n$$r_{\\text{mid}} = \\frac{r/2 \\cdot (r/2 + r/2)}{r/2 + r} = \\frac{r}{3}$$\n\nThus the folded path beside the diameter has resistance $\\dfrac{r}{2} + \\dfrac{r}{3} + \\dfrac{r}{2} = \\dfrac{4r}{3}$, which is in parallel with the diameter $AO + OB = 2r$:\n$$R_{\\text{eq}} = \\frac{2r \\cdot \\frac{4r}{3}}{2r + \\frac{4r}{3}} = \\frac{8r^2/3}{10r/3} = \\frac{4}{5}r$$',
  },
  {
    ...base(11, 'Moving Charges and Magnetism', 'Conversion of Galvanometer to Ammeter', 'Easy'),
    prompt:
      'A moving coil galvanometer of resistance $100\\,\\Omega$ shows a full scale deflection for a current of $1\\text{ mA}$. The value of resistance required to convert this galvanometer into an ammeter, showing full scale deflection for a current of $5\\text{ mA}$, is ___ $\\Omega$.',
    options: ['$0.5$', '$2.5$', '$10$', '$25$'],
    correctIndex: 3,
    explanation:
      'Connect a shunt resistance $S$ in parallel with the galvanometer ($G = 100\\,\\Omega$, $I_g = 1\\text{ mA}$). At full-scale current $I = 5\\text{ mA}$, the shunt carries $I_s = I - I_g = 4\\text{ mA}$.\n\n$$I_g G = I_s S \\implies S = \\frac{1 \\times 100}{4} = 25\\,\\Omega$$',
  },
  {
    ...base(12, 'Current Electricity', 'Steady-State RC Circuit', 'Moderate'),
    prompt:
      'The reading of the ammeter ($A$) in steady state in the following circuit (assuming negligible internal resistance of the ammeter) is ___ $\\text{A}$.',
    imageUrl: `${IMG}/q12.png`,
    explanationImageUrl: `${IMG}/q12-sol.png`,
    options: ['$1$', '$1/2$', '$0$', '$2$'],
    correctIndex: 0,
    explanation:
      'In steady state, the capacitor acts as an open circuit, so no current flows through the diagonal branch containing the $10\\,\\mu\\text{F}$ capacitor and its series $8\\,\\Omega$ resistor.\n\nIn the remaining network, the two rightmost $8\\,\\Omega$ resistors are in parallel ($4\\,\\Omega$), which is in series with the top $4\\,\\Omega$ resistor, forming an equivalent $8\\,\\Omega$ branch.\n\nThis $8\\,\\Omega$ branch is in parallel with the left vertical $8\\,\\Omega$ resistor, giving $4\\,\\Omega$. Adding the series $1\\,\\Omega$ resistor yields total resistance $R_{\\text{total}} = 1 + 4 = 5\\,\\Omega$.\n\nTotal battery current:\n$$I = \\frac{10\\text{ V}}{5\\,\\Omega} = 2\\text{ A}$$\n\nSince the two parallel branches are each $8\\,\\Omega$, the current splits equally ($1\\text{ A}$ each). The ammeter lies in the return line of the right branch and therefore reads $1\\text{ A}$.',
  },
  {
    ...base(13, 'Moving Charges and Magnetism', 'Magnetic Field on the Axis of Circular Loops', 'Easy'),
    prompt:
      'Two identical circular loops $P$ and $Q$ each of radius $r$ are lying in parallel planes such that they have a common axis. The current through $P$ and $Q$ are $I$ and $4I$ respectively in clockwise direction as seen from $O$. The net magnetic field at $O$ is:',
    imageUrl: `${IMG}/q13.png`,
    options: [
      '$\\dfrac{3\\mu_0 I}{4\\sqrt{2}r}$ towards $Q$',
      '$\\dfrac{\\mu_0 I}{4\\sqrt{2}r}$ towards $Q$',
      '$\\dfrac{3\\mu_0 I}{4\\sqrt{2}r}$ towards $P$',
      '$\\dfrac{\\mu_0 I}{4\\sqrt{2}r}$ towards $P$',
    ],
    correctIndex: 0,
    explanation:
      'The axial magnetic field at distance $x = r$ from a loop of radius $r$ carrying current $i$ is:\n$$B = \\frac{\\mu_0 i r^2}{2(r^2 + r^2)^{3/2}} = \\frac{\\mu_0 i}{4\\sqrt{2}r}$$\n\nBy the right-hand rule, a clockwise current seen from $O$ produces a magnetic field directed away from $O$ (into the loop). Thus $B_P$ points towards $P$ and $B_Q$ points towards $Q$.\n\nSince $I_Q = 4I > I_P = I$, the net field points towards $Q$ with magnitude:\n$$B_{\\text{net}} = B_Q - B_P = \\frac{\\mu_0 (4I - I)}{4\\sqrt{2}r} = \\frac{3\\mu_0 I}{4\\sqrt{2}r}$$',
  },
  {
    ...base(14, 'Ray Optics and Optical Instruments', 'Convex Lens Formula Verification', 'Easy'),
    prompt:
      'Five persons $P_1, P_2, P_3, P_4,$ and $P_5$ recorded object distance ($u$) and image distance ($v$) using the same convex lens having power $+5\\text{ D}$ as $(25, 96)$, $(30, 62)$, $(35, 37)$, $(45, 35)$ and $(50, 32)$ respectively. Identify the correct statement:',
    options: [
      'Readings recorded by $P_3$ and $P_2$ persons are incorrect',
      'Readings recorded by $P_4$ and $P_5$ persons are incorrect',
      'Readings recorded by all persons are correct',
      'Readings recorded by $P_3$ person are incorrect',
    ],
    correctIndex: 3,
    explanation:
      'For a convex lens of power $+5\\text{ D}$, the focal length is $f = \\dfrac{100}{5} = 20\\text{ cm}$, so real-image magnitudes satisfy $\\dfrac{1}{u} + \\dfrac{1}{v} = \\dfrac{1}{20} = 0.05\\text{ cm}^{-1}$.\n\nChecking each reading:\n- $P_1$: $\\frac{1}{25} + \\frac{1}{96} = 0.0504\\text{ cm}^{-1}$ ($f \\approx 19.8\\text{ cm}$)\n- $P_2$: $\\frac{1}{30} + \\frac{1}{62} = 0.0495\\text{ cm}^{-1}$ ($f \\approx 20.2\\text{ cm}$)\n- $P_3$: $\\frac{1}{35} + \\frac{1}{37} = 0.0556\\text{ cm}^{-1}$ ($f \\approx 18.0\\text{ cm}$ — clearly inconsistent)\n- $P_4$: $\\frac{1}{45} + \\frac{1}{35} = 0.0508\\text{ cm}^{-1}$ ($f \\approx 19.7\\text{ cm}$)\n- $P_5$: $\\frac{1}{50} + \\frac{1}{32} = 0.0513\\text{ cm}^{-1}$ ($f \\approx 19.5\\text{ cm}$)\n\nOnly $P_3$\'s readings are incorrect.',
  },
  {
    ...base(15, 'Ray Optics and Optical Instruments', 'Spherical Mirror Magnification', 'Easy'),
    prompt:
      'Distance between an object and its three times magnified real image is $40\\text{ cm}$. The focal length of the mirror used is ___ $\\text{cm}$.',
    options: ['$-15/2$', '$-15$', '$-10$', '$-20$'],
    correctIndex: 1,
    explanation:
      'A concave mirror forms a real, inverted image on the same side as the object. With magnification $m = -\\dfrac{v}{u} = -3$, we have $v = 3u$.\n\nLet $u = -x$ ($x > 0$), so $v = -3x$. The separation between object and image is:\n$$|v - u| = 2x = 40\\text{ cm} \\implies x = 20\\text{ cm}$$\n\nThus $u = -20\\text{ cm}$ and $v = -60\\text{ cm}$. Using the mirror formula:\n$$\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v} = \\frac{1}{-20} + \\frac{1}{-60} = -\\frac{4}{60} = -\\frac{1}{15} \\implies f = -15\\text{ cm}$$',
  },
  {
    ...base(16, 'Wave Optics', 'Young’s Double Slit Experiment Intensity', 'Moderate'),
    prompt:
      'In Young’s double slit experiment the intensity produced by each of the individual slits is $I_0$. The distance between two slits is $2\\text{ mm}$. The distance of the screen from the slits is $10\\text{ m}$. The wavelength of light is $6000\\text{ \\AA}$. The intensity of light on the screen in front of one of the slits is:',
    options: ['$\\dfrac{I_0}{2}$', '$2I_0$', '$4I_0$', '$I_0$'],
    correctIndex: 3,
    explanation:
      'The point directly in front of one slit is at $y = \\dfrac{d}{2} = 1\\text{ mm} = 10^{-3}\\text{ m}$ from the central axis.\n\nPath difference at this point:\n$$\\Delta x = \\frac{dy}{D} = \\frac{(2 \\times 10^{-3})(10^{-3})}{10} = 2 \\times 10^{-7}\\text{ m}$$\n\nSince $\\lambda = 6000\\text{ \\AA} = 6 \\times 10^{-7}\\text{ m}$, the phase difference is:\n$$\\phi = \\frac{2\\pi}{\\lambda}\\Delta x = \\frac{2\\pi}{6 \\times 10^{-7}} \\times 2 \\times 10^{-7} = \\frac{2\\pi}{3}$$\n\nResultant intensity:\n$$I = 4I_0 \\cos^2\\left(\\frac{\\phi}{2}\\right) = 4I_0 \\cos^2\\left(\\frac{\\pi}{3}\\right) = 4I_0 \\left(\\frac{1}{4}\\right) = I_0$$',
  },
  {
    ...base(17, 'Dual Nature of Radiation and Matter', 'Photoelectric Effect and Stopping Potential', 'Easy'),
    prompt:
      'When a light of a given wavelength falls on a metallic surface the stopping potential for photoelectrons is $3.2\\text{ V}$. If a second light having wavelength twice that of the first light is used, the stopping potential drops to $0.7\\text{ V}$. The wavelength of the first light is ___ $\\text{m}$. ($h = 6.63 \\times 10^{-34}\\text{ J}\\cdot\\text{s},\\; e = 1.6 \\times 10^{-19}\\text{ C},\\; c = 3 \\times 10^8\\text{ m/s}$)',
    options: [
      '$2.5 \\times 10^{-7}$',
      '$2.2 \\times 10^{-8}$',
      '$3.1 \\times 10^{-7}$',
      '$2.9 \\times 10^{-8}$',
    ],
    correctIndex: 0,
    explanation:
      'Applying Einstein’s photoelectric equation for wavelengths $\\lambda_1$ and $\\lambda_2 = 2\\lambda_1$:\n$$\\frac{hc}{\\lambda_1} - \\phi = 3.2e \\quad \\text{and} \\quad \\frac{hc}{2\\lambda_1} - \\phi = 0.7e$$\n\nSubtracting the two equations:\n$$\\frac{hc}{2\\lambda_1} = 2.5e \\implies \\lambda_1 = \\frac{hc}{5e}$$\n$$\\lambda_1 = \\frac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{5 \\times 1.6 \\times 10^{-19}} \\approx 2.49 \\times 10^{-7}\\text{ m} \\approx 2.5 \\times 10^{-7}\\text{ m}$$',
  },
  {
    ...base(18, 'Nuclei', 'Nuclear Stability and Binding Energy', 'Easy'),
    prompt:
      'The binding energy for the following nuclear reactions are expressed in $\\text{MeV}$.\n$$_2\\text{He}^3 + {}_0\\text{n}^1 \\to {}_2\\text{He}^4 + 20\\text{ MeV}$$\n$$_2\\text{He}^4 + {}_0\\text{n}^1 \\to {}_2\\text{He}^5 - 0.9\\text{ MeV}$$\nIf $X_3, X_4, X_5$ denote the stability of $_2\\text{He}^3, {}_2\\text{He}^4$ and $_2\\text{He}^5$ respectively, then the correct order is:',
    options: [
      '$X_4 < X_5 < X_3$',
      '$X_4 > X_5 > X_3$',
      '$X_4 > X_5 < X_3$',
      '$X_4 = X_5 = X_3$',
    ],
    correctIndex: 1,
    explanation:
      'From the $Q$-values (remembering a free neutron has zero binding energy):\n$$BE({}_2\\text{He}^4) - BE({}_2\\text{He}^3) = +20\\text{ MeV}$$\n$$BE({}_2\\text{He}^5) - BE({}_2\\text{He}^4) = -0.9\\text{ MeV}$$\n\nAdding the two gives $BE({}_2\\text{He}^5) - BE({}_2\\text{He}^3) = +19.1\\text{ MeV}$. Thus $BE({}_2\\text{He}^4) > BE({}_2\\text{He}^5) > BE({}_2\\text{He}^3)$, so $X_4 > X_5 > X_3$.',
  },
  {
    ...base(19, 'Semiconductor Electronics', 'Logic Gates and Truth Table', 'Easy'),
    prompt: 'Identify the correct truth table of the given logic circuit.',
    imageUrl: `${IMG}/q19.png`,
    options: ['Truth Table (A)', 'Truth Table (B)', 'Truth Table (C)', 'Truth Table (D)'],
    optionImages: [`${IMG}/q19a.png`, `${IMG}/q19b.png`, `${IMG}/q19c.png`, `${IMG}/q19d.png`],
    correctIndex: 3,
    explanation:
      'Tracing the gates in the circuit:\n- Top AND gate with both inputs tied to $A$ outputs $A \\cdot A = A$.\n- Bottom-left NAND gate with inputs $A$ and $B$ outputs $\\overline{A \\cdot B}$.\n- Bottom-middle AND gate with tied inputs passes $\\overline{A \\cdot B}$ unchanged.\n- Final AND gate combines the two signals:\n$$Y = A \\cdot \\overline{A \\cdot B} = A(\\bar{A} + \\bar{B}) = A\\bar{B}$$\n\nEvaluating $Y = A\\bar{B}$ gives $Y = 1$ only when $A = 1, B = 0$, and $Y = 0$ for all other combinations — matching Truth Table (D).',
  },
  {
    ...base(20, 'Units and Measurements', 'Vernier Callipers Least Count', 'Easy'),
    prompt:
      'In a vernier callipers, $50$ vernier scale divisions are equal to $48$ main scale divisions. If one main scale division $= 0.05\\text{ mm}$, then the least count of the vernier callipers is ___ $\\text{mm}$.',
    options: ['$0.005$', '$0.05$', '$0.002$', '$0.02$'],
    correctIndex: 2,
    explanation:
      'Since $50\\text{ VSD} = 48\\text{ MSD}$, we have $1\\text{ VSD} = \\dfrac{48}{50}\\text{ MSD}$.\n\nLeast count:\n$$\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{48}{50}\\right)(0.05\\text{ mm}) = \\frac{2}{50} \\times 0.05 = 0.002\\text{ mm}$$',
  },
  {
    ...base(21, 'Rotational Motion', 'Moment of Inertia of a Solid Cylinder', 'Easy', 'numerical'),
    prompt:
      'A uniform solid cylinder of length $L$ and radius $R$ has moment of inertia about its axis equal to $I_1$. A small co-centric cylinder of length $L/2$ and radius $R/3$ carved from this cylinder has moment of inertia about its axis equal to $I_2$. The ratio $I_1 / I_2$ is ___.',
    numericalAnswer: '162',
    explanation:
      'For a uniform solid cylinder of density $\\rho$, length $l$, and radius $r$, mass is $m = \\rho \\pi r^2 l$, so its axial moment of inertia is:\n$$I = \\frac{1}{2}mr^2 = \\frac{1}{2}\\rho\\pi l r^4 \\propto l r^4$$\n\nTherefore:\n$$\\frac{I_1}{I_2} = \\frac{L R^4}{(L/2)(R/3)^4} = 2 \\times 3^4 = 2 \\times 81 = 162$$',
  },
  {
    ...base(22, 'Mechanical Properties of Fluids', 'Work Done in Blowing a Soap Bubble', 'Moderate', 'numerical'),
    prompt:
      'A soap bubble of surface tension $0.04\\text{ N/m}$ is blown to a diameter of $7\\text{ cm}$. If $(15000 - x)\\,\\mu\\text{J}$ of work is done in blowing it further to make its diameter $14\\text{ cm}$, then the value of $x$ is ___. ($\\pi = 22/7$)',
    numericalAnswer: '11304',
    explanation:
      'A soap bubble has two free surfaces, so the work required to expand from radius $r_1 = 3.5\\text{ cm} = 0.035\\text{ m}$ to $r_2 = 7\\text{ cm} = 0.07\\text{ m}$ is:\n$$W = 2T \\cdot 4\\pi (r_2^2 - r_1^2) = 8 \\times \\frac{22}{7} \\times 0.04 \\times (0.07^2 - 0.035^2)$$\n$$W = \\frac{7.04}{7} \\times (0.0049 - 0.001225) = \\frac{7.04}{7} \\times 0.003675 = 7.04 \\times 0.000525 = 0.003696\\text{ J} = 3696\\,\\mu\\text{J}$$\n\nSetting $15000 - x = 3696$ yields $x = 11304$.',
  },
  {
    ...base(23, 'Thermodynamics', 'Isochoric Heating of an Ideal Gas', 'Easy', 'numerical'),
    prompt:
      'When $300\\text{ J}$ of heat is given to an ideal gas with $C_p = \\dfrac{7}{2}R$, its temperature rises from $20^\\circ\\text{C}$ to $50^\\circ\\text{C}$ keeping its volume constant. If $n$ is the number of moles of the gas, then what is the value of $100n$? ($R = 8.314\\text{ J/mol}\\cdot\\text{K}$)',
    numericalAnswer: '48',
    isDropped: true,
    explanation:
      'Note: This question was officially dropped in the final NTA answer key and full marks were awarded to all candidates.\n\nAt constant volume, $C_v = C_p - R = \\dfrac{5}{2}R$ and $\\Delta T = 50 - 20 = 30\\text{ K}$:\n$$Q = nC_v\\Delta T \\implies 300 = n \\cdot \\frac{5}{2}(8.314)(30) \\implies n \\approx 0.481\\text{ mol}$$\n\nHence $100n \\approx 48$.',
  },
  {
    ...base(24, 'Electric Charges and Fields', 'Force Between a Charged Rod and a Point Charge', 'Moderate', 'numerical'),
    prompt:
      'A point charge $q = 1\\,\\mu\\text{C}$ is located at a distance $2\\text{ cm}$ from one end of a thin insulating wire of length $10\\text{ cm}$ having a charge $Q = 24\\,\\mu\\text{C}$, distributed uniformly along its length, as shown in the figure. Force between $q$ and the wire is ___ $\\text{N}$. (Use $\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$)',
    imageUrl: `${IMG}/q24.png`,
    numericalAnswer: '90',
    explanation:
      'Let $\\lambda = Q/L$ be the uniform linear charge density, $a = 2\\text{ cm} = 0.02\\text{ m}$, and $L = 10\\text{ cm} = 0.10\\text{ m}$. Integrating the Coulomb force due to an element $dx$ at distance $x$ from $q$:\n$$F = \\int_{a}^{a+L} \\frac{k q (\\lambda\\,dx)}{x^2} = k q \\frac{Q}{L}\\left(\\frac{1}{a} - \\frac{1}{a+L}\\right) = \\frac{k q Q}{a(a+L)}$$\n\nSubstituting values ($a + L = 0.12\\text{ m}$):\n$$F = \\frac{9 \\times 10^9 \\times 10^{-6} \\times 24 \\times 10^{-6}}{0.02 \\times 0.12} = \\frac{216 \\times 10^{-3}}{2.4 \\times 10^{-3}} = 90\\text{ N}$$',
  },
  {
    ...base(25, 'Current Electricity', 'Meter Bridge Experiment', 'Easy', 'numerical'),
    prompt:
      'In a meter bridge experiment to determine the value of an unknown resistance, first the resistances $2\\,\\Omega$ and $3\\,\\Omega$ are connected in the left and right gaps of the bridge and the null point is obtained at a distance $l\\text{ cm}$ from the left. Now when an unknown resistance $x\\,\\Omega$ is connected in parallel to the $3\\,\\Omega$ resistance, the null point is shifted by $10\\text{ cm}$ to the right of the wire. The value of unknown resistance $x$ is ___ $\\Omega$.',
    numericalAnswer: '6',
    explanation:
      'Initially, balance gives:\n$$\\frac{2}{3} = \\frac{l}{100 - l} \\implies 200 - 2l = 3l \\implies l = 40\\text{ cm}$$\n\nAfter connecting $x\\,\\Omega$ in parallel with $3\\,\\Omega$, the right-gap resistance becomes $R_2\' = \\dfrac{3x}{3 + x}$, and the new balance length is $l\' = 40 + 10 = 50\\text{ cm}$:\n$$\\frac{2}{R_2\'} = \\frac{50}{100 - 50} = 1 \\implies R_2\' = 2\\,\\Omega$$\n$$\\frac{3x}{3 + x} = 2 \\implies 3x = 6 + 2x \\implies x = 6\\,\\Omega$$',
  },
];
