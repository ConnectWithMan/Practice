import type { Question } from '../types/exam';
import { JEE_2026_28JAN_S2_TEST_ID } from './jm26Jan28S2Physics';

const IMG = '/assets/jee-main-2026-28jan-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-28j2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_28JAN_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (28 Jan Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_28JAN_S2_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Some Basic Concepts of Chemistry', 'Limiting Reagent Stoichiometry with Concentrated HCl', 'Easy'),
    prompt:
      'For the given reaction:\n$$\\mathrm{CaCO_3} + 2\\mathrm{HCl} \\longrightarrow \\mathrm{CaCl_2} + \\mathrm{H_2O} + \\mathrm{CO_2}$$\nIf $90\\text{ g } \\mathrm{CaCO_3}$ is added to $300\\text{ mL}$ of $\\mathrm{HCl}$ which contains $38.55\\%\\text{ HCl}$ by mass and has density $1.13\\text{ g mL}^{-1}$, then which of the following options is correct? (Given molar mass of $\\mathrm{H, Cl, Ca}$ and $\\mathrm{O}$ are $1, 35.5, 40$ and $16\\text{ g mol}^{-1}$ respectively.)',
    options: [
      '$64.97\\text{ g}$ of $\\mathrm{HCl}$ remains unreacted',
      '$60.32\\text{ g}$ of $\\mathrm{HCl}$ remains unreacted',
      '$97.30\\text{ g}$ of $\\mathrm{HCl}$ reacted',
      '$32.85\\text{ g}$ of $\\mathrm{CaCO_3}$ remains unreacted',
    ],
    correctIndex: 0,
    explanation:
      'Mass of $\\mathrm{HCl}$ solution $= 300 \\times 1.13 = 339\\text{ g}$, containing $339 \\times 0.3855 = 130.68\\text{ g}$ ($3.58\\text{ mol}$) of pure $\\mathrm{HCl}$.\n\nMoles of $\\mathrm{CaCO_3} = \\dfrac{90}{100} = 0.9\\text{ mol}$ (limiting reagent), consuming $1.8\\text{ mol}$ ($65.70\\text{ g}$) of $\\mathrm{HCl}$.\n\nUnreacted $\\mathrm{HCl} = 130.68 - 65.70 \\approx 64.97\\text{ g}$.',
  },
  {
    ...base(27, 'Structure of Atom', 'Comparing Photon Energies from Wavelength, Frequency, and Wavenumber', 'Easy'),
    prompt:
      'The wavelength of photon \'$A$\' is $400\\text{ nm}$. The frequency of photon \'$B$\' is $10^{16}\\text{ s}^{-1}$. The wave number of photon \'$C$\' is $10^4\\text{ cm}^{-1}$. The correct order of energy of these photons is:',
    options: ['$C > B > A$', '$B > A > C$', '$A > B > C$', '$A > C > B$'],
    correctIndex: 1,
    explanation:
      'Comparing frequencies: $\\nu_A = \\dfrac{3 \\times 10^8}{400 \\times 10^{-9}} = 7.5 \\times 10^{14}\\text{ s}^{-1}$, $\\nu_B = 10^{16}\\text{ s}^{-1}$, and $\\nu_C = c\\bar{\\nu}_C = 3 \\times 10^{14}\\text{ s}^{-1}$. Thus $B > A > C$.',
  },
  {
    ...base(28, 'Classification of Elements and Periodicity', 'Metallic Character and Valence Electrons', 'Easy'),
    prompt:
      'Consider the elements $\\mathrm{N, P, O, S, Cl}$ and $\\mathrm{F}$. The number of valence electrons present in the elements with most and least metallic character from the above list is respectively:',
    options: ['$7$ and $5$', '$5$ and $7$', '$5$ and $6$', '$6$ and $7$'],
    correctIndex: 1,
    explanation:
      'Among $\\mathrm{N, P, O, S, Cl, F}$, phosphorus ($\\mathrm{P}$) has the highest metallic character ($5$ valence electrons) and fluorine ($\\mathrm{F}$) has the least metallic character ($7$ valence electrons).',
  },
  {
    ...base(29, 'Chemical Bonding and Molecular Structure', 'VSEPR Shapes of Xenon Compounds and Interhalogen Ions', 'Easy'),
    prompt: 'Match List - I with List - II according to shape. Choose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I',
      rightTitle: 'List - II',
      leftItems: [
        { label: 'A', text: '$\\mathrm{XeO_3}$' },
        { label: 'B', text: '$\\mathrm{XeF_2}$' },
        { label: 'C', text: '$\\mathrm{XeO_2F_2}$' },
        { label: 'D', text: '$\\mathrm{XeOF_4}$' },
      ],
      rightItems: [
        { label: 'I', text: '$\\mathrm{BrF_5}$' },
        { label: 'II', text: '$\\mathrm{NH_3}$' },
        { label: 'III', text: '$[\\mathrm{I_3}]^-$' },
        { label: 'IV', text: '$\\mathrm{SF_4}$' },
      ],
    },
    options: [
      'A-II, B-III, C-I, D-IV',
      'A-II, B-I, C-III, D-IV',
      'A-II, B-III, C-IV, D-I',
      'A-III, B-II, C-IV, D-I',
    ],
    correctIndex: 2,
    explanation:
      '- **A. $\\mathrm{XeO_3}$** (trigonal pyramidal) $\\leftrightarrow$ $\\mathrm{NH_3}$ (**II**)\n- **B. $\\mathrm{XeF_2}$** (linear) $\\leftrightarrow$ $[\\mathrm{I_3}]^-$ (**III**)\n- **C. $\\mathrm{XeO_2F_2}$** (see-saw) $\\leftrightarrow$ $\\mathrm{SF_4}$ (**IV**)\n- **D. $\\mathrm{XeOF_4}$** (square pyramidal) $\\leftrightarrow$ $\\mathrm{BrF_5}$ (**I**)',
  },
  {
    ...base(30, 'Thermodynamics', "van 't Hoff Equation — Slope and Intercept", 'Easy'),
    prompt:
      'The plot of $\\log_{10} K$ vs $\\dfrac{1}{T}$ gives a straight line. The intercept and slope respectively are (where $K$ is equilibrium constant):',
    options: [
      '$\\dfrac{\\Delta S^\\circ}{2.303R},\\; -\\dfrac{\\Delta H^\\circ}{2.303R}$',
      '$-\\dfrac{\\Delta S^\\circ R}{2.303},\\; \\dfrac{\\Delta H^\\circ R}{2.303}$',
      '$\\dfrac{2.303R}{\\Delta H^\\circ},\\; \\dfrac{2.303R}{\\Delta S^\\circ}$',
      '$-\\dfrac{\\Delta H^\\circ}{2.303R},\\; \\dfrac{\\Delta S^\\circ}{2.303R}$',
    ],
    correctIndex: 0,
    explanation:
      'From $-2.303RT\\log_{10} K = \\Delta H^\\circ - T\\Delta S^\\circ$, we get $\\log_{10} K = -\\dfrac{\\Delta H^\\circ}{2.303R}\\cdot\\dfrac{1}{T} + \\dfrac{\\Delta S^\\circ}{2.303R}$. Thus intercept $= \\dfrac{\\Delta S^\\circ}{2.303R}$ and slope $= -\\dfrac{\\Delta H^\\circ}{2.303R}$.',
  },
  {
    ...base(31, 'Chemical Equilibrium', 'Shifting Equilibrium After Adding Reactant', 'Easy'),
    prompt:
      'Consider the following equilibrium in a $1\\text{ L}$ flask:\n$$\\mathrm{A(g)} \\rightleftharpoons \\mathrm{B(g)}$$\nAt $T(\\text{K})$, the equilibrium concentrations of $A$ and $B$ are $0.5\\text{ M}$ and $0.375\\text{ M}$ respectively. $0.1$ moles of $A$ is added into the flask and heated to $T(\\text{K})$ to establish the equilibrium again. The new equilibrium concentrations (in $\\text{M}$) of $A$ and $B$ are respectively:',
    options: ['$0.53,\\; 0.4$', '$0.742,\\; 0.557$', '$0.557,\\; 0.418$', '$0.367,\\; 0.275$'],
    correctIndex: 2,
    explanation:
      'Here $K_c = \\dfrac{0.375}{0.5} = 0.75$. After adding $0.1\\text{ mol}$ of $A$, $\\dfrac{0.375 + x}{0.6 - x} = 0.75 \\implies 1.75x = 0.075 \\implies x = 0.0429\\text{ M}$. Thus $[A] = 0.557\\text{ M}$ and $[B] = 0.418\\text{ M}$.',
  },
  {
    ...base(32, 'The p-Block Elements', 'Borax Bead Test Reactions with Copper(II) Sulphate', 'Easy'),
    prompt:
      'Consider the following reactions:\n$$\\mathrm{Na_2B_4O_7} \\xrightarrow{\\Delta} 2X + Y$$\n$$\\mathrm{CuSO_4} + Y \\xrightarrow{\\text{Non-Luminous flame}} Z + \\mathrm{SO_3}$$\n$$2Z + 2X + \\text{Carbon} \\xrightarrow{\\text{Luminous flame}} 2Q + \\mathrm{Na_2B_4O_7} + \\mathrm{CO}$$\nThe oxidation states of $\\mathrm{Cu}$ in $Z$ and $Q$, respectively are:',
    options: ['$+1$ and $+1$', '$+2$ and $+2$', '$+1$ and $+2$', '$+2$ and $+1$'],
    correctIndex: 3,
    explanation:
      'Heating borax gives $2\\mathrm{NaBO_2}(X) + \\mathrm{B_2O_3}(Y)$. In the oxidizing flame, $\\mathrm{CuSO_4} + \\mathrm{B_2O_3} \\to \\mathrm{Cu(BO_2)_2}(Z) + \\mathrm{SO_3}$ ($\\mathrm{Cu}$ is $+2$). In the reducing flame, it reduces to $\\mathrm{CuBO_2}(Q)$ ($\\mathrm{Cu}$ is $+1$).',
  },
  {
    ...base(33, 'Organic Chemistry: Some Basic Principles', 'Counting Hyperconjugation Structures in Cyclic Carbocations', 'Moderate'),
    prompt:
      'The cyclic cations having the same number of hyperconjugation are:\nChoose the correct answer from the options given below:',
    imageUrl: `${IMG}/q33.png`,
    options: ['A, C and D only', 'A and B Only', 'A and C Only', 'B and C Only'],
    correctIndex: 2,
    explanation:
      'Count $\\alpha$-hydrogens adjacent to $\\mathrm{C^+}$:\n- **A**: $3 + 1 + 2 = 6$\n- **B**: $3 + 2 + 2 = 7$\n- **C**: $1 + 1 + 2 + 2 = 6$\n- **D**: $2 + 1 + 2 = 5$\n\nThus **A and C only** have the same number ($6$) of hyperconjugating structures.',
  },
  {
    ...base(34, 'Hydrocarbons', 'Directing and Activating Effect of Nitro Group on Benzene Ring', 'Easy'),
    prompt:
      'Identify the correct statements: The presence of $-\\mathrm{NO_2}$ group in benzene ring:\nA. activates the ring towards electrophilic substitutions.\nB. deactivates the ring towards electrophilic substitutions.\nC. activates the ring towards nucleophilic substitutions.\nD. deactivates the ring towards nucleophilic substitutions.\nChoose the correct answer from the options given below:',
    options: ['C and A Only', 'B and C Only', 'A and D Only', 'B and D Only'],
    correctIndex: 1,
    explanation:
      'The $-\\mathrm{NO_2}$ group ($-M, -I$) withdraws electron density from the benzene ring, **deactivating** it toward electrophilic substitution (**B**) and **activating** it toward nucleophilic aromatic substitution (**C**).',
  },
  {
    ...base(35, 'Solutions', 'Elevation in Boiling Point of Aqueous Electrolyte and Non-Electrolyte Solutions', 'Moderate'),
    prompt:
      'Consider the following aqueous solutions:\nI. $2.2\\text{ g}$ Glucose in $125\\text{ mL}$ of solution.\nII. $1.9\\text{ g}$ Calcium chloride in $250\\text{ mL}$ of solution.\nIII. $9.0\\text{ g}$ Urea in $500\\text{ mL}$ of solution.\nIV. $20.5\\text{ g}$ Aluminium sulphate in $750\\text{ mL}$ of solution.\nThe correct increasing order of boiling point of these solutions will be: [Given: Molar mass in $\\text{g mol}^{-1}$: $\\mathrm{H} = 1,\\; \\mathrm{C} = 12,\\; \\mathrm{N} = 14,\\; \\mathrm{O} = 16,\\; \\mathrm{Cl} = 35.5,\\; \\mathrm{Ca} = 40,\\; \\mathrm{Al} = 27$ and $\\mathrm{S} = 32$]',
    options: [
      '$\\text{III} < \\text{I} < \\text{II} < \\text{IV}$',
      '$\\text{I} < \\text{II} < \\text{III} < \\text{IV}$',
      '$\\text{II} < \\text{III} < \\text{I} < \\text{IV}$',
      '$\\text{II} < \\text{III} < \\text{IV} < \\text{I}$',
    ],
    correctIndex: 1,
    explanation:
      'Compare $i \\times M$:\n- **I (Glucose, $i=1$):** $0.098\\text{ M}$\n- **II ($\\mathrm{CaCl_2}$, $i=3$):** $3 \\times 0.068 = 0.205\\text{ M}$\n- **III (Urea, $i=1$):** $0.300\\text{ M}$\n- **IV ($\\mathrm{Al_2(SO_4)_3}$, $i=5$):** $5 \\times 0.080 = 0.400\\text{ M}$\n\nIncreasing boiling point order: $\\text{I} < \\text{II} < \\text{III} < \\text{IV}$.',
  },
  {
    ...base(36, 'The p-Block Elements', 'Boiling Point and Melting Point Trends of Hydrogen Halides', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement I: The increasing order of boiling point of hydrogen halides is $\\mathrm{HCl} < \\mathrm{HBr} < \\mathrm{HI} < \\mathrm{HF}$.\nStatement II: The increasing order of melting point of hydrogen halides is $\\mathrm{HCl} < \\mathrm{HBr} < \\mathrm{HF} < \\mathrm{HI}$.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 1,
    explanation:
      'Boiling point order is $\\mathrm{HCl} < \\mathrm{HBr} < \\mathrm{HI} < \\mathrm{HF}$ (due to strong H-bonding in $\\mathrm{HF}$), while melting point order is $\\mathrm{HCl} < \\mathrm{HBr} < \\mathrm{HF} < \\mathrm{HI}$. Both statements are true.',
  },
  {
    ...base(37, 'The d- and f-Block Elements', 'Structure, Oxidation States, and Magnetic Properties of Manganate and Permanganate Ions', 'Easy'),
    prompt:
      'Consider the following statements about manganate and permanganate ions. Identify the correct statements:\nA. The geometry of both manganate and permanganate ions is tetrahedral.\nB. The oxidation states of $\\mathrm{Mn}$ in manganate and permanganate are $+7$ and $+6$, respectively.\nC. Oxidation of $\\mathrm{Mn(II)}$ salt by peroxodisulphate gives manganate ion as the final product.\nD. Manganate ion is paramagnetic and permanganate ions is diamagnetic.\nE. Acidified permanganate ion reduces oxalate, nitrite and iodide ions.\nChoose the correct answer from the options given below:',
    options: ['A, C and D Only', 'A and D Only', 'A, D and E Only', 'A, B and C Only'],
    correctIndex: 1,
    explanation:
      '**A** (both tetrahedral) and **D** ($\\mathrm{MnO_4^{2-}}$ is $d^1$ paramagnetic; $\\mathrm{MnO_4^-}$ is $d^0$ diamagnetic) are true. **B** reverses $+6$ and $+7$, **C** produces permanganate, and **E** wrongly says reduces instead of oxidizes.',
  },
  {
    ...base(38, 'Coordination Compounds', 'Spin-Only Magnetic Moment Order of Transition Metal Complexes', 'Easy'),
    prompt:
      'The correct increasing order of spin-only magnetic moment values of the complex ions $[\\mathrm{MnBr_4}]^{2-}$ ($A$), $[\\mathrm{Cu(H_2O)_6}]^{2+}$ ($B$), $[\\mathrm{Ni(CN)_4}]^{2-}$ ($C$) and $[\\mathrm{Ni(H_2O)_6}]^{2+}$ ($D$) is:',
    options: ['$C = D < B < A$', '$C < B < D < A$', '$A = B < D < C$', '$A = B < C < D$'],
    correctIndex: 1,
    explanation:
      'Unpaired electrons: $C = 0$, $B = 1$, $D = 2$, $A = 5$. Thus increasing spin-only magnetic moment order is $C < B < D < A$.',
  },
  {
    ...base(39, 'Haloalkanes and Haloarenes', 'Electrophilic, Sandmeyer, and Free-Radical Bromination Reactions', 'Moderate'),
    prompt: 'Which of the following reactions is NOT correctly represented?',
    options: ['Reaction (A)', 'Reaction (B)', 'Reaction (C)', 'Reaction (D)'],
    optionImages: [`${IMG}/q39a.png`, `${IMG}/q39b.png`, `${IMG}/q39c.png`, `${IMG}/q39d.png`],
    correctIndex: 3,
    explanation:
      'Reactions (A), (B), and (C) are standard correct reactions (electrophilic bromination of toluene, Sandmeyer reaction, and benzylic radical bromination). In **(D)**, $1$-methylcyclohexene reacts with $\\mathrm{Br_2}$ via addition across the $\\mathrm{C=C}$ double bond rather than selective methyl bromination.',
  },
  {
    ...base(40, 'Alcohols, Phenols and Ethers', 'Controlled Oxidation Reactions Yielding Alcohols', 'Moderate'),
    prompt:
      'The reactions which produce alcohol as the product are:\nA. $\\mathrm{CH_4} + \\mathrm{O_2} \\xrightarrow[\\Delta]{\\mathrm{Mo_2O_3}}$\nB. $2\\mathrm{CH_3CH_3} + 3\\mathrm{O_2} \\xrightarrow[\\Delta]{(\\mathrm{CH_3COO})_2\\mathrm{Mn}}$\nC. $(\\mathrm{CH_3})_3\\mathrm{CH} \\xrightarrow{\\mathrm{KMnO_4}}$\nD. $2\\mathrm{CH_4} + \\mathrm{O_2} \\xrightarrow{\\mathrm{Cu/523\\,K/100\\,atm}}$\nE. $\\mathrm{CH_3-CH=CH-CH_3} \\xrightarrow{\\mathrm{KMnO_4/H^+}}$\nChoose the correct answer from the options given below:',
    options: ['A, C and E Only', 'A and D Only', 'C and D Only', 'B, D and E Only'],
    correctIndex: 2,
    explanation:
      '- **A** gives $\\mathrm{HCHO}$; **B** gives $\\mathrm{CH_3COOH}$; **C** gives $(\\mathrm{CH_3})_3\\mathrm{COH}$ (**alcohol**); **D** gives $\\mathrm{CH_3OH}$ (**alcohol**); **E** gives $\\mathrm{CH_3COOH}$ via oxidative cleavage. Hence **C and D only**.',
  },
  {
    ...base(41, 'Aldehydes, Ketones and Carboxylic Acids', 'Relative Acidic Strength of Carboxylic Acids Formed in Organic Sequences', 'Moderate'),
    prompt:
      'The correct order of acidic strength of the major products formed in the given reactions is:\nA. $\\mathrm{PhNH_2} \\xrightarrow[\\substack{(2)\\;\\mathrm{CuCN} \\\\ (3)\\;\\mathrm{H_3O^+}/\\Delta}]{(1)\\;\\mathrm{NaNO_2 + HCl}\\; (<5^\\circ\\mathrm{C})} [\\mathrm{A}]$\nB. $\\mathrm{CH_3CH_2CHO} \\xrightarrow[\\Delta]{[\\mathrm{Ag(NH_3)_2}]^+,\\; \\mathrm{OH^-}} [\\mathrm{B}]$\nC. $\\mathrm{CH_4 + O_2} \\xrightarrow[\\text{(ii) } \\mathrm{Na_2Cr_2O_7/H^+}]{(\\text{i})\\; \\mathrm{Cu/523\\,K/100\\,atm}} [\\mathrm{C}]$\nD. $\\mathrm{PhCH_2MgBr + CO_2} \\xrightarrow[\\mathrm{H_3O^+}]{\\text{Dry ether}} [\\mathrm{D}]$\nChoose the correct answer from the options given below:',
    options: ['$A > D > B > C$', '$C > A > D > B$', '$C > B > A > D$', '$A > D > C > B$'],
    correctIndex: 1,
    explanation:
      'Products: **$[A]$** $\\mathrm{PhCOOH}$ ($\\mathrm{p}K_a = 4.20$), **$[B]$** $\\mathrm{CH_3CH_2COOH}$ ($\\mathrm{p}K_a = 4.87$), **$[C]$** $\\mathrm{HCOOH}$ ($\\mathrm{p}K_a = 3.75$), **$[D]$** $\\mathrm{PhCH_2COOH}$ ($\\mathrm{p}K_a = 4.31$). Acidic strength order: $C > A > D > B$.',
  },
  {
    ...base(42, 'Amines', "Hinsberg's Test — Counting Alkali-Insoluble Sulphonamides", 'Easy'),
    prompt:
      'Total number of alkali insoluble solid sulphonamides obtained by reaction of given amines with Hinsberg\'s reagent is ___.\nAniline, $N$-Methylaniline, Methanamine, $N,N$-Dimethylmethanamine, $N$-Methyl methanamine, Phenylmethanamine, $N$-Propylaniline, $N$-phenylaniline, $N,N$-Dimethylaniline, Allyl amine, Isopropyl amine',
    options: ['$2$', '$5$', '$4$', '$8$'],
    correctIndex: 2,
    explanation:
      'Secondary amines yield alkali-insoluble solid sulphonamides with Hinsberg\'s reagent. The secondary amines in the list are **$N$-Methylaniline**, **$N$-Methyl methanamine**, **$N$-Propylaniline**, and **$N$-phenylaniline** ($4$ total).',
  },
  {
    ...base(43, 'Amines', 'Structure Determination of an Aliphatic Primary Amine via Nitrous Acid and Iodoform Test', 'Moderate'),
    prompt:
      'A student performed analysis of aliphatic organic compound \'$X$\' which on analysis gave $\\mathrm{C} = 61.01\\%,\\; \\mathrm{H} = 15.25\\%,\\; \\mathrm{N} = 23.74\\%$. This compound, on treatment with $\\mathrm{HNO_2/H_2O}$ produced another compound \'$Y$\' which did not contain any nitrogen atom. However, the compound \'$Y$\' upon controlled oxidation produced another compound \'$Z$\' that responded to Iodoform test. The structure of \'$X$\' is:',
    options: ['Structure (A)', 'Structure (B)', 'Structure (C)', 'Structure (D)'],
    optionImages: [`${IMG}/q43a.png`, `${IMG}/q43b.png`, `${IMG}/q43c.png`, `${IMG}/q43d.png`],
    correctIndex: 1,
    explanation:
      'Empirical formula: $\\mathrm{C} : \\mathrm{H} : \\mathrm{N} = \\frac{61.01}{12} : 15.25 : \\frac{23.74}{14} = 3 : 9 : 1 \\implies \\mathrm{C_3H_9N}$. Isopropylamine **(B)** reacts with $\\mathrm{HNO_2/H_2O}$ to give propan-$2$-ol ($Y$), which oxidizes to acetone ($Z$), giving a positive iodoform test.',
    explanationImageUrl: `${IMG}/q43-sol.png`,
  },
  {
    ...base(44, 'Biomolecules', 'Identifying a Non-Reducing Disaccharide from Haworth Structures', 'Easy'),
    prompt:
      'Structures of four disaccharides are given below. Among the given disaccharides, the non-reducing sugar is:',
    options: ['Structure (A)', 'Structure (B)', 'Structure (C)', 'Structure (D)'],
    optionImages: [`${IMG}/q44a.png`, `${IMG}/q44b.png`, `${IMG}/q44c.png`, `${IMG}/q44d.png`],
    correctIndex: 2,
    explanation:
      'Structure **(C)** is **sucrose**, whose $\\alpha$-1,2-glycosidic bond involves both anomeric carbons, leaving no free hemiacetal/hemiketal group and making it a non-reducing sugar.',
  },
  {
    ...base(45, 'Organic Chemistry: Some Basic Principles', 'Carius Method Estimation of Sulphur', 'Easy'),
    prompt:
      'A student has been given $0.314\\text{ g}$ of an organic compound and asked to estimate Sulphur. During the experiment, the student has obtained $0.4813\\text{ g}$ of barium sulphate. The percentage of sulphur present in the compound is ___. (Given Molar mass in $\\text{g mol}^{-1}$: $\\mathrm{S} : 32,\\; \\mathrm{BaSO_4} : 233$)',
    options: ['$46.24\\%$', '$63.15\\%$', '$21.05\\%$', '$42.10\\%$'],
    correctIndex: 2,
    explanation:
      '$$\\%\\,\\mathrm{S} = \\frac{32}{233} \\times \\frac{0.4813}{0.314} \\times 100 \\approx 21.05\\%$$',
  },
  {
    ...base(46, 'Structure of Atom', 'de Broglie Wavelength Ratio of Ions Accelerated Through Same Potential', 'Easy', 'numerical'),
    prompt:
      'Two positively charged particles $m_1$ and $m_2$ have been accelerated across the same potential difference of $200\\text{ keV}$ as shown below. [Given mass of $m_1 = 1\\text{ amu}$ and $m_2 = 4\\text{ amu}$] The de Broglie wavelength of $m_1$ will be $x$ times of $m_2$. The value of $x$ is ___. (nearest integer)',
    imageUrl: `${IMG}/q46.png`,
    numericalAnswer: '2',
    explanation:
      'For equal charge and accelerating potential, $\\lambda \\propto \\dfrac{1}{\\sqrt{m}}$, so $\\dfrac{\\lambda_1}{\\lambda_2} = \\sqrt{\\dfrac{m_2}{m_1}} = \\sqrt{4} = 2$.',
  },
  {
    ...base(47, 'Electrochemistry', 'Nernst Equation Coupled with Carbonic Acid–Bicarbonate Buffer', 'Challenging', 'numerical'),
    prompt:
      'A volume of $x\\text{ mL}$ of $5\\text{ M NaHCO_3}$ solution was mixed with $10\\text{ mL}$ of $2\\text{ M H_2CO_3}$ solution to make an electrolytic buffer. If the same buffer was used in the following electrochemical cell to record a cell potential of $0.235\\text{ V}$, then the value of $x$ is ___ (Nearest integer):\n$$\\mathrm{Sn(s) \\mid Sn(OH)_6^{2-}(0.5\\,M) \\mid HSnO_2^-(0.05\\,M) \\mid OH^- \\mid Bi_2O_3(s) \\mid Bi(s)}$$\nConsider up to one place of decimal for intermediate calculations.\nGiven: $E^\\circ_{\\mathrm{Sn(OH)_6^{2-}/HSnO_2^-}} = -0.90\\text{ V}$, $E^\\circ_{\\mathrm{Bi_2O_3/Bi}} = -0.44\\text{ V}$, $\\mathrm{p}K_a(\\mathrm{H_2CO_3}) = 6.11$, $\\dfrac{2.303RT}{F} = 0.059\\text{ V}$, $\\operatorname{Antilog}(1.29) = 19.5$.',
    numericalAnswer: '78',
    explanation:
      'Standard cell EMF: $E^\\circ_{\\text{cell}} = -0.44 - (-0.90) = 0.46\\text{ V}$.\n\nBalanced cell reaction ($n = 6$):\n$$3\\mathrm{HSnO_2^-} + \\mathrm{Bi_2O_3(s)} + 3\\mathrm{OH^-} + 6\\mathrm{H_2O} \\longrightarrow 3\\mathrm{Sn(OH)_6^{2-}} + 2\\mathrm{Bi(s)}$$\n\nBy the Nernst equation with $Q = \\left(\\dfrac{0.5}{0.05[\\mathrm{OH^-}]}\\right)^3 = \\left(\\dfrac{10}{[\\mathrm{OH^-}]}\\right)^3$:\n$$0.235 = 0.46 - \\frac{0.059}{2}(1 + \\mathrm{pOH}) \\implies 1 + \\mathrm{pOH} \\approx 7.6 \\implies \\mathrm{pOH} = 6.6 \\implies \\mathrm{pH} = 7.4$$\n\nFrom the Henderson-Hasselbalch equation:\n$$7.4 = 6.11 + \\log\\frac{5x}{20} \\implies \\log\\frac{x}{4} = 1.29 \\implies \\frac{x}{4} = 19.5 \\implies x = 78$$',
  },
  {
    ...base(48, 'Electrochemistry', "Kohlrausch's Debye-Huckel-Onsager Equation Constant", 'Easy', 'numerical'),
    prompt:
      'For strong electrolyte $\\Lambda_m$ increases slowly with dilution and can be represented by the equation $\\Lambda_m = \\Lambda_m^\\circ - A c^{1/2}$. Molar conductivity values of the solutions of strong electrolyte $AB$ at $18^\\circ\\text{C}$ are given below. The value of constant $A$ based on the above data [in $\\text{S cm}^2\\text{ mol}^{-1}/(\\text{mol/L})^{1/2}$] unit is ___.',
    dataTable: {
      headers: ['$c\\;(\\text{mol L}^{-1})$', '$0.04$', '$0.09$', '$0.16$', '$0.25$'],
      rows: [['$\\Lambda_m\\;(\\text{S cm}^2\\text{ mol}^{-1})$', '$96.1$', '$95.7$', '$95.3$', '$94.9$']],
    },
    numericalAnswer: '4',
    explanation:
      'With $\\sqrt{c} = 0.2, 0.3, 0.4, 0.5$, the slope is $-A = \\dfrac{94.9 - 96.1}{0.5 - 0.2} = -4 \\implies A = 4$.',
  },
  {
    ...base(49, 'Chemical Kinetics', 'Arrhenius Equation Comparison of Two First-Order Reactions', 'Moderate', 'numerical'),
    prompt:
      '$A \\longrightarrow B$ (first reaction)\n$C \\longrightarrow D$ (second reaction)\nConsider the above two first-order reactions. The rate constant for first reaction at $500\\text{ K}$ is double of the same at $300\\text{ K}$. At $500\\text{ K}$, $50\\%$ of the reaction becomes complete in $2$ hour. The activation energy of the second reaction is half of that of first reaction. If the rate constant at $500\\text{ K}$ of the second reaction becomes double of the rate constant of first reaction at the same temperature; then rate constant for the second reaction at $300\\text{ K}$ is ___ $\\times 10^{-1}\\text{ hour}^{-1}$ (nearest integer).',
    numericalAnswer: '5',
    explanation:
      'For reaction 1: $k_{1,500} = \\dfrac{\\ln 2}{2}\\text{ h}^{-1}$ and $\\dfrac{k_{1,500}}{k_{1,300}} = 2$.\n\nFor reaction 2: $k_{2,500} = 2k_{1,500} = \\ln 2\\text{ h}^{-1}$. Since $E_{a2} = \\dfrac{E_{a1}}{2}$, $\\dfrac{k_{2,500}}{k_{2,300}} = \\sqrt{2}$.\n\nTherefore $k_{2,300} = \\dfrac{\\ln 2}{\\sqrt{2}} \\approx 0.49\\text{ h}^{-1} = 4.9 \\times 10^{-1}\\text{ h}^{-1} \\approx 5 \\times 10^{-1}\\text{ h}^{-1}$.',
  },
  {
    ...base(50, 'Coordination Compounds', 'Isoelectronic Transition Ions and t2g Electrons in Cobalt(III) Complex', 'Easy', 'numerical'),
    prompt:
      'The number of isoelectronic species among $\\mathrm{Sc^{3+}},\\; \\mathrm{Cr^{2+}},\\; \\mathrm{Mn^{3+}},\\; \\mathrm{Co^{3+}}$ and $\\mathrm{Fe^{3+}}$ is \'$n$\'. If \'$n$\' moles of $\\mathrm{AgCl}$ is formed during the reaction of complex with formula $\\mathrm{CoCl_3(en)_2NH_3}$ with excess of $\\mathrm{AgNO_3}$ solution, then the number of electrons present in the $t_{2g}$ orbital of the complex is ___.',
    numericalAnswer: '6',
    explanation:
      '$\\mathrm{Cr^{2+}}$ and $\\mathrm{Mn^{3+}}$ are both $22$-electron species, so $n = 2$. The complex is $[\\mathrm{Co(en)_2(NH_3)Cl}]\\mathrm{Cl_2}$ with low-spin $\\mathrm{Co^{3+}}$ ($t_{2g}^6 e_g^0$), containing $6$ electrons in $t_{2g}$ orbitals.',
  },
];
