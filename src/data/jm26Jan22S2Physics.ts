import type { Question } from '../types/exam';

export const JEE_2026_22JAN_S2_TEST_ID = 'jee-pyq-2026-22jan-s2';

const IMG = '/assets/jee-main-2026-22jan-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-22j2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_22JAN_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (22 Jan Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_22JAN_S2_PHYSICS: Question[] = [
  {
    ...base(1, 'Units and Measurements', 'Dimensional Analysis', 'Easy'),
    prompt:
      'If $\\epsilon$, $E$ and $t$ represent the free space permittivity, electric field and time respectively, then the unit of $\\dfrac{\\epsilon E}{t}$ will be:',
    options: [
      '$\\mathrm{A\\,m^2}$',
      '$\\mathrm{A\\,m}$',
      '$\\mathrm{A/m^2}$',
      '$\\mathrm{A/m}$',
    ],
    correctIndex: 2,
    explanation:
      'Displacement current density is $J_d = \\epsilon \\dfrac{\\partial E}{\\partial t}$, so $\\dfrac{\\epsilon E}{t}$ shares the dimensions of current density ($I/A$). Its SI unit is $\\mathrm{A/m^2}$.',
  },
  {
    ...base(2, 'Work, Energy and Power', 'Conservative Forces', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** An object moves from position $r_1$ to position $r_2$ under a conservative force field $\\vec{F}$. The work done by the force is $W = -\\int_{r_1}^{r_2} \\vec{F}\\cdot d\\vec{r}$.\n\n**Statement II:** Any object moving from one location to another location can follow infinite number of paths. Therefore, the amount of work done by the object changes with the path it follows for a conservative force.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
    ],
    correctIndex: 0,
    explanation:
      'Work done by force $\\vec{F}$ is $W = +\\int_{r_1}^{r_2} \\vec{F}\\cdot d\\vec{r}$ (the negative integral equals $\\Delta U$), so Statement I is false. For a conservative force, work depends only on the initial and final positions and is independent of the path, making Statement II false as well.',
  },
  {
    ...base(3, 'Rotational Motion', 'Kinetic Energy of System of Particles', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** For a mechanical system of many particles total kinetic energy is the sum of kinetic energies of all the particles.\n\n**Statement II:** The total kinetic energy can be the sum of kinetic energy of the center of mass w.r.t to the origin and the kinetic energy of all the particles w.r.t. the center of mass as the reference.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
    ],
    correctIndex: 3,
    explanation:
      'By definition, $K_{\\text{total}} = \\sum_i \\frac{1}{2}m_i v_i^2$, so Statement I is true. By Koenig’s theorem, substituting $\\vec{v}_i = \\vec{v}_{\\text{cm}} + \\vec{v}_i\\,\'$ yields $K_{\\text{total}} = \\frac{1}{2}M v_{\\text{cm}}^2 + \\sum_i \\frac{1}{2}m_i v_i\\,\'^2$, so Statement II is also true.',
  },
  {
    ...base(4, 'Rotational Motion', 'Conservation of Angular Momentum', 'Moderate'),
    prompt:
      'A uniform bar of length $12\\,\\mathrm{cm}$ and mass $20m$ lies on a smooth horizontal table. Two point masses $m$ and $2m$ are moving in opposite directions with same speed of $v$ and in the same plane as the bar, as shown in figure. These masses strike the bar simultaneously and get stuck to it. After collision the entire system is rotating with angular frequency $\\omega$. The ratio of $v$ and $\\omega$ is (in $\\mathrm{cm}$):',
    imageUrl: `${IMG}/q04.png`,
    options: ['$66$', '$33$', '$32$', '$2\\sqrt{88}$'],
    correctIndex: 1,
    explanation:
      'Measuring $x$ along the bar from its center $O$, the two particles stick at $x_1 = -2\\,\\mathrm{cm}$ (mass $2m$) and $x_2 = +4\\,\\mathrm{cm}$ (mass $m$). The combined center of mass remains at $O$ since $x_{\\text{cm}} = \\dfrac{20m(0) + 2m(-2) + m(+4)}{23m} = 0$. About $O$, both impulses produce counterclockwise angular momentum: $L = (2mv)(2) + (mv)(4) = 8mv$. The combined moment of inertia about $O$ is $I = \\dfrac{1}{12}(20m)(12)^2 + 2m(2)^2 + m(4)^2 = 240m + 8m + 16m = 264m$. Conservation of angular momentum ($I\\omega = L$) gives $264m\\omega = 8mv \\Rightarrow \\dfrac{v}{\\omega} = \\dfrac{264}{8} = 33$.',
  },
  {
    ...base(5, 'Gravitation', 'Satellite Time Period', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** A satellite is moving around earth in the orbit very close to the earth surface. The time period of revolution of satellite depends upon the density of earth.\n\n**Statement II:** The time period of revolution of the satellite is $T = 2\\pi\\sqrt{\\dfrac{R_e}{g}}$ (for satellite very close to the earth surface), where $R_e$ is radius of earth and $g$ is acceleration due to gravity.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are false',
    ],
    correctIndex: 0,
    explanation:
      'For a low-altitude orbit ($r \\approx R_e$), $T = 2\\pi\\sqrt{\\dfrac{R_e^3}{GM}} = 2\\pi\\sqrt{\\dfrac{R_e}{g}}$. Writing $M = \\frac{4}{3}\\pi R_e^3 \\rho$ gives $T = \\sqrt{\\dfrac{3\\pi}{G\\rho}}$, which depends solely on Earth’s mean density $\\rho$. Hence both statements are true.',
  },
  {
    ...base(6, 'Mechanical Properties of Fluids', 'Capillarity and Surface Tension', 'Easy'),
    prompt:
      'When a part of a straight capillary tube is placed vertically in a liquid, the liquid rises upto certain height $h$. If the inner radius of the capillary tube, density of the liquid and surface tension of the liquid decrease by $1\\%$ each, then the height of the liquid in the tube will change by $\\%$.',
    options: ['$+1$', '$-3$', '$+3$', '$-1$'],
    correctIndex: 0,
    explanation:
      'Capillary rise is $h = \\dfrac{2T\\cos\\theta}{\\rho g r}$. Taking fractional changes: $\\dfrac{\\Delta h}{h} = \\dfrac{\\Delta T}{T} - \\dfrac{\\Delta \\rho}{\\rho} - \\dfrac{\\Delta r}{r} = (-1\\%) - (-1\\%) - (-1\\%) = +1\\%$.',
  },
  {
    ...base(7, 'Kinetic Theory of Gases', 'Mean Free Path and Collision Frequency', 'Moderate'),
    prompt:
      'Consider two boxes containing ideal gases $A$ and $B$ such that their temperatures, pressures and number densities are same. The molecular size of $A$ is half of that of $B$ and mass of molecule $A$ is four times that of $B$. If the collision frequency in gas $B$ is $32 \\times 10^8\\,\\mathrm{s^{-1}}$ then collision frequency in gas $A$ is ______ $\\mathrm{s^{-1}}$.',
    options: [
      '$2 \\times 10^8$',
      '$8 \\times 10^8$',
      '$4 \\times 10^8$',
      '$32 \\times 10^8$',
    ],
    correctIndex: 2,
    explanation:
      'Collision frequency is $Z = \\sqrt{2}\\pi d^2 n v_{\\text{avg}}$ with $v_{\\text{avg}} \\propto \\dfrac{1}{\\sqrt{m}}$ at fixed $T$. Since $n$ and $T$ are identical, $Z \\propto \\dfrac{d^2}{\\sqrt{m}}$. Thus $\\dfrac{Z_A}{Z_B} = \\left(\\dfrac{d_A}{d_B}\\right)^2 \\sqrt{\\dfrac{m_B}{m_A}} = \\left(\\dfrac{1}{2}\\right)^2 \\sqrt{\\dfrac{1}{4}} = \\dfrac{1}{4}\\times\\dfrac{1}{2} = \\dfrac{1}{8}$, giving $Z_A = \\dfrac{32\\times 10^8}{8} = 4\\times 10^8\\,\\mathrm{s^{-1}}$.',
  },
  {
    ...base(8, 'Oscillations', 'Simple Pendulum', 'Easy'),
    prompt:
      'Using a simple pendulum experiment $g$ is determined by measuring its time period $T$. Which of the following plots represent the correct relation between the pendulum length $L$ and time period $T$?',
    options: ['Plot (A)', 'Plot (B)', 'Plot (C)', 'Plot (D)'],
    optionImages: [
      `${IMG}/q08a.png`,
      `${IMG}/q08b.png`,
      `${IMG}/q08c.png`,
      `${IMG}/q08d.png`,
    ],
    correctIndex: 1,
    explanation:
      'From $T = 2\\pi\\sqrt{L/g}$, squaring and inverting yields $\\dfrac{1}{T^2} = \\dfrac{g}{4\\pi^2 L}$, which has the form $y = k/x$ (a decreasing rectangular hyperbola in the first quadrant). This corresponds to Option (B).',
  },
  {
    ...base(9, 'Waves', 'Organ Pipes and Harmonics', 'Easy'),
    prompt:
      'In an open organ pipe $\\nu_3$ and $\\nu_6$ are $3^{\\text{rd}}$ and $6^{\\text{th}}$ harmonic frequencies, respectively. If $\\nu_6 - \\nu_3 = 2200\\,\\mathrm{Hz}$ then length of the pipe is ______ $\\mathrm{mm}$. (Take velocity of sound in air is $330\\,\\mathrm{m/s}$.)',
    options: ['$275$', '$250$', '$225$', '$200$'],
    correctIndex: 2,
    explanation:
      'For an open pipe, $\\nu_n = \\dfrac{nv}{2L}$. Hence $\\nu_6 - \\nu_3 = \\dfrac{3v}{2L} = 2200 \\Rightarrow L = \\dfrac{3 \\times 330}{2 \\times 2200} = \\dfrac{990}{4400} = 0.225\\,\\mathrm{m} = 225\\,\\mathrm{mm}$.',
  },
  {
    ...base(10, 'Electrostatic Potential and Capacitance', 'Potential of Coalescing Drops', 'Easy'),
    prompt:
      'Three small identical bubbles of water having same charge on each coalesce to form a bigger bubble. Then the ratio of the potentials on one initial bubble and that on the resultant bigger bubble is:',
    options: [
      '$3^{2/3} : 1$',
      '$1 : 2^{2/3}$',
      '$1 : 3^{2/3}$',
      '$1 : 3^{1/3}$',
    ],
    correctIndex: 2,
    explanation:
      'Volume conservation gives $\\frac{4}{3}\\pi R^3 = 3\\cdot\\frac{4}{3}\\pi r^3 \\Rightarrow R = 3^{1/3}r$, while total charge is $Q = 3q$. Therefore $V_f = \\dfrac{k(3q)}{3^{1/3}r} = 3^{2/3} V_i$, giving $V_i : V_f = 1 : 3^{2/3}$.',
  },
  {
    ...base(11, 'Electrostatic Potential and Capacitance', 'Electric Field and Potential by Symmetry', 'Easy'),
    prompt:
      'Five positive charges each having charge $q$ are placed at the vertices of a pentagon as shown in the figure. The electric potential ($V$) and the electric field ($\\vec{E}$) at the center $O$ of the pentagon due to these five positive charges are:',
    imageUrl: `${IMG}/q11.png`,
    options: [
      '$V = \\dfrac{5q}{4\\pi\\epsilon_0 r}$ and $\\vec{E} = \\dfrac{5\\sqrt{3}\\,q}{8\\pi\\epsilon_0 r^2}\\hat{r}$',
      '$V = \\dfrac{5q}{4\\pi\\epsilon_0 r}$ and $\\vec{E} = 0$',
      '$V = 0$ and $\\vec{E} = 0$',
      '$V = \\dfrac{5q}{4\\pi\\epsilon_0 r}$ and $\\vec{E} = \\dfrac{5q}{4\\pi\\epsilon_0 r^2}\\hat{r}$',
    ],
    correctIndex: 1,
    explanation:
      'Potential is scalar, so the five equidistant charges add to $V = 5\\cdot\\dfrac{q}{4\\pi\\epsilon_0 r} = \\dfrac{5q}{4\\pi\\epsilon_0 r}$. By five-fold rotational symmetry, the five equal electric field vectors spaced by $72^\\circ$ cancel out, giving $\\vec{E} = 0$.',
  },
  {
    ...base(12, 'Current Electricity', 'Electrical Power and Transmission Efficiency', 'Easy'),
    prompt:
      'An electric power line having total resistance of $2\\,\\Omega$, delivers $1\\,\\mathrm{kW}$ of power at $250\\,\\mathrm{V}$. The percentage efficiency of transmission line is ______.',
    options: ['$100$', '$92.5$', '$96.9$', '$86.5$'],
    correctIndex: 2,
    explanation:
      'Line current is $I = \\dfrac{P_{\\text{out}}}{V} = \\dfrac{1000}{250} = 4\\,\\mathrm{A}$, causing Joule loss $P_{\\text{loss}} = I^2 R = 4^2 \\times 2 = 32\\,\\mathrm{W}$. Total power supplied is $P_{\\text{in}} = 1000 + 32 = 1032\\,\\mathrm{W}$, so efficiency $\\eta = \\dfrac{1000}{1032}\\times 100\\% \\approx 96.9\\%$.',
  },
  {
    ...base(13, 'Electromagnetic Induction', 'LR Circuit Transient Analysis', 'Easy'),
    prompt:
      'Figure shows the circuit that contains three resistances ($9\\,\\Omega$ each) and two inductors ($4\\,\\mathrm{mH}$ each). The reading of ammeter at the moment switch $K$ is turned ON, is ______ $\\mathrm{A}$.',
    imageUrl: `${IMG}/q13.png`,
    options: ['$2$', '$1$', 'zero', '$3$'],
    correctIndex: 1,
    explanation:
      'At the instant switch $K$ is closed ($t = 0^+$), both inductors oppose any sudden change in current and behave as open circuits. Current therefore flows exclusively through the middle branch containing a single $9\\,\\Omega$ resistor, so the ammeter reads $I = \\dfrac{9\\,\\mathrm{V}}{9\\,\\Omega} = 1\\,\\mathrm{A}$.',
  },
  {
    ...base(14, 'Electromagnetic Waves', 'Intensity and Field Amplitudes', 'Moderate'),
    prompt:
      'A laser beam has intensity of $4.0 \\times 10^{14}\\,\\mathrm{W/m^2}$. The amplitude of magnetic field associated with beam is ______ $\\mathrm{T}$.\n\n(Take $\\epsilon_0 = 8.85 \\times 10^{-12}\\,\\mathrm{C^2/N\\,m^2}$ and $c = 3 \\times 10^8\\,\\mathrm{m/s}$)',
    options: ['$18.3$', '$1.83$', '$5.5$', '$2.0$'],
    correctIndex: 1,
    explanation:
      'Using $I = \\dfrac{1}{2}\\epsilon_0 c E_0^2$ and $E_0 = c B_0$, we obtain $I = \\dfrac{1}{2}\\epsilon_0 c^3 B_0^2$. Hence $B_0 = \\sqrt{\\dfrac{2I}{\\epsilon_0 c^3}} = \\sqrt{\\dfrac{8.0 \\times 10^{14}}{8.85\\times 10^{-12} \\times 27\\times 10^{24}}} = \\sqrt{\\dfrac{8.0}{2.3895}} \\approx 1.83\\,\\mathrm{T}$.',
  },
  {
    ...base(15, 'Ray Optics and Optical Instruments', 'Refraction and Wavelength', 'Easy'),
    prompt:
      'The wavelength of light, while it is passing through water is $540\\,\\mathrm{nm}$. The refractive index of water is $4/3$. The wavelength of the same light when it is passing through a transparent medium having refractive index of $3/2$ is ______ $\\mathrm{nm}$.',
    options: ['$540$', '$480$', '$840$', '$380$'],
    correctIndex: 1,
    explanation:
      'Since $n\\lambda = \\lambda_0$ is invariant across media, $\\lambda_2 = \\dfrac{n_1}{n_2}\\lambda_1 = \\dfrac{4/3}{3/2}\\times 540 = \\dfrac{8}{9}\\times 540 = 480\\,\\mathrm{nm}$.',
  },
  {
    ...base(16, 'Ray Optics and Optical Instruments', 'Concave Mirror Experiment', 'Easy'),
    prompt:
      'In parallax method for the determination of focal length of a concave mirror, the object should always be placed:',
    options: [
      'between the focus ($F$) and the centre of curvature ($C$) of the mirror ONLY',
      'between the pole ($P$) and the focus ($F$) of the concave mirror ONLY',
      'beyond the centre of the curvature ($C$) of the mirror ONLY',
      'at any point beyond the focus ($F$) of the mirror',
    ],
    correctIndex: 3,
    explanation:
      'Removing parallax between an image pin and the image requires a real image formed in front of the mirror. A concave mirror produces a real image whenever the object is placed at any distance greater than its focal length ($u > f$), i.e., anywhere beyond the focus $F$.',
  },
  {
    ...base(17, 'Wave Optics', 'Single Slit Diffraction', 'Moderate'),
    prompt:
      'Which of the following are true for a single slit diffraction?\n\nA. Width of central maxima increases with increase in wavelength keeping slit width constant.\nB. Width of central maxima increases with decrease in wavelength keeping slit width constant.\nC. Width of central maxima increases with decrease in slit width at constant wavelength.\nD. Width of central maxima increases with increase in slit width at constant wavelength.\nE. Brightness of central maxima increases for decrease in wavelength at constant slit width.',
    options: [
      'A, C, E only',
      'A, D only',
      'B, D only',
      'B, C only',
    ],
    correctIndex: 0,
    explanation:
      'The linear width of the central maximum is $W = \\dfrac{2\\lambda D}{a}$, so $W$ increases when $\\lambda$ increases (A is true, B is false) or when slit width $a$ decreases (C is true, D is false). Decreasing $\\lambda$ at fixed slit width concentrates the same transmitted power into a narrower central maximum, increasing its brightness (E is true).',
  },
  {
    ...base(18, 'Dual Nature of Radiation and Matter', 'Photoelectric Effect', 'Easy'),
    prompt:
      'Light is incident on a metallic plate having work function $110 \\times 10^{-20}\\,\\mathrm{J}$. If the produced photoelectrons have zero kinetic energy then the angular frequency of the incident light is ______ $\\mathrm{rad/s}$. ($h = 6.63 \\times 10^{-34}\\,\\mathrm{J\\,s}$).',
    options: [
      '$1.04 \\times 10^{13}$',
      '$1.04 \\times 10^{16}$',
      '$1.66 \\times 10^{16}$',
      '$1.66 \\times 10^{15}$',
    ],
    correctIndex: 1,
    explanation:
      'At threshold ($K_{\\max} = 0$), $\\hbar\\omega = \\phi_0$, so $\\omega = \\dfrac{2\\pi \\phi_0}{h} = \\dfrac{2\\pi \\times 110\\times 10^{-20}}{6.63\\times 10^{-34}} \\approx 1.04\\times 10^{16}\\,\\mathrm{rad/s}$.',
  },
  {
    ...base(19, 'Atoms', 'Hydrogen Spectrum', 'Moderate'),
    prompt:
      'The smallest wavelength of Lyman series is $91\\,\\mathrm{nm}$. The difference between the largest wavelengths of Paschen and Balmer series is nearly ______ $\\mathrm{nm}$.',
    options: ['$1550$', '$1217$', '$1875$', '$1784$'],
    correctIndex: 1,
    explanation:
      'The Lyman series limit gives $\\dfrac{1}{R} = 91\\,\\mathrm{nm}$. The longest Balmer wavelength ($3 \\to 2$) is $\\lambda_B = \\dfrac{1}{R(1/4 - 1/9)} = \\dfrac{36}{5}\\times 91 = 655.2\\,\\mathrm{nm}$. The longest Paschen wavelength ($4 \\to 3$) is $\\lambda_P = \\dfrac{1}{R(1/9 - 1/16)} = \\dfrac{144}{7}\\times 91 = 1872\\,\\mathrm{nm}$. Thus $\\lambda_P - \\lambda_B = 1872 - 655.2 = 1216.8 \\approx 1217\\,\\mathrm{nm}$.',
  },
  {
    ...base(20, 'Semiconductor Electronics', 'Logic Gates and Truth Tables', 'Moderate'),
    prompt:
      'The correct truth table for the given input data of the following logic gate is:',
    imageUrl: `${IMG}/q20.png`,
    options: ['Truth Table (A)', 'Truth Table (B)', 'Truth Table (C)', 'Truth Table (D)'],
    optionImages: [
      `${IMG}/q20a.png`,
      `${IMG}/q20b.png`,
      `${IMG}/q20c.png`,
      `${IMG}/q20d.png`,
    ],
    correctIndex: 2,
    explanation:
      'The upper path computes $\\overline{A\\cdot B}$ and the lower path computes $C + D$. The final NAND gate outputs $Y = \\overline{\\overline{A\\cdot B}\\cdot(C+D)} = A\\cdot B + \\overline{C+D}$. Evaluating for the four input rows gives $Y = 1, 0, 0, 1$, which matches Option (C).',
    explanationImageUrl: `${IMG}/q20-sol.png`,
  },
  {
    ...base(21, 'Rotational Motion', 'Pulley-Mass System Energy Conservation', 'Moderate', 'numerical'),
    prompt:
      'Two masses $m$ and $2m$ are connected by a light string going over a pulley (disc) of mass $30m$ with radius $r = 0.1\\,\\mathrm{m}$. The pulley is mounted in a vertical plane and it is free to rotate about its axis. The $2m$ mass is released from rest and its speed when it has descended through a height of $3.6\\,\\mathrm{m}$ is ______ $\\mathrm{m/s}$. (Assume string does not slip and $g = 10\\,\\mathrm{m/s^2}$)',
    numericalAnswer: '2',
    explanation:
      'For the disc pulley, $I = \\frac{1}{2}(30m)r^2 = 15mr^2$ and $\\omega = v/r$. By conservation of mechanical energy, the net loss in gravitational potential energy equals the total kinetic energy: $(2m - m)gh = \\frac{1}{2}(2m + m)v^2 + \\frac{1}{2}I\\omega^2 = \\frac{3}{2}mv^2 + \\frac{15}{2}mv^2 = 9mv^2$. Therefore $v = \\sqrt{\\dfrac{gh}{9}} = \\sqrt{\\dfrac{10 \\times 3.6}{9}} = 2\\,\\mathrm{m/s}$.',
  },
  {
    ...base(22, 'Kinetic Theory of Gases', 'Ideal Gas Equation', 'Easy', 'numerical'),
    prompt:
      'An insulated cylinder of volume $60\\,\\mathrm{cm^3}$ is filled with a gas at $27^\\circ\\mathrm{C}$ and $2$ atmospheric pressure. Then the gas is compressed making the final volume as $20\\,\\mathrm{cm^3}$ while allowing the temperature to rise to $77^\\circ\\mathrm{C}$. The final pressure is ______ atmospheric pressure.',
    numericalAnswer: '7',
    explanation:
      'Applying $\\dfrac{P_1 V_1}{T_1} = \\dfrac{P_2 V_2}{T_2}$ with $T_1 = 300\\,\\mathrm{K}$ and $T_2 = 350\\,\\mathrm{K}$: $P_2 = P_1 \\cdot \\dfrac{V_1}{V_2} \\cdot \\dfrac{T_2}{T_1} = 2 \\times \\dfrac{60}{20} \\times \\dfrac{350}{300} = 2 \\times 3 \\times \\dfrac{7}{6} = 7\\,\\mathrm{atm}$.',
  },
  {
    ...base(23, 'Electrostatic Potential and Capacitance', 'Charge Redistribution in Capacitors', 'Easy', 'numerical'),
    prompt:
      'A capacitor $P$ with capacitance $10 \\times 10^{-6}\\,\\mathrm{F}$ is fully charged with a potential difference of $6.0\\,\\mathrm{V}$ and disconnected from the battery. The charged capacitor $P$ is connected across another capacitor $Q$ with capacitance $20 \\times 10^{-6}\\,\\mathrm{F}$. The charge on capacitor $Q$ when equilibrium is established will be $\\alpha \\times 10^{-5}\\,\\mathrm{C}$ (assume capacitor $Q$ does not have any charge initially), the value of $\\alpha$ is ______.',
    numericalAnswer: '4',
    explanation:
      'Initial total charge is $q_0 = C_P V_0 = 10\\,\\mu\\mathrm{F} \\times 6.0\\,\\mathrm{V} = 60\\,\\mu\\mathrm{C}$. After parallel connection, the common potential is $V_f = \\dfrac{q_0}{C_P + C_Q} = \\dfrac{60}{30} = 2\\,\\mathrm{V}$. Hence $q_Q = C_Q V_f = 20\\,\\mu\\mathrm{F} \\times 2\\,\\mathrm{V} = 40\\,\\mu\\mathrm{C} = 4 \\times 10^{-5}\\,\\mathrm{C}$, so $\\alpha = 4$.',
  },
  {
    ...base(24, 'Current Electricity', 'Drift Velocity and Mobility', 'Easy', 'numerical'),
    prompt:
      'A cylindrical conductor of length $2\\,\\mathrm{m}$ and area of cross-section $0.2\\,\\mathrm{mm^2}$ carries an electric current of $1.6\\,\\mathrm{A}$ when its ends are connected to a $2\\,\\mathrm{V}$ battery. Mobility of electrons in the conductor is $\\alpha \\times 10^{-3}\\,\\mathrm{m^2/(V\\,s)}$. The value of $\\alpha$ is:\n\n(electron concentration $= 5 \\times 10^{28}\\,\\mathrm{/m^3}$ and electron charge $= 1.6 \\times 10^{-19}\\,\\mathrm{C}$)',
    numericalAnswer: '1',
    explanation:
      'The electric field is $E = V/L = 2/2 = 1\\,\\mathrm{V/m}$. From $I = n e A v_d = n e A \\mu E$, we get $\\mu = \\dfrac{I}{n e A E} = \\dfrac{1.6}{(5\\times 10^{28})(1.6\\times 10^{-19})(0.2\\times 10^{-6})(1)} = \\dfrac{1}{10^3} = 1 \\times 10^{-3}\\,\\mathrm{m^2/(V\\,s)}$, giving $\\alpha = 1$.',
  },
  {
    ...base(25, 'Electromagnetic Induction', 'Rotating Coil in Magnetic Field', 'Moderate', 'numerical'),
    prompt:
      'A conducting circular loop is rotated about its diameter at a constant angular speed of $100\\,\\mathrm{rad/s}$ in a magnetic field of $0.5\\,\\mathrm{T}$ perpendicular to the axis of rotation. When the loop is rotated by $30^\\circ$ from the horizontal position, the induced EMF is $15.4\\,\\mathrm{mV}$. The radius of the loop is ______ $\\mathrm{mm}$. (Take $\\pi = \\dfrac{22}{7}$)',
    numericalAnswer: '14',
    explanation:
      'When the plane of the loop makes angle $\\theta = 30^\\circ$ with the horizontal (and field perpendicular to the horizontal plane), the induced EMF is $\\mathcal{E} = B\\omega A \\sin 30^\\circ = B\\omega(\\pi r^2)\\cdot\\frac{1}{2}$. Substituting values: $15.4\\times 10^{-3} = (0.5)(100)\\left(\\frac{22}{7}r^2\\right)\\left(\\frac{1}{2}\\right) = \\dfrac{550}{7}r^2$, giving $r^2 = \\dfrac{15.4\\times 7}{550}\\times 10^{-3} = 1.96\\times 10^{-4}\\,\\mathrm{m^2}$, so $r = 1.4\\times 10^{-2}\\,\\mathrm{m} = 14\\,\\mathrm{mm}$.',
  },
];
