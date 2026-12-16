import type { Question } from '../types/exam';
import { JEE_2026_24JAN_S1_TEST_ID } from './jm26Jan24S1Physics';

const IMG = '/assets/jee-main-2026-24jan-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-24j1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_24JAN_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (24 Jan Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_24JAN_S1_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Classification of Elements and Periodicity', 'Metallic Character and Ionic Radii', 'Easy'),
    prompt:
      'Consider the two statements below:\n\n**Statement I:** $\\mathrm{K > Mg > Al > B}$ is the correct decreasing order of metallic character.\n**Statement II:** Atomic radius is always greater than the ionic radius for any element.\n\nChoose the correct option:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
      'Statement I is true but Statement II is false',
    ],
    correctIndex: 3,
    explanation:
      'Metallic character decreases left to right across a period and increases down a group, so $\\mathrm{K > Mg > Al > B}$ is correct (Statement I true). Anions are larger than their parent neutral atoms (e.g., $\\mathrm{Cl}^- > \\mathrm{Cl}$), so atomic radius is not always greater than ionic radius (Statement II false).',
  },
  {
    ...base(27, 'Chemical Bonding and Molecular Structure', 'Dipole Moment, Bond Order and Formal Charge', 'Easy'),
    prompt:
      'Identify the **CORRECT** statements among the following:\n\nA. The dipole moment of $\\mathrm{NF_3}$ is higher than that of $\\mathrm{NH_3}$.\nB. The dipole moment of $\\mathrm{BeH_2}$ is zero.\nC. $\\mathrm{O_2^{2-}}$ and $\\mathrm{F_2}$ have the same bond order.\nD. The formal charge on the central oxygen atom of ozone is $-1$.\nE. In $\\mathrm{NO_2}$, all three atoms satisfy the octet rule, making it very stable.\n\nChoose the correct option:',
    options: ['A, C & D Only', 'B, C & D Only', 'B & C Only', 'A, B, C, D & E'],
    correctIndex: 2,
    explanation:
      'A is false ($\\mu(\\mathrm{NH_3}) > \\mu(\\mathrm{NF_3})$ since lone pair and $\\mathrm{N-F}$ bond dipoles oppose). B is true (linear symmetric $\\mathrm{BeH_2}$ has $\\mu = 0$). C is true (both $\\mathrm{O_2^{2-}}$ and $\\mathrm{F_2}$ are 18-electron species with bond order $1$). D is false (central $\\mathrm{O}$ in $\\mathrm{O_3}$ has formal charge $+1$). E is false ($\\mathrm{NO_2}$ is an odd-electron species with $7$ electrons on $\\mathrm{N}$). Thus B & C only.',
  },
  {
    ...base(28, 'Chemical Bonding and Molecular Structure', 'VSEPR Shapes and Hybridization', 'Easy'),
    prompt:
      'Which of the following combinations are **CORRECT**?\n\nA. $\\mathrm{IF_3} \\to$ T-shaped ($sp^3d$)\nB. $\\mathrm{IF_5} \\to$ Square pyramidal ($sp^3d^2$)\nC. $\\mathrm{IF_7} \\to$ Pentagonal bipyramidal ($sp^3d^3$)\nD. $\\mathrm{ClO_4^-} \\to$ Square planar ($sp^2d$)\n\nChoose the correct option:',
    options: ['B, C and D Only', 'A and B Only', 'A, B and C Only', 'A, B, C and D'],
    correctIndex: 2,
    explanation:
      '$\\mathrm{IF_3}$ (3 bp + 2 lp) is $sp^3d$ T-shaped; $\\mathrm{IF_5}$ (5 bp + 1 lp) is $sp^3d^2$ square pyramidal; $\\mathrm{IF_7}$ (7 bp) is $sp^3d^3$ pentagonal bipyramidal. However, $\\mathrm{ClO_4^-}$ has 4 $\\sigma$-bonds and 0 lone pairs, so it is tetrahedral ($sp^3$), not square planar. Hence A, B and C only.',
  },
  {
    ...base(29, 'Chemical Kinetics', 'Multi-Step Reaction Energy Profile', 'Moderate'),
    prompt:
      '$\\mathrm{A \\to D}$ is an overall endothermic reaction proceeding via three elementary steps:\n(i) $\\mathrm{A \\to B},\\; \\Delta H_i = +\\text{ve}$\n(ii) $\\mathrm{B \\to C},\\; \\Delta H_{ii} = -\\text{ve}$\n(iii) $\\mathrm{C \\to D},\\; \\Delta H_{iii} = -\\text{ve}$\n\nWhich potential energy ($y$-axis) vs reaction coordinate ($x$-axis) graph correctly represents $\\mathrm{A \\to D}$?',
    options: ['Graph A', 'Graph B', 'Graph C', 'Graph D'],
    optionImages: [`${IMG}/q29a.png`, `${IMG}/q29b.png`, `${IMG}/q29c.png`, `${IMG}/q29d.png`],
    correctIndex: 0,
    explanation:
      'The three steps require three transition-state peaks with intermediates $B$ and $C$ in the valleys such that $E(B) > E(C) > E(D) > E(A)$ (since step i is endothermic, steps ii and iii are exothermic, and overall $\\mathrm{A \\to D}$ is still endothermic). Graph A satisfies all of these energy level relations.',
  },
  {
    ...base(30, 'Thermodynamics', 'Isothermal Work Expressions', 'Easy'),
    prompt: 'Match List - I with List - II.\n\nChoose the correct option:',
    matchTable: {
      leftTitle: 'List - I (Isothermal process for ideal gas)',
      rightTitle: 'List - II (Work done, $V_f > V_i$)',
      leftItems: [
        { label: 'A', text: 'Reversible expansion' },
        { label: 'B', text: 'Free expansion' },
        { label: 'C', text: 'Irreversible expansion' },
        { label: 'D', text: 'Irreversible compression' },
      ],
      rightItems: [
        { label: 'I', text: '$w = 0$' },
        { label: 'II', text: '$w = -nRT\\ln\\dfrac{V_f}{V_i}$' },
        { label: 'III', text: '$w = -p_{\\text{ex}}(V_f - V_i)$' },
        { label: 'IV', text: '$w = -p_{\\text{ex}}(V_i - V_f)$' },
      ],
    },
    options: [
      'A-I, B-III, C-II, D-IV',
      'A-II, B-I, C-III, D-IV',
      'A-IV, B-I, C-III, D-II',
      'A-IV, B-II, C-III, D-I',
    ],
    correctIndex: 1,
    explanation:
      'For reversible isothermal expansion, $w = -nRT\\ln(V_f/V_i)$ (A-II); for free expansion against $p_{\\text{ex}} = 0$, $w = 0$ (B-I); for irreversible expansion from $V_i$ to $V_f$, $w = -p_{\\text{ex}}(V_f - V_i)$ (C-III); for irreversible compression from $V_f$ back to $V_i$, $w = -p_{\\text{ex}}(V_i - V_f)$ (D-IV).',
  },
  {
    ...base(31, 'Hydrocarbons', 'Relative Stability of Alkenes', 'Easy'),
    prompt: 'Arrange the alkenes shown in the figure in decreasing order of stability.',
    imageUrl: `${IMG}/q31.png`,
    options: [
      '$\\text{III} > \\text{II} > \\text{I} > \\text{IV}$',
      '$\\text{I} > \\text{III} > \\text{IV} > \\text{II}$',
      '$\\text{III} > \\text{I} > \\text{II} > \\text{IV}$',
      '$\\text{I} > \\text{III} > \\text{II} > \\text{IV}$',
    ],
    correctIndex: 3,
    explanation:
      'Alkene stability increases with hyperconjugation (number of $\\alpha$-H atoms) and decreases with steric crowding: I (tetrasubstituted, $12\\;\\alpha$-H) $>$ III (trisubstituted, $9\\;\\alpha$-H) $>$ II (trans-disubstituted, $6\\;\\alpha$-H, lower steric repulsion) $>$ IV (cis-disubstituted, $6\\;\\alpha$-H, steric hindrance). Thus $\\text{I} > \\text{III} > \\text{II} > \\text{IV}$.',
  },
  {
    ...base(32, 'Organic Chemistry - Some Basic Principles and Techniques', 'Stability of Benzyl Carbanions', 'Easy'),
    prompt:
      'Arrange the following carbanions in decreasing order of stability:\n\nI. $p\\text{-}\\mathrm{Br-C_6H_4-\\overset{\\ominus}{C}H_2}$\nII. $\\mathrm{C_6H_5-\\overset{\\ominus}{C}H_2}$\nIII. $p\\text{-}\\mathrm{CH_3O-C_6H_4-\\overset{\\ominus}{C}H_2}$\nIV. $p\\text{-}\\mathrm{CHO-C_6H_4-\\overset{\\ominus}{C}H_2}$\nV. $p\\text{-}\\mathrm{CH_3-C_6H_4-\\overset{\\ominus}{C}H_2}$',
    options: [
      '$\\text{I} > \\text{IV} > \\text{II} > \\text{V} > \\text{III}$',
      '$\\text{I} > \\text{II} > \\text{IV} > \\text{V} > \\text{III}$',
      '$\\text{IV} > \\text{I} > \\text{II} > \\text{V} > \\text{III}$',
      '$\\text{IV} > \\text{II} > \\text{I} > \\text{III} > \\text{V}$',
    ],
    correctIndex: 2,
    explanation:
      'Carbanions are stabilised by electron-withdrawing groups and destabilised by electron-donating groups: $-\\mathrm{CHO}$ ($-M, -I$, IV) $>$ $-\\mathrm{Br}$ ($-I > +M$, I) $>$ $-\\mathrm{H}$ (II) $>$ $-\\mathrm{CH_3}$ ($+H, +I$, V) $>$ $-\\mathrm{OCH_3}$ (strong $+M$, III). Hence $\\text{IV} > \\text{I} > \\text{II} > \\text{V} > \\text{III}$.',
  },
  {
    ...base(33, 'Solutions', 'Colligative Properties of Electrolyte Solution', 'Moderate'),
    prompt:
      '$W\\text{ g}$ of a non-volatile electrolyte solute (molar mass $M\\text{ g mol}^{-1}$) dissolved in $100\\text{ mL}$ of water lowers the vapour pressure from $640\\text{ mm Hg}$ to $600\\text{ mm Hg}$. The solution boils at $375\\text{ K}$ ($T_b^\\circ = 373\\text{ K}$, $K_b = 0.52\\text{ K kg mol}^{-1}$, $\\rho_{\\text{water}} = 1\\text{ g/mL}$). Express the mole fraction of the electrolyte solute ($x_2$) in terms of $W$ and $M$:',
    options: [
      '$\\dfrac{2.6}{16}\\times\\dfrac{M}{W}$',
      '$\\dfrac{16}{2.6}\\times\\dfrac{W}{M}$',
      '$\\dfrac{1.3}{8}\\times\\dfrac{M}{W}$',
      '$\\dfrac{1.3}{8}\\times\\dfrac{W}{M}$',
    ],
    correctIndex: 3,
    explanation:
      'From relative lowering of vapour pressure: $\\dfrac{640 - 600}{640} = i\\,x_2 \\Rightarrow i\\,x_2 = \\dfrac{1}{16}$. From boiling point elevation ($\\Delta T_b = 2\\text{ K}$, $m = \\frac{W/M}{0.1} = \\frac{10W}{M}$): $2 = i(0.52)\\dfrac{10W}{M} \\Rightarrow i = \\dfrac{2M}{5.2W} = \\dfrac{M}{2.6W}$. Substituting gives $x_2 = \\dfrac{1}{16i} = \\dfrac{2.6}{16}\\cdot\\dfrac{W}{M} = \\dfrac{1.3}{8}\\times\\dfrac{W}{M}$.',
  },
  {
    ...base(34, 'Solutions', 'Osmotic Pressure of Mixed Non-Electrolytes', 'Easy'),
    prompt:
      'A solution contains $0.3\\text{ g}$ of non-electrolyte $A$ ($M = 60\\text{ g mol}^{-1}$) and $0.9\\text{ g}$ of non-electrolyte $B$ ($M = 180\\text{ g mol}^{-1}$) in $100\\text{ mL}$ water at $27^\\circ\\text{C}$. Find its osmotic pressure ($R = 0.082\\text{ L atm K}^{-1}\\text{ mol}^{-1}$).',
    options: ['$0.82\\text{ atm}$', '$2.46\\text{ atm}$', '$1.23\\text{ atm}$', '$1.47\\text{ atm}$'],
    correctIndex: 1,
    explanation:
      'Total solute moles $n = \\dfrac{0.3}{60} + \\dfrac{0.9}{180} = 0.005 + 0.005 = 0.01\\text{ mol}$ in $V = 0.1\\text{ L}$ at $T = 300\\text{ K}$. Thus $\\pi = \\dfrac{nRT}{V} = \\dfrac{0.01 \\times 0.082 \\times 300}{0.1} = 2.46\\text{ atm}$.',
  },
  {
    ...base(35, 'Chemical Kinetics', 'Arrhenius Equation and Catalyst Effect', 'Easy'),
    prompt:
      'At $27^\\circ\\text{C}$, a catalyst lowers the activation energy of a reaction by $10\\text{ kJ mol}^{-1}$ while keeping the frequency factor unchanged. Find $\\log_{10}\\left(\\dfrac{k_{\\text{catalysed}}}{k_{\\text{uncatalysed}}}\\right)$.',
    options: ['$1.741$', '$17.41$', '$3.482$', '$0.1741$'],
    correctIndex: 0,
    explanation:
      'By the Arrhenius equation, $\\log_{10}\\left(\\dfrac{k_c}{k_u}\\right) = \\dfrac{\\Delta E_a}{2.303 RT} = \\dfrac{10000}{2.303 \\times 8.314 \\times 300} = \\dfrac{10000}{5744.1} \\approx 1.741$.',
  },
  {
    ...base(36, 'Coordination Compounds', 'Ionisation Isomerism and Precipitation Tests', 'Easy'),
    prompt:
      "A $4\\text{ L}$ aqueous mixture '$X$' contains $0.4\\text{ mol}$ of $[\\mathrm{Co(NH_3)_5SO_4}]\\mathrm{Br}$ and $0.4\\text{ mol}$ of $[\\mathrm{Co(NH_3)_5Br}]\\mathrm{SO_4}$. When $2\\text{ L}$ of '$X$' is treated with excess $\\mathrm{AgNO_3}$, precipitate '$Y$' forms; the other $2\\text{ L}$ treated with excess $\\mathrm{BaCl_2}$ forms precipitate '$Z$'. Which statement is **CORRECT**?",
    options: [
      "$0.1\\text{ mol}$ of '$Y$' is formed.",
      "$0.2\\text{ mol}$ of '$Z$' is formed.",
      "$0.4\\text{ mol}$ of '$Z$' is formed.",
      "'$Y$' is $\\mathrm{BaSO_4}$ and '$Z$' is $\\mathrm{AgBr}$.",
    ],
    correctIndex: 1,
    explanation:
      'Each $2\\text{ L}$ half contains $0.2\\text{ mol}$ of free $\\mathrm{Br}^-$ and $0.2\\text{ mol}$ of free $\\mathrm{SO_4^{2-}}$. Thus excess $\\mathrm{AgNO_3}$ gives $0.2\\text{ mol}$ $\\mathrm{AgBr}$ ($Y$), and excess $\\mathrm{BaCl_2}$ gives $0.2\\text{ mol}$ $\\mathrm{BaSO_4}$ ($Z$). Hence Option B is correct.',
  },
  {
    ...base(37, 'Coordination Compounds', 'Paramagnetism and Unpaired Electrons', 'Moderate'),
    prompt:
      'Consider the two statements below:\n\n**Statement I:** Among $[\\mathrm{CoF_6}]^{3-}$, $[\\mathrm{TiF_6}]^{3-}$, $\\mathrm{V_2O_5}$, and $[\\mathrm{Fe(CN)_6}]^{3-}$, the number of paramagnetic species is $3$.\n**Statement II:** $\\mathrm{K_4[Fe(CN)_6] < K_3[Fe(CN)_6] < [Fe(H_2O)_6]SO_4\\cdot H_2O < [Fe(H_2O)_6]Cl_3}$ is the increasing order of unpaired electrons.\n\nChoose the correct option:',
    options: [
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
    ],
    correctIndex: 0,
    explanation:
      'In I: $[\\mathrm{CoF_6}]^{3-}$ ($d^6$ high-spin, $4$ unpaired), $[\\mathrm{TiF_6}]^{3-}$ ($d^1$, $1$ unpaired), and $[\\mathrm{Fe(CN)_6}]^{3-}$ ($d^5$ low-spin, $1$ unpaired) are paramagnetic, while $\\mathrm{V_2O_5}$ ($\\mathrm{V}^{5+}$, $d^0$) is diamagnetic—giving $3$ paramagnetic species (true). In II: unpaired electrons are $0 < 1 < 4 < 5$ respectively (true). Both statements are true.',
  },
  {
    ...base(38, 'Coordination Compounds', 'Hybridisation and Spin-Only Magnetic Moments', 'Moderate'),
    prompt:
      'Consider the two statements below:\n\n**Statement I:** Hybridisation, shape, and spin-only magnetic moment of $\\mathrm{K_3[Co(CO_3)_3]}$ are $sp^3d^2$, octahedral, and $4.9\\text{ BM}$ respectively.\n**Statement II:** Geometry, hybridisation, and spin-only magnetic moments (in $\\text{BM}$) of $[\\mathrm{Ni(CN)_4}]^{2-}$, $[\\mathrm{MnBr_4}]^{2-}$, and $[\\mathrm{CoF_6}]^{3-}$ are square planar, tetrahedral, octahedral; $dsp^2, sp^3, sp^3d^2$; and $0, 5.9, 4.9$ respectively.\n\nChoose the correct option:',
    options: [
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are false',
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 2,
    explanation:
      'In $\\mathrm{K_3[Co(CO_3)_3]}$, $\\mathrm{Co}^{3+}$ ($d^6$) with weak-field carbonate forms an outer-orbital $sp^3d^2$ octahedral complex with $4$ unpaired electrons ($\\mu = \\sqrt{24} \\approx 4.9\\text{ BM}$), so Statement I is true. For $[\\mathrm{Ni(CN)_4}]^{2-}$ ($dsp^2$, square planar, $n=0 \\Rightarrow 0\\text{ BM}$), $[\\mathrm{MnBr_4}]^{2-}$ ($sp^3$, tetrahedral, $n=5 \\Rightarrow \\sqrt{35} \\approx 5.9\\text{ BM}$), and $[\\mathrm{CoF_6}]^{3-}$ ($sp^3d^2$, octahedral, $n=4 \\Rightarrow 4.9\\text{ BM}$), Statement II is also true.',
  },
  {
    ...base(39, 'Haloalkanes and Haloarenes', 'Classification of Organic Halides', 'Easy'),
    prompt: 'Match List - I with List - II.\n\nChoose the correct option:',
    matchTable: {
      leftTitle: 'List - I (Chloro derivative)',
      rightTitle: 'List - II (Example Structure)',
      leftItems: [
        { label: 'A', text: 'Vinyl chloride' },
        { label: 'B', text: 'Benzyl chloride' },
        { label: 'C', text: 'Alkyl chloride' },
        { label: 'D', text: 'Allyl chloride' },
      ],
      rightItems: [
        { label: 'I', text: '$\\mathrm{CH_2=CH-CH_2Cl}$' },
        { label: 'II', text: '$\\mathrm{CH_3-CH(Cl)CH_3}$' },
        { label: 'III', text: '$\\mathrm{CH_2=CHCl}$' },
        { label: 'IV', text: '$\\mathrm{C_6H_5-CH(Cl)CH_3}$' },
      ],
    },
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-I, B-II, C-IV, D-III',
      'A-IV, B-I, C-III, D-II',
      'A-III, B-IV, C-II, D-I',
    ],
    correctIndex: 3,
    explanation:
      'Vinyl chloride has $\\mathrm{Cl}$ on an $sp^2$ alkene carbon (A-III); benzylic chloride has $\\mathrm{Cl}$ at a benzylic carbon (B-IV); alkyl chloride has $\\mathrm{Cl}$ on a saturated alkyl carbon (C-II); allyl chloride has $\\mathrm{Cl}$ on the carbon adjacent to a double bond (D-I).',
  },
  {
    ...base(40, 'Haloalkanes and Haloarenes', 'C-Cl Bond Strength and SN1 Racemisation', 'Easy'),
    prompt:
      "Consider the two statements below:\n\n**Statement I:** The '$\\mathrm{C-Cl}$' bond is stronger in $\\mathrm{CH_2=CH-Cl}$ than in $\\mathrm{CH_3-CH_2-Cl}$.\n**Statement II:** The optically active tertiary benzylic chloride shown in the figure undergoes hydrolysis to yield a solution that rotates plane polarised light.\n\nChoose the correct option:",
    imageUrl: `${IMG}/q40.png`,
    options: [
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
    ],
    correctIndex: 3,
    explanation:
      'In vinyl chloride, resonance gives partial double-bond character to $\\mathrm{C-Cl}$ and the carbon is $sp^2$-hybridised, making $\\mathrm{C-Cl}$ stronger than in ethyl chloride (Statement I true). The chiral tertiary benzylic chloride $\\mathrm{PhC(Me)(Et)Cl}$ hydrolyses via an $\\mathrm{S_N1}$ planar carbocation to yield an optically inactive racemic mixture (Statement II false).',
  },
  {
    ...base(41, 'Aldehydes, Ketones and Carboxylic Acids', 'Acidity of Phenol vs Benzoic Acid', 'Easy'),
    prompt:
      'Consider the two reactions (A) and (B) shown in the figure. Find the sum of the molar masses (in $\\text{g mol}^{-1}$) of gas ($x$) and gas ($y$).',
    imageUrl: `${IMG}/q41.png`,
    options: ['$160$', '$4$', '$88$', '$46$'],
    correctIndex: 3,
    explanation:
      'Phenol reacts with $\\mathrm{Na}$ to liberate $\\mathrm{H_2}$ gas ($x$, molar mass $= 2\\text{ g mol}^{-1}$). Benzoic acid reacts with $\\mathrm{NaHCO_3}$ to liberate $\\mathrm{CO_2}$ gas ($y$, molar mass $= 44\\text{ g mol}^{-1}$). Sum $= 2 + 44 = 46$.',
  },
  {
    ...base(42, 'Alcohols, Phenols and Ethers', 'Complete Acetylation of Polyols', 'Easy'),
    prompt:
      'A polyhydroxy compound ($X$) of molar mass $122\\text{ g mol}^{-1}$ undergoes complete acetylation with excess acetic anhydride to give a product of molar mass $290\\text{ g mol}^{-1}$. How many $-\\mathrm{OH}$ groups are present in ($X$)?',
    options: ['$5$', '$2$', '$4$', '$3$'],
    correctIndex: 2,
    explanation:
      'Replacing each $-\\mathrm{H}$ in $-\\mathrm{OH}$ with $-\\mathrm{COCH_3}$ increases molar mass by $43 - 1 = 42\\text{ g mol}^{-1}$. Number of $-\\mathrm{OH}$ groups $= \\dfrac{290 - 122}{42} = \\dfrac{168}{42} = 4$.',
  },
  {
    ...base(43, 'Amines', 'Stability of Substituted Benzenediazonium Salts', 'Easy'),
    prompt: 'Identify the correct decreasing stability order of the diazonium salts shown in the figure:',
    imageUrl: `${IMG}/q43.png`,
    options: [
      '$\\text{C} > \\text{A} > \\text{D} > \\text{B}$',
      '$\\text{A} > \\text{C} > \\text{D} > \\text{B}$',
      '$\\text{A} > \\text{B} > \\text{C} > \\text{D}$',
      '$\\text{C} > \\text{D} > \\text{B} > \\text{A}$',
    ],
    correctIndex: 1,
    explanation:
      'Electron-donating para substituents stabilise the positively charged diazonium group via $+M$ conjugation, whereas electron-withdrawing substituents destabilise it: $-\\mathrm{OCH_3}$ (A, $+M$) $>$ $-\\mathrm{H}$ (C) $>$ $-\\mathrm{CN}$ (D, $-M/-I$) $>$ $-\\mathrm{NO_2}$ (B, stronger $-M/-I$). Hence $\\text{A} > \\text{C} > \\text{D} > \\text{B}$.',
  },
  {
    ...base(44, 'Biomolecules', "Cyclic Hemiacetals and Tollens' Test", 'Easy'),
    prompt:
      "Which compound among the four cyclic structures shown gives a positive Tollen's test?",
    imageUrl: `${IMG}/q44.png`,
    options: ['D', 'A', 'B', 'C'],
    correctIndex: 3,
    explanation:
      "Only a cyclic hemiacetal (an $-\\mathrm{OH}$ attached to the carbon directly bonded to the ring oxygen) opens in aqueous solution to an aldehyde that reduces Tollens' reagent. Structure C is a cyclic hemiacetal (2-hydroxytetrahydrofuran); A is a cyclic acetal, B is an ether, and D is a non-anomeric cyclic alcohol. Hence compound C (Option D).",
  },
  {
    ...base(45, 'Principles Related to Practical Chemistry', 'Solubility of Group I Metal Chlorides', 'Easy'),
    prompt:
      'Consider three metal chlorides $x, y, z$: $x$ is water-soluble at room temperature, $y$ is sparingly soluble at room temperature, and $z$ is soluble in hot water. Identify $x, y, z$ respectively:',
    options: [
      '$\\mathrm{CuCl_2},\\; \\mathrm{AgCl}$ and $\\mathrm{PbCl_2}$',
      '$\\mathrm{AlCl_3},\\; \\mathrm{PbCl_2}$ and $\\mathrm{BaCl_2}$',
      '$\\mathrm{MgCl_2},\\; \\mathrm{AgCl}$ and $\\mathrm{AlCl_3}$',
      '$\\mathrm{AgCl},\\; \\mathrm{Hg_2Cl_2}$ and $\\mathrm{PbCl_2}$',
    ],
    correctIndex: 0,
    explanation:
      '$\\mathrm{CuCl_2}$ is readily soluble in cold water ($x$); $\\mathrm{AgCl}$ is sparingly soluble even in hot water ($y$); $\\mathrm{PbCl_2}$ is sparingly soluble in cold water but dissolves in hot water ($z$).',
  },
  {
    ...base(46, 'Structure of Atom', 'Hydrogen Spectrum Line Energy Ratio', 'Easy', 'numerical'),
    prompt:
      'In the hydrogen spectrum, $L_1$ is the lowest-energy line of the Lyman series and $B_1$ is the lowest-energy line of the Balmer series. If $E(L_1) = x\\,E(B_1)$, express $x$ as ____ $\\times 10^{-1}$ (nearest integer).',
    numericalAnswer: '54',
    explanation:
      '$E(L_1) \\propto \\left(\\frac{1}{1^2} - \\frac{1}{2^2}\\right) = \\frac{3}{4}$ and $E(B_1) \\propto \\left(\\frac{1}{2^2} - \\frac{1}{3^2}\\right) = \\frac{5}{36}$. Thus $x = \\dfrac{3/4}{5/36} = \\dfrac{27}{5} = 5.4 = 54 \\times 10^{-1}$.',
  },
  {
    ...base(47, 'Ionic Equilibrium', 'Selective Sulphide Precipitation and pH', 'Moderate', 'numerical'),
    prompt:
      'A solution with $0.01\\text{ M }X^{2+}$ and $0.01\\text{ M }Y^{2+}$ is saturated with $\\mathrm{H_2S}$ ($[\\mathrm{H_2S}] = 0.1\\text{ M}$, $K_{a1}K_{a2} = 1.0 \\times 10^{-21}$). Given $K_{sp}(XS) = 1 \\times 10^{-22}$ and $K_{sp}(YS) = 4 \\times 10^{-16}$, find the minimum $\\mathrm{pH}$ at which $YS$ starts precipitating (nearest integer; $\\log 2 = 0.30$).',
    numericalAnswer: '4',
    explanation:
      'For $YS$ to precipitate, $[\\mathrm{S}^{2-}] \\ge \\dfrac{K_{sp}(YS)}{[Y^{2+}]} = \\dfrac{4\\times 10^{-16}}{10^{-2}} = 4\\times 10^{-14}\\text{ M}$. From $[\\mathrm{H}^+]^2[\\mathrm{S}^{2-}] = K_{a1}K_{a2}[\\mathrm{H_2S}] = 10^{-22}$, we get $[\\mathrm{H}^+]^2 \\le \\dfrac{10^{-22}}{4\\times 10^{-14}} = 0.25\\times 10^{-8} \\Rightarrow [\\mathrm{H}^+] \\le 5\\times 10^{-5}\\text{ M}$. Thus $\\mathrm{pH} \\ge -\\log(5\\times 10^{-5}) = 4.30$, nearest integer $= 4$.',
  },
  {
    ...base(48, 'Redox Reactions', 'Electrons Transferred in Dichromate Oxidations', 'Easy', 'numerical'),
    prompt:
      '$X$ and $Y$ are the number of electrons transferred in the balanced redox reactions for the oxidation of $\\mathrm{I^-}$ to $\\mathrm{I_2}$ and $\\mathrm{S^{2-}}$ to $\\mathrm{S}$, respectively, by acidified $\\mathrm{K_2Cr_2O_7}$. Find $X + Y$.',
    numericalAnswer: '12',
    explanation:
      'In acidic medium, $\\mathrm{Cr_2O_7^{2-} + 14H^+ + 6e^- \\to 2Cr^{3+} + 7H_2O}$ accepts $6$ electrons per dichromate ion. Balancing with $6\\mathrm{I^-} \\to 3\\mathrm{I_2} + 6e^-$ gives $X = 6$, and with $3\\mathrm{S^{2-}} \\to 3\\mathrm{S} + 6e^-$ gives $Y = 6$. Thus $X + Y = 12$.',
  },
  {
    ...base(49, 'Organic Chemistry - Some Basic Principles and Techniques', 'Dumas Method for Nitrogen Estimation', 'Easy', 'numerical'),
    prompt:
      'In Dumas estimation of nitrogen, $0.50\\text{ g}$ of an organic compound evolved $70\\text{ mL}$ of nitrogen collected over water at $300\\text{ K}$ and $715\\text{ mm Hg}$ (aqueous tension $= 15\\text{ mm Hg}$). Find the percentage of nitrogen (nearest integer).',
    numericalAnswer: '15',
    explanation:
      'Dry $\\mathrm{N_2}$ pressure $P_1 = 715 - 15 = 700\\text{ mm Hg}$. Volume at STP: $V_0 = \\dfrac{700 \\times 70 \\times 273}{760 \\times 300} = 58.68\\text{ mL}$. Percentage nitrogen $= \\dfrac{28}{22400} \\times \\dfrac{58.68}{0.50} \\times 100 = 14.67\\% \\approx 15\\%$.',
  },
  {
    ...base(50, 'Electrochemistry', "Faraday's Laws of Electrolysis", 'Moderate', 'numerical'),
    prompt:
      'An acidic $\\mathrm{Cu^{2+}}$ solution is electrolysed until all $\\mathrm{Cu^{2+}}$ deposits as $300\\text{ mg}$ of $\\mathrm{Cu}$ metal ($M = 63.54\\text{ g mol}^{-1}$). A current of $600\\text{ mA}$ is then passed for an additional $28\\text{ minutes}$ (volume fixed at $200\\text{ mL}$). Find the total volume (in $\\text{mL}$) of $\\mathrm{O_2}$ evolved at STP during the entire process (nearest integer; $F = 96500\\text{ C mol}^{-1}$, molar volume at STP $= 22.4\\text{ L}$).',
    numericalAnswer: '111',
    explanation:
      'At the anode, $\\mathrm{O_2}$ evolves throughout ($4\\text{ F}$ per mol $\\mathrm{O_2}$). Stage 1: equivalents of $\\mathrm{Cu}$ deposited $= \\dfrac{0.300 \\times 2}{63.54} = 9.443 \\times 10^{-3}\\text{ F}$, giving $n_1(\\mathrm{O_2}) = \\dfrac{9.443\\times 10^{-3}}{4} = 2.361\\times 10^{-3}\\text{ mol}$. Stage 2: charge $Q = 0.6 \\times 28 \\times 60 = 1008\\text{ C}$, giving $n_2(\\mathrm{O_2}) = \\dfrac{1008}{4 \\times 96500} = 2.611\\times 10^{-3}\\text{ mol}$. Total $V(\\mathrm{O_2}) = (2.361 + 2.611)\\times 10^{-3} \\times 22400 = 111.4\\text{ mL} \\approx 111\\text{ mL}$.',
  },
];
