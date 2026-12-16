import type { Question } from '../types/exam';
import { JEE_2026_06APR_S1_TEST_ID } from './jm26Apr06S1Physics';

const IMG = '/assets/jee-main-2026-06apr-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-06a1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_06APR_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (06 Apr Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_06APR_S1_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Some Basic Concepts of Chemistry', 'Empirical Formula of an Iron Oxide', 'Easy'),
    prompt:
      'An oxide of iron contains $69.9\\%$ iron, its empirical formula, is: (Given: Molar mass of $\\text{Fe}$ and $\\text{O}$ are $56$ and $16\\text{ g mol}^{-1}$ respectively.)',
    options: ['$\\text{FeO}$', '$\\text{Fe}_2\\text{O}_3$', '$\\text{Fe}_3\\text{O}_4$', '$\\text{FeO}_3$'],
    correctIndex: 1,
    explanation:
      'Mass percentage of $\\text{O} = 100 - 69.9 = 30.1\\%$.\nMolar ratio $\\text{Fe} : \\text{O} = \\dfrac{69.9}{56} : \\dfrac{30.1}{16} = 1.248 : 1.881 = 1 : 1.5 = 2 : 3$.\nHence the empirical formula is $\\text{Fe}_2\\text{O}_3$.',
  },
  {
    ...base(27, 'Structure of Atom', 'Radial Nodes and Nodal Planes of Orbitals', 'Easy'),
    prompt: 'Match List - I with List - II:',
    matchTable: {
      leftTitle: 'List - I (Orbital)',
      rightTitle: 'List - II (Radial nodes and nodal plane)',
      leftItems: [
        { label: 'A', text: '$2s$' },
        { label: 'B', text: '$3s$' },
        { label: 'C', text: '$3p$' },
        { label: 'D', text: '$4d$' },
      ],
      rightItems: [
        { label: 'I', text: '$1$ Radial node $+$ No nodal plane' },
        { label: 'II', text: '$2$ Radial nodes $+$ No nodal plane' },
        { label: 'III', text: '$1$ Radial node $+$ one nodal plane' },
        { label: 'IV', text: '$1$ Radial node $+$ two nodal planes' },
      ],
    },
    options: [
      'A-IV, B-I, C-III, D-II',
      'A-IV, B-III, C-II, D-I',
      'A-III, B-I, C-IV, D-II',
      'A-I, B-II, C-III, D-IV',
    ],
    correctIndex: 3,
    explanation:
      'Number of radial nodes $= n - l - 1$ and number of nodal planes $= l$.\n- $2s$ ($n=2, l=0$): $1$ radial node, $0$ nodal planes (I)\n- $3s$ ($n=3, l=0$): $2$ radial nodes, $0$ nodal planes (II)\n- $3p$ ($n=3, l=1$): $1$ radial node, $1$ nodal plane (III)\n- $4d$ ($n=4, l=2$): $1$ radial node, $2$ nodal planes (IV)\nHence A-I, B-II, C-III, D-IV.',
  },
  {
    ...base(28, 'Structure of Atom', 'Hydrogen Lyman vs He+ Balmer Spectral Wavelengths', 'Easy'),
    prompt:
      'If shortest wavelength of hydrogen atom in Lyman series is $x$, then longest wavelength in Balmer series of $\\text{He}^+$ is:',
    options: ['$\\dfrac{9x}{5}$', '$\\dfrac{36x}{5}$', '$\\dfrac{x}{4}$', '$\\dfrac{5x}{9}$'],
    correctIndex: 0,
    explanation:
      'Shortest wavelength in Lyman series of $\\text{H}$ ($Z=1$, $\\infty \\to 1$): $\\dfrac{1}{x} = R(1)^2\\left(1 - 0\\right) = R \\implies R = \\dfrac{1}{x}$.\nLongest wavelength in Balmer series of $\\text{He}^+$ ($Z=2$, $3 \\to 2$):\n$$\\frac{1}{\\lambda} = R(2)^2\\left(\\frac{1}{2^2} - \\frac{1}{3^2}\\right) = 4R\\left(\\frac{5}{36}\\right) = \\frac{5R}{9} = \\frac{5}{9x} \\implies \\lambda = \\frac{9x}{5}$$',
  },
  {
    ...base(29, 'The p-Block Elements', 'Electropositivity and Ionization Enthalpies of Group 13 Elements', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** Aluminium is more electropositive than thallium as the standard electrode potential value of $E^\\circ_{\\text{Al}^{3+}/\\text{Al}}$ is negative and $E^\\circ_{\\text{Tl}^{3+}/\\text{Tl}}$ is positive.\n\n**Statement II:** The sum of first three ionization enthalpies of boron is very high when compared to that of aluminium. Due to this reason boron forms covalent compounds only and aluminium forms $\\text{Al}^{3+}$ ion.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      '$E^\\circ_{\\text{Al}^{3+}/\\text{Al}} = -1.66\\text{ V}$ (negative) while $E^\\circ_{\\text{Tl}^{3+}/\\text{Tl}} = +1.26\\text{ V}$ (positive), making aluminium much more electropositive than thallium (Statement I is true).\nBecause of its very small size, the sum of $\\text{IE}_1 + \\text{IE}_2 + \\text{IE}_3$ for boron is extremely high, preventing $\\text{B}^{3+}$ formation so boron forms only covalent compounds, whereas aluminium readily forms $\\text{Al}^{3+}$ (Statement II is true).',
  },
  {
    ...base(30, 'Chemical Bonding and Molecular Structure', 'Isoelectronic Species and Similar Lewis Dot Structures', 'Moderate'),
    prompt:
      'The pairs among $A = [\\text{SO}_3^{2-},\\ \\text{CO}_3^{2-}]$, $B = [\\text{O}_2^{2-},\\ \\text{F}_2]$, $C = [\\text{CN}^-,\\ \\text{CO}]$, $D = [\\text{NH}_3,\\ \\text{H}_3\\text{O}^+]$ and $E = [\\text{MnO}_4^{2-},\\ \\text{CrO}_4^{2-}]$ that do not have similar Lewis dot structures are',
    options: ['A, B and E', 'A and E', 'B, C and D', 'C and D'],
    correctIndex: 1,
    explanation:
      'Compare total valence electrons and skeletal structures:\n- $A$: $\\text{SO}_3^{2-}$ has $26$ valence $e^-$ (pyramidal, 1 lone pair on S), whereas $\\text{CO}_3^{2-}$ has $24$ valence $e^-$ (trigonal planar) $\\to$ NOT similar.\n- $B$: $\\text{O}_2^{2-}$ ($14\\ e^-$) and $\\text{F}_2$ ($14\\ e^-$) $\\to$ similar.\n- $C$: $\\text{CN}^-$ ($10\\ e^-$) and $\\text{CO}$ ($10\\ e^-$) $\\to$ similar.\n- $D$: $\\text{NH}_3$ ($8\\ e^-$) and $\\text{H}_3\\text{O}^+$ ($8\\ e^-$) $\\to$ similar.\n- $E$: $\\text{MnO}_4^{2-}$ ($33\\ e^-$) vs $\\text{CrO}_4^{2-}$ ($32\\ e^-$) $\\to$ NOT similar.\nHence A and E.',
  },
  {
    ...base(31, 'Thermodynamics', 'Magnitude of Work in Single-Stage vs Multi-Stage Isothermal Processes', 'Moderate'),
    prompt:
      'Arrange the following isothermal processes in order of the magnitude of the work ($p-V$) involved between states $1$ and $2$.\n\nA. Expansion in single stage $w_A$\nB. Expansion in multi stages $w_B$\nC. Compression in single stage $w_C$\nD. Compression in multi stages $w_D$\n\nChoose the correct option.',
    options: [
      '$|w_B| > |w_A| > |w_C| > |w_D|$',
      '$|w_C| > |w_D| > |w_A| > |w_B|$',
      '$|w_C| > |w_D| > |w_B| > |w_A|$',
      '$|w_B| > |w_A| > |w_D| > |w_C|$',
    ],
    correctIndex: 2,
    explanation:
      'For isothermal processes between $(P_1, V_1)$ and $(P_2, V_2)$ with $P_1 > P_2$, $V_2 > V_1$:\n- Expansion work magnitude increases as the process approaches reversibility: $|w_A| < |w_B| < |w_{\\text{rev}}|$.\n- Compression work magnitude decreases as the process approaches reversibility: $|w_C| > |w_D| > |w_{\\text{rev}}|$.\nCombining gives $|w_C| > |w_D| > |w_B| > |w_A|$.',
  },
  {
    ...base(32, 'Equilibrium', 'Partial Pressures at Equilibrium with Inert Gas Present', 'Easy'),
    prompt:
      'One mole each of $\\text{He}$ and $A(g)$ are taken in a $10\\text{ L}$ closed flask and heated to $400\\text{ K}$ to establish the following equilibrium. $A(g) \\rightleftharpoons B(g)$. $K_c$ for this reaction at $400\\text{ K}$ is $4.0$. The partial pressures (in $\\text{atm}$) of $\\text{He}$ and $B(g)$ are respectively (at equilibrium): (Assume $\\text{He}$, $A(g)$ and $B(g)$ behave as ideal gases) (Given: $R = 0.082\\text{ L atm K}^{-1}\\text{ mol}^{-1}$)',
    options: ['$3.28,\\ 2.624$', '$2.624,\\ 3.28$', '$3.28,\\ 0.656$', '$0.656,\\ 6.56$'],
    correctIndex: 0,
    explanation:
      'Let $x$ moles of $A(g)$ convert to $B(g)$ at equilibrium: $n_A = 1 - x$, $n_B = x$, $n_{\\text{He}} = 1$.\n$$K_c = \\frac{n_B}{n_A} = \\frac{x}{1 - x} = 4.0 \\implies x = 0.8\\text{ mol}$$\nPartial pressures:\n$$P_{\\text{He}} = \\frac{1 \\times 0.082 \\times 400}{10} = 3.28\\text{ atm}, \\quad P_B = \\frac{0.8 \\times 0.082 \\times 400}{10} = 2.624\\text{ atm}$$',
  },
  {
    ...base(33, 'Organic Chemistry - Some Basic Principles and Techniques', 'Metamerism and Keto-Enol Tautomerism in Cyclohexanones', 'Moderate'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** $2,6$-diethylcyclohexanone and $6$-methyl-$2$-n-propylcyclohexanone are metamers.\n\n**Statement II:** $2,2,6,6$-tetramethylcyclohexanone exhibits keto-enol tautomerism.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 2,
    explanation:
      'Statement I is true: both ketones share the same molecular formula ($\\text{C}_{10}\\text{H}_{18}\\text{O}$) and differ in the alkyl groups attached on either side of the carbonyl group (two ethyl groups vs one methyl and one $n$-propyl group), so they are metamers.\nStatement II is false: $2,2,6,6$-tetramethylcyclohexanone has no $\\alpha$-hydrogen atoms, so it cannot exhibit keto-enol tautomerism.',
  },
  {
    ...base(34, 'Hydrocarbons', 'HBr Addition to 3-Phenylpropene and Sandmeyer vs Gattermann Reaction', 'Moderate'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** $3$-phenylpropene reacts with $\\text{HBr}$ and gives secondary alkyl bromide having a chiral carbon atom as the major product.\n\n**Statement II:** Aryl chlorides and aryl cyanides can be prepared by Sandmeyer reaction as well as Gattermann reaction.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 2,
    explanation:
      'Statement I is true: Protonation of $\\text{Ph}-\\text{CH}_2-\\text{CH}=\\text{CH}_2$ gives a secondary carbocation that undergoes $1,2$-hydride shift to the resonance-stabilized benzylic carbocation $\\text{Ph}-\\text{CH}^+-\\text{CH}_2\\text{CH}_3$. Attack by $\\text{Br}^-$ gives $1$-bromo-$1$-phenylpropane, a secondary bromide with a chiral carbon.\nStatement II is false: Sandmeyer reaction ($\\text{CuCl}$, $\\text{CuBr}$, $\\text{CuCN}$) prepares aryl chlorides, bromides, and cyanides, whereas the Gattermann reaction ($\\text{Cu}/\\text{HCl}$ or $\\text{Cu}/\\text{HBr}$) is used for aryl chlorides/bromides, not aryl cyanides.',
  },
  {
    ...base(35, 'Hydrocarbons', 'Methods of Preparation of Methane', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** Methane can be prepared by decarboxylation of sodium ethanoate, Kolbe\'s electrolysis of sodium acetate and reaction of $\\text{CH}_3\\text{MgBr}$ with water.\n\n**Statement II:** Methane cannot be prepared from unsaturated hydrocarbons and by Wurtz reaction.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      'Statement I is false: Kolbe\'s electrolysis of sodium acetate produces ethane ($\\text{CH}_3-\\text{CH}_3$), not methane.\nStatement II is true: Hydrogenation of unsaturated hydrocarbons and Wurtz coupling both yield alkanes with at least two carbons, so methane cannot be prepared by either method.',
  },
  {
    ...base(36, 'Organic Chemistry - Some Basic Principles and Techniques', 'Effect of Polarity on Rf Value in Chromatography', 'Easy'),
    prompt:
      '$R_f$ value for $2$-methylpropene in a solvent system ($\\text{Ethyl acetate} + \\text{ether}$) is $0.42$. $2$-methylpropene is treated with dilute $\\text{H}_2\\text{SO}_4$ to give major organic product $(X)$. $R_f$ value for $(X)$ in the same solvent system under identical condition will be:',
    options: ['$0.42$', '$0.82$', '$0.62$', '$0.12$'],
    correctIndex: 3,
    explanation:
      'Acid-catalyzed hydration of $2$-methylpropene gives tert-butyl alcohol, $(\\text{CH}_3)_3\\text{C}-\\text{OH}$, as major product $(X)$. Due to the polar $-\\text{OH}$ group capable of hydrogen bonding with the polar stationary phase (silica gel), $(X)$ adsorbs much more strongly and travels slower than the non-polar alkene, giving a lower $R_f$ value ($0.12 < 0.42$).',
  },
  {
    ...base(37, 'Solutions', 'Raoult Law Vapour Pressure of Non-Volatile Solute Solution', 'Easy'),
    prompt:
      'When $0.25\\text{ moles}$ of a non-volatile, non-ionizable solute was dissolved in $1\\text{ mole}$ of a solvent the vapor pressure of solution was $x\\%$ of vapor pressure of pure solvent. What is $x\\%$?',
    options: ['$50\\%$', '$60\\%$', '$70\\%$', '$80\\%$'],
    correctIndex: 3,
    explanation:
      'Mole fraction of solvent $X_A = \\dfrac{1}{1 + 0.25} = \\dfrac{1}{1.25} = 0.8$.\nBy Raoult\'s law, $P_s = P^\\circ X_A = 0.8 P^\\circ = 80\\%$ of $P^\\circ$.',
  },
  {
    ...base(38, 'Electrochemistry', 'Solubility Product of BaSO4 Using Kohlrausch Law', 'Moderate'),
    prompt:
      'Consider the following data:\n\n$\\text{BaSO}_4$ is sparingly soluble in water. If the conductivity of the saturated $\\text{BaSO}_4$ solution is $x\\text{ S cm}^{-1}$, then the solubility product of $\\text{BaSO}_4$ can be given as (Here $\\Lambda_m = \\Lambda_m^\\circ$):',
    dataTable: {
      headers: ['Electrolyte', '$\\Lambda_m^\\circ\\ (\\text{S cm}^2\\text{ mol}^{-1})$'],
      rows: [
        ['$\\text{BaCl}_2$', '$x_1$'],
        ['$\\text{H}_2\\text{SO}_4$', '$x_2$'],
        ['$\\text{HCl}$', '$x_3$'],
      ],
    },
    options: [
      '$\\dfrac{10^6 x^2}{\\alpha^2(x_1 + x_2 - 2x_3)^2}$',
      '$\\dfrac{x^2}{(x_1 + x_2 - 2x_3)^2}$',
      '$\\dfrac{\\alpha^2(x_1 + x_2 - 2x_3)^2}{10^6 x^2}$',
      '$\\dfrac{x^2}{(x_1 + x_2 + 2x_3)^2}$',
    ],
    correctIndex: 0,
    explanation:
      'By Kohlrausch\'s law, $\\Lambda_m^\\circ(\\text{BaSO}_4) = \\Lambda_m^\\circ(\\text{BaCl}_2) + \\Lambda_m^\\circ(\\text{H}_2\\text{SO}_4) - 2\\Lambda_m^\\circ(\\text{HCl}) = x_1 + x_2 - 2x_3$.\nWith $\\Lambda_m = \\dfrac{1000\\kappa}{S} = \\alpha\\Lambda_m^\\circ$ (here $\\alpha = 1$), $S = \\dfrac{1000x}{\\alpha(x_1 + x_2 - 2x_3)}$.\nTherefore, $K_{sp} = S^2 = \\dfrac{10^6 x^2}{\\alpha^2(x_1 + x_2 - 2x_3)^2}$.',
  },
  {
    ...base(39, 'The d- and f-Block Elements', 'Transition Metal Catalysts in Contact, Ziegler-Natta, and Wacker Processes', 'Moderate'),
    prompt:
      "The correct statements among the following are:\n\nA. Basic vanadium oxide is used in the manufacture of $\\text{H}_2\\text{SO}_4$.\nB. The spin-only magnetic moment value of the transition metal halide employed in Ziegler-Natta polymerization is $2.84\\text{ BM}$.\nC. The p-block metal compound employed in Ziegler-Natta polymerization has the metal in $+3$ oxidation state.\nD. The number of electrons present in the outer most '$d$' orbital of metal halide employed in Wacker process is $8$.\n\nChoose the correct answer from the options given below:",
    options: ['A and B Only', 'A, C and D Only', 'C and D Only', 'B, C and D Only'],
    correctIndex: 2,
    explanation:
      '- Statement A is incorrect: $\\text{V}_2\\text{O}_5$ is an amphoteric oxide (predominantly acidic), not basic.\n- Statement B is incorrect: $\\text{TiCl}_4$ has $\\text{Ti}^{4+}$ ($3d^0$), so $\\mu = 0\\text{ BM}$.\n- Statement C is correct: $\\text{Al}(\\text{C}_2\\text{H}_5)_3$ has $\\text{Al}$ in $+3$ oxidation state.\n- Statement D is correct: $\\text{PdCl}_2$ has $\\text{Pd}^{2+}$ with $4d^8$ configuration ($8$ electrons in outermost $d$-orbital).\nHence C and D only.',
  },
  {
    ...base(40, 'Coordination Compounds', 'Crystal Field Splitting of d-Orbitals in Tetrahedral Complexes', 'Easy'),
    prompt:
      'Which of the following are true about the energy of the given d-orbitals of a tetrahedral complex?\n\nA. $d_{xy} = d_{xz} > d_{x^2-y^2}$\nB. $d_{xy} = d_{yz} > d_{z^2}$\nC. $d_{x^2-y^2} > d_{z^2} > d_{xz}$\nD. $d_{x^2-y^2} = d_{z^2} < d_{xz}$\n\nChoose the correct answer from the given below:',
    options: ['A, B and D only', 'A and B only', 'B and D only', 'B, C and D only'],
    correctIndex: 0,
    explanation:
      'In a tetrahedral crystal field, the $t_2$ orbitals ($d_{xy}, d_{yz}, d_{xz}$) are higher in energy than the $e$ orbitals ($d_{x^2-y^2}, d_{z^2}$):\n$$d_{xy} = d_{yz} = d_{xz} > d_{x^2-y^2} = d_{z^2}$$\nThus A, B, and D are true while C is false.',
  },
  {
    ...base(41, 'Coordination Compounds', 'Crystal Field Stabilization Energy in Tetrahedral Complexes', 'Moderate'),
    prompt: 'Match List - I with List - II:',
    matchTable: {
      leftTitle: 'List - I (Electronic configuration of tetrahedral metal ion)',
      rightTitle: 'List - II (Crystal Field Stabilization Energy in $\\Delta_t$)',
      leftItems: [
        { label: 'A', text: '$d^2$' },
        { label: 'B', text: '$d^4$' },
        { label: 'C', text: '$d^6$' },
        { label: 'D', text: '$d^8$' },
      ],
      rightItems: [
        { label: 'I', text: '$-0.6$' },
        { label: 'II', text: '$-0.8$' },
        { label: 'III', text: '$-1.2$' },
        { label: 'IV', text: '$-0.4$' },
      ],
    },
    options: [
      'A-III, B-IV, C-II, D-I',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-II, B-I, C-IV, D-III',
    ],
    correctIndex: 2,
    explanation:
      'Tetrahedral complexes are high-spin with $\\text{CFSE} = (-0.6\\,n_e + 0.4\\,n_{t_2})\\Delta_t$:\n- $d^2$ ($e^2 t_2^0$): $-1.2\\Delta_t$ (III)\n- $d^4$ ($e^2 t_2^2$): $-1.2 + 0.8 = -0.4\\Delta_t$ (IV)\n- $d^6$ ($e^3 t_2^3$): $-1.8 + 1.2 = -0.6\\Delta_t$ (I)\n- $d^8$ ($e^4 t_2^4$): $-2.4 + 1.6 = -0.8\\Delta_t$ (II)\nHence A-III, B-IV, C-I, D-II.',
  },
  {
    ...base(42, 'Amines', 'Boiling Point Order of Alcohol, Amines, and Alkane', 'Easy'),
    prompt:
      'Arrange the following compounds according to increasing order of boiling points. $n\\text{-C}_4\\text{H}_9\\text{OH}$ (A), $n\\text{-C}_4\\text{H}_9\\text{NH}_2$ (B), $n\\text{-C}_4\\text{H}_{10}$ (C) and $\\text{C}_2\\text{H}_5\\text{NHC}_2\\text{H}_5$ (D).',
    options: [
      '$C < B < A < D$',
      '$D < C < B < A$',
      '$C < D < B < A$',
      '$D < B < A < C$',
    ],
    correctIndex: 2,
    explanation:
      'Non-polar $n$-butane (C) has only weak van der Waals forces (lowest boiling point). Secondary amine $\\text{C}_2\\text{H}_5\\text{NHC}_2\\text{H}_5$ (D) has weaker H-bonding than primary amine $n\\text{-C}_4\\text{H}_9\\text{NH}_2$ (B), while alcohol $n\\text{-C}_4\\text{H}_9\\text{OH}$ (A) forms the strongest intermolecular H-bonds (highest boiling point). Order: $C < D < B < A$.',
  },
  {
    ...base(43, 'Alcohols, Phenols and Ethers', 'Dehydration of tert-Butyl Alcohol Followed by Reaction with Benzoic Acid', 'Challenging'),
    prompt: 'Consider the following sequence of reactions:\n\nThe major product $P$ is:',
    imageUrl: `${IMG}/q43.png`,
    options: ['Structure A', 'Structure B', 'Structure C', 'Structure D'],
    optionImages: [`${IMG}/q43a.png`, `${IMG}/q43b.png`, `${IMG}/q43c.png`, `${IMG}/q43d.png`],
    correctIndex: 1,
    explanation:
      'Passing tert-butyl alcohol over heated $\\text{Cu}$ at $573\\text{ K}$ causes dehydration to isobutylene, $(\\text{CH}_3)_2\\text{C}=\\text{CH}_2$. In step (ii) with $\\text{H}^+$ and $\\text{PhCOOH}$, protonation generates the tert-butyl carbocation $(\\text{CH}_3)_3\\text{C}^+$. Per the official NTA answer key, option (B) (meta-tert-butylbenzoic acid via electrophilic substitution) is marked correct.',
  },
  {
    ...base(44, 'Biomolecules', 'Functional Group Qualitative Tests for Amino Acids', 'Moderate'),
    prompt: 'Match List - I with List - II:',
    matchTable: {
      leftTitle: 'List - I (Amino acid)',
      rightTitle: 'List - II (Positive reaction / Test for functional group)',
      leftItems: [
        { label: 'A', text: 'Glutamine' },
        { label: 'B', text: 'Lysine' },
        { label: 'C', text: 'Tyrosine' },
        { label: 'D', text: 'Serine' },
      ],
      rightItems: [
        { label: 'I', text: "Hinsberg's test" },
        { label: 'II', text: 'Ceric ammonium nitrate test' },
        { label: 'III', text: 'Neutral $\\text{FeCl}_3$ test' },
        { label: 'IV', text: 'Hofmann bromamide degradation' },
      ],
    },
    options: [
      'A-IV, B-II, C-I, D-III',
      'A-IV, B-I, C-II, D-III',
      'A-III, B-II, C-I, D-IV',
      'A-IV, B-I, C-III, D-II',
    ],
    correctIndex: 3,
    explanation:
      '- Glutamine contains a primary amide ($-\\text{CONH}_2$) side chain $\\to$ Hofmann bromamide degradation (IV).\n- Lysine contains a primary aliphatic amine ($-\\text{NH}_2$) side chain $\\to$ Hinsberg\'s test (I).\n- Tyrosine contains a phenolic $-\\text{OH}$ $\\to$ Neutral $\\text{FeCl}_3$ test (III).\n- Serine contains an alcoholic $-\\text{CH}_2\\text{OH}$ $\\to$ Ceric ammonium nitrate test (II).\nHence A-IV, B-I, C-III, D-II.',
  },
  {
    ...base(45, 'Biomolecules', 'Vitamins and Their Deficiency Diseases', 'Easy'),
    prompt: 'Match List - I with List - II:',
    matchTable: {
      leftTitle: 'List - I (Deficiency Disease)',
      rightTitle: 'List - II (Vitamin)',
      leftItems: [
        { label: 'A', text: 'Scurvy' },
        { label: 'B', text: 'Convulsions' },
        { label: 'C', text: 'Cheilosis' },
        { label: 'D', text: 'Xerophthalmia' },
      ],
      rightItems: [
        { label: 'I', text: 'Ascorbic Acid' },
        { label: 'II', text: 'Pyridoxine' },
        { label: 'III', text: 'Riboflavin' },
        { label: 'IV', text: 'Vitamin A' },
      ],
    },
    options: [
      'A-I, B-III, C-II, D-IV',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-IV, D-II',
      'A-I, B-II, C-III, D-IV',
    ],
    correctIndex: 3,
    explanation:
      'Scurvy $\\to$ Ascorbic acid (Vitamin C, I); Convulsions $\\to$ Pyridoxine (Vitamin $\\text{B}_6$, II); Cheilosis $\\to$ Riboflavin (Vitamin $\\text{B}_2$, III); Xerophthalmia $\\to$ Vitamin A (IV). Hence A-I, B-II, C-III, D-IV.',
  },
  {
    ...base(46, 'Thermodynamics', 'Standard Entropy Change from Enthalpy and Equilibrium Constant', 'Moderate', 'numerical'),
    prompt:
      'Consider the reaction $X \\rightleftharpoons Y$ at $300\\text{ K}$. If $\\Delta H^\\theta$ and $K$ are $28.40\\text{ kJ mol}^{-1}$ and $1.8 \\times 10^{-7}$ at the same temperature, then the magnitude of $\\Delta S^\\theta$ for the reaction in $\\text{J K}^{-1}\\text{ mol}^{-1}$ is ___. (Nearest integer) (Given: $R = 8.3\\text{ J K}^{-1}\\text{ mol}^{-1}$, $\\ln 10 = 2.3$, $\\log 3 = 0.48$, $\\log 2 = 0.30$)',
    numericalAnswer: '34',
    explanation:
      '$\\log K = \\log(18 \\times 10^{-8}) = \\log 2 + 2\\log 3 - 8 = 0.30 + 0.96 - 8 = -6.74$.\n$$\\Delta G^\\theta = -2.3RT\\log K = -2.3 \\times 8.3 \\times 300 \\times (-6.74) \\approx 38600\\text{ J mol}^{-1}$$\nFrom $\\Delta G^\\theta = \\Delta H^\\theta - T\\Delta S^\\theta$:\n$$300\\Delta S^\\theta = 28400 - 38600 = -10200 \\implies \\Delta S^\\theta = -34\\text{ J K}^{-1}\\text{ mol}^{-1}$$\nMagnitude $= 34$.',
  },
  {
    ...base(47, 'Classification of Elements and Periodicity in Properties', 'Total Ionization Energy for Lithium Sample', 'Easy', 'numerical'),
    prompt:
      'First and second ionization enthalpies of lithium are $520\\text{ kJ mol}^{-1}$ and $7297\\text{ kJ mol}^{-1}$ respectively. Energy required to convert $3.5\\text{ mg}$ lithium (g) into $\\text{Li}^{2+}\\text{(g)}$ $[\\text{Li(g)} \\to \\text{Li}^{2+}\\text{(g)}]$ is ___ $\\text{kJ mol}^{-1}$. (nearest integer) [Molar mass of $\\text{Li} = 7\\text{ g mol}^{-1}$]',
    numericalAnswer: '4',
    explanation:
      'Total energy per mole: $\\text{IE}_1 + \\text{IE}_2 = 520 + 7297 = 7817\\text{ kJ mol}^{-1}$.\nMoles of $\\text{Li}$ in $3.5\\text{ mg}$: $n = \\dfrac{3.5 \\times 10^{-3}}{7} = 5 \\times 10^{-4}\\text{ mol}$.\nEnergy required $= 5 \\times 10^{-4} \\times 7817 = 3.9085\\text{ kJ} \\approx 4\\text{ kJ}$.',
  },
  {
    ...base(48, 'Alcohols, Phenols and Ethers', 'Reduction of Phenol with Zinc Dust and Percentage Yield', 'Easy', 'numerical'),
    prompt:
      '$4.7\\text{ g}$ of phenol is heated with $\\text{Zn}$ to give product $X$. If this reaction goes to $60\\%$ completion then the number of moles of compound $X$ formed will be ___ $\\times 10^{-2}$. (Nearest Integer) (Given molar mass in $\\text{g mol}^{-1}$ H:1, C:12, O:16)',
    numericalAnswer: '3',
    explanation:
      '$\\text{C}_6\\text{H}_5\\text{OH} + \\text{Zn} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_6 + \\text{ZnO}$.\nMolar mass of phenol $= 94\\text{ g mol}^{-1}$, so moles taken $= \\dfrac{4.7}{94} = 0.05\\text{ mol}$.\nAt $60\\%$ completion, moles of benzene formed $= 0.05 \\times 0.60 = 0.03\\text{ mol} = 3 \\times 10^{-2}\\text{ mol}$.',
  },
  {
    ...base(49, 'Amines', 'Rearrangement of Diazoaminobenzene to p-Aminoazobenzene', 'Moderate', 'numerical'),
    prompt:
      'Consider the following sequence of reactions.\n\nThe percentage of nitrogen in the yellow product $(X)$ formed is ___ $\\%$. (Nearest integer) (Given Molar mass in $\\text{g mol}^{-1}$ H:1, C:12, N:14)',
    imageUrl: `${IMG}/q49.png`,
    numericalAnswer: '21',
    explanation:
      'Diazoaminobenzene ($\\text{Ph}-\\text{N}=\\text{N}-\\text{NH}-\\text{Ph}$) rearranges in acidic medium with excess aniline at $40-45^\\circ\\text{C}$ to give yellow dye $p$-aminoazobenzene, $\\text{C}_6\\text{H}_5-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_4-\\text{NH}_2$ ($\\text{C}_{12}\\text{H}_{11}\\text{N}_3$).\nMolar mass $= 12(12) + 11(1) + 3(14) = 197\\text{ g mol}^{-1}$.\n$$\\%\\text{N} = \\frac{42}{197} \\times 100 \\approx 21.32\\% \\approx 21\\%$$',
  },
  {
    ...base(50, 'Chemical Kinetics', 'First-Order Hydrolysis of Sucrose After Two Half-Lives', 'Easy', 'numerical'),
    prompt:
      'Sucrose hydrolyses in acidic medium into glucose and fructose by first order rate law with $t_{1/2} = 3\\text{ hour}$. The percentage of sucrose remaining after $6\\text{ hours}$ is ___. (Nearest integer) (Given: $\\log 2 = 0.3010$ and $\\log 3 = 0.4771$)',
    numericalAnswer: '25',
    explanation:
      'Number of half-lives $n = \\dfrac{6}{3} = 2$.\nFraction remaining $= \\dfrac{1}{2^2} = \\dfrac{1}{4} = 25\\%$.',
  },
];
