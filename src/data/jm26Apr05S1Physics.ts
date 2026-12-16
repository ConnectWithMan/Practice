import type { Question } from '../types/exam';

export const JEE_2026_05APR_S1_TEST_ID = 'pyq-jee-main-2026-05apr-s1';

const IMG = '/assets/jee-main-2026-05apr-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-05a1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_05APR_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (05 Apr Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_05APR_S1_PHYSICS: Question[] = [
  {
    ...base(1, 'Units and Measurements', 'Dimensional Formula in Terms of L, C and R', 'Easy'),
    prompt:
      '$L$, $C$ and $R$ represents physical quantities inductance, capacitance and resistance respectively. The dimensional formula $M L^2 T^{-4} A^{-2}$ corresponds to ___.',
    options: [
      '$\\dfrac{R}{\\sqrt{LC}}$',
      '$\\dfrac{R}{LC}$',
      '$\\dfrac{C}{\\sqrt{LR}}$',
      '$\\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}}$',
    ],
    correctIndex: 0,
    explanation:
      'From $P = I^2 R$, $[R] = M L^2 T^{-3} A^{-2}$. The LC time constant $\\sqrt{LC}$ has dimensions of time: $[\\sqrt{LC}] = T$. Therefore:\n$$\\left[\\frac{R}{\\sqrt{LC}}\\right] = \\frac{M L^2 T^{-3} A^{-2}}{T} = M L^2 T^{-4} A^{-2}$$',
  },
  {
    ...base(2, 'Laws of Motion', 'Block Sliding on a Smooth Accelerating Wedge', 'Moderate'),
    prompt:
      'A wedge $Y$ with mass of $10\\text{ kg}$ and all frictionless surfaces and the inclined surface making $37^\\circ$ with horizontal. A block $X$ with mass $2\\text{ kg}$ is placed at the highest point of the wedge as shown in figure is at rest. At $t = 0$ wedge ($Y$) is pulled toward right with constant force ($f$) of $24\\text{ N}$. Taking the block $X$ at rest at $t = 0$, the time taken by it to slide down $8.8\\text{ m}$ on the slope, while $Y$ is on the move, is ___ $\\text{s}$. (take $\\tan(37^\\circ) = 3/4$ and $g = 10\\text{ m/s}^2$)',
    imageUrl: `${IMG}/q02.png`,
    options: ['$2$', '$4$', '$\\sqrt{2}$', '$2\\sqrt{2}$'],
    correctIndex: 0,
    explanation:
      'Taking the approximate horizontal acceleration of the wedge-block system as $A = \\dfrac{f}{M + m} = \\dfrac{24}{10 + 2} = 2\\text{ m/s}^2$, in the non-inertial frame of the wedge the block experiences a pseudo force $mA$ to the left.\n\nIts net acceleration down the incline is:\n$$a_{\\text{rel}} = g\\sin 37^\\circ - A\\cos 37^\\circ = 10(0.6) - 2(0.8) = 6 - 1.6 = 4.4\\text{ m/s}^2$$\n\nFrom $s = \\dfrac{1}{2} a_{\\text{rel}} t^2$:\n$$8.8 = \\frac{1}{2}(4.4)t^2 \\implies t^2 = 4 \\implies t = 2\\text{ s}$$',
  },
  {
    ...base(3, 'Laws of Motion', 'Tension Ratio in a Three-Mass Atwood Pulley System', 'Easy'),
    prompt:
      'Three masses $m_1 = 4\\text{ kg}$, $m_2 = 4\\text{ kg}$ and $m_3 = 6\\text{ kg}$ are suspended from a fixed smooth frictionless pulley as shown in the figure below. The value of $T_1 / T_2$ is ___. (take $g = 10\\text{ m/s}^2$)',
    imageUrl: `${IMG}/q03.png`,
    options: ['$5/3$', '$2/3$', '$3/5$', '$2/5$'],
    correctIndex: 0,
    explanation:
      'The common acceleration of the system is:\n$$a = \\frac{(m_2 + m_3) - m_1}{m_1 + m_2 + m_3} g = \\frac{10 - 4}{14} g = \\frac{3}{7} g$$\n\nFor $m_1$ moving upward: $T_1 = m_1(g + a) = 4\\left(g + \\dfrac{3}{7}g\\right) = \\dfrac{40}{7}g$.\nFor $m_3$ moving downward: $T_2 = m_3(g - a) = 6\\left(g - \\dfrac{3}{7}g\\right) = \\dfrac{24}{7}g$.\n\nHence $\\dfrac{T_1}{T_2} = \\dfrac{40}{24} = \\dfrac{5}{3}$.',
  },
  {
    ...base(4, 'Gravitation', 'Percentage Change in Acceleration Due to Gravity Between Depth and Height', 'Easy'),
    prompt:
      'When one moves from a point $16\\text{ km}$ below the earth\'s surface to a point $16\\text{ km}$ above the earth\'s surface. The change in $g$ is approximately $\\alpha\\ \\%$. The value of $\\alpha$ is ___. (Take radius of the earth $= 6400\\text{ km}$.)',
    options: ['$0.12$', '$0.25$', '$0.50$', '$0.75$'],
    correctIndex: 1,
    explanation:
      'At depth $d = 16\\text{ km}$, $g_d = g\\left(1 - \\dfrac{d}{R}\\right) = g\\left(1 - \\dfrac{1}{400}\\right)$.\nAt height $h = 16\\text{ km} \\ll R$, $g_h = g\\left(1 - \\dfrac{2h}{R}\\right) = g\\left(1 - \\dfrac{2}{400}\\right)$.\n\nMagnitude of change:\n$$\\Delta g = g_d - g_h = \\frac{g}{400} \\implies \\frac{\\Delta g}{g} \\times 100\\% = \\frac{100}{400}\\% = 0.25\\%$$\n\nThus $\\alpha = 0.25$.',
  },
  {
    ...base(5, 'Mechanical Properties of Solids', 'Maximum Load Supported by Two Series Steel Wires Without Breaking', 'Easy'),
    prompt:
      'Two wires as shown in the figure below, made of steel and have breaking stress of $12 \\times 10^8\\text{ N/m}^2$. Area of cross-section of upper wire is $0.008\\text{ cm}^2$ and of lower wire is $0.004\\text{ cm}^2$. The maximum mass that can be added to pan without breaking any wire is ___ $\\text{kg}$. (take $g = 10\\text{ m/s}^2$)',
    imageUrl: `${IMG}/q05.png`,
    options: ['$56$', '$38$', '$96$', '$5.6$'],
    correctIndex: 1,
    explanation:
      'Let $m$ be the mass added to the pan.\n- Upper wire: $A_u = 8 \\times 10^{-7}\\text{ m}^2$, breaking tension $T_{u,\\max} = 12 \\times 10^8 \\times 8 \\times 10^{-7} = 960\\text{ N}$. Since $T_u = (30 + 10 + m)g \\le 960$, we get $40 + m \\le 96 \\implies m \\le 56\\text{ kg}$.\n- Lower wire: $A_l = 4 \\times 10^{-7}\\text{ m}^2$, breaking tension $T_{l,\\max} = 12 \\times 10^8 \\times 4 \\times 10^{-7} = 480\\text{ N}$. Since $T_l = (10 + m)g \\le 480$, we get $10 + m \\le 48 \\implies m \\le 38\\text{ kg}$.\n\nTo prevent either wire from breaking, the maximum mass is $m = 38\\text{ kg}$.',
  },
  {
    ...base(6, 'Mechanical Properties of Solids', 'Material Independence of Young\'s Modulus on Dimensions', 'Easy'),
    prompt:
      'The Young\'s modulus of steel wire of radius $r$ and length $L$ is $Y$. If the radius $r$ and length $L$ of the wire are doubled then the value of $Y$',
    options: ['increases by two times', 'reduces by half', 'remains unchanged', 'becomes one fourth'],
    correctIndex: 2,
    explanation:
      'Young\'s modulus $Y$ is an intrinsic elastic property of the material (depending only on material and temperature) and is independent of the wire\'s length $L$ and radius $r$. Hence $Y$ remains unchanged.',
  },
  {
    ...base(7, 'Thermodynamics', 'Thermodynamic Laws and Intensive vs Extensive Variables', 'Easy'),
    prompt:
      'Consider the following statements:\nA. Zeroth law of thermodynamics gives concept of temperature\nB. First law of thermodynamics gives concept of internal energy\nC. In isothermal expansion of ideal gas, $\\Delta Q \\neq \\Delta W$\nD. Product of intensive and extensive variables is extensive\nE. The ratio of any extensive variable to mass will be an extensive variable\n\nChoose the correct combination of statements from the options given below:',
    options: ['C, D and E Only', 'A, B and C Only', 'A, B and D Only', 'B, C and D Only'],
    correctIndex: 2,
    explanation:
      '- **A** is correct: the zeroth law defines thermal equilibrium and temperature.\n- **B** is correct: the first law ($\\Delta Q = \\Delta U + \\Delta W$) introduces internal energy $U$.\n- **C** is incorrect: for an isothermal process of an ideal gas, $\\Delta U = 0$, so $\\Delta Q = \\Delta W$.\n- **D** is correct: multiplying an intensive property by an extensive property scales proportionally with system size, giving an extensive property.\n- **E** is incorrect: the ratio of two extensive variables (e.g. specific volume $V/m$) is intensive.\n\nThus only statements A, B and D are correct.',
  },
  {
    ...base(8, 'Thermodynamics', 'Internal Energy Change of an Ideal Gas and Degrees of Freedom', 'Easy'),
    prompt:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.\n\n**Statement I (Assertion):** Change in internal energy of a system containing $n$ mole of ideal gas can be written as $\\Delta U = n C_v (T_f - T_i) = \\dfrac{nR}{\\gamma - 1}(T_f - T_i)$, where $\\gamma = \\dfrac{C_p}{C_v}$, $T_i =$ initial temperature, $T_f =$ final temperature.\n\n**Statement II (Reason):** Relation between degree of freedom $f$ and $\\gamma$ ($= C_p / C_v$) is $\\left(\\gamma = 1 + \\dfrac{2}{f}\\right)$.\n\nChoose the correct answer from the options given below:',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is NOT the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true',
    ],
    correctIndex: 1,
    explanation:
      'Assertion A is true: using Mayer\'s relation $C_p - C_v = R$ and $\\gamma = C_p / C_v$, we get $C_v = \\dfrac{R}{\\gamma - 1}$, so $\\Delta U = n C_v(T_f - T_i) = \\dfrac{nR}{\\gamma - 1}(T_f - T_i)$.\n\nReason R is also true from equipartition of energy ($C_v = \\dfrac{f}{2}R$ and $C_p = \\left(\\dfrac{f}{2}+1\\right)R \\implies \\gamma = 1 + \\dfrac{2}{f}$).\n\nHowever, A follows directly from Mayer\'s macroscopic relation without needing the microscopic degrees-of-freedom formula R. Hence both A and R are true, but R is not the correct explanation of A.',
  },
  {
    ...base(9, 'Current Electricity', 'Current Through Load Branch Connected to Identical Parallel Cell Branches', 'Moderate'),
    prompt:
      'Refer to the figure given below, current between terminals $A$ and $B$ is ___ $\\text{A}$.',
    imageUrl: `${IMG}/q09.png`,
    options: ['$12.5$', '$1.25$', '$7.5$', '$5$'],
    correctIndex: 1,
    explanation:
      'Each of the three identical top branches has net EMF $E = 5 + 5 + 5 = 15\\text{ V}$ and resistance $R = 3 + 3 + 3 = 9\\ \\Omega$.\n\nCombining these three identical branches in parallel yields an equivalent source of $E_{\\text{eq}} = 15\\text{ V}$ and internal resistance $r_{\\text{eq}} = \\dfrac{9}{3} = 3\\ \\Omega$.\n\nThe bottom branch $AB$ has resistance $R_{AB} = 3 + 3 + 3 = 9\\ \\Omega$. Thus the current through $AB$ is:\n$$I = \\frac{E_{\\text{eq}}}{r_{\\text{eq}} + R_{AB}} = \\frac{15}{3 + 9} = \\frac{15}{12} = 1.25\\text{ A}$$',
  },
  {
    ...base(10, 'Current Electricity', 'Branch Currents in a Two-Source Bridge Network by Superposition', 'Challenging'),
    prompt:
      'Refer to the figure given below. The values of $I_1$, $I_2$ and $I_3$ are ___.',
    imageUrl: `${IMG}/q10.png`,
    options: [
      '$I_1 = 2.5\\text{ A},\\ I_2 = 1.875\\text{ A},\\ I_3 = 1.875\\text{ A}$',
      '$I_1 = 1.875\\text{ A},\\ I_2 = 2.5\\text{ A},\\ I_3 = 1.875\\text{ A}$',
      '$I_1 = 1.875\\text{ A},\\ I_2 = 1.875\\text{ A},\\ I_3 = 2.5\\text{ A}$',
      '$I_1 = 2.5\\text{ A},\\ I_2 = 2.5\\text{ A},\\ I_3 = 1.875\\text{ A}$',
    ],
    correctIndex: 0,
    explanation:
      'Using superposition:\n1. **Only $10\\text{ V}$ active ($5\\text{ V}$ shorted):** The top and bottom nodes connect, forming a balanced bridge with two parallel $(4 + 2)\\ \\Omega = 6\\ \\Omega$ paths, so $R_{\\text{bridge}} = 3\\ \\Omega$ and $R_{\\text{eq}} = 3 + 1 = 4\\ \\Omega$. Thus $I_1\' = \\dfrac{10}{4} = 2.5\\text{ A}$, $I_2\' = 0$, and $I_3\' = \\dfrac{2.5}{2} = 1.25\\text{ A}$.\n2. **Only $5\\text{ V}$ active ($10\\text{ V}$ shorted):** Both the left arm ($4\\ \\Omega, 4\\ \\Omega$) and right arm ($2\\ \\Omega, 2\\ \\Omega$) have midpoint potential $2.5\\text{ V}$, so no current flows in the middle $1\\ \\Omega$ branch ($I_1\'\' = 0$). The total resistance seen by $5\\text{ V}$ is $8\\ \\Omega \\parallel 4\\ \\Omega = \\dfrac{8}{3}\\ \\Omega$, giving $I_2\'\' = \\dfrac{5}{8/3} = 1.875\\text{ A}$ and $I_3\'\' = \\dfrac{5}{8} = 0.625\\text{ A}$.\n\nAdding both contributions: $I_1 = 2.5\\text{ A}$, $I_2 = 1.875\\text{ A}$, and $I_3 = 1.25 + 0.625 = 1.875\\text{ A}$.',
  },
  {
    ...base(11, 'Alternating Current', 'Resistance to Capacitive Reactance Ratio in a Series RC Circuit', 'Moderate'),
    prompt:
      'An a.c. source of angular frequency $\\omega$ is connected across a resistor $R$ and a capacitor $C$ in series. The current is observed as $I$. Now the frequency of the source is changed to $\\omega / 4$, (keeping the voltage unchanged) the current is found to be $I / 3$. The ratio of resistance to reactance at frequency $\\omega$ is',
    options: [
      '$\\sqrt{\\dfrac{6}{7}}$',
      '$\\sqrt{\\dfrac{3}{5}}$',
      '$\\sqrt{\\dfrac{7}{8}}$',
      '$\\sqrt{\\dfrac{3}{4}}$',
    ],
    correctIndex: 2,
    explanation:
      'At angular frequency $\\omega$, $I = \\dfrac{V}{\\sqrt{R^2 + X_C^2}}$. When the frequency becomes $\\omega / 4$, the capacitive reactance becomes $4X_C$, so:\n$$\\frac{I}{3} = \\frac{V}{\\sqrt{R^2 + 16 X_C^2}}$$\n\nDividing and squaring:\n$$9(R^2 + X_C^2) = R^2 + 16 X_C^2 \\implies 8 R^2 = 7 X_C^2 \\implies \\frac{R}{X_C} = \\sqrt{\\frac{7}{8}}$$',
  },
  {
    ...base(12, 'Electromagnetic Waves', 'Rate of Change of Potential Difference from Displacement Current', 'Easy'),
    prompt:
      'A displacement current of $4.0\\text{ A}$ can be set up in the space between two parallel plates of $6\\ \\mu\\text{F}$ capacitor. The rate of change of potential difference across the plates of the capacitor is nearly $\\alpha \\times 10^6\\text{ V/s}$. The value of $\\alpha$ is ___.',
    options: ['$0.58$', '$0.67$', '$0.82$', '$0.75$'],
    correctIndex: 1,
    explanation:
      'Displacement current is $I_d = C\\dfrac{dV}{dt}$. Substituting $I_d = 4.0\\text{ A}$ and $C = 6 \\times 10^{-6}\\text{ F}$:\n$$\\frac{dV}{dt} = \\frac{4.0}{6 \\times 10^{-6}} = \\frac{2}{3} \\times 10^6 \\approx 0.67 \\times 10^6\\text{ V/s}$$\n\nHence $\\alpha = 0.67$.',
  },
  {
    ...base(13, 'Ray Optics', 'Compound Microscope Tube Length After Vertically Splitting Objective Lens', 'Moderate'),
    prompt:
      'A compound microscope is designed with two symmetric biconvex lenses. The objective lens is cut vertically, creating two identical plano-convex lenses. One of them is used in place of original objective lens. To retain same magnification keeping the object distance unchanged, the tube length has to be',
    options: [
      'increased two times',
      'increased $\\dfrac{3}{2}$ times',
      'decreased two times',
      'decreased $\\dfrac{3}{2}$ times',
    ],
    correctIndex: 0,
    explanation:
      'For a symmetric biconvex objective lens, $\\dfrac{1}{f_o} = \\dfrac{2(\\mu - 1)}{R}$. Cutting it vertically produces a plano-convex lens with $\\dfrac{1}{f_o\'} = \\dfrac{\\mu - 1}{R} \\implies f_o\' = 2 f_o$.\n\nUsing the compound microscope magnification relation $M \\approx \\dfrac{L}{f_o}\\cdot\\dfrac{D}{f_e}$, keeping $M$, $D$, and $f_e$ unchanged requires $L\' = 2L$, so the tube length must be increased two times.',
  },
  {
    ...base(14, 'Ray Optics', 'Minimum Deviation Through an Equilateral Prism from Light Speed', 'Easy'),
    prompt:
      'A ray of light passing through an equilateral prism is having velocity $2.12 \\times 10^8\\text{ m/s}$ in the prism material, then the minimum angle of deviation is ___ degrees.',
    options: ['$45$', '$30$', '$28$', '$58$'],
    correctIndex: 1,
    explanation:
      'Refractive index of the prism material:\n$$\\mu = \\frac{c}{v} = \\frac{3 \\times 10^8}{2.12 \\times 10^8} \\approx 1.414 = \\sqrt{2}$$\n\nFor an equilateral prism ($A = 60^\\circ$):\n$$\\sqrt{2} = \\frac{\\sin\\left(\\frac{60^\\circ + \\delta_m}{2}\\right)}{\\sin 30^\\circ} \\implies \\sin\\left(30^\\circ + \\frac{\\delta_m}{2}\\right) = \\frac{1}{\\sqrt{2}} \\implies 30^\\circ + \\frac{\\delta_m}{2} = 45^\\circ \\implies \\delta_m = 30^\\circ$$',
  },
  {
    ...base(15, 'Wave Optics', 'YDSE Fringe Width in a Dielectric Medium', 'Easy'),
    prompt:
      'In Young\'s double slit experiment, the fringe width of the interference pattern produced on the screen is $2.4\\ \\mu\\text{m}$. If the experiment is carried out in another medium having refractive index $1.2$, the fringe width will be ___ $\\mu\\text{m}$.',
    options: ['$1.2$', '$2$', '$2.4$', '$2.88$'],
    correctIndex: 1,
    explanation:
      'In a medium of refractive index $\\mu$, wavelength decreases to $\\lambda\' = \\lambda / \\mu$, so fringe width becomes:\n$$\\beta\' = \\frac{\\beta}{\\mu} = \\frac{2.4}{1.2} = 2\\ \\mu\\text{m}$$',
  },
  {
    ...base(16, 'Dual Nature of Radiation and Matter', 'Work Function from Incident Wavelength and Stopping Potential', 'Easy'),
    prompt:
      'Light source having wavelength $331\\text{ nm}$ is used to generate photo-electrons whose stopping potential is $0.2\\text{ V}$. The work function of the used metal in the experiment is $\\alpha \\times 10^{-19}\\text{ J}$. The value of $\\alpha$ is ___. ($h = 6.62 \\times 10^{-34}\\text{ J s}$, $e = 1.6 \\times 10^{-19}\\text{ C}$ and $c = 3 \\times 10^8\\text{ m/s}$)',
    options: ['$3.68$', '$4.68$', '$5.68$', '$2.68$'],
    correctIndex: 2,
    explanation:
      'Incident photon energy:\n$$E = \\frac{hc}{\\lambda} = \\frac{6.62 \\times 10^{-34} \\times 3 \\times 10^8}{331 \\times 10^{-9}} = 6 \\times 10^{-19}\\text{ J}$$\n\nMaximum kinetic energy $K_{\\max} = e V_0 = 1.6 \\times 10^{-19} \\times 0.2 = 0.32 \\times 10^{-19}\\text{ J}$.\nWork function:\n$$\\Phi = E - K_{\\max} = (6 - 0.32) \\times 10^{-19} = 5.68 \\times 10^{-19}\\text{ J} \\implies \\alpha = 5.68$$',
  },
  {
    ...base(17, 'Dual Nature of Radiation and Matter', 'Time-Dependent de Broglie Wavelength of an Electron in a Uniform Electric Field', 'Moderate'),
    prompt:
      'An electron of mass $m$ is moving in an electric field $\\vec{E} = -2E_0 \\hat{i}$ ($E_0 = \\text{constant} > 0$), with an initial velocity $\\vec{V} = v_0 \\hat{i}$ ($v_0 = \\text{constant} > 0$). If $\\lambda_0 = \\dfrac{h}{4 m v_0}$, its de Broglie wavelength at time $t$ is ___ ($e =$ charge of electron).',
    options: [
      '$\\dfrac{4\\lambda_0}{\\left[1 - \\dfrac{E_0 e}{2m}\\dfrac{t}{v_0}\\right]}$',
      '$\\dfrac{4\\lambda_0}{\\left[1 + \\dfrac{E_0 e}{2m}\\dfrac{t}{v_0}\\right]}$',
      '$\\dfrac{4\\lambda_0}{\\left[1 + \\dfrac{2 E_0 e}{m}\\dfrac{t}{v_0}\\right]}$',
      '$\\dfrac{4\\lambda_0}{\\left[1 - \\dfrac{2 E_0 e}{m}\\dfrac{t}{v_0}\\right]}$',
    ],
    correctIndex: 2,
    explanation:
      'Force on the electron ($q = -e$) is $\\vec{F} = (-e)(-2E_0\\hat{i}) = 2 e E_0 \\hat{i}$, giving acceleration $\\vec{a} = \\dfrac{2 e E_0}{m}\\hat{i}$.\n\nVelocity at time $t$ is $v(t) = v_0 + \\dfrac{2 e E_0}{m} t = v_0\\left(1 + \\dfrac{2 E_0 e}{m}\\dfrac{t}{v_0}\\right)$.\nSince $\\lambda_0 = \\dfrac{h}{4 m v_0} \\implies \\dfrac{h}{m v_0} = 4\\lambda_0$, the de Broglie wavelength at time $t$ is:\n$$\\lambda = \\frac{h}{m v(t)} = \\frac{4\\lambda_0}{\\left[1 + \\dfrac{2 E_0 e}{m}\\dfrac{t}{v_0}\\right]}$$',
  },
  {
    ...base(18, 'Atoms', 'Wavelength Emitted in a Hydrogen Atom Transition from Orbit Radius Ratio', 'Easy'),
    prompt:
      'In the hydrogen atom, the electron makes a transition from the higher orbit ($i$) to a lower orbit ($f$). The ratio of the radius of the orbits is given by $r_i : r_f = 16 : 4$. The wavelength of photon emitted due to this transition is ___ $\\text{nm}$. (Given Rydberg constant $= 1.0973 \\times 10^7\\ /\\text{m}$)',
    options: ['$121$', '$242$', '$486$', '$974$'],
    correctIndex: 2,
    explanation:
      'Since $r_n \\propto n^2$, $\\dfrac{n_i^2}{n_f^2} = \\dfrac{16}{4} \\implies n_i = 4$ and $n_f = 2$ (Balmer $H_\\beta$ line).\n\nUsing the Rydberg formula:\n$$\\frac{1}{\\lambda} = R\\left(\\frac{1}{2^2} - \\frac{1}{4^2}\\right) = 1.0973 \\times 10^7 \\times \\frac{3}{16} \\implies \\lambda \\approx 4.86 \\times 10^{-7}\\text{ m} = 486\\text{ nm}$$',
  },
  {
    ...base(19, 'Semiconductors', 'Input Combination for Both LEDs to Glow in a Logic Gate Circuit', 'Moderate'),
    prompt:
      'For the given logic circuit, which of the following inputs combination will make both $\\text{LED}-1$ and $\\text{LED}-2$ to glow?',
    imageUrl: `${IMG}/q19.png`,
    options: [
      '$A = 0,\\ B = 1,\\ C = 1$',
      '$A = 1,\\ B = 0,\\ C = 0$',
      '$A = 1,\\ B = 0,\\ C = 1$',
      '$A = 1,\\ B = 1,\\ C = 0$',
    ],
    correctIndex: 2,
    explanation:
      'The output driving $\\text{LED}-1$ is the OR gate output $Y_1 = A + B$.\nThe first AND gate outputs $Y_2 = Y_1 \\cdot C = (A + B)\\cdot C$, and the second AND gate driving $\\text{LED}-2$ outputs:\n$$Y_3 = A \\cdot Y_2 = A \\cdot (A + B) \\cdot C = A \\cdot C$$\n\nFor $\\text{LED}-2$ to glow, we need $Y_3 = 1 \\implies A = 1$ and $C = 1$, which automatically ensures $Y_1 = A + B = 1$ so $\\text{LED}-1$ also glows. Among the given options, $A = 1,\\ B = 0,\\ C = 1$ satisfies this.',
  },
  {
    ...base(20, 'Units and Measurements', 'Positive Zero Error of a Vernier Caliper', 'Easy'),
    prompt:
      'In a Vernier calipers, when both jaws touch each other, zero of the Vernier scale is shifted to the right of zero of the main scale and $7^{\\text{th}}$ Vernier division coincides with a main scale reading. If the value of $1$ main scale division is $1\\text{ mm}$ and there are $10$ Vernier scale divisions, then the Vernier caliper has',
    options: [
      '$0.07\\text{ cm}$ negative zero error',
      '$0.7\\text{ cm}$ negative zero error',
      '$0.07\\text{ cm}$ positive zero error',
      '$0.7\\text{ cm}$ positive zero error',
    ],
    correctIndex: 2,
    explanation:
      'Least count $\\text{LC} = \\dfrac{1\\text{ mm}}{10} = 0.1\\text{ mm} = 0.01\\text{ cm}$.\nBecause the Vernier zero lies to the right of the main scale zero, the zero error is positive:\n$$\\text{Zero error} = +7 \\times 0.01\\text{ cm} = +0.07\\text{ cm}$$',
  },
  {
    ...base(21, 'Kinematics', 'Height of a Freely Falling Ball When Speed Equals Magnitude of Gravity', 'Easy', 'numerical'),
    prompt:
      'From $18\\text{ m}$ height above the ground a ball is dropped from rest. The height above the ground at which the magnitude of velocity equal to the magnitude of acceleration (in the same set of units) due to gravity is ___ $\\text{m}$. (Take $g = 10\\text{ m/s}^2$ and neglect the air resistance)',
    numericalAnswer: '13',
    explanation:
      'When $v = 10\\text{ m/s}$, the distance fallen from rest is found from $v^2 = 2gs$:\n$$s = \\frac{v^2}{2g} = \\frac{10^2}{2 \\times 10} = 5\\text{ m}$$\n\nHeight above the ground $= 18 - 5 = 13\\text{ m}$.',
  },
  {
    ...base(22, 'Mechanical Properties of Solids', 'Shear Displacement of a Cube Under a Tangential Force', 'Easy', 'numerical'),
    prompt:
      'A cube has side length $5\\text{ cm}$ and modulus of rigidity $10^5\\text{ N/m}^2$. The displacement produced by a force of $10\\text{ N}$ in the upper face of cube is ___ $\\text{mm}$.',
    numericalAnswer: '2',
    explanation:
      'Here $L = 0.05\\text{ m}$ and face area $A = L^2 = 2.5 \\times 10^{-3}\\text{ m}^2$. From $\\eta = \\dfrac{F/A}{\\Delta x / L}$:\n$$\\Delta x = \\frac{FL}{A\\eta} = \\frac{10 \\times 0.05}{2.5 \\times 10^{-3} \\times 10^5} = 2 \\times 10^{-3}\\text{ m} = 2\\text{ mm}$$',
  },
  {
    ...base(23, 'Waves', 'Wavelength of a Transverse Wave on a String', 'Easy', 'numerical'),
    prompt:
      'A transverse wave on a string is described by $y = 3\\sin(36t + 0.018x + \\pi/4)$, where $x, y$ are in $\\text{cm}$ and $t$ in seconds. The least distance between the two successive crests in the wave is ___ $\\text{cm}$. (Nearest integer) ($\\pi = 3.14$)',
    numericalAnswer: '349',
    explanation:
      'Comparing with $y = A\\sin(\\omega t + kx + \\phi)$, the wave number is $k = 0.018\\text{ cm}^{-1}$.\nThe least distance between two successive crests is the wavelength:\n$$\\lambda = \\frac{2\\pi}{k} = \\frac{2 \\times 3.14}{0.018} = \\frac{6.28}{0.018} \\approx 348.89\\text{ cm} \\approx 349\\text{ cm}$$',
  },
  {
    ...base(24, 'Moving Charges and Magnetism', 'Perpendicularity of Acceleration and Magnetic Field for a Charged Particle', 'Easy', 'numerical'),
    prompt:
      'The charged particle moving in a uniform magnetic field of $(3\\hat{i} + 2\\hat{j})\\text{ T}$ has an acceleration $\\left(4\\hat{i} - \\dfrac{x}{2}\\hat{j}\\right)\\text{ m/s}^2$. The value of $x$ is ___.',
    numericalAnswer: '12',
    explanation:
      'Since magnetic force $\\vec{F} = q(\\vec{v} \\times \\vec{B})$ is always perpendicular to $\\vec{B}$, the acceleration $\\vec{a}$ satisfies $\\vec{a} \\cdot \\vec{B} = 0$:\n$$(4)(3) + \\left(-\\frac{x}{2}\\right)(2) = 0 \\implies 12 - x = 0 \\implies x = 12$$',
  },
  {
    ...base(25, 'Electromagnetic Induction', 'Ratio of Total Magnetic Energy to Energy Stored in One Parallel Inductor', 'Easy', 'numerical'),
    prompt:
      'In the given circuit below inductance values of $L_1$, $L_2$ and $L_3$ are same. The magnetic energy stored in the entire circuit is ($U_t$) and that stored in the $L_2$ inductor is ($U_l$). $U_t / U_l$ is ___. (Ignore the mutual inductance if any)',
    imageUrl: `${IMG}/q25.png`,
    numericalAnswer: '6',
    explanation:
      'Let $L_1 = L_2 = L_3 = L$ and total current be $I$. Current splits equally between the identical parallel inductors $L_2$ and $L_3$, so $I_2 = I / 2$.\n\nEnergy in $L_2$: $U_l = \\dfrac{1}{2} L\\left(\\dfrac{I}{2}\\right)^2 = \\dfrac{1}{8} L I^2$.\nEquivalent inductance: $L_{\\text{eq}} = L + \\dfrac{L}{2} = \\dfrac{3L}{2}$, so total energy is $U_t = \\dfrac{1}{2}\\left(\\dfrac{3L}{2}\\right)I^2 = \\dfrac{3}{4} L I^2$.\n\nTherefore $\\dfrac{U_t}{U_l} = \\dfrac{3/4}{1/8} = 6$.',
  },
];
