import type { Question } from '../types/exam';
import { JEE_2026_05APR_S1_TEST_ID } from './jm26Apr05S1Physics';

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
  subject: 'Chemistry',
  section: 'Chemistry',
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

export const JM26_05APR_S1_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Some Basic Concepts of Chemistry', 'Thermal Decomposition of Silver Carbonate', 'Easy'),
    prompt:
      'How many grams of residue is obtained by heating $2.76\\text{ g}$ of silver carbonate? (Given: Molar mass of $\\mathrm{C}$, $\\mathrm{O}$ and $\\mathrm{Ag}$ are $12$, $16$ and $108\\text{ g mol}^{-1}$ respectively.)',
    options: ['$1.08\\text{ g}$', '$2.16\\text{ g}$', '$3.24\\text{ g}$', '$4.32\\text{ g}$'],
    correctIndex: 1,
    explanation:
      'Molar mass of $\\mathrm{Ag_2CO_3} = 2(108) + 12 + 3(16) = 276\\text{ g mol}^{-1}$, so moles of $\\mathrm{Ag_2CO_3} = \\dfrac{2.76}{276} = 0.01\\text{ mol}$.\n\nOn heating:\n$$\\mathrm{Ag_2CO_3(s) \\xrightarrow{\\Delta} 2Ag(s) + CO_2(g) + \\frac{1}{2}O_2(g)}$$\n\nSilver metal is the solid residue: $0.02\\text{ mol} \\times 108\\text{ g mol}^{-1} = 2.16\\text{ g}$.',
  },
  {
    ...base(27, 'Structure of Atom', 'Atomic Orbitals, Uncertainty Principle and Electronic Configuration of Cr', 'Easy'),
    prompt:
      'Identify the correct statements from the following:\nA. Heisenberg uncertainty principle is applicable to electrons.\nB. The size of $2p_z$ orbital is less than the size of $3p_x$ orbital.\nC. The energy of $2s$ orbital of $\\mathrm{H}$ atom is equal to the energy of $2s$ orbital of $\\mathrm{Li}$.\nD. The electronic configuration of $\\mathrm{Cr}$ is $[\\mathrm{Ar}]3d^5 4s^1$.\n\nChoose the correct answer from the options given below:',
    options: ['A, B and C Only', 'A, B and D Only', 'B, C and D Only', 'A, C and D Only'],
    correctIndex: 1,
    explanation:
      '- **A** is correct: Heisenberg\'s uncertainty principle applies significantly to microscopic particles such as electrons.\n- **B** is correct: orbital size increases with principal quantum number $n$, so $2p_z < 3p_x$.\n- **C** is incorrect: higher nuclear charge in $\\mathrm{Li}$ ($Z = 3$) lowers its $2s$ orbital energy compared to $\\mathrm{H}$ ($Z = 1$).\n- **D** is correct: $\\mathrm{Cr}$ ($Z = 24$) has configuration $[\\mathrm{Ar}]3d^5 4s^1$ due to extra stability of the half-filled $3d$ subshell.\n\nThus A, B and D only are correct.',
  },
  {
    ...base(28, 'Structure of Atom', 'Increasing Energy Order of Multi-Electron Orbitals by (n + l) Rule', 'Easy'),
    prompt:
      'Arrange the following atomic orbitals of multi electron atoms in order of increasing energy.\nA. $n = 3,\\ l = 2,\\ m = +1$\nB. $n = 4,\\ l = 0,\\ m = 0$\nC. $n = 6,\\ l = 1,\\ m = 0$\nD. $n = 5,\\ l = 1,\\ m = +1$\nE. $n = 2,\\ l = 1,\\ m = +1$\n\nChoose the correct answer from the options given below:',
    options: [
      '$C < D < B < A < E$',
      '$B < A < E < C < D$',
      '$E < C < D < B < A$',
      '$E < B < A < D < C$',
    ],
    correctIndex: 3,
    explanation:
      'By the $(n + l)$ rule:\n- E: $2 + 1 = 3$\n- B: $4 + 0 = 4$\n- A: $3 + 2 = 5$\n- D: $5 + 1 = 6$\n- C: $6 + 1 = 7$\n\nTherefore, the increasing order of energy is $E < B < A < D < C$.',
  },
  {
    ...base(29, 'Redox Reactions', 'Electronegativity Order and Oxidation States of Oxygen in OF2 and Na2O', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** The correct order of electronegativity of fluorine, oxygen and nitrogen is $F > O > N$.\n**Statement II:** The oxidation state of oxygen in $\\mathrm{OF_2}$ is $+2$ and in $\\mathrm{Na_2O}$ is $-2$.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      'Electronegativity increases across period 2, so $F > O > N$ (Statement I is true).\nIn $\\mathrm{OF_2}$, fluorine is always $-1$, so oxygen is $+2$. In $\\mathrm{Na_2O}$, sodium is $+1$, so oxygen is $-2$ (Statement II is true). Hence both statements are true.',
  },
  {
    ...base(30, 'Equilibrium', 'pH Ordering of Strong Acid–Strong Base Neutralisation Mixtures', 'Easy'),
    prompt:
      'Arrange the following resultant mixtures in increasing order of their $\\text{pH}$ values:\nA. $10\\text{ mL}\\ 0.2\\text{ M}\\ \\mathrm{Ca(OH)_2} + 25\\text{ mL}\\ 0.1\\text{ M}\\ \\mathrm{HCl}$\nB. $10\\text{ mL}\\ 0.01\\text{ M}\\ \\mathrm{H_2SO_4} + 10\\text{ mL}\\ 0.01\\text{ M}\\ \\mathrm{Ca(OH)_2}$\nC. $10\\text{ mL}\\ 0.1\\text{ M}\\ \\mathrm{H_2SO_4} + 10\\text{ mL}\\ 0.1\\text{ M}\\ \\mathrm{KOH}$\n\nChoose the correct answer from the options given below:',
    options: ['$B < C < A$', '$C < A < B$', '$C < B < A$', '$A < C < B$'],
    correctIndex: 2,
    explanation:
      'Compare millimoles of $\\mathrm{H^+}$ and $\\mathrm{OH^-}$:\n- **Mixture A:** $\\mathrm{OH^-} = 10 \\times 0.2 \\times 2 = 4\\text{ mmol}$, $\\mathrm{H^+} = 25 \\times 0.1 = 2.5\\text{ mmol} \\implies$ excess $\\mathrm{OH^-}$ ($\\text{pH} > 7$).\n- **Mixture B:** $\\mathrm{H^+} = 10 \\times 0.01 \\times 2 = 0.2\\text{ mmol}$, $\\mathrm{OH^-} = 10 \\times 0.01 \\times 2 = 0.2\\text{ mmol} \\implies$ neutral ($\\text{pH} = 7$).\n- **Mixture C:** $\\mathrm{H^+} = 10 \\times 0.1 \\times 2 = 2\\text{ mmol}$, $\\mathrm{OH^-} = 10 \\times 0.1 = 1\\text{ mmol} \\implies$ excess $\\mathrm{H^+}$ ($\\text{pH} < 7$).\n\nHence the increasing order of $\\text{pH}$ is $C < B < A$.',
  },
  {
    ...base(31, 'Equilibrium', 'Ratio of Anion Concentration to Solubility Product for M3A2 Salt', 'Moderate'),
    prompt:
      '$\\mathrm{M_3A_2}$ is a sparingly soluble salt of molar mass $y\\text{ g mol}^{-1}$ and solubility $x\\text{ g L}^{-1}$. The ratio of the molar concentration of the anion ($\\mathrm{A^{3-}}$) to the solubility product of the salt is',
    options: [
      '$\\dfrac{1}{54} \\cdot \\dfrac{y^4}{x^4}$',
      '$\\dfrac{y^5}{108 x^4}$',
      '$108 \\cdot \\dfrac{x^5}{y^5}$',
      '$\\dfrac{1}{108} \\cdot \\dfrac{y^4}{x^4}$',
    ],
    correctIndex: 0,
    explanation:
      'Molar solubility is $S = \\dfrac{x}{y}\\text{ mol L}^{-1}$. For $\\mathrm{M_3A_2 \\rightleftharpoons 3M^{2+} + 2A^{3-}}$:\n$$[\\mathrm{A^{3-}}] = 2S, \\qquad K_{sp} = (3S)^3 (2S)^2 = 108 S^5$$\n\nTherefore:\n$$\\frac{[\\mathrm{A^{3-}}]}{K_{sp}} = \\frac{2S}{108 S^5} = \\frac{1}{54 S^4} = \\frac{1}{54} \\cdot \\frac{y^4}{x^4}$$',
  },
  {
    ...base(32, 'Practical Chemistry', 'Primary Standards in Volumetric Analysis and Nature of Phenolphthalein', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** Sodium dichromate and potassium dichromate are classified as primary standards in titrimetric analysis.\n**Statement II:** Phenolphthalein is a weak base, therefore it dissociates in acidic medium.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 1,
    explanation:
      '**Statement I is false:** $\\mathrm{K_2Cr_2O_7}$ is a primary standard, whereas $\\mathrm{Na_2Cr_2O_7}$ is deliquescent/hygroscopic and cannot be used as a primary standard.\n**Statement II is false:** Phenolphthalein is a weak organic acid (not a weak base) that remains unionised (colourless) in acidic medium and ionises in basic medium (pink).\n\nHence both statements are false.',
  },
  {
    ...base(33, 'Organic Chemistry: Basic Principles', 'Stability of Alkyl, Allyl and Benzyl Carbanions', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** On the basis of inductive effect, the order of stability of alkyl carbanions is $\\mathrm{CH_3^-} > \\mathrm{CH_3\\text{-}CH_2^-} > (\\mathrm{CH_3})_2\\mathrm{CH^-} > (\\mathrm{CH_3})_3\\mathrm{C^-}$.\n**Statement II:** Allyl and benzyl carbanions are more stabilised by inductive effect and not by resonance effect.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correctIndex: 2,
    explanation:
      '**Statement I is correct:** Electron-donating ($+I$) alkyl groups intensify negative charge on carbon and destabilise carbanions, so stability follows $\\mathrm{CH_3^-} > 1^\\circ > 2^\\circ > 3^\\circ$.\n**Statement II is incorrect:** Allyl and benzyl carbanions are strongly stabilised by resonance delocalisation of the negative charge, not merely by inductive effect.',
  },
  {
    ...base(34, 'Hydrocarbons', 'Carbocation Rearrangement and Polyalkylation in Friedel-Crafts Alkylation', 'Easy'),
    prompt:
      'For the following Friedel-Craft\'s alkylation reaction, which of the statements are correct?\n\nA. Major product is $n$-propyl benzene.\nB. Iso-propyl carbocation intermediate is also generated.\nC. Multiple substitution is inevitable.\nD. Introducing electron-donating substituent on benzene will not produce any alkyl benzene.\n\nChoose the correct answer from the options given below:',
    imageUrl: `${IMG}/q34.png`,
    options: ['A and D only', 'B and C only', 'A and C only', 'B and D only'],
    correctIndex: 1,
    explanation:
      '1-Chloropropane with anhydrous $\\mathrm{AlCl_3}$ generates an $n$-propyl carbocation that rearranges via a 1,2-hydride shift to the more stable isopropyl carbocation (**B is correct**), giving cumene (isopropylbenzene) as major product (**A is incorrect**). Because the alkyl group activates the benzene ring, polyalkylation occurs inevitably (**C is correct**). Electron-donating substituents generally activate the ring toward Friedel-Crafts alkylation (**D is incorrect**). Hence B and C only.',
  },
  {
    ...base(35, 'Aldehydes, Ketones and Carboxylic Acids', 'Ozonolysis Followed by Intramolecular Aldol Condensation and Haloform Reaction', 'Moderate'),
    prompt:
      '"P" is a hydrocarbon of molecular formula $\\mathrm{C_8H_{14}}$. On ozonolysis, "P" forms "Q". "Q" on treatment with alkali under reflux condition produces "R", which on treatment with $\\mathrm{I_2/NaOH}$ gives a yellow precipitate. Acidification of the solution gives "S". The structure of "S" is given below. The correct structure of "P" is',
    imageUrl: `${IMG}/q35.png`,
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    optionImages: [`${IMG}/q35a.png`, `${IMG}/q35b.png`, `${IMG}/q35c.png`, `${IMG}/q35d.png`],
    correctIndex: 3,
    explanation:
      'Working backward from "S" (2-methylcyclopent-1-ene-1-carboxylic acid):\n1. Since "R" gives a yellow iodoform precipitate ($\\mathrm{CHI_3}$) with $\\mathrm{I_2/NaOH}$ and yields "S" on acidification, "R" is 1-acetyl-2-methylcyclopentene.\n2. Retro-aldol cleavage of the conjugated double bond in "R" gives the diketone "Q", octane-2,7-dione ($\\mathrm{CH_3CO(CH_2)_4COCH_3}$).\n3. Retro-ozonolysis joins the two carbonyl carbons of "Q" into a $\\mathrm{C=C}$ double bond, yielding **1,2-dimethylcyclohexene** (Option D) as hydrocarbon "P".',
  },
  {
    ...base(36, 'Solutions', 'Mole Fraction of Water in Aqueous Urea Solution', 'Easy'),
    prompt:
      'What is the mole fraction of water in $10\\%$ by weight ($\\text{w/w}$) of aqueous urea solution? [Given: Molar mass of $\\mathrm{H}$, $\\mathrm{O}$, $\\mathrm{C}$ and $\\mathrm{N}$ are $1$, $16$, $12$ and $14\\text{ g mol}^{-1}$ respectively.]',
    options: ['$0.825$', '$0.032$', '$0.867$', '$0.967$'],
    correctIndex: 3,
    explanation:
      'In $100\\text{ g}$ of solution: mass of urea ($\\mathrm{NH_2CONH_2}$, $M = 60\\text{ g mol}^{-1}$) $= 10\\text{ g} \\implies n_{\\text{urea}} = \\dfrac{10}{60} = \\dfrac{1}{6}\\text{ mol}$, and mass of water $= 90\\text{ g} \\implies n_{\\text{water}} = \\dfrac{90}{18} = 5\\text{ mol}$.\n\nMole fraction of water:\n$$x_{\\text{water}} = \\frac{5}{5 + 1/6} = \\frac{30}{31} \\approx 0.967$$',
  },
  {
    ...base(37, 'Chemical Kinetics', 'First-Order Gas-Phase Rate Constant in Terms of Total Pressure', 'Easy'),
    prompt:
      'First order gas phase reaction $A \\to B + C$, where $p_i =$ initial pressure of gas $A$ and $p_t =$ total pressure of the reaction mixture at time $t$. Expression of rate constant ($k$) is',
    options: [
      '$\\dfrac{1}{t}\\ln\\dfrac{p_i}{2p_i - p_t}$',
      '$\\dfrac{1}{t}\\ln\\dfrac{2p_i}{p_i - p_t}$',
      '$\\dfrac{1}{t}\\ln\\dfrac{p_i}{3p_i - 2p_t}$',
      '$\\dfrac{1}{t}\\ln\\dfrac{3p_i}{4p_i - p_t}$',
    ],
    correctIndex: 0,
    explanation:
      'Let the pressure decrease of $A$ at time $t$ be $x$. Then $p_A = p_i - x$, $p_B = x$, $p_C = x$, so total pressure is $p_t = p_i + x \\implies x = p_t - p_i$.\n\nHence $p_A = p_i - (p_t - p_i) = 2p_i - p_t$, and:\n$$k = \\frac{1}{t}\\ln\\frac{p_i}{p_A} = \\frac{1}{t}\\ln\\frac{p_i}{2p_i - p_t}$$',
  },
  {
    ...base(38, 'p-Block Elements', 'Anomalous Properties and Disproportionation of Nitrogen', 'Easy'),
    prompt:
      'Correct statements from the following are:\nA. Nitrogen in oxidation states from $+1$ to $+4$ disproportionates in acid medium.\nB. Nitrogen has the ability to form $d\\pi - p\\pi$ multiple bonds with itself and other elements with small size and high electronegativity.\nC. $\\mathrm{N-N}$ single bond is stronger than $\\mathrm{P-P}$ single bond.\nD. Nitrogen has highest density in its group due to small size.\nE. The maximum covalency of nitrogen is four since it has only four valence orbitals for bonding.\n\nChoose the correct answer from the options given below:',
    options: ['B, C and D Only', 'C, D and E Only', 'A, C and E Only', 'A and E Only'],
    correctIndex: 3,
    explanation:
      '- **A** is correct: nitrogen in intermediate oxidation states ($+1$ to $+4$) disproportionates in acidic solution (e.g., $3\\mathrm{HNO_2 \\to HNO_3 + 2NO + H_2O}$).\n- **B** is incorrect: nitrogen lacks $d$-orbitals and forms $p\\pi - p\\pi$ (not $d\\pi - p\\pi$) multiple bonds.\n- **C** is incorrect: $\\mathrm{N-N}$ single bond is weaker than $\\mathrm{P-P}$ due to strong lone-pair repulsion over the short bond length.\n- **D** is incorrect: density increases down Group 15, so nitrogen has the lowest density.\n- **E** is correct: nitrogen has only four valence orbitals ($2s, 2p_x, 2p_y, 2p_z$), limiting maximum covalency to $4$.\n\nHence A and E only.',
  },
  {
    ...base(39, 'd- and f-Block Elements', 'Characteristics of Interstitial Compounds of Transition Metals', 'Easy'),
    prompt: 'Which of the following is NOT a physical or chemical characteristics of interstitial compounds?',
    options: [
      'They have high melting points, higher than those of pure metals.',
      'They are very soft and ionic in nature.',
      'They retain metallic conductivity.',
      'They are chemically inert and usually non-stoichiometric.',
    ],
    correctIndex: 1,
    explanation:
      'Interstitial compounds (formed when small atoms like $\\mathrm{H, C, N}$ occupy interstitial sites in metal lattices) are very hard (some borides approach diamond in hardness), have high melting points, retain metallic conductivity, and are chemically inert and non-stoichiometric. Saying they are "very soft and ionic" is incorrect.',
  },
  {
    ...base(40, 'Coordination Compounds', 'Crystal Field Splitting in Octahedral Complexes', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** Each electron in $e_g$ orbitals destabilizes the orbitals by $+0.6\\Delta_o$ and each electron in the $t_{2g}$ orbitals stabilizes the orbitals by $-0.4\\Delta_o$ in an octahedral field on the basis of crystal field theory.\n**Statement II:** All the $d$-orbitals of the transition metals have the same energy in their free atomic state but when a complex is formed the ligands destroy the degeneracy of these orbitals on the basis of crystal field theory.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correctIndex: 0,
    explanation:
      'In an octahedral crystal field, the five degenerate $d$-orbitals of a free transition metal atom/ion split into a lower-energy triply degenerate $t_{2g}$ set (at $-0.4\\Delta_o$) and a higher-energy doubly degenerate $e_g$ set (at $+0.6\\Delta_o$) relative to the barycentre. Therefore, both Statement I and Statement II are correct.',
  },
  {
    ...base(41, 'Coordination Compounds', 'Synergic Bonding in Metal Carbonyls', 'Easy'),
    prompt:
      'The correct statements about metal carbonyls are\nA. The metal-carbon bonds in metal carbonyls possess both $\\sigma$ and $\\pi$-character.\nB. Due to synergic bonding interactions between metal and $\\mathrm{CO}$ ligand, the metal-carbon bond becomes weak.\nC. The metal-carbon $\\sigma$ bond is formed by the donation of lone pair of electrons on the carbonyl carbon into a vacant orbital of metal.\nD. The metal-carbon $\\pi$ bond is formed by the donation of electrons from filled $d$-orbital of metal into vacant $\\pi^*$ orbital of $\\mathrm{CO}$.\n\nChoose the correct answer from the options given below:',
    options: ['A and B Only', 'A, C and D Only', 'B and C Only', 'A and D Only'],
    correctIndex: 1,
    explanation:
      'In metal carbonyls, the $\\mathrm{M-C}$ bond has both $\\sigma$ (donation of lone pair from carbonyl carbon to vacant metal orbital) and $\\pi$ (back-donation from filled metal $d$-orbital to vacant $\\pi^*$ orbital of $\\mathrm{CO}$) character. This synergic interaction **strengthens** the $\\mathrm{M-C}$ bond (so B is incorrect). Thus A, C and D only are correct.',
  },
  {
    ...base(42, 'Amines', 'Preparation of Benzyl Isocyanide via AgCN Substitution and Carbylamine Reaction', 'Moderate'),
    prompt:
      'Benzyl isocyanide can be obtained from:\n\nChoose the correct answer from the options given below:',
    imageUrl: `${IMG}/q42.png`,
    options: ['A and B Only', 'A and C Only', 'B and D Only', 'D and E Only'],
    correctIndex: 0,
    explanation:
      '- **A:** Benzyl bromide with covalent $\\mathrm{AgCN}$ attacks through nitrogen to yield benzyl isocyanide ($\\mathrm{C_6H_5CH_2NC}$).\n- **B:** Benzylamine undergoes the carbylamine reaction with $\\mathrm{CHCl_3 / aq.\\ NaOH}$ to form benzyl isocyanide ($\\mathrm{C_6H_5CH_2NC}$).\n- **C:** Bromobenzene is unreactive toward $\\mathrm{AgCN}$.\n- **D:** Aniline forms phenyl isocyanide ($\\mathrm{C_6H_5NC}$), not benzyl isocyanide.\n- **E:** 2-Phenylethyl bromide with ionic $\\mathrm{KCN}$ forms a nitrile ($\\mathrm{-CN}$), not an isocyanide.\n\nHence A and B only.',
  },
  {
    ...base(43, 'Alcohols, Phenols and Ethers', 'Acid-Catalysed Dehydration of Primary Alcohol and Diol', 'Easy'),
    prompt:
      'Consider compounds $A$, $B$ and $C$ with following structural formulae:\n$A = \\mathrm{CH_3-CH_2-CH_2-CH_2-CH_2-OH}$\n$B = \\mathrm{CH_2=CH-CH_2-CH_2-CH_3}$\n$C = \\mathrm{HO-CH_2-CH_2-CH(OH)-CH_3}$\n\nFor the conversion of $B$ from $A$, reagent ($D$) required is ___ and structural formula of product ($E$) obtained when $C$ undergoes same reaction using excess reagent ($D$) is ___.',
    options: [
      '$D$: $\\mathrm{Conc.\\ H_2SO_4}$ | $E$: $\\mathrm{CH_2=CH-CH(OH)CH_3}$',
      '$D$: $\\mathrm{PCC}$ | $E$: $\\mathrm{HO-CH_2-CH_2-CH=CH_2}$',
      '$D$: $\\mathrm{PCC}$ | $E$: $\\mathrm{CH_2=CH-CH=CH_2}$',
      '$D$: $\\mathrm{Conc.\\ H_2SO_4}$ or $\\mathrm{H_3PO_4}$ | $E$: $\\mathrm{CH_2=CH-CH=CH_2}$',
    ],
    correctIndex: 3,
    explanation:
      'Converting pentan-1-ol ($A$) to pent-1-ene ($B$) is acid-catalysed dehydration, requiring **$\\mathrm{Conc.\\ H_2SO_4}$ or $\\mathrm{H_3PO_4}$** as reagent $D$ ($\\mathrm{PCC}$ oxidises primary alcohols to aldehydes instead).\n\nTreating butane-1,3-diol ($C$) with excess $\\mathrm{Conc.\\ H_2SO_4}$ or $\\mathrm{H_3PO_4}$ removes two molecules of water to form the conjugated diene **buta-1,3-diene** ($\\mathrm{CH_2=CH-CH=CH_2}$) as product $E$.',
  },
  {
    ...base(44, 'Amines', 'Basicity, Gabriel Phthalimide Synthesis, Hofmann Degradation and Diazotisation', 'Moderate'),
    prompt:
      'Identify the **incorrect** statements.\n\nChoose the correct answer from the options given below:',
    imageUrl: `${IMG}/q44.png`,
    options: ['A and D Only', 'A and C Only', 'B and C Only', 'A and B Only'],
    correctIndex: 2,
    explanation:
      '- **A (Correct):** In benzylamine, the nitrogen lone pair is localised, whereas in aniline it is delocalised into the benzene ring; hence benzylamine is a stronger base than aniline.\n- **B (Incorrect):** Aryl amines ($p$-methoxyaniline) cannot be prepared by Gabriel phthalimide synthesis because aryl halides do not undergo $S_N2$ substitution with potassium phthalimide.\n- **C (Incorrect):** Hofmann bromamide degradation of 2-phenylacetamide ($\\mathrm{C_6H_5CH_2CONH_2}$) gives benzylamine ($\\mathrm{C_6H_5CH_2NH_2}$), which is a primary aralkyl (aliphatic) amine, not a primary aromatic amine.\n- **D (Correct):** Diazotisation of $p$-nitroaniline followed by hydrolysis ($\\Delta$) forms $p$-nitrophenol, which dissolves in $\\mathrm{NaOH}$.\n\nThus the incorrect statements are B and C only.',
  },
  {
    ...base(45, 'Biomolecules', 'Anomers of D-Glucose: Structure, Specific Rotation and Crystallisation', 'Moderate'),
    prompt:
      'Identify the correct statements.\nA. Glucose exists in two anomeric forms.\nB. Anomers of glucose differ in configuration at $\\mathrm{C-1}$ in cyclic hemiacetal structure.\nC. Melting point of $\\alpha$-anomer of glucose is greater than $\\beta$-anomer.\nD. Specific rotation of $\\alpha$-anomer is $+19^\\circ$ while for $\\beta$-anomer is $+112^\\circ$.\nE. $\\alpha$ and $\\beta$-anomers of glucose are prepared by crystallization of saturated glucose solution at $303\\text{ K}$ and $371\\text{ K}$ respectively.\n\nChoose the correct answer from the options given below:',
    options: ['A and B Only', 'B and C Only', 'A, B and D Only', 'A, B and E Only'],
    correctIndex: 3,
    explanation:
      '- **A** and **B** are correct: D-glucose forms $\\alpha$- and $\\beta$-anomers differing in configuration at the hemiacetal anomeric carbon $\\mathrm{C-1}$.\n- **C** is incorrect: m.p. of $\\alpha$-D-glucose ($419\\text{ K}$) is lower than that of $\\beta$-D-glucose ($423\\text{ K}$).\n- **D** is incorrect: specific rotation of $\\alpha$-D-glucose is $+112^\\circ$ and $\\beta$-D-glucose is $+19^\\circ$ (the values are swapped).\n- **E** is correct: $\\alpha$-form crystallises from concentrated aqueous solution at $303\\text{ K}$, while $\\beta$-form crystallises from hot saturated aqueous solution at $371\\text{ K}$.\n\nThus A, B and E only are correct.',
  },
  {
    ...base(46, 'Chemical Bonding and Molecular Structure', 'Counting Species with sp3d Hybridised Central Atom', 'Moderate', 'numerical'),
    prompt:
      'Consider the following species:\n$\\mathrm{BrF_5,\\ XeF_5^-,\\ BF_4^-,\\ ICl_4^-,\\ XeF_4,\\ SF_4,\\ NH_4^+,\\ ClF_3,\\ XeF_2,\\ ICl_2^-}$\n\nNumber of species having $sp^3d$ hybridized central atom is ___.',
    numericalAnswer: '4',
    explanation:
      'Using steric number $H = \\dfrac{1}{2}(V + M - C + A)$ ($H = 5 \\implies sp^3d$):\n- $\\mathrm{BrF_5}$: $H = 6$ ($sp^3d^2$)\n- $\\mathrm{XeF_5^-}$: $H = 7$ ($sp^3d^3$)\n- $\\mathrm{BF_4^-}$: $H = 4$ ($sp^3$)\n- $\\mathrm{ICl_4^-}$: $H = 6$ ($sp^3d^2$)\n- $\\mathrm{XeF_4}$: $H = 6$ ($sp^3d^2$)\n- **$\\mathrm{SF_4}$**: $H = 5$ ($sp^3d$)\n- $\\mathrm{NH_4^+}$: $H = 4$ ($sp^3$)\n- **$\\mathrm{ClF_3}$**: $H = 5$ ($sp^3d$)\n- **$\\mathrm{XeF_2}$**: $H = 5$ ($sp^3d$)\n- **$\\mathrm{ICl_2^-}$**: $H = 5$ ($sp^3d$)\n\nThus $4$ species have an $sp^3d$ hybridised central atom.',
  },
  {
    ...base(47, 'Equilibrium', 'Enthalpy Change from Temperature Dependence of Kp (van\'t Hoff Equation)', 'Moderate', 'numerical'),
    prompt:
      'The values of pressure equilibrium constant recorded at different temperatures for the following equilibrium reaction have been given below:\n$$A(g) \\rightleftharpoons B(g) + C(g)$$\nThe magnitude of $\\dfrac{\\Delta H^\\ominus}{R}$ calculated from the above data is ___. (Nearest integer)',
    dataTable: {
      headers: ['$\\dfrac{1}{T}\\ (\\text{K}^{-1})$', '$\\log_{10} K_p$'],
      rows: [
        ['$0.05$', '$3.5$'],
        ['$0.06$', '$2.5$'],
        ['$0.07$', '$1.5$'],
      ],
    },
    numericalAnswer: '230',
    explanation:
      'By the van\'t Hoff equation:\n$$\\log_{10} K_p = -\\frac{\\Delta H^\\ominus}{2.303 R}\\left(\\frac{1}{T}\\right) + \\frac{\\Delta S^\\ominus}{2.303 R}$$\n\nThe slope of $\\log_{10} K_p$ versus $1/T$ is:\n$$\\text{Slope} = \\frac{2.5 - 3.5}{0.06 - 0.05} = -100\\text{ K}$$\n\nTherefore:\n$$\\left|\\frac{\\Delta H^\\ominus}{R}\\right| = 2.303 \\times 100 = 230.3\\text{ K} \\approx 230$$',
  },
  {
    ...base(48, 'Organic Chemistry: Basic Principles', 'Estimation of Sulphur by Carius Method', 'Easy', 'numerical'),
    prompt:
      'In an estimation of sulphur by Carius method $0.2\\text{ g}$ of the substance gave $0.6\\text{ g}$ of $\\mathrm{BaSO_4}$. The percentage of sulphur in the substance is ___ $\\%$. (Given molar mass in $\\text{g mol}^{-1}$: $\\mathrm{S}: 32$, $\\mathrm{BaSO_4}: 233$)',
    numericalAnswer: '41',
    numericalRanges: [
      [41, 41],
      [42, 42],
    ],
    explanation:
      'Using the Carius estimation formula:\n$$\\%\\mathrm{S} = \\frac{32}{233} \\times \\frac{\\text{mass of } \\mathrm{BaSO_4}}{\\text{mass of organic compound}} \\times 100 = \\frac{32}{233} \\times \\frac{0.6}{0.2} \\times 100 = \\frac{9600}{233} \\approx 41.20\\%$$\n\nRounding to the nearest integer gives $41$ (both $41$ and $42$ were accepted in the official NTA answer key).',
  },
  {
    ...base(49, 'Chemical Kinetics', 'Time Required for 99% Completion of a First-Order Reaction', 'Easy', 'numerical'),
    prompt:
      'If the half life of a first order reaction is $6.93\\text{ minutes}$ then the time required for completion of $99\\%$ of the reaction will be ___ minutes. (Given: $\\log 2 = 0.3010$)',
    numericalAnswer: '46',
    explanation:
      'Rate constant:\n$$k = \\frac{2.303 \\log 2}{t_{1/2}} = \\frac{0.693}{6.93} = 0.1\\text{ min}^{-1}$$\n\nFor $99\\%$ completion, $a / (a - x) = 100$:\n$$t_{99\\%} = \\frac{2.303}{k}\\log_{10}(100) = \\frac{2.303 \\times 2}{0.1} = 46.06\\text{ min} \\approx 46$$',
  },
  {
    ...base(50, 'Alcohols, Phenols and Ethers', 'Nitration of Phenol and Increase in Oxygen Percentage of o-Nitrophenol', 'Moderate', 'numerical'),
    prompt:
      'One mole of phenol is treated with dilute $\\mathrm{HNO_3}$ at $298\\text{ K}$ to give a mixture of products. The mixture is separated by steam distillation. The steam volatile compound ($X$) is separated. The increase in percentage of oxygen in ($X$) with respect to phenol is ___ $\\times 10^{-1}\\ \\%$. (Given molar mass in $\\text{g mol}^{-1}$: $\\mathrm{H}: 1$, $\\mathrm{C}: 12$, $\\mathrm{N}: 14$, $\\mathrm{O}: 16$)',
    numericalAnswer: '175',
    explanation:
      'Nitration of phenol with dilute $\\mathrm{HNO_3}$ gives $o$-nitrophenol and $p$-nitrophenol. Because of intramolecular hydrogen bonding, $o$-nitrophenol ($\\mathrm{C_6H_5NO_3}$) is steam volatile ($X$).\n\n- Phenol ($\\mathrm{C_6H_6O}$, $M = 94\\text{ g mol}^{-1}$): $\\%\\mathrm{O} = \\dfrac{16}{94} \\times 100 \\approx 17.02\\%$.\n- $o$-Nitrophenol ($\\mathrm{C_6H_5NO_3}$, $M = 139\\text{ g mol}^{-1}$): $\\%\\mathrm{O} = \\dfrac{48}{139} \\times 100 \\approx 34.53\\%$.\n\nIncrease in $\\%\\mathrm{O} = 34.53\\% - 17.02\\% = 17.51\\% = 175.1 \\times 10^{-1}\\% \\approx 175 \\times 10^{-1}\\%$.',
  },
];
