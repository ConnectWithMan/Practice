import type { Question } from '../types/exam';
import { JEE_2026_08APR_S2_TEST_ID } from './jm26Apr08S2Physics';

const IMG = '/assets/jee-main-2026-08apr-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-08a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_08APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (08 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_08APR_S2_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Some Basic Concepts of Chemistry', 'Number of Atoms in Milligram Samples of Common Substances', 'Easy'),
    prompt: 'Match List - I with List - II:',
    matchTable: {
      leftTitle: 'List - I (Mass of substance)',
      rightTitle: 'List - II (Number of atoms)',
      leftItems: [
        { label: 'A', text: '$1.8\\text{ mg}$ water' },
        { label: 'B', text: '$9.8\\text{ mg}$ sulphuric acid' },
        { label: 'C', text: '$1.8\\text{ mg}$ carbon' },
        { label: 'D', text: '$5.85\\text{ mg}$ salt ($\\text{NaCl}$)' },
      ],
      rightItems: [
        { label: 'I', text: '$3 \\times 10^{-4} \\times N_A$' },
        { label: 'II', text: '$7 \\times 10^{-4} \\times N_A$' },
        { label: 'III', text: '$1.5 \\times 10^{-4} \\times N_A$' },
        { label: 'IV', text: '$2 \\times 10^{-4} \\times N_A$' },
      ],
    },
    options: [
      'A-IV, B-III, C-I, D-II',
      'A-III, B-II, C-IV, D-I',
      'A-I, B-II, C-III, D-IV',
      'A-III, B-IV, C-I, D-II',
    ],
    correctIndex: 2,
    explanation:
      '- $1.8\\text{ mg H}_2\\text{O}$: $10^{-4}\\text{ mol} \\times 3 = 3\\times 10^{-4} N_A$ atoms (I).\n- $9.8\\text{ mg H}_2\\text{SO}_4$: $10^{-4}\\text{ mol} \\times 7 = 7\\times 10^{-4} N_A$ atoms (II).\n- $1.8\\text{ mg C}$: $1.5\\times 10^{-4}\\text{ mol} \\times 1 = 1.5\\times 10^{-4} N_A$ atoms (III).\n- $5.85\\text{ mg NaCl}$: $10^{-4}\\text{ mol} \\times 2 = 2\\times 10^{-4} N_A$ atoms (IV).\nHence A-I, B-II, C-III, D-IV.',
  },
  {
    ...base(27, 'Classification of Elements and Periodicity in Properties', 'First Ionization Energies of Second-Period Elements', 'Easy'),
    prompt: 'Match List - I with List - II:',
    matchTable: {
      leftTitle: 'List - I (Electronic configuration, $n = 2$)',
      rightTitle: 'List - II ($1^{\\text{st}}$ Ionization Energy in $\\text{kJ mol}^{-1}$)',
      leftItems: [
        { label: 'A', text: '$ns^2$ ($\\text{Be}$)' },
        { label: 'B', text: '$ns^2 np^1$ ($\\text{B}$)' },
        { label: 'C', text: '$ns^2 np^3$ ($\\text{N}$)' },
        { label: 'D', text: '$ns^2 np^6$ ($\\text{Ne}$)' },
      ],
      rightItems: [
        { label: 'I', text: '$899$' },
        { label: 'II', text: '$800$' },
        { label: 'III', text: '$1402$' },
        { label: 'IV', text: '$2080$' },
      ],
    },
    options: [
      'A-I, B-II, C-III, D-IV',
      'A-IV, B-III, C-II, D-I',
      'A-III, B-II, C-IV, D-I',
      'A-III, B-II, C-I, D-IV',
    ],
    correctIndex: 0,
    explanation:
      'In Period 2, $\\text{IE}_1$ follows $\\text{B} (800) < \\text{Be} (899) < \\text{N} (1402) < \\text{Ne} (2080)\\text{ kJ mol}^{-1}$ because $\\text{Be}$ has a filled $2s^2$ subshell while $\\text{B}$ loses a $2p^1$ electron. Hence A-I, B-II, C-III, D-IV.',
  },
  {
    ...base(28, 'Chemical Bonding and Molecular Structure', 'VSEPR Shapes of Autoionization Ions of BrF3', 'Easy'),
    prompt:
      'Bromine trifluoride autoionizes to form $\\text{BrF}_2^\\oplus$ and $\\text{BrF}_4^\\ominus$. The shapes of the cation and anion are respectively ___ and ___.',
    options: [
      'bent, square planar',
      'linear, square planar',
      'bent, see-saw',
      'linear, tetrahedral',
    ],
    correctIndex: 0,
    explanation:
      'In $\\text{BrF}_2^+$: steric number $= 2\\text{ bp} + 2\\text{ lp} = 4$ ($sp^3$) $\\to$ **bent**.\nIn $\\text{BrF}_4^-$: steric number $= 4\\text{ bp} + 2\\text{ lp} = 6$ ($sp^3 d^2$) $\\to$ **square planar**.',
  },
  {
    ...base(29, 'Equilibrium', 'Combining Equilibrium Constants of Coupled Gas-Phase Reactions', 'Easy'),
    prompt:
      'Consider the following reactions in which all the reactants and products are present in gaseous state\n$$2xy \\rightleftharpoons x_2 + y_2 \\quad K_1 = 2.5 \\times 10^5$$\n$$xy + \\frac{1}{2}z_2 \\rightleftharpoons xyz \\quad K_2 = 5 \\times 10^{-3}$$\nThe value of $K_3$ for the equilibrium $\\dfrac{1}{2}x_2 + \\dfrac{1}{2}y_2 + \\dfrac{1}{2}z_2 \\rightleftharpoons xyz$ is:',
    options: ['$2.5 \\times 10^{-3}$', '$2.5 \\times 10^5$', '$1.0 \\times 10^{-5}$', '$5 \\times 10^{-3}$'],
    correctIndex: 2,
    explanation:
      'Reversing and halving reaction 1 gives $\\frac{1}{2}x_2 + \\frac{1}{2}y_2 \\rightleftharpoons xy$ with $K\' = \\dfrac{1}{\\sqrt{K_1}} = \\dfrac{1}{500}$.\nAdding reaction 2 gives:\n$$K_3 = \\frac{K_2}{\\sqrt{K_1}} = \\frac{5 \\times 10^{-3}}{5 \\times 10^2} = 1.0 \\times 10^{-5}$$',
  },
  {
    ...base(30, 'Organic Chemistry - Some Basic Principles and Techniques', 'Counting Aromatic Compounds and Ions Using Huckel Rule', 'Moderate'),
    prompt: 'The total number of aromatic compounds/species from the following is',
    imageUrl: `${IMG}/q30.png`,
    options: ['$6$', '$4$', '$3$', '$5$'],
    correctIndex: 2,
    explanation:
      'Evaluating the six species by Hückel\'s $(4n+2)\\pi$ cyclic conjugation rule: $1,4$-benzoquinone and cyclohexadienyl anion are non-aromatic; tropylium cation ($6\\pi$), phenanthrene ($14\\pi$), and cyclobutadiene dication ($2\\pi$) are fully aromatic across their entire ring systems (while $1,2$-dihydronaphthalene contains a partially saturated ring). Per the official NTA answer key, the answer is $3$ (option C).',
  },
  {
    ...base(31, 'Organic Chemistry - Some Basic Principles and Techniques', 'Principle of Fractional Distillation in a Fractionating Column', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** Vapours of the liquid with higher boiling point condense before vapours of the liquid with lower boiling points in fractional distillation.\n\n**Statement II:** The vapours rising up in the fractionating column become richer in high boiling component of the mixture.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 2,
    explanation:
      'As vapour rises in a fractionating column, the higher-boiling component condenses earlier (lower in the column, so Statement I is true). Consequently, the rising vapour becomes richer in the more volatile, **lower-boiling** component (Statement II is false).',
  },
  {
    ...base(32, 'Solutions', 'Colligative Constants of Water, Osmotic Pressure, and Benzoic Acid Dimerisation', 'Moderate'),
    prompt:
      'Which of the following statements are not correct?\n\nA. For water, magnitude of $K_b$ is more than the magnitude of $K_f$.\nB. The elevation in boiling point of water when a non-volatile solute is added to it is larger in magnitude than its depression in freezing point.\nC. Osmotic pressure measurement is preferred over any other colligative property to determine molar mass of proteins and polymers.\nD. The dimerised form of benzoic acid in benzene is shown below.\n\nChoose the correct answer from the options given below:',
    imageUrl: `${IMG}/q32.png`,
    options: ['A and B only', 'A and D only', 'A, B and D only', 'A, C and D only'],
    correctIndex: 2,
    explanation:
      'For water, $K_b = 0.52\\text{ K kg mol}^{-1} < K_f = 1.86\\text{ K kg mol}^{-1}$, so both A and B are incorrect. Statement C is correct. Statement D is incorrect because benzoic acid forms a cyclic dimer with **two** intermolecular hydrogen bonds, not a single linear hydrogen bond. Hence A, B and D are not correct.',
  },
  {
    ...base(33, 'Solutions', 'Mole Fraction Calculation and Positive Deviation in Methanol-CCl4 Mixture', 'Easy'),
    prompt:
      'Given below are two statements:\nGiven: Molar mass of C, H, O, Cl are $12, 1, 16$ and $35.5\\text{ g mol}^{-1}$, respectively.\n\n**Statement I:** In $30\\%$ (w/w) solution of methanol in $\\text{CCl}_4$ (at $T\\text{ K}$), the mole fraction of $\\text{CCl}_4$ is equal to $0.33$.\n\n**Statement II:** Mixture of methanol and $\\text{CCl}_4$ shows positive deviation from Raoult\'s law.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      'In $100\\text{ g}$ solution: $n_{\\text{CH}_3\\text{OH}} = \\dfrac{30}{32} = 0.9375\\text{ mol}$ and $n_{\\text{CCl}_4} = \\dfrac{70}{154} = 0.4545\\text{ mol}$, so $X_{\\text{CCl}_4} = \\dfrac{0.4545}{1.392} \\approx 0.33$ (Statement I is true).\nAdding non-polar $\\text{CCl}_4$ disrupts hydrogen bonds in methanol, causing positive deviation from Raoult\'s law (Statement II is true).',
  },
  {
    ...base(34, 'Electrochemistry', 'Standard Reduction Potential of Fe3+/Fe2+ from Fe2+/Fe and Fe3+/Fe', 'Easy'),
    prompt:
      'Given at $298\\text{ K}$:\n$$E^\\ominus_{\\text{Fe}^{2+}/\\text{Fe}} = X\\text{ Volt}; \\quad E^\\ominus_{\\text{Fe}^{3+}/\\text{Fe}} = Y\\text{ Volt}.$$\nThe $E^\\ominus_{\\text{Fe}^{3+}/\\text{Fe}^{2+}}$ in Volt at $298\\text{ K}$ is given by:',
    options: ['$2X - 3Y$', '$3Y - 2X$', '$3Y + 2X$', '$Y + X$'],
    correctIndex: 1,
    explanation:
      'Using $\\Delta G^\\ominus = -nFE^\\ominus$ for $\\text{Fe}^{3+} + e^- \\to \\text{Fe}^{2+}$:\n$$-1F E^\\ominus_{\\text{Fe}^{3+}/\\text{Fe}^{2+}} = (-3FY) - (-2FX) \\implies E^\\ominus_{\\text{Fe}^{3+}/\\text{Fe}^{2+}} = 3Y - 2X$$',
  },
  {
    ...base(35, 'Chemical Kinetics', 'Arrhenius Doubling Temperature and Half-Life Plot for First-Order Reaction', 'Moderate'),
    prompt:
      'Given below are two statements: $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$ and $1\\text{ cal} = 4.2\\text{ J}$\n\n**Statement I:** When $E_a = 12.6\\text{ kcal/mol}$, the room temperature rate constant is doubled by a $10^\\circ\\text{C}$ increase in temperature ($298\\text{ K}$ to $308\\text{ K}$).\n\n**Statement II:** For a first order reaction $A \\to B$, the graph shown below represents its half-life variation (where $[A]_0$ is the initial concentration of $A$ and $t_{1/2}$ is half life of reaction).\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    imageUrl: `${IMG}/q35.png`,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 2,
    explanation:
      'Statement I: From $\\log(2) = \\dfrac{E_a}{2.303 \\times 1.98}\\left(\\dfrac{10}{298 \\times 308}\\right)$, $E_a \\approx 12.6\\text{ kcal/mol}$ (true).\nStatement II: For a first-order reaction, $t_{1/2} = \\dfrac{0.693}{k}$ is independent of $[A]_0$ (a horizontal line), whereas the shown straight line through the origin represents a zero-order reaction (false).',
  },
  {
    ...base(36, 'The p-Block Elements', 'Periodic Trends in Group 15 Hydrides (NH3 to BiH3)', 'Easy'),
    prompt:
      'Find the correct statements related to group $15$ hydrides.\n\nA. Reducing nature increases from $\\text{NH}_3$ to $\\text{BiH}_3$\nB. Tendency to donate lone pair of electrons decreases from $\\text{NH}_3$ to $\\text{BiH}_3$\nC. The stability of hydrides decreases from $\\text{NH}_3$ to $\\text{BiH}_3$\nD. $\\text{HEH}$ bond angle decreases from $\\text{NH}_3$ to $\\text{SbH}_3$ ($\\text{E} =$ Elements of group $15$)\n\nChoose the correct answer from the options given below:',
    options: ['A and B only', 'B and C only', 'A, B, C and D', 'A, C and D Only'],
    correctIndex: 2,
    explanation:
      'Down Group 15 from $\\text{NH}_3$ to $\\text{BiH}_3$, $\\text{E}-\\text{H}$ bond strength decreases, so thermal stability decreases (C) and reducing character increases (A). Larger central atom size lowers lone-pair electron density, decreasing basicity (B), and decreasing electronegativity reduces bond-pair repulsion, lowering the $\\text{H}-\\text{E}-\\text{H}$ bond angle (D). All A, B, C, and D are correct.',
  },
  {
    ...base(37, 'The d- and f-Block Elements', 'Catalytic Mechanism of First-Row Transition Metals', 'Easy'),
    prompt:
      'Given below are two statements for catalytic properties of transition metals.\n\n**Statement I:** First row transition metals which act as catalyst utilise their $3d$ electrons only for formation of bonds between reactant molecules and atoms on the surface of catalyst.\n\n**Statement II:** There is increase in the concentration of reactants on the surface of catalyst which strengthens the bonds in reacting molecules.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correctIndex: 1,
    explanation:
      'First-row transition metals utilize both $3d$ and $4s$ electrons (not $3d$ only) to form surface bonds with reactants (Statement I is incorrect). Adsorption onto the catalyst surface **weakens** (not strengthens) the bonds within reacting molecules, lowering activation energy (Statement II is incorrect).',
  },
  {
    ...base(38, 'The d- and f-Block Elements', 'Coloured Transition Metal Ions and Diamagnetic f-Block Ions', 'Moderate'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** The number of pairs among $[\\text{Ti}^{4+},\\ \\text{V}^{2+}]$, $[\\text{V}^{2+},\\ \\text{Mn}^{2+}]$, $[\\text{Mn}^{2+},\\ \\text{Fe}^{3+}]$ and $[\\text{V}^{2+},\\ \\text{Cr}^{2+}]$ in which both ions are coloured is $3$.\n\n**Statement II:** The number of pairs among $[\\text{La}^{3+},\\ \\text{Yb}^{2+}]$, $[\\text{Lu}^{3+},\\ \\text{Ce}^{4+}]$ and $[\\text{Ac}^{3+},\\ \\text{Lr}^{3+}]$ ions in which both are diamagnetic is $3$.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correctIndex: 0,
    explanation:
      '- Statement I: $\\text{Ti}^{4+}$ ($3d^0$) is colourless, whereas $\\text{V}^{2+}$ ($3d^3$), $\\text{Mn}^{2+}$ ($3d^5$), $\\text{Fe}^{3+}$ ($3d^5$), and $\\text{Cr}^{2+}$ ($3d^4$) are coloured. Thus $3$ pairs have both ions coloured (correct).\n- Statement II: $\\text{La}^{3+}$ ($4f^0$), $\\text{Yb}^{2+}$ ($4f^{14}$), $\\text{Lu}^{3+}$ ($4f^{14}$), $\\text{Ce}^{4+}$ ($4f^0$), $\\text{Ac}^{3+}$ ($5f^0$), and $\\text{Lr}^{3+}$ ($5f^{14}$) all have $0$ unpaired electrons and are diamagnetic, so all $3$ pairs are diamagnetic (correct).',
  },
  {
    ...base(39, 'Haloalkanes and Haloarenes', 'Boiling Points of Alkyl Iodides and Melting/Boiling Points of Dichlorobenzenes', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** Due to increase in van der Waals\' forces, the order of boiling points is $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{I} > \\text{CH}_3\\text{CH}_2\\text{I} > \\text{CH}_3\\text{I}$.\n\n**Statement II:** As para-dichlorobenzene is more symmetric, its melting point is higher than ortho-dichlorobenzene, however its boiling point is lower than ortho-dichlorobenzene.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      'Statement I is true: increasing chain length raises molecular mass and surface area, increasing van der Waals forces and boiling point.\nStatement II is true: $p$-dichlorobenzene packs more tightly in the crystal lattice (higher melting point), while $o$-dichlorobenzene has a non-zero dipole moment and stronger dipole-dipole interactions (higher boiling point).',
  },
  {
    ...base(40, 'Hydrocarbons', 'Dichlorination Products of Optically Active 2-Chlorobutane', 'Moderate'),
    prompt:
      '$n$-Butane on monochlorination under photochemical condition gives an optically active compound "$P$". "$P$" on further chlorination gives dichloro compounds. The number of dichloro compounds obtained (ignore stereoisomers) is:',
    options: ['$3$', '$4$', '$5$', '$6$'],
    correctIndex: 1,
    explanation:
      'Optically active monochlorination product $P$ is $2$-chlorobutane ($\\text{CH}_3-\\text{CHCl}-\\text{CH}_2-\\text{CH}_3$). Replacing a hydrogen at each of the $4$ distinct carbon atoms yields $4$ structural dichloro isomers: $1,2$-dichlorobutane, $2,2$-dichlorobutane, $2,3$-dichlorobutane, and $1,3$-dichlorobutane.',
  },
  {
    ...base(41, 'Alcohols, Phenols and Ethers', 'Identifying Reaction Without Carbocation Rearrangement', 'Easy'),
    prompt:
      'The major product of which of the following reaction is not obtained by rearrangement reaction?',
    options: ['Reaction A', 'Reaction B', 'Reaction C', 'Reaction D'],
    optionImages: [`${IMG}/q41a.png`, `${IMG}/q41b.png`, `${IMG}/q41c.png`, `${IMG}/q41d.png`],
    correctIndex: 1,
    explanation:
      'Option (A) involves a $1,2$-hydride shift of the $n$-propyl carbocation to isopropyl; option (C) is alkane isomerization via skeletal rearrangement; option (D) is dehydration of neopentyl alcohol via $1,2$-methyl shift. In option (B), tert-butyl alcohol directly forms the stable tertiary carbocation $(\\text{CH}_3)_3\\text{C}^+$ and eliminates $\\text{H}^+$ to give $2$-methylpropene without rearrangement.',
  },
  {
    ...base(42, 'Aldehydes, Ketones and Carboxylic Acids', 'Chemoselective NaBH4 Reduction Followed by Lactam Hydrolysis', 'Moderate'),
    prompt: 'Consider the following reaction.\n\nThe major product (P) formed is:',
    imageUrl: `${IMG}/q42.png`,
    options: ['Structure A', 'Structure B', 'Structure C', 'Structure D'],
    optionImages: [`${IMG}/q42a.png`, `${IMG}/q42b.png`, `${IMG}/q42c.png`, `${IMG}/q42d.png`],
    correctIndex: 2,
    explanation:
      'Step (i): $\\text{NaBH}_4/\\text{MeOH}$ selectively reduces the aldehyde ($-\\text{CHO}$) to a primary alcohol ($-\\text{CH}_2\\text{OH}$) without reducing the lactam amide.\nStep (ii) & (iii): Aqueous $\\text{NaOH},\\ \\Delta$ hydrolyses the cyclic lactam bond followed by acidification with $\\text{H}_3\\text{O}^+$ to yield the open-chain amino-acid alcohol $\\text{HOOC}-(\\text{CH}_2)_4-\\text{NH}-\\text{CH}(\\text{CH}_3)-\\text{CH}_2\\text{OH}$, matching option (C).',
  },
  {
    ...base(43, 'Amines', 'Stoichiometry and Products of Hofmann Bromamide Degradation', 'Easy'),
    prompt:
      'Which statements are True?\n\nA. In Hoffmann bromamide degradation, $4$ moles of $\\text{NaOH}$ and $2$ moles of $\\text{Br}_2$ are consumed per mole of an amide\nB. Hoffmann bromamide reaction is not given by alkyl amides.\nC. Primary amines can be synthesized by Hoffmann bromamide degradation.\nD. Secondary amide on reaction with $\\text{Br}_2$ and $\\text{NaOH}$ will give secondary amine.\nE. The by-products of Hoffmann degradation are $\\text{Na}_2\\text{CO}_3,\\ \\text{NaBr}$ and $\\text{H}_2\\text{O}$.\n\nChoose the correct answer from the options given below:',
    options: ['A, C and E only', 'B, C and D only', 'C and E only', 'C, D and E only'],
    correctIndex: 2,
    explanation:
      'The balanced equation is $R\\text{CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\to R\\text{NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$.\nThus only $1$ mole of $\\text{Br}_2$ is consumed (A false), alkyl primary amides do react (B false), secondary amides do not undergo this reaction (D false), while C and E are true.',
  },
  {
    ...base(44, 'Biomolecules', 'Neutral Ferric Chloride Test for Amino Acid Phenolic Group', 'Easy'),
    prompt:
      'Which of the following amino acid will give violet coloured complex with neutral ferric chloride solution?',
    options: ['Threonine', 'Serine', 'Tyrosine', 'Cysteine'],
    correctIndex: 2,
    explanation:
      'Tyrosine contains a phenolic $-\\text{OH}$ side chain, which forms a characteristic violet complex with neutral $\\text{FeCl}_3$ solution.',
  },
  {
    ...base(45, 'Biomolecules', 'Classification and Properties of Carbohydrates', 'Easy'),
    prompt: 'The incorrect statement from the following with respect to carbohydrates is:',
    options: [
      'All monosaccharides are reducing sugars.',
      'The monosaccharide units obtained from hydrolysis of oligosaccharides are always the same.',
      'Starch and cellulose are typical examples of polysaccharides, which are very high molecular weight compounds of more than ten monosaccharide units.',
      'Open chain and cyclic structures co-exist at equilibrium in the case of $D-(+)$-glucose.',
    ],
    correctIndex: 1,
    explanation:
      'Hydrolysis of oligosaccharides can yield different monosaccharide units (for example, sucrose hydrolyses to glucose and fructose). Hence statement (B) is incorrect.',
  },
  {
    ...base(46, 'Structure of Atom', 'Ratio of Photon Energies for Two Wavelengths', 'Easy', 'numerical'),
    prompt:
      'Consider two radiations of wavelengths\n1. $\\lambda_1 = 2000\\text{ \\AA}$\n2. $\\lambda_2 = 6000\\text{ \\AA}$\n\nThe ratio of the energies of these two radiations $\\left(\\dfrac{E_1}{E_2}\\right)$ is ___ (Nearest integer).',
    numericalAnswer: '3',
    explanation:
      'Since $E = \\dfrac{hc}{\\lambda}$, $\\dfrac{E_1}{E_2} = \\dfrac{\\lambda_2}{\\lambda_1} = \\dfrac{6000}{2000} = 3$.',
  },
  {
    ...base(47, 'Thermodynamics', 'Enthalpy of Combustion of H2S from Standard Enthalpies of Formation', 'Easy', 'numerical'),
    prompt:
      'Consider the reaction\n$$2\\text{H}_2\\text{S}(g) + 3\\text{O}_2(g) \\to 2\\text{H}_2\\text{O}(l) + 2\\text{SO}_2(g)$$\nThe magnitude of enthalpy change for the reaction in $\\text{kJ mol}^{-1}$ is ___ (Nearest integer)\nGiven: $\\Delta_f H^\\ominus(\\text{H}_2\\text{S}) = -20.1\\text{ kJ mol}^{-1}$, $\\Delta_f H^\\ominus(\\text{H}_2\\text{O}) = -286.0\\text{ kJ mol}^{-1}$, $\\Delta_f H^\\ominus(\\text{SO}_2) = -297.0\\text{ kJ mol}^{-1}$',
    numericalAnswer: '1126',
    explanation:
      '$$\\Delta_r H^\\ominus = [2(-286.0) + 2(-297.0)] - [2(-20.1) + 0] = -1166.0 + 40.2 = -1125.8\\text{ kJ mol}^{-1}$$\nMagnitude rounded to nearest integer $= 1126$.',
  },
  {
    ...base(48, 'Equilibrium', 'Simultaneous Heterogeneous Equilibria of CaCO3 and Boudouard Reaction', 'Easy', 'numerical'),
    prompt:
      'Solid carbon, $\\text{CaO}$ and $\\text{CaCO}_3$ are mixed and allowed to attain equilibrium at $T\\text{ K}$.\n$$\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g) \\quad K_{P_1} = 0.08\\text{ atm}$$\n$$\\text{C}(s) + \\text{CO}_2(g) \\rightleftharpoons 2\\text{CO}(g) \\quad K_{P_2} = 2\\text{ atm}$$\nThe partial pressure of $\\text{CO}$ is ___ $\\times 10^{-1}\\text{ atm}$.',
    numericalAnswer: '4',
    explanation:
      'From the first equilibrium, $P_{\\text{CO}_2} = K_{P_1} = 0.08\\text{ atm}$.\nFrom the second equilibrium, $K_{P_2} = \\dfrac{P_{\\text{CO}}^2}{P_{\\text{CO}_2}} = 2 \\implies P_{\\text{CO}}^2 = 0.16 \\implies P_{\\text{CO}} = 0.4\\text{ atm} = 4 \\times 10^{-1}\\text{ atm}$.',
  },
  {
    ...base(49, 'Coordination Compounds', 'Counting Paramagnetic Complexes Using Crystal Field Theory', 'Moderate', 'numerical'),
    prompt:
      'Number of paramagnetic complexes among the following is ___.\n$[\\text{MnBr}_4]^{2-},\\ [\\text{NiCl}_4]^{2-},\\ [\\text{Ni(CN)}_4]^{2-},\\ [\\text{Ni(CO)}_4],\\ [\\text{CoF}_6]^{3-},\\ [\\text{Fe(CN)}_6]^{4-},\\ [\\text{Mn(CN)}_6]^{3-},\\ [\\text{Ti(CN)}_6]^{3-},\\ [\\text{Cu(H}_2\\text{O)}_6]^{2+},\\ [\\text{Co(C}_2\\text{O}_4)_3]^{3-}$',
    numericalAnswer: '6',
    explanation:
      'Paramagnetic complexes (unpaired electrons $> 0$):\n1. $[\\text{MnBr}_4]^{2-}$ ($d^5$, 5 unpaired)\n2. $[\\text{NiCl}_4]^{2-}$ ($d^8$ tetrahedral, 2 unpaired)\n3. $[\\text{CoF}_6]^{3-}$ ($d^6$ high-spin, 4 unpaired)\n4. $[\\text{Mn(CN)}_6]^{3-}$ ($d^4$ low-spin, 2 unpaired)\n5. $[\\text{Ti(CN)}_6]^{3-}$ ($d^1$, 1 unpaired)\n6. $[\\text{Cu(H}_2\\text{O)}_6]^{2+}$ ($d^9$, 1 unpaired)\nThe remaining $4$ ($[\\text{Ni(CN)}_4]^{2-},\\ [\\text{Ni(CO)}_4],\\ [\\text{Fe(CN)}_6]^{4-},\\ [\\text{Co(C}_2\\text{O}_4)_3]^{3-}$) are diamagnetic. Total paramagnetic $= 6$.',
  },
  {
    ...base(50, 'Aldehydes, Ketones and Carboxylic Acids', 'Pi Electron Count in Cross-Aldol Product of Benzaldehyde and Acetophenone', 'Moderate', 'numerical'),
    prompt:
      "'$x$' is the product which is obtained from benzene by reacting it with carbon monoxide and hydrogen chloride in the presence of cuprous chloride. '$y$' is the major product obtained from the benzene by reacting it with ethanoyl chloride in the presence of anhydrous $\\text{AlCl}_3$. Product $z$ (major) obtained by heating $x$ and $y$ in the presence of alkali is $z$. Total number of $\\pi$ (pi) electrons in $z$ is ___.",
    numericalAnswer: '16',
    explanation:
      '$x$ is benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$, via Gattermann-Koch formylation) and $y$ is acetophenone ($\\text{C}_6\\text{H}_5\\text{COCH}_3$, via Friedel-Crafts acylation).\nCrossed aldol condensation yields chalcone (benzalacetophenone): $\\text{C}_6\\text{H}_5-\\text{CH}=\\text{CH}-\\text{CO}-\\text{C}_6\\text{H}_5$.\nIt contains $2$ phenyl rings ($6\\ \\pi$ bonds) $+ 1\\ \\text{C}=\\text{C}$ ($1\\ \\pi$ bond) $+ 1\\ \\text{C}=\\text{O}$ ($1\\ \\pi$ bond) $= 8\\ \\pi$ bonds $= 16\\ \\pi$ electrons.',
  },
];
