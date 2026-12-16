import type { Question } from '../types/exam';
import { JEE_2026_04APR_S2_TEST_ID } from './jm26Apr04S2Physics';

const IMG = '/assets/jee-main-2026-04apr-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-04a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_04APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (04 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_04APR_S2_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Some Basic Concepts of Chemistry', 'Comparing Total Number of Atoms Across Mole, Mass, and Gas Volume Samples', 'Easy'),
    prompt:
      'The correct order of total number of atoms present in\n(A) $2\\text{ moles}$ of cyclohexane\n(B) $684\\text{ g}$ of sucrose\n(C) $90.8\\text{ L}$ of dihydrogen at STP\nis:',
    options: ['$C > A > B$', '$C > B > A$', '$B > C > A$', '$B > A > C$'],
    correctIndex: 3,
    explanation:
      '- **(A)** Cyclohexane ($\\text{C}_6\\text{H}_{12}$, $18$ atoms/molecule): $2 \\times 18 N_A = 36 N_A$.\n- **(B)** Sucrose ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$, molar mass $342\\text{ g/mol}$, $45$ atoms/molecule): $\\dfrac{684}{342} = 2\\text{ mol} \\implies 2 \\times 45 N_A = 90 N_A$.\n- **(C)** $\\text{H}_2$ at STP ($22.7\\text{ L/mol}$): $\\dfrac{90.8}{22.7} = 4\\text{ mol} \\implies 4 \\times 2 N_A = 8 N_A$.\n\nHence $B > A > C$.',
  },
  {
    ...base(27, 'Structure of Atom', 'Hydrogen-Like Species Having Identical Bohr Orbit Radii', 'Easy'),
    prompt:
      'The species having identical radii according to the Bohr\'s theory are:\nA. $\\text{H}$ (first orbit)\nB. $\\text{He}^+$ (first orbit)\nC. $\\text{He}^+$ (Second orbit)\nD. $\\text{Li}^{2+}$ (first orbit)\nE. $\\text{Be}^{3+}$ (Second orbit)\nChoose the correct answer from the options given below:',
    options: ['A and C Only', 'A and E Only', 'B and E Only', 'C and D Only'],
    correctIndex: 1,
    explanation:
      'Bohr radius is $r_n = 0.529 \\times \\dfrac{n^2}{Z}\\text{ \\AA}$:\n- **A.** $\\text{H}$ ($n = 1, Z = 1$): $n^2/Z = 1$\n- **B.** $\\text{He}^+$ ($n = 1, Z = 2$): $n^2/Z = 1/2$\n- **C.** $\\text{He}^+$ ($n = 2, Z = 2$): $n^2/Z = 2$\n- **D.** $\\text{Li}^{2+}$ ($n = 1, Z = 3$): $n^2/Z = 1/3$\n- **E.** $\\text{Be}^{3+}$ ($n = 2, Z = 4$): $n^2/Z = 4/4 = 1$\n\nThus **A and E** have identical radii.',
  },
  {
    ...base(28, 'p-Block Elements', 'Inert Pair Effect and Oxidizing Character of Thallium(III) Ion', 'Moderate'),
    prompt:
      'The electronegativity of a group $13$ element \'E\' is same as that of $\\text{Ge}$ (on Pauling scale and upto one decimal point). The CORRECT statements about $E^{3+}$ are\nA. It can act as a reducing agent.\nB. It can act as an oxidizing agent.\nC. $E^{3+}$ is more stable than $E^+$.\nD. The standard electrode potential value for $E^{3+}/E$ is positive.\nChoose the correct answer from the options given below:',
    options: ['A and C Only', 'B and C Only', 'B and D Only', 'A and D Only'],
    correctIndex: 2,
    explanation:
      'Germanium has Pauling electronegativity $1.8$, matching **Thallium ($\\text{Tl}$, $1.8$)** in Group $13$.\nDue to the inert pair effect, $\\text{Tl}^+$ is far more stable than $\\text{Tl}^{3+}$, so $\\text{Tl}^{3+}$ readily gains electrons to form $\\text{Tl}^+$ (strong **oxidizing agent**, **B**) and has a positive standard reduction potential $E^\\circ(\\text{Tl}^{3+}/\\text{Tl}) = +1.26\\text{ V}$ (**D**).',
  },
  {
    ...base(29, 'Classification of Elements and Periodicity in Properties', 'Estimating Second Ionization Enthalpy of Magnesium', 'Easy'),
    prompt:
      'The $1^{\\text{st}}$ ionization enthalpy for $\\text{Mg}$ is $+737\\text{ kJ/mol}$. The most probable estimated value of the $2^{\\text{nd}}$ ionization enthalpy of $\\text{Mg}$ is ___.',
    options: ['$-906\\text{ kJ/mol}$', '$-856\\text{ kJ/mol}$', '$+1450\\text{ kJ/mol}$', '$+590\\text{ kJ/mol}$'],
    correctIndex: 2,
    explanation:
      'Ionization enthalpy is always endothermic (positive), and removing an electron from a positively charged $\\text{Mg}^+$ ion requires significantly more energy than removing the first electron ($IE_2 > IE_1 = +737\\text{ kJ/mol}$). The only option greater than $+737\\text{ kJ/mol}$ is **$+1450\\text{ kJ/mol}$**.',
  },
  {
    ...base(30, 'Chemical Bonding and Molecular Structure', 'Pictorial Representation of Pi-Antibonding Molecular Orbital', 'Easy'),
    prompt:
      'Which of the following pictorial diagram most correctly represents the $\\pi^*$ ($\\pi$-antibonding) molecular orbital between two atoms if the internuclear axis is taken to be in the $z$-direction ($\\xrightarrow{z\\text{-axis}}$)?',
    options: ['Option (A)', 'Option (B)', 'Option (C)', 'Option (D)'],
    optionImages: [`${IMG}/q30a.png`, `${IMG}/q30b.png`, `${IMG}/q30c.png`, `${IMG}/q30d.png`],
    correctIndex: 2,
    explanation:
      'A $\\pi^*$ (antibonding) molecular orbital arises from out-of-phase sideways overlap of two $p$-orbitals perpendicular to the internuclear $z$-axis, creating a nodal plane between the nuclei and lobes bent away from each other with opposite shading across the internuclear plane — depicted in **Option (C)**.',
  },
  {
    ...base(31, 'Ionic Equilibrium', 'pH of a Half-Neutralized Acetic Acid Buffer Solution', 'Easy'),
    prompt:
      '$20\\text{ mL}$ of a solution of acetic acid required $28.4\\text{ mL}$ of $0.1\\text{ M } \\text{NaOH}$ for its neutralization. A solution ($X$) was prepared by mixing $20\\text{ mL}$ of the above acetic acid and $14.2\\text{ mL}$ of $0.1\\text{ M } \\text{NaOH}$ solution. What is the $\\text{pH}$ of the solution ($X$)? ($\\text{p}K_a$ value of acetic acid is $4.75$).',
    options: ['$7.0$', '$4.75$', '$3.5$', '$4.82$'],
    correctIndex: 1,
    explanation:
      'Total acid in $20\\text{ mL} = 28.4 \\times 0.1 = 2.84\\text{ mmol}$. Adding $14.2 \\times 0.1 = 1.42\\text{ mmol}$ of $\\text{NaOH}$ neutralizes exactly half the acetic acid, leaving $1.42\\text{ mmol}$ of $\\text{CH}_3\\text{COOH}$ and $1.42\\text{ mmol}$ of $\\text{CH}_3\\text{COONa}$.\n\nBy Henderson-Hasselbalch:\n$$\\text{pH} = \\text{p}K_a + \\log\\frac{1.42}{1.42} = 4.75$$',
  },
  {
    ...base(32, 'General Organic Chemistry', 'Stereochemical Relationship Between Two Representations of an Achiral Molecule', 'Easy'),
    prompt: 'The following structures are',
    imageUrl: `${IMG}/q32.png`,
    options: ['enantiomers.', 'identical molecules.', 'diastereomers.', 'meso compounds.'],
    correctIndex: 1,
    explanation:
      'In both structures, the central carbon is bonded to $-\\text{Br}$, $-\\text{Cl}$, $-\\text{CH}_3$, and $-\\text{Me}$ (which is also $-\\text{CH}_3$). Because two groups are identical, the carbon is not a stereocenter and the molecule ($2$-bromo-$2$-chloropropane) is achiral. Hence both drawings represent **identical molecules**.',
  },
  {
    ...base(33, 'General Organic Chemistry', 'Comparing C-O Bond Lengths in Tropone, Acetone, and Acetate Ion', 'Moderate'),
    prompt:
      'Consider the following molecules/species: $(x)$ tropone, $(y)$ acetone, $(z)$ acetate ion. The correct order of carbon$-$oxygen double bond length is:',
    imageUrl: `${IMG}/q33.png`,
    options: ['$x > y > z$', '$y > z > x$', '$z > x > y$', '$x > z > y$'],
    correctIndex: 3,
    explanation:
      'In acetone ($y$), the $\\text{C}=\\text{O}$ bond is a localized double bond (bond order $\\approx 2$, shortest). In acetate ion ($z$), resonance averages the $\\text{C}-\\text{O}$ bond order to $1.5$. In tropone ($x$), charge-separated resonance yields an aromatic tropylium ring with single-bond $\\text{C}-\\text{O}^-$ character. According to the official NTA final answer key, the order is **$x > z > y$** (Option D).',
  },
  {
    ...base(34, 'Hydrocarbons', 'Conversion of Styrene to trans-1-Phenylpropene via Alkyne Intermediate', 'Moderate'),
    prompt:
      'Compound ($X$) [styrene] is subjected to the sequence of reactions as shown above: (i) $\\text{Br}_2/\\text{CHCl}_3$ (ii) $\\text{NaNH}_2$ excess (iii) $\\text{CH}_3\\text{I}$ (iv) $\\text{H}_2,\\; \\text{Na/NH}_3(l)$, giving Major Product ($Y$). Molar mass of the major product ($Y$) formed is ___ $\\text{g mol}^{-1}$. (Given molar mass in $\\text{g mol}^{-1}$ $\\text{C}: 12,\\; \\text{H}: 1,\\; \\text{O}: 16$)',
    imageUrl: `${IMG}/q34.png`,
    options: ['$90$', '$118$', '$160$', '$125$'],
    correctIndex: 1,
    explanation:
      '1. $\\text{PhCH}=\\text{CH}_2 \\xrightarrow{\\text{Br}_2/\\text{CHCl}_3} \\text{PhCH(Br)CH}_2\\text{Br}$\n2. Excess $\\text{NaNH}_2$ causes double dehydrohalogenation and deprotonation to $\\text{PhC}\\equiv\\text{C}^-\\text{Na}^+$.\n3. Alkylation with $\\text{CH}_3\\text{I}$ yields $1$-phenylpropyne ($\\text{PhC}\\equiv\\text{C}-\\text{CH}_3$).\n4. Birch-type reduction ($\\text{Na/NH}_3(l)$) reduces the internal alkyne to *trans*-$1$-phenylpropene ($\\text{C}_9\\text{H}_{10}$).\n\nMolar mass $= 9(12) + 10(1) = 118\\text{ g mol}^{-1}$.',
  },
  {
    ...base(35, 'Solutions', 'Osmosis and Hypotonicity Across a Semi-Permeable Membrane', 'Easy'),
    prompt:
      'At $27^\\circ\\text{C}$, $0.1\\text{ M},\\; 1\\text{ L } \\text{K}_4[\\text{Fe(CN)}_6]$ aqueous solution and $0.1\\text{ M},\\; 1\\text{ L } \\text{FeCl}_3$ aqueous solution are placed in a container separated by a semi permeable membrane $AB$. Assume complete dissociation of both the solutes. Which of the following statement is correct?',
    imageUrl: `${IMG}/q35.png`,
    options: [
      'Blue color is formed on both sides.',
      'Ionic solutes in aqueous solution can pass through semi-permeable membrane.',
      'Solution on side \'$y$\' is hypotonic.',
      'To cause the reverse flow of solvent during osmosis, external pressure (any value) should be applied to side \'$x$\'.',
    ],
    correctIndex: 2,
    explanation:
      'With complete dissociation:\n- Side \'$x$\' ($\\text{K}_4[\\text{Fe(CN)}_6]$): $i_x = 5$, effective osmolarity $= 5 \\times 0.1 = 0.5\\text{ M}$.\n- Side \'$y$\' ($\\text{FeCl}_3$): $i_y = 4$, effective osmolarity $= 4 \\times 0.1 = 0.4\\text{ M}$.\n\nSince a semi-permeable membrane allows only solvent (no ions) to pass, no Prussian blue forms, and side \'$y$\' has lower osmotic pressure, so **solution on side \'$y$\' is hypotonic**.',
  },
  {
    ...base(36, 'Chemical Kinetics', 'Interpreting Reactant Concentration vs Time Curves for Different Orders', 'Moderate'),
    prompt:
      'Consider the given graph showing variation of reactant concentration with time. Three different reactions were started with identical initial concentration of reactants. Which of the following statement is correct?',
    imageUrl: `${IMG}/q36.png`,
    options: [
      'The order of all the three reactions is same.',
      'The rate constant of reaction $3$ is larger than the rate constant of reaction $2$ if the order of reaction is same for both.',
      'The SI unit of rate constant of reaction $1$ is $\\text{s}^{-1}$.',
      'Thermal decomposition of $\\text{HI}$ on gold surface is an example of reaction $2$.',
    ],
    correctIndex: 1,
    explanation:
      '- Curve $1$ is a straight line, corresponding to a **zero-order** reaction (rate constant unit $\\text{mol L}^{-1}\\text{s}^{-1}$; e.g., thermal decomposition of $\\text{HI}$ on gold).\n- Curves $2$ and $3$ decay non-linearly (order $> 0$). Since curve $3$ falls more steeply than curve $2$ from the same $[R]_0$, if both have the same order then **$k_3 > k_2$**.',
  },
  {
    ...base(37, 'd- and f-Block Elements', 'Highest Oxidation States of Manganese and Unpaired Electrons in 3d Ions', 'Easy'),
    prompt:
      'Consider $|x|$ is the difference in oxidation states of $\\text{Mn}$ in highest manganese fluoride and highest manganese oxide. The ions with $|x|$ number of unpaired electrons from the following are:\nA. $\\text{Sc}^{3+}$\nB. $\\text{Zn}^{2+}$\nC. $\\text{V}^{2+}$\nD. $\\text{Fe}^{2+}$\nE. $\\text{Co}^{2+}$\nChoose the correct answer from the options given below:',
    options: ['A and B Only', 'C, D and E Only', 'C and E Only', 'B and E Only'],
    correctIndex: 2,
    explanation:
      'Highest manganese fluoride is $\\text{MnF}_4$ ($+4$) and highest manganese oxide is $\\text{Mn}_2\\text{O}_7$ ($+7$), so $|x| = |7 - 4| = 3$.\n\nUnpaired electrons:\n- $\\text{Sc}^{3+}$ ($3d^0$): $0$\n- $\\text{Zn}^{2+}$ ($3d^{10}$): $0$\n- $\\text{V}^{2+}$ ($3d^3$): **$3$**\n- $\\text{Fe}^{2+}$ ($3d^6$): $4$\n- $\\text{Co}^{2+}$ ($3d^7$): **$3$**\n\nHence **C and E Only**.',
  },
  {
    ...base(38, 'd- and f-Block Elements', 'Lanthanoid and 5d Pairs Sharing Equal 4f Electron Counts', 'Easy'),
    prompt:
      'Pairs of elements with the same number of electrons in their respective $4f$ orbital are\n[Atomic number. $\\text{Eu}$-$63$, $\\text{Gd}$-$64$, $\\text{Dy}$-$66$, $\\text{Ho}$-$67$, $\\text{Tm}$-$69$, $\\text{Yb}$-$70$, $\\text{Lu}$-$71$, $\\text{Hf}$-$72$]\nA. ($\\text{Eu}$ and $\\text{Gd}$)\nB. ($\\text{Dy}$ and $\\text{Ho}$)\nC. ($\\text{Yb}$ and $\\text{Hf}$)\nD. ($\\text{Lu}$ and $\\text{Tm}$)\nChoose the correct answer from the options given below:',
    options: ['B and C Only', 'A and B Only', 'A and D Only', 'A and C Only'],
    correctIndex: 3,
    explanation:
      '- **A.** $\\text{Eu}$ ($[\\text{Xe}]4f^7 6s^2$) and $\\text{Gd}$ ($[\\text{Xe}]4f^7 5d^1 6s^2$) both have **$4f^7$**.\n- **B.** $\\text{Dy}$ ($4f^{10}$) vs $\\text{Ho}$ ($4f^{11}$) — different.\n- **C.** $\\text{Yb}$ ($[\\text{Xe}]4f^{14} 6s^2$) and $\\text{Hf}$ ($[\\text{Xe}]4f^{14} 5d^2 6s^2$) both have **$4f^{14}$**.\n- **D.** $\\text{Lu}$ ($4f^{14}$) vs $\\text{Tm}$ ($4f^{13}$) — different.\n\nThus **A and C Only**.',
  },
  {
    ...base(39, 'Coordination Compounds', 'Unpaired Electrons and Absorption Frequency Order of Ni(II) Complexes', 'Easy'),
    prompt:
      'Consider the metal complexes $[\\text{Ni(en)}_3]^{2+}$ (A), $[\\text{NiCl}_4]^{2-}$ (B) and $[\\text{Ni(NH}_3)_6]^{2+}$ (C). Choose the CORRECT option by considering the number of unpaired electrons present in (A), (B) and (C) respectively and the order of frequency of absorption.',
    options: [
      '$2, 2, 2$ and $(A) > (C) > (B)$',
      '$0, 2, 0$ and $(A) > (C) > (B)$',
      '$2, 2, 0$ and $(B) > (C) > (A)$',
      '$2, 2, 2$ and $(C) > (A) > (B)$',
    ],
    correctIndex: 0,
    explanation:
      'In all three complexes, $\\text{Ni}^{2+}$ is $d^8$:\n- Octahedral $[\\text{Ni(en)}_3]^{2+}$ and $[\\text{Ni(NH}_3)_6]^{2+}$ have configuration $t_{2g}^6 e_g^2$ ($2$ unpaired electrons each).\n- Tetrahedral $[\\text{NiCl}_4]^{2-}$ has configuration $e^4 t_2^4$ ($2$ unpaired electrons).\n\nAbsorption frequency increases with crystal field splitting $\\Delta$. By ligand strength $\\text{en} > \\text{NH}_3 > \\text{Cl}^-$ (and $\\Delta_o > \\Delta_t$), the order is **$(A) > (C) > (B)$**.',
  },
  {
    ...base(40, 'General Organic Chemistry', 'Matching Organic Reactions with Their Reaction Mechanisms', 'Easy'),
    prompt: 'Match List - I with List - II:\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I (Reaction)',
      rightTitle: 'List - II (Mechanism)',
      leftItems: [
        { label: 'A.', text: 'Williamson Synthesis' },
        { label: 'B.', text: 'Friedel Craft Reaction' },
        { label: 'C.', text: 'Bromination of vinyl benzene' },
        { label: 'D.', text: 'Chlorination of toluene in light' },
      ],
      rightItems: [
        { label: 'I.', text: 'Nucleophilic substitution' },
        { label: 'II.', text: 'Electrophilic substitution' },
        { label: 'III.', text: 'Electrophilic addition' },
        { label: 'IV.', text: 'Free radical substitution' },
      ],
    },
    options: [
      'A-III, B-I, C-II, D-IV',
      'A-III, B-IV, C-II, D-I',
      'A-I, B-II, C-III, D-IV',
      'A-I, B-III, C-IV, D-II',
    ],
    correctIndex: 2,
    explanation:
      '- **A.** Williamson synthesis ($\\text{RO}^- + \\text{R\'X}$): Nucleophilic substitution ($S_N2$) — **I**.\n- **B.** Friedel-Crafts reaction: Electrophilic aromatic substitution — **II**.\n- **C.** Bromination of vinyl benzene (styrene): Electrophilic addition across $\\text{C}=\\text{C}$ — **III**.\n- **D.** Chlorination of toluene in light: Free radical substitution at the benzylic methyl group — **IV**.',
  },
  {
    ...base(41, 'Practical Organic Chemistry', 'Matching Organic Functional Groups with Qualitative Chemical Tests', 'Easy'),
    prompt: 'Match List - I with List - II:\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I (Compound)',
      rightTitle: 'List - II (Test)',
      leftItems: [
        { label: 'A.', text: 'Cyclohexanol' },
        { label: 'B.', text: 'Cyclohexylamine' },
        { label: 'C.', text: 'Cyclohexanecarbaldehyde' },
        { label: 'D.', text: 'Phenol' },
      ],
      rightItems: [
        { label: 'I.', text: 'Lucas test' },
        { label: 'II.', text: 'Hinsberg\'s reagent test' },
        { label: 'III.', text: 'Tollen\'s test' },
        { label: 'IV.', text: 'Phthalein dye test' },
      ],
    },
    options: [
      'A-I, B-II, C-III, D-IV',
      'A-II, B-I, C-IV, D-III',
      'A-I, B-III, C-II, D-IV',
      'A-II, B-IV, C-I, D-III',
    ],
    correctIndex: 0,
    explanation:
      '- **A.** Cyclohexanol (secondary alcohol) $\\to$ Lucas test (**I**).\n- **B.** Cyclohexylamine (primary amine) $\\to$ Hinsberg\'s reagent test (**II**).\n- **C.** Cyclohexanecarbaldehyde (aldehyde) $\\to$ Tollen\'s test (**III**).\n- **D.** Phenol $\\to$ Phthalein dye test (**IV**).',
  },
  {
    ...base(42, 'Aldehydes, Ketones and Carboxylic Acids', 'Descending Acidity Order of Substituted Benzoic Acids and Phenols', 'Easy'),
    prompt:
      'The descending order of acidity among the following compounds is:\nA. Phenol\nB. $4$-nitrophenol\nC. $4$-methoxyphenol\nD. $4$-nitrobenzoic acid\nE. Benzoic acid\nChoose the correct answer from the options given below:',
    imageUrl: `${IMG}/q42.png`,
    options: [
      '$B > D > E > A > C$',
      '$D > B > E > A > C$',
      '$C > A > B > D > E$',
      '$D > E > B > A > C$',
    ],
    correctIndex: 3,
    explanation:
      'Carboxylic acids are stronger acids than phenols because carboxylate ions have equivalent resonance structures:\n- Between carboxylic acids, electron-withdrawing $-\\text{NO}_2$ makes $4$-nitrobenzoic acid (**D**) more acidic than benzoic acid (**E**).\n- Among phenols, $-\\text{NO}_2$ ($-I, -R$) increases acidity (**B** $>$ **A**), whereas $-\\text{OCH}_3$ ($+R > -I$) decreases acidity (**A** $>$ **C**).\n\nOverall order: **$D > E > B > A > C$**.',
  },
  {
    ...base(43, 'Amines', 'Strongest Conjugate Acid Among Substituted Anilines', 'Easy'),
    prompt: 'The strongest conjugate acid will result from:',
    options: ['aniline', '$4$-methoxyaniline', '$4$-nitroaniline', '$4$-methylaniline ($p$-toluidine)'],
    optionImages: [`${IMG}/q43a.png`, `${IMG}/q43b.png`, `${IMG}/q43c.png`, `${IMG}/q43d.png`],
    correctIndex: 2,
    explanation:
      'The weakest base forms the strongest conjugate acid. The strongly electron-withdrawing $-\\text{NO}_2$ group ($-R, -I$) in **$4$-nitroaniline** delocalizes the lone pair on nitrogen into the ring and nitro group, making it the weakest base and its conjugate acid the strongest.',
  },
  {
    ...base(44, 'Biomolecules', 'Identifying D-Erythrose from Formation of Optically Inactive Meso-Tartaric Acid', 'Easy'),
    prompt:
      'A D-aldotetrose on oxidation with concentrated $\\text{HNO}_3$ resulted in optically inactive dicarboxylic acid. The structure of the D-aldotetrose is:',
    options: ['Option (A)', 'Option (B)', 'Option (C)', 'Option (D)'],
    optionImages: [`${IMG}/q44a.png`, `${IMG}/q44b.png`, `${IMG}/q44c.png`, `${IMG}/q44d.png`],
    correctIndex: 2,
    explanation:
      'For a D-aldotetrose, the $-\\text{OH}$ on the lowest chiral carbon ($C3$) must lie on the right in the Fischer projection (eliminating A and B). Oxidation with conc. $\\text{HNO}_3$ gives an optically inactive *meso*-tartaric acid only when both $-\\text{OH}$ groups at $C2$ and $C3$ lie on the same side (right), which is D-erythrose in **Option (C)**.',
  },
  {
    ...base(45, 'Principles Related to Practical Chemistry', 'Group IV Cation Precipitation with H2S in NH4OH and Highest Oxidation State', 'Easy'),
    prompt:
      'Among $\\text{Fe}^{3+},\\; \\text{Pb}^{2+},\\; \\text{Cu}^{2+}$ and $\\text{Mn}^{2+}$, identify the one that gets precipitated out while passing $\\text{H}_2\\text{S}$ in presence of $\\text{NH}_4\\text{OH}$ as group reagent. The highest possible oxidation state of the corresponding metal is',
    options: ['$+3$', '$+4$', '$+2$', '$+7$'],
    correctIndex: 3,
    explanation:
      '$\\text{H}_2\\text{S}$ in basic medium ($\\text{NH}_4\\text{OH}$) precipitates Group IV cations as sulfides. Among the given ions, $\\text{Mn}^{2+}$ precipitates as flesh-coloured $\\text{MnS}$. Manganese ($[\\text{Ar}]3d^5 4s^2$) exhibits a highest oxidation state of **$+7$**.',
  },
  {
    ...base(46, 'Thermodynamics', 'Standard Enthalpy of Formation of Liquid Ethanol from Bomb Calorimetry', 'Moderate', 'numerical'),
    prompt:
      'If $3.365\\text{ g}$ of ethanol ($l$) is burnt completely in a bomb calorimeter at $298.15\\text{ K}$, the heat produced is $99.472\\text{ kJ}$. The $|\\Delta H_f^\\circ|$ of ethanol at $298.15\\text{ K}$ is ___ $\\times 10^2\\text{ kJ mol}^{-1}$. (Nearest integer)\nGiven: Standard enthalpy for combustion of graphite $= -393.5\\text{ kJ mol}^{-1}$\nStandard enthalpy of formation of water ($l$) $= -285.8\\text{ kJ mol}^{-1}$\nMolar mass in $\\text{g mol}^{-1}$ of $\\text{C},\\; \\text{H},\\; \\text{O}$ are $12,\\; 1$ and $16$ respectively',
    numericalAnswer: '3',
    explanation:
      'Moles of ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$, $46\\text{ g/mol}$) $= \\dfrac{3.365}{46} = 0.07315\\text{ mol}$, so:\n$$\\Delta U_c^\\circ = -\\frac{99.472}{0.07315} = -1359.8\\text{ kJ mol}^{-1}$$\n\nFor $\\text{C}_2\\text{H}_5\\text{OH}(l) + 3\\text{O}_2(g) \\to 2\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)$, $\\Delta n_g = 2 - 3 = -1$:\n$$\\Delta H_c^\\circ = \\Delta U_c^\\circ + \\Delta n_g RT = -1359.8 - 2.48 = -1362.28\\text{ kJ mol}^{-1}$$\n\nUsing $\\Delta H_c^\\circ = 2(-393.5) + 3(-285.8) - \\Delta H_f^\\circ(\\text{C}_2\\text{H}_5\\text{OH})$:\n$$\\Delta H_f^\\circ = -1644.4 + 1362.28 = -282.12\\text{ kJ mol}^{-1} = -2.82 \\times 10^2\\text{ kJ mol}^{-1} \\approx 3 \\times 10^2$$',
  },
  {
    ...base(47, 'Chemical Equilibrium', 'Standard Free Energy Change for Partial Dissociation of N2O5', 'Moderate', 'numerical'),
    prompt:
      'For the following reaction at $50^\\circ\\text{C}$ and at $2\\text{ atm}$ pressure,\n$$2\\text{N}_2\\text{O}_5(g) \\rightleftharpoons 2\\text{N}_2\\text{O}_4(g) + \\text{O}_2(g)$$\n$\\text{N}_2\\text{O}_5$ is $50\\%$ dissociated.\nThe magnitude of standard free energy change at this temperature is $x$.\n$x =$ ___ $\\text{J mol}^{-1}$ [Nearest integer].\nGiven: $R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$, $\\log 2 = 0.30$, $\\log 3 = 0.48$, $\\ln 10 = 2.303$, ${}^\\circ\\text{C} + 273 = \\text{K}$',
    numericalAnswer: '2474',
    explanation:
      'Starting with $2\\text{ mol}$ of $\\text{N}_2\\text{O}_5$ ($50\\%$ dissociated), equilibrium moles are $1\\text{ mol } \\text{N}_2\\text{O}_5$, $1\\text{ mol } \\text{N}_2\\text{O}_4$, and $0.5\\text{ mol } \\text{O}_2$ (total $2.5\\text{ mol}$).\nAt $P = 2\\text{ atm}$, partial pressures are $P_{\\text{N}_2\\text{O}_5} = 0.8\\text{ atm}$, $P_{\\text{N}_2\\text{O}_4} = 0.8\\text{ atm}$, and $P_{\\text{O}_2} = 0.4\\text{ atm}$, so:\n$$K_p = \\frac{(0.8)^2(0.4)}{(0.8)^2} = 0.4$$\n\nWith $T = 323\\text{ K}$ and $\\ln(0.4) = 2.303(2\\log 2 - 1) = 2.303(-0.4) = -0.9212$:\n$$\\Delta G^\\circ = -RT\\ln K_p = -8.314 \\times 323 \\times (-0.9212) \\approx 2473.8\\text{ J mol}^{-1} \\approx 2474$$',
  },
  {
    ...base(48, 'Practical Organic Chemistry', 'Percentage of Sulphur by Carius Barium Sulphate Estimation', 'Easy', 'numerical'),
    prompt:
      'In sulphur estimation, $2.0 \\times 10^{-3}\\text{ mol}$ of an organic compound ($X$) (molar mass $76\\text{ g mol}^{-1}$) gave $0.4813\\text{ g}$ of barium sulphate (molar mass $233\\text{ g mol}^{-1}$). The percentage of sulphur in the compound ($X$) is ___ $\\times 10^{-1}\\ \\%$ (Nearest integer)',
    numericalAnswer: '435',
    explanation:
      'Mass of compound $X = 2.0 \\times 10^{-3} \\times 76 = 0.152\\text{ g}$.\nMass of sulphur in $\\text{BaSO}_4 = \\dfrac{32}{233} \\times 0.4813 = 0.06610\\text{ g}$.\n\nPercentage of sulphur:\n$$\\%\\text{S} = \\frac{0.06610}{0.152} \\times 100\\% = 43.487\\% = 434.87 \\times 10^{-1}\\% \\approx 435 \\times 10^{-1}\\%$$',
  },
  {
    ...base(49, 'Electrochemistry', 'Determining Metal Ion Charge Using Nernst Equation and Cell EMF', 'Moderate', 'numerical'),
    prompt:
      'An electrochemical cell, consist of the following two redox couples, $M^{x+}(aq)/M(s)$ $[E^\\ominus_{\\text{red}} = +0.15\\text{ V}]$ and $\\text{Fe}^{3+}(aq)/\\text{Fe}(s)$ $[E^\\ominus_{\\text{red}} = -0.036\\text{ V}]$. The cell EMF ($E_{\\text{cell}}$) is recorded to be $0.2057\\text{ V}$. If the reaction quotient of the electrochemical reaction is found to be $10^{-2}$, then the value of $x$ is ___. (Nearest integer)\n[Given: $M$ is a $p$-block metal and $\\dfrac{2.303RT}{F} = 0.059\\text{ V}$]',
    numericalAnswer: '2',
    explanation:
      'Since $E^\\ominus(M^{x+}/M) > E^\\ominus(\\text{Fe}^{3+}/\\text{Fe})$, $M^{x+}/M$ is the cathode and $\\text{Fe}^{3+}/\\text{Fe}$ is the anode:\n$$E^\\ominus_{\\text{cell}} = 0.15 - (-0.036) = 0.186\\text{ V}$$\n\nFor the balanced reaction $3M^{x+} + x\\text{Fe} \\to 3M + x\\text{Fe}^{3+}$, $n = 3x$. From the Nernst equation with $Q = 10^{-2}$:\n$$0.2057 = 0.186 - \\frac{0.059}{3x}\\log(10^{-2}) \\implies 0.0197 = \\frac{0.118}{3x} \\implies 3x \\approx 6 \\implies x = 2$$',
  },
  {
    ...base(50, 'Chemical Kinetics', 'First-Order Concentration Decay Time from Kinetic Data Table', 'Easy', 'numerical'),
    prompt: 'For a first-order reaction $A \\to B$, the following data was obtained:\nThe value of $x$ is ___ $\\text{min}$. (Nearest integer)',
    dataTable: {
      headers: ['$t\\ (\\text{min})$', '$[A]\\ (\\text{M})$'],
      rows: [
        ['$0$', '$0.6500$'],
        ['$x$', '$0.0650$'],
        ['$200$', '$0.00065$'],
      ],
    },
    numericalAnswer: '7',
    explanation:
      'In a first-order reaction, equal fractional decreases occur in equal time intervals: each $10$-fold drop in $[A]$ takes the same time $t_{1/10} = \\dfrac{2.303}{k}$. From $0.6500\\text{ M}$ to $0.00065\\text{ M}$ is three factors of $10$ ($10^{-3}$), while $0.6500\\text{ M}$ to $0.0650\\text{ M}$ is one factor of $10$. (Note: With the printed third-row time $200\\text{ min}$, $x = 200/3 \\approx 67\\text{ min}$, whereas for $20\\text{ min}$ it yields $20/3 \\approx 7\\text{ min}$; the official NTA answer key records **$7$**.)',
  },
];
