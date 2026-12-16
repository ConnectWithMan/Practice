import type { Question } from '../types/exam';
import { JEE_2026_28JAN_S1_TEST_ID } from './jm26Jan28S1Physics';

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
  subject: 'Chemistry',
  section: 'Chemistry',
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

export const JM26_28JAN_S1_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Structure of Atom', 'Radial Nodal Surface of 2s Orbital', 'Easy'),
    prompt:
      'Which of the following points in Figure 2 most accurately represents the nodal surface as shown in Figure 1?',
    imageUrl: `${IMG}/q26.png`,
    options: ['D', 'A', 'C', 'B'],
    correctIndex: 3,
    explanation:
      'A spherical nodal surface of the $2s$ orbital is the region where the radial wave function $\\psi_{2s}(x)$ passes through zero (probability density $\\psi^2 = 0$). In Figure 2, point **B** lies precisely on the $x$-axis where $\\psi_{2s}(x) = 0$.',
  },
  {
    ...base(27, 'Structure of Atom', 'Hydrogen Spectrum — Balmer Series Wavenumbers', 'Easy'),
    prompt:
      'The wave numbers of three spectral lines of H atom are considered. Identify the set of spectral lines belonging to Balmer series. ($R =$ Rydberg constant)',
    options: [
      '$\\dfrac{7R}{144},\\; \\dfrac{3R}{16},\\; \\dfrac{16R}{255}$',
      '$\\dfrac{5R}{36},\\; \\dfrac{8R}{9},\\; \\dfrac{15R}{16}$',
      '$\\dfrac{3R}{4},\\; \\dfrac{3R}{16},\\; \\dfrac{7R}{144}$',
      '$\\dfrac{5R}{36},\\; \\dfrac{3R}{16},\\; \\dfrac{21R}{100}$',
    ],
    correctIndex: 3,
    explanation:
      'For the Balmer series ($n_1 = 2$, $n_2 = 3, 4, 5, \\dots$):\n$$\\bar{\\nu} = R\\left(\\frac{1}{2^2} - \\frac{1}{n_2^2}\\right)$$\n- $n_2 = 3$: $R\\left(\\dfrac{1}{4} - \\dfrac{1}{9}\\right) = \\dfrac{5R}{36}$\n- $n_2 = 4$: $R\\left(\\dfrac{1}{4} - \\dfrac{1}{16}\\right) = \\dfrac{3R}{16}$\n- $n_2 = 5$: $R\\left(\\dfrac{1}{4} - \\dfrac{1}{25}\\right) = \\dfrac{21R}{100}$\n\nThis matches Option (D).',
  },
  {
    ...base(28, 'Classification of Elements and Periodicity', 'Atomic Radii Across Period 4', 'Easy'),
    prompt:
      'In period $4$ of the periodic table, the elements with highest and lowest atomic radii are respectively:',
    options: ['$\\mathrm{Rb}$ & $\\mathrm{Br}$', '$\\mathrm{K}$ & $\\mathrm{Se}$', '$\\mathrm{K}$ & $\\mathrm{Br}$', '$\\mathrm{Na}$ & $\\mathrm{Cl}$'],
    correctIndex: 2,
    explanation:
      'Across Period 4 ($Z = 19$ to $35$), atomic radius generally decreases from left to right as effective nuclear charge increases. Therefore, potassium ($\\mathrm{K}$, Group 1) has the largest atomic radius and bromine ($\\mathrm{Br}$, Group 17) has the smallest covalent/atomic radius among the main-group elements in Period 4.',
  },
  {
    ...base(29, 'Chemical Bonding and Molecular Structure', 'VSEPR Bond Lengths and Molecular Orbital Bond Order', 'Moderate'),
    prompt:
      'Given below are two statements:\nStatement I: The number of species among $\\mathrm{BF_4^-}$, $\\mathrm{SiF_4}$, $\\mathrm{XeF_4}$ and $\\mathrm{SF_4}$ that have unequal $\\mathrm{E-F}$ bond lengths is two. Here, $\\mathrm{E}$ is the central atom.\nStatement II: Among $\\mathrm{O_2^-}$, $\\mathrm{O_2^{2-}}$, $\\mathrm{F_2}$ and $\\mathrm{O_2^+}$, $\\mathrm{O_2^-}$ has the highest bond order.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
    ],
    correctIndex: 0,
    explanation:
      '**Statement I is false:** $\\mathrm{BF_4^-}$ (tetrahedral), $\\mathrm{SiF_4}$ (tetrahedral), and $\\mathrm{XeF_4}$ (square planar) all have completely equivalent $\\mathrm{E-F}$ bonds. Only $\\mathrm{SF_4}$ (see-saw, $sp^3d$) has unequal axial and equatorial $\\mathrm{S-F}$ bond lengths — so the count is $1$, not $2$.\n\n**Statement II is false:** Bond orders are $\\mathrm{O_2^+} = 2.5$, $\\mathrm{O_2^-} = 1.5$, $\\mathrm{O_2^{2-}} = 1.0$, and $\\mathrm{F_2} = 1.0$. Thus $\\mathrm{O_2^+}$ has the highest bond order, not $\\mathrm{O_2^-}$.',
  },
  {
    ...base(30, 'Thermodynamics', 'Isothermal Reversible Expansion of an Ideal Gas', 'Easy'),
    prompt:
      '$20.0\\text{ dm}^3$ of an ideal gas \'X\' at $600\\text{ K}$ and $0.5\\text{ MPa}$ undergoes isothermal reversible expansion until pressure of the gas is $0.2\\text{ MPa}$. Which of the following options is correct? (Given: $\\log 2 = 0.3010$ and $\\log 5 = 0.6989$)',
    options: [
      '$w = -9.1\\text{ kJ},\\; \\Delta U = 0,\\; \\Delta H = 0,\\; q = 9.1\\text{ kJ}$',
      '$w = +4.1\\text{ kJ},\\; \\Delta U = 0,\\; \\Delta H = 0;\\; q = -4.1\\text{ kJ}$',
      '$w = 9.1\\text{ J},\\; \\Delta U = 9.1\\text{ J},\\; \\Delta H = 0;\\; q = 0$',
      '$w = -3.9\\text{ kJ},\\; \\Delta U = 0,\\; \\Delta H = 0;\\; q = 3.9\\text{ kJ}$',
    ],
    correctIndex: 0,
    explanation:
      'For an isothermal process of an ideal gas, $\\Delta U = 0$ and $\\Delta H = 0$.\n\nWork done in isothermal reversible expansion:\n$$w = -2.303\\,P_1 V_1 \\log\\left(\\frac{P_1}{P_2}\\right)$$\nWith $P_1 = 0.5 \\times 10^6\\text{ Pa}$ and $V_1 = 20.0 \\times 10^{-3}\\text{ m}^3$, $P_1 V_1 = 10^4\\text{ J} = 10\\text{ kJ}$:\n$$w = -2.303 \\times 10 \\times \\log\\left(\\frac{5}{2}\\right) = -23.03 \\times (0.6989 - 0.3010) = -23.03 \\times 0.3979 \\approx -9.1\\text{ kJ}$$\n\nBy the first law, $q = -w = +9.1\\text{ kJ}$.',
  },
  {
    ...base(31, 'Ionic Equilibrium', 'Preparation of a Basic Buffer Solution', 'Moderate'),
    prompt:
      'Consider a weak base \'B\' of $\\mathrm{p}K_b = 5.699$. \'$x$\' $\\text{mL}$ of $0.02\\text{ M HCl}$ and \'$y$\' $\\text{mL}$ of $0.02\\text{ M}$ weak base \'B\' are mixed to make $100\\text{ mL}$ of a buffer of $\\mathrm{pH}\\; 9$ at $25^\\circ\\text{C}$. The values of \'$x$\' and \'$y$\' respectively are: [Given: $\\log 2 = 0.3010,\\; \\log 3 = 0.4771,\\; \\log 5 = 0.699$]',
    options: [
      '$x = 85.7,\\; y = 14.3$',
      '$x = 14.3,\\; y = 85.7$',
      '$x = 11.1,\\; y = 88.9$',
      '$x = 42.7,\\; y = 57.3$',
    ],
    correctIndex: 1,
    explanation:
      'At $25^\\circ\\text{C}$, $\\mathrm{pH} = 9 \\implies \\mathrm{pOH} = 14 - 9 = 5$.\n\nOn mixing $x\\text{ mL}$ of $0.02\\text{ M HCl}$ and $y\\text{ mL}$ of $0.02\\text{ M B}$ (with $x + y = 100$):\n- Millimoles of conjugate acid $\\mathrm{BH^+} = 0.02x$\n- Remaining millimoles of base $\\mathrm{B} = 0.02(y - x)$\n\nBy Henderson-Hasselbalch equation:\n$$\\mathrm{pOH} = \\mathrm{p}K_b + \\log\\frac{[\\mathrm{BH^+}]}{[\\mathrm{B}]} \\implies 5 = 5.699 + \\log\\frac{x}{y - x}$$\n$$\\log\\frac{x}{y - x} = -0.699 = -\\log 5 = \\log\\frac{1}{5} \\implies \\frac{x}{y - x} = \\frac{1}{5} \\implies y = 6x$$\n\nSince $x + y = 100$, $7x = 100 \\implies x = \\dfrac{100}{7} \\approx 14.3\\text{ mL}$ and $y = \\dfrac{600}{7} \\approx 85.7\\text{ mL}$.',
  },
  {
    ...base(32, 'Organic Chemistry: Some Basic Principles', 'Relative Stability of Carbanions', 'Easy'),
    prompt:
      'CORRECT order of stability for the following is $\\mathrm{CH_2=CH^-},\\; \\mathrm{CH_3-CH_2^-},\\; \\mathrm{CH\\equiv C^-}$:',
    options: [
      '$\\mathrm{CH_2=CH^-} > \\mathrm{CH\\equiv C^-} > \\mathrm{CH_3-CH_2^-}$',
      '$\\mathrm{CH\\equiv C^-} > \\mathrm{CH_2=CH^-} > \\mathrm{CH_3-CH_2^-}$',
      '$\\mathrm{CH\\equiv C^-} > \\mathrm{CH_3-CH_2^-} > \\mathrm{CH_2=CH^-}$',
      '$\\mathrm{CH_3-CH_2^-} > \\mathrm{CH_2=CH^-} > \\mathrm{CH\\equiv C^-}$',
    ],
    correctIndex: 1,
    explanation:
      'Carbanion stability increases with the electronegativity ($s$-character) of the carbon holding the lone pair:\n- $\\mathrm{CH\\equiv C^-}$: $sp$ hybridized ($50\\%$ $s$-character) — most stable\n- $\\mathrm{CH_2=CH^-}$: $sp^2$ hybridized ($33.3\\%$ $s$-character)\n- $\\mathrm{CH_3-CH_2^-}$: $sp^3$ hybridized ($25\\%$ $s$-character, also destabilized by $+I$ effect of $-\\mathrm{CH_3}$) — least stable\n\nHence $\\mathrm{CH\\equiv C^-} > \\mathrm{CH_2=CH^-} > \\mathrm{CH_3-CH_2^-}$.',
  },
  {
    ...base(33, 'Hydrocarbons', 'Alkyne Hydration and Cyclic Trimerization to Mesitylene', 'Moderate'),
    prompt:
      'Given below are two statements for the following reaction sequence.\nStatement I: Compound \'$Z$\' will give yellow precipitate with $\\mathrm{NaOI}$.\nStatement II: Compound \'$Q$\' has two different types of \'H\' atoms (aromatic : aliphatic) in the ratio $1 : 3$.\nIn the light of the above statements, choose the correct answer from the options given below:',
    imageUrl: `${IMG}/q33.png`,
    options: [
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 2,
    explanation:
      'Dehydrohalogenation of dichloropropane $\\mathrm{C_3H_6Cl_2}$ (Compound $X$) with excess $\\mathrm{NaNH_2}$ gives propyne ($\\mathrm{CH_3-C\\equiv CH}$, Compound $Y$).\n\n1. Hydration of propyne with $\\mathrm{dil.\\; H_2SO_4/Hg^{2+}}$ gives acetone ($\\mathrm{CH_3COCH_3}$, Compound $Z$), which contains a $\\mathrm{CH_3CO-}$ group and gives a yellow precipitate of iodoform ($\\mathrm{CHI_3}$) with $\\mathrm{NaOI}$. Thus **Statement I is true**.\n2. Passing propyne through a red-hot iron tube causes cyclic trimerization to mesitylene ($1,3,5$-trimethylbenzene, $\\mathrm{C_9H_{12}}$, Compound $Q$), which has $3$ aromatic $\\mathrm{H}$ atoms and $9$ aliphatic (methyl) $\\mathrm{H}$ atoms — a ratio of $3 : 9 = 1 : 3$. Thus **Statement II is true**.',
    explanationImageUrl: `${IMG}/q33-sol.png`,
  },
  {
    ...base(34, 'Haloalkanes and Haloarenes', 'Separation of Ortho- and Para-Bromonitrobenzene', 'Easy'),
    prompt:
      'Method used for separation of mixture of products ($B$ and $C$) obtained in the following reaction is:',
    imageUrl: `${IMG}/q34.png`,
    options: ['steam distillation', 'simple distillation', 'sublimation', 'fractional distillation'],
    correctIndex: 3,
    explanation:
      'Benzene reacts with $\\mathrm{Br_2/FeBr_3}$ to form bromobenzene ($A$). Nitration of bromobenzene with conc. $\\mathrm{HNO_3}$ / conc. $\\mathrm{H_2SO_4}$ gives a mixture of $o$-bromonitrobenzene ($B$) and $p$-bromonitrobenzene ($C$). Because the two isomers have close but distinct boiling points without forming intramolecular hydrogen bonds, they are separated by **fractional distillation**.',
  },
  {
    ...base(35, 'Hydrocarbons', 'Peroxide Effect (Kharasch Radical Addition) to Styrene', 'Moderate'),
    prompt:
      '$\\mathrm{Ph-CH=CH_2} \\xrightarrow[\\mathrm{HBr}]{(\\mathrm{PhCOO})_2} \\text{Product}$\nConsider the above reaction:\nA. The reaction proceeds through a more stable radical intermediate.\nB. The role of peroxide is to generate $\\mathrm{H}^\\bullet$ (Hydrogen radical).\nC. During this reaction, benzene is formed as a byproduct.\nD. $1$-Bromo-$2$-phenylethane is formed as the minor product.\nE. The same reaction in absence of peroxide proceeds via carbocation intermediate.\nIdentify the correct statements. Choose the correct answer from the options given below:',
    options: ['C, D & E Only', 'A, B & D Only', 'A, C & E Only', 'A & E Only'],
    correctIndex: 2,
    explanation:
      '- **A is correct:** $\\mathrm{Br}^\\bullet$ adds to the terminal carbon of styrene to produce the resonance-stabilized benzylic radical $\\mathrm{Ph-\\dot{C}H-CH_2Br}$, yielding $1$-bromo-$2$-phenylethane as the **major** product (so **D is false**).\n- **B is false:** Benzoyl peroxide homolyzes to $\\mathrm{PhCOO}^\\bullet \\to \\mathrm{Ph}^\\bullet + \\mathrm{CO_2}$, and $\\mathrm{Ph}^\\bullet$ abstracts $\\mathrm{H}$ from $\\mathrm{HBr}$ to generate $\\mathrm{Br}^\\bullet$ (not $\\mathrm{H}^\\bullet$) and **benzene** ($\\mathrm{Ph-H}$) as a byproduct (so **C is correct**).\n- **E is correct:** Without peroxide, ionic Markovnikov addition proceeds via a benzylic carbocation intermediate.\n\nHence **A, C & E only** are correct.',
    explanationImageUrl: `${IMG}/q35-sol.png`,
  },
  {
    ...base(36, 'Solutions', "Raoult's Law for Ideal Binary Liquid Mixture", 'Moderate'),
    prompt:
      'At $T(\\text{K})$, $2$ moles of liquid $A$ and $3$ moles of liquid $B$ are mixed. The vapour pressure of ideal solution formed is $320\\text{ mm Hg}$. At this stage, one mole of $A$ and one mole of $B$ are added to the solution. The vapour pressure is now measured as $328.6\\text{ mm Hg}$. The vapour pressure (in $\\text{mm Hg}$) of $A$ and $B$ are respectively:',
    options: ['$400,\\; 300$', '$600,\\; 400$', '$300,\\; 200$', '$500,\\; 200$'],
    correctIndex: 3,
    explanation:
      'By Raoult\'s law, $P = x_A P_A^\\circ + x_B P_B^\\circ$:\n\n1. For $2\\text{ mol } A + 3\\text{ mol } B$:\n$$\\frac{2}{5}P_A^\\circ + \\frac{3}{5}P_B^\\circ = 320 \\implies 2P_A^\\circ + 3P_B^\\circ = 1600 \\quad \\text{...(i)}$$\n\n2. After adding $1\\text{ mol } A$ and $1\\text{ mol } B$ ($3\\text{ mol } A + 4\\text{ mol } B$):\n$$\\frac{3}{7}P_A^\\circ + \\frac{4}{7}P_B^\\circ = 328.6 \\implies 3P_A^\\circ + 4P_B^\\circ = 2300.2 \\approx 2300 \\quad \\text{...(ii)}$$\n\nMultiplying (i) by $3$ and (ii) by $2$ and subtracting:\n$$(9 - 8)P_B^\\circ = 4800 - 4600 = 200\\text{ mm Hg}$$\nSubstituting back gives $2P_A^\\circ = 1600 - 600 = 1000 \\implies P_A^\\circ = 500\\text{ mm Hg}$.',
  },
  {
    ...base(37, 'Chemical Kinetics', 'First-Order Decomposition Time Ratio', 'Easy'),
    prompt:
      'An organic compound undergoes first order decomposition. The time taken for decomposition to $\\left(\\dfrac{1}{8}\\right)^{\\text{th}}$ and $\\left(\\dfrac{1}{10}\\right)^{\\text{th}}$ of its initial concentration are $t_{1/8}$ and $t_{1/10}$ respectively. What is the value of $\\dfrac{t_{1/8}}{t_{1/10}} \\times 10$? ($\\log 2 = 0.3$)',
    options: ['$3$', '$9$', '$0.9$', '$30$'],
    correctIndex: 1,
    explanation:
      'For a first-order reaction, $t = \\dfrac{2.303}{k}\\log\\left(\\dfrac{[A]_0}{[A]}\\right)$.\n\nTherefore:\n$$\\frac{t_{1/8}}{t_{1/10}} = \\frac{\\log 8}{\\log 10} = \\frac{3\\log 2}{1} = 3 \\times 0.3 = 0.9$$\n\nHence:\n$$\\frac{t_{1/8}}{t_{1/10}} \\times 10 = 0.9 \\times 10 = 9$$',
  },
  {
    ...base(38, 'The p-Block Elements', 'Properties of Group 15 Hydrides', 'Easy'),
    prompt:
      'Regarding the hydrides of group $15$ elements $\\mathrm{EH_3}$ ($\\mathrm{E} = \\mathrm{N},\\; \\mathrm{P},\\; \\mathrm{As},\\; \\mathrm{Sb}$), select the correct statements from the following:\nA. The stability of hydrides decreases down the group.\nB. The basicity of hydrides decreases down the group.\nC. The reducing character increases down the group.\nD. The boiling point increases down the group.\nChoose the correct answer from the options given below:',
    options: ['B & C only', 'A, B, C & D', 'A & D only', 'A, B & C only'],
    correctIndex: 3,
    explanation:
      '- **A is true:** Thermal stability decreases from $\\mathrm{NH_3}$ to $\\mathrm{SbH_3}$ as $\\mathrm{E-H}$ bond dissociation enthalpy decreases.\n- **B is true:** Basicity decreases down the group as lone-pair electron density becomes more diffuse on larger central atoms.\n- **C is true:** Reducing character increases down the group due to weaker $\\mathrm{E-H}$ bonds.\n- **D is false:** Boiling point does not monotonically increase because $\\mathrm{NH_3}$ has an anomalously high boiling point due to intermolecular hydrogen bonding ($\\mathrm{PH_3} < \\mathrm{AsH_3} < \\mathrm{NH_3} < \\mathrm{SbH_3}$).\n\nThus **A, B & C only** are correct.',
  },
  {
    ...base(39, 'The d- and f-Block Elements', 'Coloured Ions in Aqueous Solution and f-Block Reducing Agents', 'Moderate'),
    prompt:
      'Given below are two statements:\nStatement I: The number of pairs, from the following, in which both the ions are coloured in aqueous solution is $3$: $[\\mathrm{Sc^{3+}},\\, \\mathrm{Ti^{3+}}],\\; [\\mathrm{Mn^{2+}},\\, \\mathrm{Cr^{2+}}],\\; [\\mathrm{Cu^{2+}},\\, \\mathrm{Zn^{2+}}]$ and $[\\mathrm{Ni^{2+}},\\, \\mathrm{Ti^{4+}}]$.\nStatement II: $\\mathrm{Th^{4+}}$ is the strongest reducing agent among $\\mathrm{Th^{4+}}$, $\\mathrm{Ce^{4+}}$, $\\mathrm{Gd^{3+}}$ and $\\mathrm{Eu^{2+}}$.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are false',
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
      'Statement I is true but Statement II is false',
    ],
    correctIndex: 0,
    explanation:
      '**Statement I is false:**\n- $[\\mathrm{Sc^{3+}}(3d^0,\\text{ colourless}),\\; \\mathrm{Ti^{3+}}(3d^1,\\text{ violet})]$ — only one coloured.\n- $[\\mathrm{Mn^{2+}}(3d^5,\\text{ pale pink}),\\; \\mathrm{Cr^{2+}}(3d^4,\\text{ blue})]$ — both coloured.\n- $[\\mathrm{Cu^{2+}}(3d^9,\\text{ blue}),\\; \\mathrm{Zn^{2+}}(3d^{10},\\text{ colourless})]$ — only one coloured.\n- $[\\mathrm{Ni^{2+}}(3d^8,\\text{ green}),\\; \\mathrm{Ti^{4+}}(3d^0,\\text{ colourless})]$ — only one coloured.\nOnly $1$ pair has both ions coloured, not $3$.\n\n**Statement II is false:** $\\mathrm{Eu^{2+}}$ ($4f^7$) readily oxidizes to the more stable $\\mathrm{Eu^{3+}}$ and is the strongest reducing agent among the four, whereas $\\mathrm{Th^{4+}}$ is already in its highest stable oxidation state.',
  },
  {
    ...base(40, 'Coordination Compounds', 'Magnetic Behaviour of Nickel Complexes', 'Easy'),
    prompt: 'The correct statement among the following is:',
    options: [
      '$\\mathrm{[Ni(CO)_4]}$ and $\\mathrm{[Ni(CN)_4]^{2-}}$ are diamagnetic and $\\mathrm{[NiCl_4]^{2-}}$ is paramagnetic.',
      '$\\mathrm{[Ni(CO)_4]}$ and $\\mathrm{[NiCl_4]^{2-}}$ are diamagnetic and $\\mathrm{[Ni(CN)_4]^{2-}}$ is paramagnetic.',
      '$\\mathrm{[Ni(CN)_4]^{2-}}$ and $\\mathrm{[NiCl_4]^{2-}}$ are diamagnetic and $\\mathrm{[Ni(CO)_4]}$ is paramagnetic.',
      '$\\mathrm{[Ni(CO)_4]}$ is diamagnetic and $\\mathrm{[NiCl_4]^{2-}}$ and $\\mathrm{[Ni(CN)_4]^{2-}}$ are paramagnetic.',
    ],
    correctIndex: 0,
    explanation:
      '- $\\mathrm{[Ni(CO)_4]}$: $\\mathrm{Ni}(0)$ ($3d^8 4s^2$) with strong-field $\\mathrm{CO}$ pairs into $3d^{10}$ ($sp^3$ tetrahedral) $\\implies$ **diamagnetic** ($0$ unpaired electrons).\n- $\\mathrm{[Ni(CN)_4]^{2-}}$: $\\mathrm{Ni}^{2+}$ ($3d^8$) with strong-field $\\mathrm{CN^-}$ pairs up into $dsp^2$ (square planar) $\\implies$ **diamagnetic** ($0$ unpaired electrons).\n- $\\mathrm{[NiCl_4]^{2-}}$: $\\mathrm{Ni}^{2+}$ ($3d^8$) with weak-field $\\mathrm{Cl^-}$ remains $sp^3$ (tetrahedral) with $2$ unpaired electrons $\\implies$ **paramagnetic**.',
  },
  {
    ...base(41, 'Alcohols, Phenols and Ethers', 'Kolbe-Schmitt Reaction of Phenol to Salicylic Acid', 'Moderate'),
    prompt:
      'Consider the following reaction sequence. Compound ($y$) develops characteristic colour with neutral $\\mathrm{FeCl_3}$ solution. Identify the INCORRECT statement from the following for the above sequence:',
    imageUrl: `${IMG}/q41.png`,
    options: [
      'Compound $y$ will dissolve in $\\mathrm{NaHCO_3}$ and evolve a gas.',
      'Both compounds $x$ and $y$ will dissolve in $\\mathrm{NaOH}$.',
      'Both compounds $x$ and $y$ will burn with sooty flame.',
      'Compound $x$ is more acidic than compound $y$.',
    ],
    correctIndex: 3,
    explanation:
      'Molar mass of $x = 2 \\times 47 = 94\\text{ g/mol}$. Empirical composition ($76.6\\%\\text{ C},\\; 6.38\\%\\text{ H},\\; 17.02\\%\\text{ O}$) gives $\\mathrm{C_6H_6O}$, which is **phenol** ($x$).\n\nKolbe-Schmitt carboxylation of phenol yields **salicylic acid** ($2$-hydroxybenzoic acid, $y$), which gives a violet colour with neutral $\\mathrm{FeCl_3}$.\n- Salicylic acid ($\\mathrm{p}K_a \\approx 2.98$) is **much more acidic** than phenol ($\\mathrm{p}K_a \\approx 10$), so statement (D) is **incorrect**.\n- Salicylic acid evolves $\\mathrm{CO_2}$ with $\\mathrm{NaHCO_3}$, both dissolve in $\\mathrm{NaOH}$, and both aromatic compounds burn with a sooty flame.',
    explanationImageUrl: `${IMG}/q41-sol.png`,
  },
  {
    ...base(42, 'Aldehydes, Ketones and Carboxylic Acids', 'Distinguishing Functional Isomers via Chemical Tests', 'Moderate'),
    prompt:
      'Given below are the four isomeric compounds ($P, Q, R, S$). Identify correct statements from below:\nA. $Q, R$ and $S$ will give precipitate with $2,4$-DNP.\nB. $P$ and $Q$ will give positive Baeyer\'s test.\nC. $Q$ and $R$ will give sooty flame.\nD. $R$ and $S$ will give yellow precipitate with $\\mathrm{I_2/NaOH}$.\nE. $Q$ alone will deposit silver with Tollens\' reagent.\nChoose the correct option:',
    imageUrl: `${IMG}/q42.png`,
    options: ['A, B, D and E only', 'A and E only', 'C and E only', 'A, C and E only'],
    correctIndex: 3,
    explanation:
      'From the structures:\n- $P$: $1$-phenylethenol; $Q$: $3$-phenylpropanal (aldehyde); $R$: $1$-phenylpropan-$2$-one (methyl ketone); $S$: propiophenone (ethyl phenyl ketone).\n- **A is true:** $Q, R, S$ all have carbonyl groups and give $2,4$-DNP precipitates.\n- **B is false:** $Q$ has no $\\mathrm{C=C}$ double bond and does not decolorize cold dilute alkaline $\\mathrm{KMnO_4}$ (Baeyer\'s test).\n- **C is true:** Both $Q$ and $R$ contain aromatic benzene rings and burn with a sooty flame.\n- **D is false:** $S$ (propiophenone, $\\mathrm{PhCOCH_2CH_3}$) lacks a $\\mathrm{CH_3CO-}$ group and fails the iodoform test.\n- **E is true:** Only aldehyde $Q$ reduces Tollens\' reagent to a silver mirror.\n\nHence **A, C and E only** are correct.',
  },
  {
    ...base(43, 'Principles Related to Practical Chemistry', 'Griess-Ilosvay Test for Nitrite Ion', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement I: Griess-Ilosvay test is used for the detection of nitrite ion, which involves the use of sulphanilic acid and $\\alpha$-naphthylamine reagent.\nStatement II: In the above test, sulphanilic acid is diazotized by the acidified nitrite ion, which on further coupling with $\\alpha$-naphthylamine forms an azo-dye.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
      'Statement I is true but Statement II is false',
    ],
    correctIndex: 0,
    explanation:
      'In the Griess-Ilosvay test for nitrite ion ($\\mathrm{NO_2^-}$), acidified nitrite diazotizes sulphanilic acid to form a diazonium salt, which then couples with $\\alpha$-naphthylamine to produce a deep red azo-dye. Therefore, both Statement I and Statement II are true.',
  },
  {
    ...base(44, 'Amines', 'Synthesis and Reactions of Amines and Amides', 'Moderate'),
    prompt: 'Consider the following reactions giving major product. Identify the correct reaction:',
    options: ['Reaction (A)', 'Reaction (B)', 'Reaction (C)', 'Reaction (D)'],
    optionImages: [`${IMG}/q44a.png`, `${IMG}/q44b.png`, `${IMG}/q44c.png`, `${IMG}/q44d.png`],
    correctIndex: 2,
    explanation:
      '- **(A) is incorrect:** Gabriel phthalimide synthesis cannot prepare aniline because aryl halides do not undergo nucleophilic substitution with potassium phthalimide.\n- **(B) is incorrect:** Reduction of an isocyanide ($\\mathrm{R-NC}$) gives a secondary $N$-methylamine ($\\mathrm{R-NHCH_3}$), not a primary amine.\n- **(C) is correct:** Hofmann bromamide degradation of propanamide with $\\mathrm{Br_2 + 4KOH(alc)}$ gives ethanamine ($\\mathrm{CH_3CH_2NH_2}$) along with $2\\mathrm{KBr} + \\mathrm{K_2CO_3} + 2\\mathrm{H_2O}$.\n- **(D) is incorrect:** In benzanilide ($\\mathrm{Ph-CONH-Ph}$), nitration occurs on the activated $N$-phenyl ring (para to $-\\mathrm{NHCO-}$), not on the deactivated carbonyl-attached ring.',
  },
  {
    ...base(45, 'Biomolecules', 'Identification of Amino Acid Sequence and Essential Amino Acid in a Pentapeptide', 'Moderate'),
    prompt:
      'In the given pentapeptide, find out an essential amino acid ($Y$) and the sequence present in the pentapeptide:',
    imageUrl: `${IMG}/q45.png`,
    options: [
      '$Y$: Serine | Sequence: Ser-Asp-Thr-Ala-Gly',
      '$Y$: Serine | Sequence: Thr-Ser-Asp-Ala-Gly',
      '$Y$: Threonine | Sequence: Ser-Thr-Asp-Gly-Ala',
      '$Y$: Threonine | Sequence: Thr-Ser-Asp-Gly-Ala',
    ],
    correctIndex: 3,
    explanation:
      'Reading the side chains ($-\\mathrm{R}$) from the N-terminus ($\\mathrm{H_2N-}$) to the C-terminus ($-\\mathrm{COOH}$):\n1. $-\\mathrm{CH(OH)CH_3}$ $\\to$ **Threonine (Thr)**\n2. $-\\mathrm{CH_2OH}$ $\\to$ **Serine (Ser)**\n3. $-\\mathrm{CH_2COOH}$ $\\to$ **Aspartic acid (Asp)**\n4. $-\\mathrm{H}$ $\\to$ **Glycine (Gly)**\n5. $-\\mathrm{CH_3}$ $\\to$ **Alanine (Ala)**\n\nThus the sequence is **Thr-Ser-Asp-Gly-Ala**, and among these five residues only **Threonine** is an essential amino acid.',
  },
  {
    ...base(46, 'Ionic Equilibrium', 'pH of a Weak Monoprotic Acid Solution', 'Easy', 'numerical'),
    prompt:
      'Consider the dissociation equilibrium of the following weak acid: $\\mathrm{HA} \\rightleftharpoons \\mathrm{H^+(aq)} + \\mathrm{A^-(aq)}$. If the $\\mathrm{p}K_a$ of the acid is $4$, then the $\\mathrm{pH}$ of $10\\text{ mM}$ $\\mathrm{HA}$ solution is ___. (Nearest integer) [Given: The degree of dissociation can be neglected with respect to unity]',
    numericalAnswer: '3',
    explanation:
      'Here $K_a = 10^{-\\mathrm{p}K_a} = 10^{-4}$ and $C = 10\\text{ mM} = 10^{-2}\\text{ M}$.\n\nSince $\\alpha \\ll 1$:\n$$[\\mathrm{H^+}] = \\sqrt{K_a C} = \\sqrt{10^{-4} \\times 10^{-2}} = 10^{-3}\\text{ M}$$\n$$\\mathrm{pH} = -\\log(10^{-3}) = 3$$',
  },
  {
    ...base(47, 'Redox Reactions', 'Iodometric Titration of Permanganate in Basic Medium', 'Moderate', 'numerical'),
    prompt:
      '$500\\text{ mL}$ of $1.2\\text{ M KI}$ solution is mixed with $500\\text{ mL}$ of $0.2\\text{ M KMnO_4}$ solution in basic medium. The liberated iodine was titrated with standard $0.1\\text{ M Na_2S_2O_3}$ solution in the presence of starch indicator till the blue colour disappeared. The volume (in $\\text{L}$) of $\\mathrm{Na_2S_2O_3}$ consumed is ___. (Nearest integer)',
    numericalAnswer: '3',
    explanation:
      'In basic medium, $\\mathrm{MnO_4^-}$ ($+7$) reduces to $\\mathrm{MnO_2}$ ($+4$, $n$-factor $= 3$) while $\\mathrm{I^-}$ oxidizes to $\\mathrm{I_2}$ ($n$-factor $= 1$).\n\n- Equivalents of $\\mathrm{KMnO_4} = 0.2 \\times 0.5 \\times 3 = 0.3\\text{ eq}$ (limiting reagent, since $\\mathrm{KI}$ has $1.2 \\times 0.5 = 0.6\\text{ eq}$).\n- Equivalents of $\\mathrm{I_2}$ liberated $= 0.3\\text{ eq}$.\n\nIn titration with $\\mathrm{Na_2S_2O_3}$ ($\\mathrm{S_2O_3^{2-} \\to S_4O_6^{2-}}$, $n$-factor $= 1$):\n$$0.1 \\times V \\times 1 = 0.3 \\implies V = 3\\text{ L}$$',
  },
  {
    ...base(48, 'Organic Chemistry: Some Basic Principles', 'Quantitative Analysis — Carius and Combustion Methods', 'Moderate', 'numerical'),
    prompt:
      '$0.53\\text{ g}$ of an organic compound ($x$) when heated with excess of nitric acid (concentrated) and then with silver nitrate gave $0.75\\text{ g}$ of silver bromide precipitate. $1.0\\text{ g}$ of ($x$) gave $1.32\\text{ g}$ of $\\mathrm{CO_2}$ gas on combustion. The percentage of hydrogen in the compound ($x$) is ___ $\\%$. [Nearest Integer] [Given: Molar mass in $\\text{g mol}^{-1}$: $\\mathrm{H}: 1,\\; \\mathrm{C}: 12,\\; \\mathrm{Br}: 80,\\; \\mathrm{Ag}: 108,\\; \\mathrm{O}: 16$; Compound ($x$): $\\mathrm{C}_x\\mathrm{H}_y\\mathrm{Br}_z$]',
    numericalAnswer: '4',
    explanation:
      'From the Carius method ($M_{\\mathrm{AgBr}} = 108 + 80 = 188\\text{ g/mol}$):\n$$\\%\\,\\mathrm{Br} = \\frac{80}{188} \\times \\frac{0.75}{0.53} \\times 100 \\approx 60.22\\%$$\n\nFrom combustion ($M_{\\mathrm{CO_2}} = 44\\text{ g/mol}$):\n$$\\%\\,\\mathrm{C} = \\frac{12}{44} \\times \\frac{1.32}{1.0} \\times 100 = 36.0\\%$$\n\nSince the compound contains only $\\mathrm{C, H, Br}$:\n$$\\%\\,\\mathrm{H} = 100 - (60.22 + 36.0) = 3.78\\% \\approx 4\\%$$',
  },
  {
    ...base(49, 'Electrochemistry', 'Balancing Redox Reaction and Number of Electrons Transferred', 'Moderate', 'numerical'),
    prompt:
      'Consider the following redox reaction taking place in acidic medium:\n$$\\mathrm{BH_4^-(aq)} + \\mathrm{ClO_3^-(aq)} \\longrightarrow \\mathrm{H_2BO_3^-(aq)} + \\mathrm{Cl^-(aq)}$$\nIf the Nernst equation for the above balanced reaction is $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{RT}{nF}\\ln Q$, then the value of $n$ is ___. (Nearest integer)',
    numericalAnswer: '24',
    explanation:
      'Half-reactions:\n- Oxidation of $\\mathrm{BH_4^-}$ (where $\\mathrm{H}$ is $-1$ and $\\mathrm{B}$ is $+3$) to $\\mathrm{H_2BO_3^-}$ (where $\\mathrm{H}$ is $+1$, $\\mathrm{B}$ is $+3$): four $\\mathrm{H}^-$ ions oxidize to $\\mathrm{H}^+$, transferring $8e^-$:\n$$\\mathrm{BH_4^-} + 3\\mathrm{H_2O} \\to \\mathrm{H_2BO_3^-} + 8\\mathrm{H^+} + 8e^-$$\n- Reduction of $\\mathrm{ClO_3^-}$ ($\\mathrm{Cl}$ from $+5$ to $-1$), transferring $6e^-$:\n$$\\mathrm{ClO_3^-} + 6\\mathrm{H^+} + 6e^- \\to \\mathrm{Cl^-} + 3\\mathrm{H_2O}$$\n\nLCM of $8$ and $6$ is $24$: multiply oxidation by $3$ and reduction by $4$:\n$$3\\mathrm{BH_4^-} + 4\\mathrm{ClO_3^-} \\to 3\\mathrm{H_2BO_3^-} + 4\\mathrm{Cl^-} + 3\\mathrm{H_2O}$$\n\nThus the number of electrons transferred is $n = 24$.',
  },
  {
    ...base(50, 'Coordination Compounds', 'Geometrical and Optical Isomerism in Complexes', 'Easy', 'numerical'),
    prompt:
      '$X$ is the number of geometrical isomers exhibited by $[\\mathrm{Pt(NH_3)(H_2O)BrCl}]$.\n$Y$ is the number of optically inactive isomer(s) exhibited by $[\\mathrm{CrCl_2(ox)_2}]^{3-}$.\n$Z$ is the number of geometrical isomers exhibited by $[\\mathrm{Co(NH_3)_3(NO_2)_3}]$.\nThe value of $X + Y + Z$ is ___.',
    numericalAnswer: '6',
    explanation:
      '- Square planar $[\\mathrm{Mabcd}]$ ($[\\mathrm{Pt(NH_3)(H_2O)BrCl}]$) exhibits $3$ geometrical isomers $\\implies X = 3$.\n- Octahedral $[\\mathrm{M(AA)_2b_2}]$ ($[\\mathrm{CrCl_2(ox)_2}]^{3-}$) has an optically active cis pair ($d, l$) and $1$ optically inactive trans isomer $\\implies Y = 1$.\n- Octahedral $[\\mathrm{Ma_3b_3}]$ ($[\\mathrm{Co(NH_3)_3(NO_2)_3}]$) exhibits $2$ geometrical isomers (*fac* and *mer*) $\\implies Z = 2$.\n\nTherefore, $X + Y + Z = 3 + 1 + 2 = 6$.',
  },
];
