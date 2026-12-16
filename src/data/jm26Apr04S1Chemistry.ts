import type { Question } from '../types/exam';
import { JEE_2026_04APR_S1_TEST_ID } from './jm26Apr04S1Physics';

const IMG = '/assets/jee-main-2026-04apr-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-04a1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_04APR_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (04 Apr Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_04APR_S1_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Some Basic Concepts of Chemistry', 'Moles and Number of Molecules of SO2 at STP', 'Easy'),
    prompt: 'Number of moles and number of molecules in $1.4187\\text{ L}$ of $\\text{SO}_2$ at STP respectively are:',
    options: [
      '$0.1266;\\; 3.812 \\times 10^{22}$',
      '$0.0633;\\; 3.812 \\times 10^{22}$',
      '$0.1266;\\; 7.6238 \\times 10^{22}$',
      '$0.0633;\\; 7.6238 \\times 10^{22}$',
    ],
    correctIndex: 1,
    explanation:
      'Taking molar volume at STP as $22.414\\text{ L}$:\n$$n = \\frac{1.4187}{22.414} \\approx 0.0633\\text{ mol}$$\n\nNumber of molecules:\n$$N = n N_A = 0.0633 \\times 6.022 \\times 10^{23} = 3.812 \\times 10^{22}$$',
  },
  {
    ...base(27, 'Classification of Elements and Periodicity in Properties', 'Identifying Atomic Mass, Group, and Physical State from Subatomic Particles', 'Easy'),
    prompt:
      'A monoatomic anion ($A^-$) has $45$ neutrons and $36$ electrons. Atomic mass, group in the periodic table and physical state at room temperature of the element ($A$) respectively are',
    options: ['$80,\\; 17,\\; \\text{liquid}$', '$81,\\; 16,\\; \\text{solid}$', '$80,\\; 16,\\; \\text{gas}$', '$81,\\; 15,\\; \\text{gas}$'],
    correctIndex: 0,
    explanation:
      'Since $A^-$ has $36$ electrons, neutral atom $A$ has $Z = 36 - 1 = 35$ protons (Bromine, $\\text{Br}$).\n- Atomic mass $= 35 + 45 = 80$.\n- Group $= 17$ (halogens).\n- Physical state of $\\text{Br}_2$ at room temperature is **liquid**.',
  },
  {
    ...base(28, 'Structure of Atom', 'Quantum Numbers of the 19th Electron of Chromium by Aufbau Principle', 'Easy'),
    prompt:
      'Which of the following is correct set of $4$ quantum numbers of $19^{\\text{th}}$ electron in Chromium (Atomic number $= 24$) in accordance with Aufbau principle?',
    options: [
      '$n = 3,\\; l = 2,\\; m = +2,\\; s = +\\dfrac{1}{2}$',
      '$n = 3,\\; l = 2,\\; m = -2,\\; s = +\\dfrac{1}{2}$',
      '$n = 4,\\; l = 1,\\; m = 0,\\; s = +\\dfrac{1}{2}$',
      '$n = 4,\\; l = 0,\\; m = 0,\\; s = +\\dfrac{1}{2}$',
    ],
    correctIndex: 3,
    explanation:
      'According to the Aufbau order ($1s, 2s, 2p, 3s, 3p, 4s, 3d$), the first $18$ electrons fill up to $3p^6$, so the $19^{\\text{th}}$ electron enters the $4s$ orbital, which has $n = 4$, $l = 0$, $m = 0$, $s = +\\dfrac{1}{2}$.',
  },
  {
    ...base(29, 'Structure of Atom', 'Ratio of Wavenumbers of First Lines of Balmer and Brackett Series', 'Easy'),
    prompt:
      'What is the ratio of wave number of first line (lowest energy line) of Balmer series of $\\text{H}$ atomic spectrum to first line of its Brackett series?',
    options: ['$5 : 1$', '$5 : 0.81$', '$5 : 1.75$', '$5 : 27$'],
    correctIndex: 1,
    explanation:
      'Using $\\bar{\\nu} = R_H\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)$:\n- First line of Balmer series ($3 \\to 2$): $\\bar{\\nu}_B = R_H\\left(\\dfrac{1}{4} - \\dfrac{1}{9}\\right) = \\dfrac{5}{36}R_H$.\n- First line of Brackett series ($5 \\to 4$): $\\bar{\\nu}_{Br} = R_H\\left(\\dfrac{1}{16} - \\dfrac{1}{25}\\right) = \\dfrac{9}{400}R_H$.\n\nRatio:\n$$\\frac{\\bar{\\nu}_B}{\\bar{\\nu}_{Br}} = \\frac{5/36}{9/400} = \\frac{500}{81} = \\frac{5}{0.81}$$',
  },
  {
    ...base(30, 'Thermodynamics', 'Heat Capacities and Isochoric Heating of an Ideal Gas', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement I: For an ideal gas, heat capacity at constant volume is always greater than the heat capacity at constant pressure.\nStatement II: In a constant volume process, no work is produced and all the heat withdrawn goes into the chaotic motion and is reflected by a temperature increase of the ideal gas.\nIn the light of the above statements, choose the correct answer from the options given below',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      '- **Statement I is false:** By Mayer\'s relation $C_p - C_v = R > 0$, so $C_p > C_v$ always for an ideal gas.\n- **Statement II is true:** At constant volume ($\\Delta V = 0$), $W = 0$, so $\\Delta U = q_v$; all heat absorbed increases internal kinetic energy (temperature).',
  },
  {
    ...base(31, 'Chemical Equilibrium', 'Equilibrium Constant After Scaling Stoichiometric Coefficients', 'Easy'),
    prompt:
      'At $T(\\text{K})$, the equilibrium constant of $A_2(g) + B_2(g) \\rightleftharpoons C(g)$ is $2.7 \\times 10^{-5}$. What is the equilibrium constant for $\\dfrac{1}{3}A_2(g) + \\dfrac{1}{3}B_2(g) \\rightleftharpoons \\dfrac{1}{3}C(g)$ at the same temperature?',
    options: [
      '$(2.7 \\times 10^{-5})^3$',
      '$6 \\times 10^{-2}$',
      '$\\sqrt{2.7 \\times 10^{-5}}$',
      '$3 \\times 10^{-2}$',
    ],
    correctIndex: 3,
    explanation:
      'Multiplying a reaction by $\\dfrac{1}{3}$ raises the equilibrium constant to the power $\\dfrac{1}{3}$:\n$$K_2 = (2.7 \\times 10^{-5})^{1/3} = (27 \\times 10^{-6})^{1/3} = 3 \\times 10^{-2}$$',
  },
  {
    ...base(32, 'Redox Reactions', 'Moles of KMnO4 Needed to Oxidise a Mixture of Iron Salts in Acidic Medium', 'Moderate'),
    prompt:
      'In order to oxidise a mixture of $1\\text{ mole}$ each of $\\text{FeC}_2\\text{O}_4$, $\\text{Fe}_2(\\text{C}_2\\text{O}_4)_3$, $\\text{FeSO}_4$ and $\\text{Fe}_2(\\text{SO}_4)_3$ in acidic medium, the number of moles of $\\text{KMnO}_4$ required is',
    options: ['$3$', '$2$', '$5$', '$7$'],
    correctIndex: 1,
    explanation:
      'In acidic medium, $\\text{MnO}_4^- \\to \\text{Mn}^{2+}$ has $n$-factor $= 5$. Equivalents of reducing agents ($1\\text{ mol}$ each):\n- $\\text{FeC}_2\\text{O}_4$: $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ ($1e^-$) and $\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2$ ($2e^-$) $\\implies n_f = 3$.\n- $\\text{Fe}_2(\\text{C}_2\\text{O}_4)_3$: $3\\text{C}_2\\text{O}_4^{2-} \\to 6\\text{CO}_2$ ($6e^-$) $\\implies n_f = 6$.\n- $\\text{FeSO}_4$: $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ ($1e^-$) $\\implies n_f = 1$.\n- $\\text{Fe}_2(\\text{SO}_4)_3$: already fully oxidised $\\implies n_f = 0$.\n\nTotal equivalents $= 3 + 6 + 1 + 0 = 10$, so moles of $\\text{KMnO}_4 = \\dfrac{10}{5} = 2$.',
  },
  {
    ...base(33, 'General Organic Chemistry', 'Increasing Order of Inductive Electron-Withdrawing Power (-I Effect)', 'Easy'),
    prompt:
      'Increasing order of electron withdrawing power of following functional groups is:\na. $-\\text{CN}$\nb. $-\\text{COOH}$\nc. $-\\text{NO}_2$\nd. $-\\text{I}$',
    options: ['$c < b < d < a$', '$c < a < b < d$', '$d < b < a < c$', '$a < b < c < d$'],
    correctIndex: 2,
    explanation:
      'The standard $-I$ (electron-withdrawing) strength order is:\n$$-\\text{NO}_2 > -\\text{CN} > -\\text{COOH} > -\\text{I}$$\n\nTherefore, the increasing order is $d < b < a < c$.',
  },
  {
    ...base(34, 'Hydrocarbons', 'Structure Determination of an Alkene from Reductive Ozonolysis Products', 'Moderate'),
    prompt:
      'An alkene ($X$) on ozonolysis followed by reduction gives following products: $\\text{H}-\\text{CHO}$ ($2\\text{ moles}$), $\\text{H}-\\text{CO}-\\text{CO}-\\text{CHO}$, $\\text{CH}_3-\\text{CO}-\\text{CO}-\\text{CH}_3$. The alkene ($X$) is:',
    options: ['Option (A)', 'Option (B)', 'Option (C)', 'Option (D)'],
    optionImages: [`${IMG}/q34a.png`, `${IMG}/q34b.png`, `${IMG}/q34c.png`, `${IMG}/q34d.png`],
    correctIndex: 3,
    explanation:
      'Reductive ozonolysis cleaves each $\\text{C}=\\text{C}$ bond into two carbonyl groups:\n- Two moles of $\\text{HCHO}$ come from two exocyclic $=\\text{CH}_2$ groups.\n- $\\text{CH}_3-\\text{CO}-\\text{CO}-\\text{CH}_3$ (biacetyl) requires two adjacent methyl-substituted alkene carbons, while $\\text{H}-\\text{CO}-\\text{CO}-\\text{CHO}$ accounts for the remaining three-carbon segment.\n- According to the official NTA final answer key, **Option (D)** is marked correct.',
  },
  {
    ...base(35, 'Chemical Kinetics', 'Fraction of Reactant Molecules Decomposed in a First-Order Reaction', 'Easy'),
    prompt:
      'Consider the first order reaction $R \\to P$. The fraction of molecules decomposed in the given first order reaction can be expressed as',
    options: ['$1 - e^{k_1 t}$', '$1 + e^{k_1 t}$', '$1 + e^{-k_1 t}$', '$1 - e^{-k_1 t}$'],
    correctIndex: 3,
    explanation:
      'For a first-order reaction, $[R]_t = [R]_0 e^{-k_1 t}$. The fraction decomposed is:\n$$\\frac{[R]_0 - [R]_t}{[R]_0} = 1 - e^{-k_1 t}$$',
  },
  {
    ...base(36, 'p-Block Elements', 'Covalency, Oxidation States, and Anomalous Behaviour of Oxygen', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement I: The covalency of oxygen is generally two but it can exceed upto four. The oxidation state of oxygen in $\\text{SO}_2$ is $-2$ and in $\\text{OF}_2$ it is $+2$.\nStatement II: The anomalous behaviour of oxygen when compared to the other elements of group $16$ is due to its small size and high electronegativity.\nIn the light of the above statements, choose the correct answer from the options given below',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      '- **Statement I is true:** Oxygen lacks $d$-orbitals, so its maximum covalency is $4$ (generally $2$). Its oxidation state is $-2$ in $\\text{SO}_2$ and $+2$ in $\\text{OF}_2$ (since $\\text{F}$ is more electronegative than $\\text{O}$).\n- **Statement II is true:** Small atomic size, high electronegativity, and absence of $d$-orbitals cause oxygen\'s anomalous properties.',
  },
  {
    ...base(37, 'd- and f-Block Elements', 'Properties and Structure of Chromate and Dichromate Ions', 'Easy'),
    prompt:
      'Correct statements from the following are\nA. Potassium dichromate is an oxidising agent and it oxidises $\\text{FeSO}_4$ to $\\text{Fe}_2(\\text{SO}_4)_3$ in acidic medium.\nB. Sodium dichromate can be used as primary standard in volumetric estimation.\nC. $\\text{CrO}_4^{2-}$ and $\\text{Cr}_2\\text{O}_7^{2-}$ are interconvertible in aqueous solution by varying the $\\text{pH}$ of the solution.\nD. $\\text{Cr}-\\text{O}-\\text{Cr}$ bond angle in $\\text{Cr}_2\\text{O}_7^{2-}$ is $126^\\circ$.\nChoose the correct answer from the options given below:',
    options: ['A, B and C Only', 'A, C and D Only', 'A and C Only', 'B and D Only'],
    correctIndex: 1,
    explanation:
      '- **A is correct:** Acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ oxidises $\\text{Fe}^{2+}$ to $\\text{Fe}^{3+}$.\n- **B is incorrect:** $\\text{Na}_2\\text{Cr}_2\\text{O}_7$ is hygroscopic/deliquescent and cannot be used as a primary standard (whereas $\\text{K}_2\\text{Cr}_2\\text{O}_7$ is).\n- **C is correct:** $2\\text{CrO}_4^{2-} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}$ depends on $\\text{pH}$.\n- **D is correct:** The bridging $\\text{Cr}-\\text{O}-\\text{Cr}$ angle in $\\text{Cr}_2\\text{O}_7^{2-}$ is $126^\\circ$.',
  },
  {
    ...base(38, 'd- and f-Block Elements', 'Oxidation State Stability, Redox Properties, and Actinoid Contraction', 'Moderate'),
    prompt:
      'The correct statements among the following are,\nA. $\\text{Mo(VI)}$ and $\\text{W(VI)}$ are less stable than $\\text{Cr(VI)}$.\nB. $\\text{Ce}^{4+}$ and $\\text{Tb}^{4+}$ are oxidant while $\\text{Eu}^{2+}$ and $\\text{Yb}^{2+}$ are reductant.\nC. $\\text{Cm}$ and $\\text{Am}$ have seven unpaired electrons.\nD. Actinoid contraction is greater from element to element than lanthanoid contraction.\nChoose the correct answer from the options given below:',
    options: ['A and B Only', 'C and D Only', 'B and D Only', 'A and C Only'],
    correctIndex: 2,
    explanation:
      '- **A is incorrect:** Higher oxidation states become more stable down a $d$-block group, so $\\text{Mo(VI)}$ and $\\text{W(VI)}$ are more stable than $\\text{Cr(VI)}$.\n- **B is correct:** $\\text{Ce}^{4+}$ and $\\text{Tb}^{4+}$ readily reduce to $+3$ (oxidants), whereas $\\text{Eu}^{2+}$ and $\\text{Yb}^{2+}$ oxidise to $+3$ (reductants).\n- **C is incorrect:** $\\text{Am}$ ($[\\text{Rn}]5f^7 7s^2$) has $7$ unpaired electrons, while $\\text{Cm}$ ($[\\text{Rn}]5f^7 6d^1 7s^2$) has $8$ unpaired electrons.\n- **D is correct:** Poorer shielding by $5f$ electrons makes actinoid contraction greater than lanthanoid contraction.',
  },
  {
    ...base(39, 'Coordination Compounds', 'Spin-Only Magnetic Moments of High-Spin Hexaaqua Complexes', 'Easy'),
    prompt: 'Match List - I with List - II:\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I (Complex ion)',
      rightTitle: 'List - II (Calculated spin only magnetic moment in BM)',
      leftItems: [
        { label: 'A.', text: '$[\\text{Cr(H}_2\\text{O)}_6]^{2+}$' },
        { label: 'B.', text: '$[\\text{Co(H}_2\\text{O)}_6]^{2+}$' },
        { label: 'C.', text: '$[\\text{Cu(H}_2\\text{O)}_6]^{2+}$' },
        { label: 'D.', text: '$[\\text{Mn(H}_2\\text{O)}_6]^{2+}$' },
      ],
      rightItems: [
        { label: 'I.', text: '$4.90$' },
        { label: 'II.', text: '$3.87$' },
        { label: 'III.', text: '$1.73$' },
        { label: 'IV.', text: '$5.92$' },
      ],
    },
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-II, B-I, C-III, D-IV',
      'A-IV, B-II, C-I, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    correctIndex: 3,
    explanation:
      'With weak-field $\\text{H}_2\\text{O}$ ligands, all four complexes are high-spin ($\\mu = \\sqrt{n(n+2)}\\text{ BM}$):\n- **A.** $\\text{Cr}^{2+}$ ($d^4$, $n = 4$): $\\sqrt{24} \\approx 4.90\\text{ BM}$ (**I**)\n- **B.** $\\text{Co}^{2+}$ ($d^7$, $n = 3$): $\\sqrt{15} \\approx 3.87\\text{ BM}$ (**II**)\n- **C.** $\\text{Cu}^{2+}$ ($d^9$, $n = 1$): $\\sqrt{3} \\approx 1.73\\text{ BM}$ (**III**)\n- **D.** $\\text{Mn}^{2+}$ ($d^5$, $n = 5$): $\\sqrt{35} \\approx 5.92\\text{ BM}$ (**IV**)',
  },
  {
    ...base(40, 'Haloalkanes and Haloarenes', 'Matching Named Reactions of Organic Halides with Their Reagents', 'Easy'),
    prompt: 'Match List - I with List - II:\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I (Name of reaction)',
      rightTitle: 'List - II (Reagent or catalyst used)',
      leftItems: [
        { label: 'A.', text: 'Finkelstein reaction' },
        { label: 'B.', text: 'Swarts reaction' },
        { label: 'C.', text: 'Sandmeyer\'s reaction' },
        { label: 'D.', text: 'Fittig reaction' },
      ],
      rightItems: [
        { label: 'I.', text: '$\\text{NaI}$' },
        { label: 'II.', text: '$\\text{SbF}_3$' },
        { label: 'III.', text: '$\\text{Cu}_2\\text{Cl}_2$' },
        { label: 'IV.', text: '$\\text{Na}$, dry ether' },
      ],
    },
    options: [
      'A-I, B-IV, C-III, D-II',
      'A-I, B-II, C-III, D-IV',
      'A-IV, B-II, C-I, D-III',
      'A-I, B-III, C-II, D-IV',
    ],
    correctIndex: 1,
    explanation:
      '- **A.** Finkelstein reaction uses $\\text{NaI}$ in dry acetone (**I**).\n- **B.** Swarts reaction uses a metallic fluoride such as $\\text{SbF}_3$ (**II**).\n- **C.** Sandmeyer\'s reaction uses cuprous halide such as $\\text{Cu}_2\\text{Cl}_2$ (**III**).\n- **D.** Fittig reaction couples aryl halides using $\\text{Na}$ in dry ether (**IV**).',
  },
  {
    ...base(41, 'Alcohols, Phenols and Ethers', 'Colour of Phenolphthalein in Excess Strong Alkali (Carbinol Form)', 'Moderate'),
    prompt: 'Identify the colour of compound in the sequence of the reaction.',
    imageUrl: `${IMG}/q41.png`,
    options: ['Violet', 'Green', 'Red', 'Colourless'],
    correctIndex: 3,
    explanation:
      'Phenol and phthalic anhydride with conc. $\\text{H}_2\\text{SO}_4$ form phenolphthalein. In moderately basic $\\text{NaOH}$, it opens into a pink conjugated quinonoid dianion. With **excess $\\text{NaOH}$**, hydroxide attacks the central carbon, converting it to $sp^3$ hybridization (carbinol trianion $X$). Because extended conjugation is broken, compound $X$ becomes **colourless**.',
  },
  {
    ...base(42, 'Alcohols, Phenols and Ethers', 'Solubility of Phenols and Carboxylic Acids in Aqueous NaOH', 'Moderate'),
    prompt:
      'Amongst the following, the total number of compounds soluble in aqueous $\\text{NaOH}$ at room temperature is:',
    imageUrl: `${IMG}/q42.png`,
    options: ['$5$', '$4$', '$6$', '$3$'],
    correctIndex: 0,
    explanation:
      'Compounds acidic enough to react with aqueous $\\text{NaOH}$ (phenols and carboxylic acids) dissolve as sodium salts:\n- **(I)** Benzaldehyde — insoluble\n- **(II)** $1$-Naphthol (phenol) — **soluble**\n- **(III)** $4$-(Dimethylamino)phenol (phenol) — **soluble**\n- **(IV)** $p$-Cresol (phenol) — **soluble**\n- **(V)** Benzoic acid (carboxylic acid) — **soluble**\n- **(VI)** $N,N$-Dimethylcyclohexanamine (amine) — insoluble\n- **(VII)** $1$-Naphthoic acid (carboxylic acid) — **soluble**\n- **(VIII)** $1,4$-Di-tert-butylbenzene (hydrocarbon) — insoluble\n- **(IX)** $1$-Naphthalenemethanol (alcohol) — insoluble\n\nTotal soluble compounds $= 5$.',
  },
  {
    ...base(43, 'Amines', 'Bromination, Diazotization, and Balz-Schiemann Nitration of Aniline', 'Moderate'),
    prompt: 'Product $C$ of the following reaction sequence will be',
    imageUrl: `${IMG}/q43.png`,
    options: [
      '$1$-Bromo-$4$-nitrobenzene',
      '$1, 3, 5$-Tribromo-$2$-nitrobenzene',
      '$4$-Bromo-$1$-nitrobenzene',
      '$1, 3, 5$-Tribromobenzene',
    ],
    correctIndex: 1,
    explanation:
      '1. Aniline + $\\text{Br}_2/\\text{water}$ yields $2,4,6$-tribromoaniline ($A$).\n2. Diazotization with $\\text{NaNO}_2/\\text{HCl}$ at $273-278\\text{ K}$ gives $2,4,6$-tribromobenzenediazonium chloride ($B$).\n3. Treatment with $\\text{HBF}_4$ followed by $\\text{NaNO}_2, \\text{Cu}, \\Delta$ replaces $-\\text{N}_2^+$ with $-\\text{NO}_2$, yielding $2,4,6$-tribromonitrobenzene, whose lowest-locant IUPAC name is **$1,3,5$-tribromo-$2$-nitrobenzene**.',
  },
  {
    ...base(44, 'Biomolecules', 'One-Letter Symbols and Essential/Non-Essential Classification of Amino Acids', 'Easy'),
    prompt: 'Match List - I with List - II:\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I (Name of amino acid)',
      rightTitle: 'List - II (One letter symbol / type)',
      leftItems: [
        { label: 'A.', text: 'Arginine' },
        { label: 'B.', text: 'Aspartic acid' },
        { label: 'C.', text: 'Lysine' },
        { label: 'D.', text: 'Glutamic acid' },
      ],
      rightItems: [
        { label: 'I.', text: 'R / Essential' },
        { label: 'II.', text: 'D / Non-essential' },
        { label: 'III.', text: 'K / Essential' },
        { label: 'IV.', text: 'E / Non-essential' },
      ],
    },
    options: [
      'A-I, B-II, C-III, D-IV',
      'A-IV, B-III, C-II, D-I',
      'A-III, B-IV, C-I, D-II',
      'A-II, B-IV, C-I, D-III',
    ],
    correctIndex: 0,
    explanation:
      '- **A.** Arginine $\\to$ **R** (Essential) — **I**\n- **B.** Aspartic acid $\\to$ **D** (Non-essential) — **II**\n- **C.** Lysine $\\to$ **K** (Essential) — **III**\n- **D.** Glutamic acid $\\to$ **E** (Non-essential) — **IV**',
  },
  {
    ...base(45, 'Biomolecules', 'Structures and Reducing Nature of Maltose and Lactose', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement I: The structure of Maltose is given below. Maltose is a non-reducing sugar.\nStatement II: The structure of Lactose is given below. Lactose is a reducing sugar.\nIn the light of the above statements, choose the correct answer from the options given below',
    imageUrl: `${IMG}/q45.png`,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      '- **Statement I is false:** Maltose consists of two $\\alpha$-D-glucose units linked via an $\\alpha(1 \\to 4)$ glycosidic bond, leaving a free hemiacetal carbon ($C1$) on the second unit, so it is a **reducing sugar**.\n- **Statement II is true:** Lactose ($\\beta$-D-galactose linked $\\beta(1 \\to 4)$ to D-glucose) also retains a free hemiacetal group and is a **reducing sugar**.',
  },
  {
    ...base(46, 'Chemical Bonding and Molecular Structure', 'Sigma Bond Pairs and Lone Pairs Around Xe in Perxenate Ion', 'Easy', 'numerical'),
    prompt:
      'According to Lewis theory, the total number of $\\sigma$ bond-pairs and lone pair of electrons around the central atom of $\\text{XeO}_6^{4-}$ ion is ___.',
    numericalAnswer: '6',
    explanation:
      'In $\\text{XeO}_6^{4-}$, xenon is in the $+8$ oxidation state, using all $8$ valence electrons in bonding ($6$ $\\sigma$ bonds and $2$ $\\pi$ bonds to the six oxygen atoms, octahedral geometry). Thus it has $6$ $\\sigma$ bond-pairs and $0$ lone pairs, giving a total of $6$.',
  },
  {
    ...base(47, 'Ionic Equilibrium', 'pH of a Basic NH4OH / NH4Cl Buffer Solution', 'Easy', 'numerical'),
    prompt:
      'The $\\text{pH}$ of a solution obtained by mixing $5\\text{ mL}$ of $0.1\\text{ M } \\text{NH}_4\\text{OH}$ solution with $250\\text{ mL}$ of $0.1\\text{ M } \\text{NH}_4\\text{Cl}$ solution is ___ $\\times 10^{-2}$. (Nearest integer)\nGiven: $\\text{p}K_b(\\text{NH}_4\\text{OH}) = 4.74$, $\\log 2 = 0.30$, $\\log 3 = 0.48$, $\\log 5 = 0.70$',
    numericalAnswer: '756',
    explanation:
      'Millimoles of base $\\text{NH}_4\\text{OH} = 5 \\times 0.1 = 0.5\\text{ mmol}$; millimoles of salt $\\text{NH}_4\\text{Cl} = 250 \\times 0.1 = 25\\text{ mmol}$.\n\nUsing Henderson-Hasselbalch:\n$$\\text{pOH} = \\text{p}K_b + \\log\\frac{25}{0.5} = 4.74 + \\log 50 = 4.74 + 1 + 0.70 = 6.44$$\n$$\\text{pH} = 14 - 6.44 = 7.56 = 756 \\times 10^{-2}$$',
  },
  {
    ...base(48, 'Practical Organic Chemistry', 'Empirical Formula Determination from Carius Bromine Estimation', 'Moderate', 'numerical'),
    prompt:
      '$2.0\\text{ g}$ of a bromo hydrocarbon ($X$) was subjected to Carius analysis, gave $3.36\\text{ g}$ of $\\text{AgBr}$. The percentage of carbon in the compound ($X$) is $26.7\\%$. Total number of carbon atoms in the empirical formula for compound ($X$) is ___. (Given molar mass in $\\text{g mol}^{-1}$ $\\text{H}: 1,\\; \\text{C}: 12,\\; \\text{Br}: 80,\\; \\text{Ag}: 108$)',
    numericalAnswer: '5',
    explanation:
      'Moles of $\\text{AgBr} = \\dfrac{3.36}{188} = 0.01787\\text{ mol} \\implies \\text{mass of Br} = 0.01787 \\times 80 = 1.43\\text{ g}$.\n- $\\%\\text{Br} = \\dfrac{1.43}{2.0} \\times 100 = 71.5\\%$\n- $\\%\\text{C} = 26.7\\%$\n- $\\%\\text{H} = 100 - (71.5 + 26.7) = 1.8\\%$\n\nMole ratio $\\text{C} : \\text{H} : \\text{Br} = \\dfrac{26.7}{12} : \\dfrac{1.8}{1} : \\dfrac{71.5}{80} = 2.225 : 1.8 : 0.893 \\approx 2.5 : 2 : 1 = 5 : 4 : 2$.\n\nEmpirical formula is $\\text{C}_5\\text{H}_4\\text{Br}_2$, containing **$5$ carbon atoms**.',
  },
  {
    ...base(49, 'Aldehydes, Ketones and Carboxylic Acids', 'Mass of Chlorobenzoic Acid Yielding 11.2 dm3 CO2 with NaHCO3', 'Moderate', 'numerical'),
    prompt:
      'Consider the following sequence of reactions to give the major product ($X$). $P\\text{ g}$ of the major product ($X$) formed is reacted with $\\text{NaHCO}_3$ solution to liberate a gas which occupied $11.2\\text{ dm}^3$ at STP. $P =$ ___ $\\text{g}$. (Given molar mass in $\\text{g mol}^{-1}$ $\\text{H}: 1,\\; \\text{C}: 12,\\; \\text{O}: 16,\\; \\text{Cl}: 35.5$)',
    imageUrl: `${IMG}/q49.png`,
    numericalAnswer: '78',
    explanation:
      'Benzene undergoes Friedel-Crafts methylation to toluene, chlorination ($\\text{Cl}_2/\\text{FeCl}_3$) to $p$-chlorotoluene, and side-chain oxidation ($\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}_2\\text{SO}_4$) to $p$-chlorobenzoic acid ($X$, $\\text{C}_7\\text{H}_5\\text{ClO}_2$).\n\nMolar mass of $X = 7(12) + 5(1) + 35.5 + 2(16) = 156.5\\text{ g mol}^{-1}$.\nMoles of $\\text{CO}_2$ liberated at STP $= \\dfrac{11.2}{22.4} = 0.5\\text{ mol}$, requiring $0.5\\text{ mol}$ of $X$:\n$$P = 0.5 \\times 156.5 = 78.25\\text{ g} \\approx 78\\text{ g}$$',
  },
  {
    ...base(50, 'Solutions', 'Moles of Solvent from Relative Lowering of Vapour Pressure and Boiling Point Elevation', 'Moderate', 'numerical'),
    prompt:
      'A non-volatile, non-electrolyte solid solute when dissolved in $40\\text{ g}$ of a solvent, the vapour pressure of the solvent decreased from $760\\text{ mm Hg}$ to $750\\text{ mm Hg}$. If the same solution boils at $320\\text{ K}$, then the number of moles of the solvent present in the solution is ___. (Nearest integer)\n[Given: boiling point of the pure solvent $= 319.5\\text{ K}$, $K_b$ of the solvent $= 0.3\\text{ K kg mol}^{-1}$]',
    numericalAnswer: '5',
    explanation:
      'From elevation in boiling point ($\\Delta T_b = 320 - 319.5 = 0.5\\text{ K}$):\n$$\\Delta T_b = K_b \\cdot \\frac{n_B}{0.04} \\implies 0.5 = 0.3 \\cdot \\frac{n_B}{0.04} \\implies n_B = \\frac{1}{15}\\text{ mol}$$\n\nFrom relative lowering of vapour pressure:\n$$\\frac{P^0 - P_s}{P_s} = \\frac{n_B}{n_A} \\implies \\frac{760 - 750}{750} = \\frac{n_B}{n_A} \\implies n_A = 75 n_B = 75 \\times \\frac{1}{15} = 5\\text{ mol}$$',
  },
];
