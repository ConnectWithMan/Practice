import type { Question } from '../types/exam';
import { JEE_2026_06APR_S2_TEST_ID } from './jm26Apr06S2Physics';

const IMG = '/assets/jee-main-2026-06apr-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-06a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_06APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (06 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_06APR_S2_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Some Basic Concepts of Chemistry', 'Comparing Number of Atoms Across Gas Samples', 'Easy'),
    prompt:
      'Which of the following contain the same number of atoms? (Given : Molar mass in $\\text{g mol}^{-1}$ of H, He, O and S are $1, 4, 16$ and $32$ respectively)\n\nA. $2\\text{ g}$ of $\\text{O}_2$ gas\nB. $4\\text{ g}$ of $\\text{SO}_2$ gas\nC. $1400\\text{ mL}$ of $\\text{O}_2$ at STP\nD. $0.05\\text{ L}$ of $\\text{He}$ at STP\nE. $0.0625\\text{ mol}$ of $\\text{H}_2$ gas\n\nChoose the correct answer from the options given below :',
    options: ['A and B only', 'B and C only', 'C and D only', 'A, C and E only'],
    correctIndex: 3,
    explanation:
      '- A: $\\dfrac{2}{32} \\times 2\\,N_A = \\dfrac{1}{8}N_A$ atoms.\n- B: $\\dfrac{4}{64} \\times 3\\,N_A = \\dfrac{3}{16}N_A$ atoms.\n- C: $\\dfrac{1400}{22400} \\times 2\\,N_A = \\dfrac{1}{16} \\times 2\\,N_A = \\dfrac{1}{8}N_A$ atoms.\n- D: $\\dfrac{0.05}{22.4} \\times 1\\,N_A = \\dfrac{1}{448}N_A$ atoms.\n- E: $0.0625 \\times 2\\,N_A = \\dfrac{1}{8}N_A$ atoms.\nHence A, C and E only.',
  },
  {
    ...base(27, 'Structure of Atom', 'Identifying Hydrogen-Like Species from Bohr Radius', 'Easy'),
    prompt:
      'The Bohr radius of a hydrogen like species is $70.53\\text{ pm}$. The species and the stationary state ($n$) are respectively (Given : Hydrogen atom Bohr radius is $52.9\\text{ pm}$)',
    options: ['$\\text{Li}^{2+},\\ 3$', '$\\text{He}^+,\\ 3$', '$\\text{He}^+,\\ 2$', '$\\text{Li}^{2+},\\ 2$'],
    correctIndex: 3,
    explanation:
      'Using $r_n = a_0 \\dfrac{n^2}{Z}$:\n$$\\frac{n^2}{Z} = \\frac{70.53}{52.9} = \\frac{4}{3}$$\nThis matches $n = 2$ and $Z = 3$, i.e. $\\text{Li}^{2+},\\ 2$.',
  },
  {
    ...base(28, 'Classification of Elements and Periodicity in Properties', 'Ionisation Enthalpy and Electron Gain Enthalpy Trends Across a Period', 'Easy'),
    prompt:
      'In a period, the first ionisation enthalpy of the element at extreme left and the negative electron gain enthalpy of the extreme right element, except noble gases, are respectively.',
    options: [
      'lowest and lowest',
      'highest and lowest',
      'lowest and highest',
      'highest and highest',
    ],
    correctIndex: 2,
    explanation:
      'Across a period from left to right, effective nuclear charge increases and atomic radius decreases. Thus alkali metals (extreme left) have the lowest first ionisation enthalpy, and halogens (extreme right excluding noble gases) have the highest negative electron gain enthalpy.',
  },
  {
    ...base(29, 'Chemical Bonding and Molecular Structure', 'Bond Angle Trend in Oxygen Dihalides and Ionic Character of Group 14 Tetrafluorides', 'Easy'),
    prompt:
      'Given below are two statements :\n\n**Statement I :** $\\text{F}_2\\text{O} < \\text{H}_2\\text{O} < \\text{Cl}_2\\text{O}$ is the correct trend in terms of bond angle.\n\n**Statement II :** $\\text{SiF}_4,\\ \\text{SnF}_4$ and $\\text{PbF}_4$ are ionic in nature.\n\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 2,
    explanation:
      'Statement I is true: bond angles are $\\text{F}_2\\text{O} \\approx 103^\\circ < \\text{H}_2\\text{O} \\approx 104.5^\\circ < \\text{Cl}_2\\text{O} \\approx 110.9^\\circ$.\nStatement II is false: $\\text{SiF}_4$ is a covalent molecular gas, whereas $\\text{SnF}_4$ and $\\text{PbF}_4$ are ionic solids.',
  },
  {
    ...base(30, 'Chemical Bonding and Molecular Structure', 'Octet Rule Violations and Lone Pairs on Central Atoms', 'Moderate'),
    prompt:
      'Given below are two statements :\n\n**Statement I :** The number of compounds among $\\text{SO}_2,\\ \\text{SO}_3,\\ \\text{SF}_4,\\ \\text{SF}_6$ and $\\text{H}_2\\text{S}$ in which sulphur does not obey the Octet rule is $3$.\n\n**Statement II :** Among $\\{\\text{H}_2\\text{O},\\ \\text{ClF}_3,\\ \\text{SF}_4\\}$, $\\{\\text{NH}_3,\\ \\text{BrF}_5,\\ \\text{SF}_4\\}$, $\\{\\text{BrF}_5,\\ \\text{ClF}_3,\\ \\text{XeF}_4\\}$ and $\\{\\text{XeF}_4,\\ \\text{ClF}_3,\\ \\text{H}_2\\text{O}\\}$, the number of sets in which all the molecules have one lone pair of electrons on the central atom is $1$.\n\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      'Statement I is false: $\\text{SO}_2$, $\\text{SO}_3$, $\\text{SF}_4$, and $\\text{SF}_6$ all have expanded octets on sulphur (4 compounds, or 2 if counting only $\\text{SF}_4, \\text{SF}_6$ with coordinate-bond representations of $\\text{SO}_2, \\text{SO}_3$, never 3).\nStatement II is true: counting lone pairs on the central atom: $\\text{H}_2\\text{O}$ (2), $\\text{ClF}_3$ (2), $\\text{XeF}_4$ (2), while $\\text{NH}_3$ (1), $\\text{BrF}_5$ (1), $\\text{SF}_4$ (1). Only the set $\\{\\text{NH}_3, \\text{BrF}_5, \\text{SF}_4\\}$ has all molecules with 1 lone pair.',
  },
  {
    ...base(31, 'Thermodynamics', 'Thermodynamic Expressions for Isothermal Processes', 'Easy'),
    prompt: 'Match List - I with List - II:',
    matchTable: {
      leftTitle: 'List - I (Isothermal process)',
      rightTitle: 'List - II (Expression)',
      leftItems: [
        { label: 'A', text: 'Reversible expansion' },
        { label: 'B', text: 'Free expansion' },
        { label: 'C', text: 'Irreversible Compression' },
        { label: 'D', text: 'Cyclic reversible' },
      ],
      rightItems: [
        { label: 'I', text: '$q = nRT\\ln\\dfrac{V_2}{V_1}$' },
        { label: 'II', text: '$q = 0$' },
        { label: 'III', text: '$w = -p_{\\text{ext}}(V_2 - V_1)$' },
        { label: 'IV', text: '$\\displaystyle\\oint \\dfrac{dq_{\\text{rev}}}{T} = 0$' },
      ],
    },
    options: [
      'A-II, B-III, C-I, D-IV',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-I, C-III, D-IV',
      'A-I, B-II, C-III, D-IV',
    ],
    correctIndex: 3,
    explanation:
      'For an ideal gas under isothermal conditions ($\\Delta U = 0,\\ q = -w$):\n- Reversible expansion: $q = -w = nRT\\ln(V_2/V_1)$ (I)\n- Free expansion ($p_{\\text{ext}} = 0$): $w = 0 \\implies q = 0$ (II)\n- Irreversible compression: $w = -p_{\\text{ext}}(V_2 - V_1)$ (III)\n- Cyclic reversible: $\\oint dq_{\\text{rev}}/T = \\Delta S_{\\text{cycle}} = 0$ (IV)\nHence A-I, B-II, C-III, D-IV.',
  },
  {
    ...base(32, 'Equilibrium', 'Degree of Dissociation of Weak Electrolyte AxBy', 'Moderate'),
    prompt:
      "Given is a concentrated solution of a weak electrolyte $A_x B_y$ of concentration '$c$' and dissociation constant '$K$'. The degree of dissociation is given by :",
    options: [
      '$\\left[K \\times c^{x+y-1} x^x y^y\\right]^{x+y}$',
      '$\\left(\\dfrac{K}{c^{x+y-1} x^x y^y}\\right)^{\\frac{1}{x+y}}$',
      '$\\left(\\dfrac{c^{x+y-1} x^x y^y}{K}\\right)^{x+y}$',
      '$\\left(\\dfrac{c^{x+y-1} x^x y^y}{K}\\right)^{\\frac{1}{x+y}}$',
    ],
    correctIndex: 1,
    explanation:
      'For $A_x B_y \\rightleftharpoons xA^{y+} + yB^{x-}$ with $\\alpha \\ll 1$:\n$$K = \\frac{(cx\\alpha)^x (cy\\alpha)^y}{c(1-\\alpha)} \\approx c^{x+y-1} x^x y^y \\alpha^{x+y} \\implies \\alpha = \\left(\\frac{K}{c^{x+y-1} x^x y^y}\\right)^{\\frac{1}{x+y}}$$',
  },
  {
    ...base(33, 'Organic Chemistry - Some Basic Principles and Techniques', 'Carbon-Oxygen Bond Length Order in Methyl Acetate', 'Easy'),
    prompt:
      'Shown below is the structure of methyl acetate with three different $\\alpha, \\beta$ and $\\gamma$ carbon - oxygen bonds.\n\nThe correct order of bond lengths of these bonds is :',
    imageUrl: `${IMG}/q33.png`,
    options: [
      '$\\alpha > \\beta > \\gamma$',
      '$\\alpha < \\beta < \\gamma$',
      '$\\alpha = \\beta = \\gamma$',
      '$\\alpha < \\beta = \\gamma$',
    ],
    correctIndex: 1,
    explanation:
      'The $\\alpha$ bond is a $\\text{C}=\\text{O}$ double bond (shortest). The $\\beta$ bond ($\\text{C}(=\\text{O})-\\text{O}$) acquires partial double-bond character via ester resonance, making it shorter than the pure single $\\text{O}-\\text{CH}_3$ ($\\gamma$) bond. Thus $\\alpha < \\beta < \\gamma$.',
  },
  {
    ...base(34, 'Organic Chemistry - Some Basic Principles and Techniques', 'Separation of Sugar-Salt Mixture and Steam Distillation of Rose Oil', 'Easy'),
    prompt:
      'Given below are two statements :\n\n**Statement I :** A mixture of $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$ (sugar) and $\\text{NaCl}$ can be separated by dissolving sugar in alcohol, due to differential solubility.\n\n**Statement II :** Rose essence from rose petals is separated by steam distillation due to its high volatility and insolubility in $\\text{H}_2\\text{O}$.\n\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      'Sugar dissolves in hot alcohol whereas $\\text{NaCl}$ does not, allowing separation by differential solubility (Statement I is true). Rose oil is steam-volatile and immiscible with water, so it is purified by steam distillation (Statement II is true).',
  },
  {
    ...base(35, 'Haloalkanes and Haloarenes', 'Multi-Step Synthesis from Optically Active C4H9Br Ending in Haloform Test', 'Moderate'),
    prompt:
      'An optically active alkyl bromide $\\text{C}_4\\text{H}_9\\text{Br}$, reacts with ethanolic $\\text{KOH}$ to form major compound $[A]$ which reacts with bromine to give compound $[B]$. Compound $[B]$ reacts with ethanolic $\\text{KOH}$ and sodamide to give compound $[C]$. One molecule of water adds to compound $[C]$ on warming with mercuric sulphate and dilute sulphuric acid at $333\\text{ K}$ to form compound $[D]$. The functional group in compound $D$ will be confirmed by :',
    options: ['Haloform test', 'Lucas test', 'Silver mirror test', 'Benedict test'],
    correctIndex: 0,
    explanation:
      'Optically active $\\text{C}_4\\text{H}_9\\text{Br}$ is $2$-bromobutane.\n- $[A]$: but-$2$-ene (Zaitsev elimination with alc. $\\text{KOH}$).\n- $[B]$: $2,3$-dibromobutane (bromination).\n- $[C]$: but-$2$-yne (double dehydrohalogenation with alc. $\\text{KOH}$ / $\\text{NaNH}_2$).\n- $[D]$: butan-$2$-one, $\\text{CH}_3\\text{COCH}_2\\text{CH}_3$ (hydration with $\\text{HgSO}_4/\\text{H}_2\\text{SO}_4$).\nAs a methyl ketone, $[D]$ gives a positive haloform test.',
  },
  {
    ...base(36, 'Solutions', 'Direction of Osmosis Across Semipermeable Membrane and Osmotic Pressure of K2SO4', 'Moderate'),
    prompt:
      'Given below are two statements :\n\n**Statement I :** $\\text{H}_2\\text{O}$ molecules move from the chamber $1$ to chamber $2$.\n\n**Statement II :** The osmotic pressure of a solution prepared by dissolving $50\\text{ mg}$ of potassium sulphate ($\\text{molar mass} = 174\\text{ g/mol}$) in $2\\text{ L}$ of water (at $27^\\circ\\text{C}$) is $0.0107\\text{ bar}$. (Given : $R = 0.083\\text{ dm}^3\\text{ bar K}^{-1}\\text{ mol}^{-1}$ and assume complete dissociation of electrolyte)\n\nIn the light of the above statements, choose the correct answer from the options given below :',
    imageUrl: `${IMG}/q36.png`,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      '- Statement I: Chamber 1 has $M_1 = \\dfrac{18/180}{0.1} = 1\\text{ M}$ glucose, while Chamber 2 has $M_2 = \\dfrac{30/180}{0.25} = 0.667\\text{ M}$. Solvent moves from lower to higher solute concentration (Chamber 2 to Chamber 1), so Statement I is false.\n- Statement II: For $\\text{K}_2\\text{SO}_4$ ($i = 3$): $\\pi = iCRT = 3 \\times \\dfrac{50\\times 10^{-3}}{174 \\times 2} \\times 0.083 \\times 300 \\approx 0.0107\\text{ bar}$. Statement II is true.',
  },
  {
    ...base(37, 'Electrochemistry', 'Balanced Redox Cell Equation, Nernst Plot, and Reversible Electrical Work', 'Moderate'),
    prompt:
      'For a general redox reaction $\\text{Anode} : \\text{Red}_1 \\to \\text{Ox}_1^{n_1+} + n_1 e^-$ and $\\text{Cathode} : \\text{Ox}_2 + n_2 e^- \\to \\text{Red}_2^{n_2-}$. Which of the following statement is incorrect ?',
    options: [
      'The overall reaction can be written as $n_2\\text{Red}_1 + n_1\\text{Ox}_2 \\rightleftharpoons n_2\\text{Ox}_1^{n_1+} + n_1\\text{Red}_2^{n_2-}$',
      'The electrons do not appear in the overall reaction because electrons produced at the anode are consumed at the cathode.',
      'Here $n$ is the number of electrons transferred in redox reaction.',
      'If the reaction is carried out reversibly, the electrical work done is equal to the ratio of charge and potential difference through which charge is moved.',
    ],
    optionImages: [undefined, undefined, `${IMG}/q37c.png`, undefined],
    correctIndex: 3,
    explanation:
      'Reversible electrical work is the **product** (not ratio) of total charge transferred and cell potential: $W_{\\text{elec}} = nFE_{\\text{cell}}$. Hence statement (D) is incorrect.',
  },
  {
    ...base(38, 'The d- and f-Block Elements', 'Brown Ring Test Complex with Ferrous Sulphate', 'Easy'),
    prompt:
      "Treatment of a gas '$X$' with a freshly prepared ferrous sulphate solution gives a compound '$Y$' as a brown ring. The compounds $X$ and $Y$ are.",
    options: [
      '$\\text{NO}$ and $[\\text{Fe(NO)}]\\text{SO}_4$',
      '$\\text{NO}_2$ and $[\\text{Fe(NO}_2)]\\text{SO}_4$',
      '$\\text{N}_2\\text{O}$ and $[\\text{Fe(N}_2\\text{O)}]\\text{SO}_4$',
      '$\\text{N}_2\\text{O}_4$ and $[\\text{Fe(N}_2\\text{O}_4)]\\text{SO}_4$',
    ],
    correctIndex: 0,
    explanation:
      'In the brown ring test, nitric oxide gas ($X = \\text{NO}$) reacts with freshly prepared $\\text{FeSO}_4$ solution to form the brown nitroso ferrous sulphate complex $[\\text{Fe(H}_2\\text{O)}_5\\text{(NO)}]\\text{SO}_4$, often abbreviated as $[\\text{Fe(NO)}]\\text{SO}_4$.',
  },
  {
    ...base(39, 'The d- and f-Block Elements', 'First and Second Ionisation Enthalpies of Cr and Mn', 'Easy'),
    prompt:
      'The correct order of first ($\\Delta_i H_1$) and second ($\\Delta_i H_2$) ionisation enthalpy values of $\\text{Cr}$ and $\\text{Mn}$ are :\n\nA. $\\Delta_i H_1 : \\text{Cr} > \\text{Mn}$\nB. $\\Delta_i H_2 : \\text{Cr} > \\text{Mn}$\nC. $\\Delta_i H_1 : \\text{Mn} > \\text{Cr}$\nD. $\\Delta_i H_2 : \\text{Mn} > \\text{Cr}$\n\nChoose the correct answer from the options given below :',
    options: ['A and B only', 'B and C only', 'A and D only', 'C and D only'],
    correctIndex: 1,
    explanation:
      '$\\text{Cr} = [\\text{Ar}]3d^5 4s^1$ and $\\text{Mn} = [\\text{Ar}]3d^5 4s^2$.\n- Removing the first electron from the filled $4s^2$ subshell of $\\text{Mn}$ requires more energy than from $4s^1$ of $\\text{Cr}$: $\\Delta_i H_1(\\text{Mn}) > \\Delta_i H_1(\\text{Cr})$ (C).\n- Removing the second electron from the stable half-filled $3d^5$ of $\\text{Cr}^+$ requires more energy than from $4s^1$ of $\\text{Mn}^+$: $\\Delta_i H_2(\\text{Cr}) > \\Delta_i H_2(\\text{Mn})$ (B).\nHence B and C only.',
  },
  {
    ...base(40, 'Coordination Compounds', 'Hybridisation, Geometry, and Magnetism of Nickel Complexes', 'Easy'),
    prompt:
      'Which of the following sequences of hybridisation, geometry and magnetic nature are correct for the given coordination compounds ?\n\nA. $[\\text{NiCl}_4]^{2-} - sp^3$, tetrahedral, paramagnetic\nB. $[\\text{Ni(NH}_3)_6]^{2+} - sp^3 d^2$, octahedral, paramagnetic\nC. $[\\text{Ni(CO)}_4] - sp^3$, tetrahedral, paramagnetic\nD. $[\\text{Ni(CN)}_4]^{2-} - dsp^2$, square planar, diamagnetic\n\nChoose the correct answer from the options given below :',
    options: ['A, B, C and D', 'B, C and D only', 'A, C and D only', 'A, B and D only'],
    correctIndex: 3,
    explanation:
      'In $[\\text{Ni(CO)}_4]$, $\\text{Ni}(0)$ ($3d^8 4s^2$) undergoes pairing under the strong-field $\\text{CO}$ ligand to $3d^{10}$ with $sp^3$ tetrahedral geometry and is **diamagnetic**, making C incorrect. Statements A, B, and D are all correct.',
  },
  {
    ...base(41, 'Alcohols, Phenols and Ethers', 'Cleavage of Phenyl Benzyl Ether with HI', 'Easy'),
    prompt:
      'Consider the following reaction.\n\n**Statement I :** In the above reaction, product formed will be a mixture of benzyl alcohol and iodobenzene.\n\n**Statement II :** In the above reaction the $-\\text{O}-\\text{CH}_2-$ bond is cleaved to give the product.\n\nIn the light of the above statements, choose the correct answer from the options given below :',
    imageUrl: `${IMG}/q41.png`,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      'In phenyl benzyl ether ($\\text{Ph}-\\text{O}-\\text{CH}_2\\text{Ph}$), the $\\text{C}_{\\text{aryl}}-\\text{O}$ bond has partial double-bond character and does not cleave. Cleavage occurs at the $-\\text{O}-\\text{CH}_2-$ bond (Statement II is true) to form phenol and benzyl iodide (so Statement I is false).',
  },
  {
    ...base(42, 'Aldehydes, Ketones and Carboxylic Acids', 'Self-Aldol Condensation of Acetone Obtained from Two Routes', 'Moderate'),
    prompt:
      "'$x$' is the product which is obtained by the hydrolysis of prop-$1$-yne in the presence of mercuric sulphate under dilute acidic medium at $333\\text{ K}$. '$y$' is the product which is obtained by the reaction of ethane nitrile with methyl magnesium bromide in dry ether followed by hydrolysis. IUPAC name of product obtained from '$x$' and '$y$' in the presence of barium hydroxide followed by heating is :",
    options: [
      '$2$-Methylpent-$4$-en-$3$-one',
      '$4$-Methylpent-$3$-en-$2$-one',
      '$4$-Methylpent-$1$-ene',
      '$2$-Methylpent-$3$-one',
    ],
    correctIndex: 1,
    explanation:
      'Hydration of propyne ($\\text{CH}_3-\\text{C}\\equiv\\text{CH}$) gives acetone ($x = \\text{CH}_3\\text{COCH}_3$). Reaction of $\\text{CH}_3\\text{CN}$ with $\\text{CH}_3\\text{MgBr}$ followed by hydrolysis also gives acetone ($y = \\text{CH}_3\\text{COCH}_3$). Aldol condensation of acetone with $\\text{Ba(OH)}_2$ followed by heating yields mesityl oxide: $\\text{CH}_3-\\text{C}(\\text{CH}_3)=\\text{CH}-\\text{CO}-\\text{CH}_3$, whose IUPAC name is $4$-methylpent-$3$-en-$2$-one.',
  },
  {
    ...base(43, 'Amines', 'Hofmann Bromamide Degradation Combined with Gabriel Phthalimide Feasibility', 'Moderate'),
    prompt:
      'The number of compounds from the following which can undergo reaction with $\\text{Br}_2/\\text{KOH}$ (alcoholic) to give respective products and these respective products can also be obtained separately by Gabriel phthalimide reaction is :',
    imageUrl: `${IMG}/q43.png`,
    options: ['$5$', '$4$', '$3$', '$6$'],
    correctIndex: 2,
    explanation:
      'Only primary amides ($R\\text{CONH}_2$) undergo Hofmann bromamide degradation with $\\text{Br}_2/\\text{KOH}$, ruling out the two secondary amides ($\\text{C}_6\\text{H}_{11}\\text{CONHCH}_2\\text{CH}_3$ and $(\\text{CH}_3)_3\\text{CCONHCH}_3$). The four primary amides give:\n1. $\\text{C}_6\\text{H}_5\\text{CONH}_2 \\to \\text{C}_6\\text{H}_5\\text{NH}_2$ (aniline — CANNOT be made by Gabriel phthalimide synthesis).\n2. $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CONH}_2 \\to \\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$ (aliphatic $1^\\circ$ amine — yes).\n3. $\\text{CH}_3\\text{CONH}_2 \\to \\text{CH}_3\\text{NH}_2$ (aliphatic $1^\\circ$ amine — yes).\n4. $\\text{C}_6\\text{H}_{11}\\text{CONH}_2 \\to \\text{C}_6\\text{H}_{11}\\text{NH}_2$ (aliphatic $1^\\circ$ amine — yes).\nTotal $= 3$.',
  },
  {
    ...base(44, 'Amines', 'Multi-Step Conversion of Propanoic Acid to Ethanol and Diazonium Reduction', 'Moderate'),
    prompt:
      'Consider the following organic reaction sequence. Choose the final product $(X)$ from the following (consider the major product in all intermediate reactions)',
    imageUrl: `${IMG}/q44.png`,
    options: ['Benzene', 'Phenol', 'Propanol', 'Chlorobenzene'],
    correctIndex: 0,
    explanation:
      'Step (i): $\\text{CH}_3\\text{CH}_2\\text{COOH} \\xrightarrow{\\text{NH}_3/\\Delta} \\text{CH}_3\\text{CH}_2\\text{CONH}_2$.\nStep (ii): $\\xrightarrow{\\text{NaOH}/\\text{Br}_2} \\text{CH}_3\\text{CH}_2\\text{NH}_2$.\nStep (iii): $\\xrightarrow{\\text{HNO}_2/\\text{H}_2\\text{O},\\ 0^\\circ\\text{C}} \\text{CH}_3\\text{CH}_2\\text{OH}$.\nStep (iv): Ethanol reduces benzenediazonium chloride ($\\text{C}_6\\text{H}_5\\text{N}_2\\text{Cl}$) to **benzene** ($\\text{C}_6\\text{H}_6$).',
  },
  {
    ...base(45, 'Biomolecules', 'Glucose to n-Hexane to Benzene to Benzophenone Electron Count', 'Moderate'),
    prompt:
      'Consider the following reactions. Total number of electrons in the $\\pi$ bonds and lone pair of electrons in the product $(X)$ is :',
    imageUrl: `${IMG}/q45.png`,
    options: ['$12$', '$16$', '$14$', '$18$'],
    correctIndex: 3,
    explanation:
      'Step (i): Glucose $\\xrightarrow{\\text{HI},\\ \\Delta} n$-hexane.\nStep (ii): $n$-hexane $\\xrightarrow{\\text{V}_2\\text{O}_5,\\ 10-20\\text{ atm},\\ 773\\text{ K}}$ benzene ($\\text{C}_6\\text{H}_6$).\nStep (iii): Benzene $\\xrightarrow{\\text{PhCOCl}/\\text{anhyd. AlCl}_3}$ benzophenone ($\\text{Ph}-\\text{CO}-\\text{Ph}$).\nBenzophenone has $7\\ \\pi$-bonds ($3 + 3 + 1 = 14\\ \\pi$-electrons) and $2$ lone pairs on carbonyl oxygen ($4$ lone-pair electrons). Total $= 14 + 4 = 18$.',
  },
  {
    ...base(46, 'Equilibrium', 'Standard Gibbs Free Energy Change from Dissociation of X2Y4', 'Moderate', 'numerical'),
    prompt:
      'In a closed flask at $600\\text{ K}$, one mole of $X_2 Y_4\\text{(g)}$ attains equilibrium as given below :\n$$X_2 Y_4\\text{(g)} \\rightleftharpoons 2XY_2\\text{(g)}$$\nAt equilibrium, $75\\%$ $X_2 Y_4\\text{(g)}$ was dissociated and the total pressure is $1\\text{ atm}$. The magnitude of $\\Delta_r G^\\ominus$ (in $\\text{kJ mol}^{-1}$) at this temperature is ___. (Nearest Integer) (Given : $R = 8.3\\text{ J mol}^{-1}\\text{ K}^{-1}$, $\\ln 10 = 2.3$, $\\log 2 = 0.3$, $\\log 3 = 0.48$, $\\log 5 = 0.69$, $\\log 7 = 0.84$)',
    numericalAnswer: '8',
    explanation:
      'With $\\alpha = 0.75$: moles are $n_{X_2Y_4} = 0.25$, $n_{XY_2} = 1.5$, total $= 1.75$.\nPartial pressures at $P = 1\\text{ atm}$: $P_{X_2Y_4} = \\dfrac{1}{7}\\text{ atm}$, $P_{XY_2} = \\dfrac{6}{7}\\text{ atm}$.\n$$K_p = \\frac{(6/7)^2}{1/7} = \\frac{36}{7}, \\quad \\log K_p = 2\\log 2 + 2\\log 3 - \\log 7 = 0.6 + 0.96 - 0.84 = 0.72$$\n$$|\\Delta_r G^\\ominus| = 2.3RT\\log K_p = 2.3 \\times 8.3 \\times 600 \\times 0.72 \\approx 8247\\text{ J mol}^{-1} \\approx 8\\text{ kJ mol}^{-1}$$',
  },
  {
    ...base(47, 'Redox Reactions', 'Iodometric Titration of Permanganate in Basic Medium', 'Moderate', 'numerical'),
    prompt:
      '$500\\text{ mL}$ of $0.2\\text{ M MnO}_4^-$ solution in basic medium when mixed with $500\\text{ mL}$ of $1.5\\text{ M KI}$ solution, oxidises iodide ions to liberate molecular iodine. This liberated iodine is then titrated with a standard $x\\text{ M}$ thiosulphate solution in presence of starch till the end point. If $300\\text{ mL}$ of thiosulphate was consumed, then the value of $x$ is ___.',
    numericalAnswer: '1',
    explanation:
      'In basic medium, $\\text{MnO}_4^- \\to \\text{MnO}_2$ ($n$-factor $= 3$), so milliequivalents of $\\text{MnO}_4^- = 500 \\times 0.2 \\times 3 = 300\\text{ meq}$.\nMilliequivalents of $\\text{I}^- = 500 \\times 1.5 \\times 1 = 750\\text{ meq}$ (excess).\nThus $\\text{I}_2$ liberated $= 300\\text{ meq}$. Titrating with thiosulphate ($n$-factor $= 1$):\n$$x \\times 300 \\times 1 = 300 \\implies x = 1$$',
  },
  {
    ...base(48, 'Hydrocarbons', 'Primary Carbon Count in Alkane Giving Single Monochlorination Product', 'Easy', 'numerical'),
    prompt:
      'An alkane $(Y)$ requires $8$ moles of oxygen for complete combustion and on chlorination with $\\text{Cl}_2/h\\nu$, $(Y)$ gives only one monochlorinated product $(Z)$. The total number of primary carbon atoms in $(Y)$ is ___.',
    numericalAnswer: '4',
    explanation:
      'For $\\text{C}_n\\text{H}_{2n+2}$, complete combustion needs $\\dfrac{3n + 1}{2} = 8 \\implies n = 5$ ($\\text{C}_5\\text{H}_{12}$).\nThe only $\\text{C}_5\\text{H}_{12}$ isomer giving a single monochloro product is neopentane, $\\text{C}(\\text{CH}_3)_4$, which has $4$ primary carbon atoms.',
  },
  {
    ...base(49, 'Chemical Kinetics', 'Activation Energy from Arrhenius Rate Constant Expression', 'Easy', 'numerical'),
    prompt:
      'Decomposition of a hydrocarbon follows the equation $k = (5.5 \\times 10^{11}\\text{ s}^{-1})\\,e^{-\\frac{28000\\text{ K}}{T}}$. The activation energy of reaction is ___ $\\text{kJ mol}^{-1}$. (Nearest Integer) Given : $R = 8.3\\text{ J K}^{-1}\\text{ mol}^{-1}$',
    numericalAnswer: '232',
    explanation:
      'Comparing with $k = A e^{-E_a/(RT)}$: $\\dfrac{E_a}{R} = 28000\\text{ K}$.\n$$E_a = 28000 \\times 8.3 = 232400\\text{ J mol}^{-1} = 232.4\\text{ kJ mol}^{-1} \\approx 232\\text{ kJ mol}^{-1}$$',
  },
  {
    ...base(50, 'Coordination Compounds', 'Moles of AgCl Precipitated from Tetraaquadichloridochromium(III) Chloride', 'Easy', 'numerical'),
    prompt:
      'An excess of $\\text{AgNO}_3$ is added to $100\\text{ mL}$ of a $0.05\\text{ M}$ solution of tetraaquadichloridochromium (III) chloride. The number of moles of $\\text{AgCl}$ precipitated will be ___ $\\times 10^{-3}$. (Nearest integer)',
    numericalAnswer: '5',
    explanation:
      'The complex is $[\\text{Cr}(\\text{H}_2\\text{O})_4\\text{Cl}_2]\\text{Cl}$, which has $1$ ionizable $\\text{Cl}^-$ per formula unit.\nMoles of complex $= 0.05 \\times 0.100 = 0.005\\text{ mol} = 5 \\times 10^{-3}\\text{ mol}$.\nHence $5 \\times 10^{-3}\\text{ mol}$ of $\\text{AgCl}$ precipitates.',
  },
];
