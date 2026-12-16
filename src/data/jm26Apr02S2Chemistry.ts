import type { Question } from '../types/exam';
import { JEE_2026_02APR_S2_TEST_ID } from './jm26Apr02S2Physics';

const IMG = '/assets/jee-main-2026-02apr-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-02a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_02APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (02 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_02APR_S2_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Some Basic Concepts of Chemistry', 'Combustion Stoichiometry of a Two-Carbon Hydrocarbon', 'Easy'),
    prompt:
      'The ratio of mass percentage ($\\text{w/w}$) of $\\text{C} : \\text{H}$ in a hydrocarbon is $12 : 1$. It has two carbon atoms. The weight (in $\\text{g}$) of $\\text{CO}_2(g)$ formed when $3.38\\text{ g}$ of this hydrocarbon is completely burnt in oxygen is:\n(Given: Molar mass in $\\text{g mol}^{-1}$ $\\text{C} : 12$, $\\text{H} : 1$, $\\text{O} : 16$)',
    options: ['$5.68$', '$11.44$', '$22.74$', '$17.05$'],
    correctIndex: 1,
    explanation:
      'Molar ratio $\\text{C} : \\text{H} = \\dfrac{12}{12} : \\dfrac{1}{1} = 1 : 1$. With $2$ carbon atoms, the hydrocarbon is $\\text{C}_2\\text{H}_2$ (molar mass $26\\text{ g mol}^{-1}$).\n\nMoles of $\\text{C}_2\\text{H}_2 = \\dfrac{3.38}{26} = 0.13\\text{ mol}$, producing $2 \\times 0.13 = 0.26\\text{ mol}$ of $\\text{CO}_2$:\n$$m_{\\text{CO}_2} = 0.26 \\times 44 = 11.44\\text{ g}$$',
  },
  {
    ...base(27, 'Coordination Compounds', 'Third Ionization Energy of 3d Metals and CFSE of Cobalt Complexes', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement I: Among $\\text{Zn, Mn, Sc}$ and $\\text{Cu}$, the energy required to remove the third valence electron is highest for $\\text{Zn}$ and lowest for $\\text{Sc}$.\nStatement II: The correct order of the following complexes in terms of CFSE is $[\\text{Co(H}_2\\text{O)}_6]^{2+} < [\\text{Co(H}_2\\text{O)}_6]^{3+} < [\\text{Co(en)}_3]^{3+}$.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      '- **Statement I is true:** $\\text{Sc}^{2+}$ ($[\\text{Ar}]3d^1$) readily loses its third electron to reach the noble-gas $[\\text{Ar}]$ core (lowest $IE_3$), whereas $\\text{Zn}^{2+}$ ($[\\text{Ar}]3d^{10}$) has a completely filled $3d$ subshell with high $Z_{\\text{eff}}$ (highest $IE_3$).\n- **Statement II is true:** Higher oxidation state ($\\text{Co}^{3+}$ vs $\\text{Co}^{2+}$) and stronger-field ligand ($\\text{en}$ vs $\\text{H}_2\\text{O}$) both increase $\\Delta_0$ and CFSE (magnitude), giving $[\\text{Co(H}_2\\text{O)}_6]^{2+} < [\\text{Co(H}_2\\text{O)}_6]^{3+} < [\\text{Co(en)}_3]^{3+}$.',
  },
  {
    ...base(28, 'Classification of Elements and Periodicity in Properties', 'Second Ionization Enthalpy of Group 13 and First Ionization Enthalpy of Group 14', 'Moderate'),
    prompt:
      'Given below are two statements:\nStatement I: The second ionization enthalpy of $\\text{B, Al}$ and $\\text{Ga}$ is in the order of $\\text{B} > \\text{Al} > \\text{Ga}$.\nStatement II: The correct order in terms of first ionization enthalpy is $\\text{Si} < \\text{Ge} < \\text{Pb} < \\text{Sn}$.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 1,
    explanation:
      '- **Statement I is false:** Due to poor shielding by $3d^{10}$ electrons in $\\text{Ga}$, $IE_2(\\text{Ga}) > IE_2(\\text{Al})$, so the correct order is $\\text{B} > \\text{Ga} > \\text{Al}$.\n- **Statement II is false:** In Group 14, first ionization enthalpy decreases down the group except $\\text{Pb} > \\text{Sn}$ (lanthanoid contraction), giving $\\text{Sn} < \\text{Pb} < \\text{Ge} < \\text{Si}$.',
  },
  {
    ...base(29, 'Chemical Bonding and Molecular Structure', 'Identifying Species Isostructural with SF4 via VSEPR Theory', 'Easy'),
    prompt:
      '$\\text{SF}_4$ is isostructural with:\nA. $\\text{BrF}_4^-$\nB. $\\text{CH}_4$\nC. $\\text{IF}_4^+$\nD. $\\text{XeF}_4$\nE. $\\text{XeO}_2\\text{F}_2$\nChoose the correct answer from the options given below:',
    options: ['C Only', 'C and E Only', 'A and D Only', 'B and E Only'],
    correctIndex: 1,
    explanation:
      '$\\text{SF}_4$ has $4$ bond pairs and $1$ lone pair ($sp^3d$, see-saw geometry).\n- **C. $\\text{IF}_4^+$:** $4$ bond pairs + $1$ lone pair $\\to$ **see-saw**.\n- **E. $\\text{XeO}_2\\text{F}_2$:** $4$ $\\sigma$-bond pairs + $1$ lone pair $\\to$ **see-saw**.\n- $\\text{BrF}_4^-$ and $\\text{XeF}_4$ are square planar ($4$ bp + $2$ lp); $\\text{CH}_4$ is tetrahedral ($4$ bp + $0$ lp).\n\nHence **C and E Only**.',
  },
  {
    ...base(30, 'Thermodynamics', 'Work Done on a Gas in the Reverse Path of a Thermodynamic Cycle', 'Easy'),
    prompt:
      'Gas \'A\' undergoes change from state \'X\' to state \'Y\'. In this process, the heat absorbed and work done by the gas is $10\\text{ J}$ and $18\\text{ J}$ respectively. Now gas is brought back to state \'X\' by another process during which $6\\text{ J}$ of heat is evolved. In the reverse process of \'Y\' to \'X\',',
    options: [
      '$18\\text{ J}$ of the work is done by the gas \'A\'.',
      '$2\\text{ J}$ of the work is done by the gas \'A\'.',
      '$12\\text{ J}$ of the work is done on the gas \'A\' by the surrounding.',
      '$14\\text{ J}$ of the work is done on the gas \'A\' by the surrounding.',
    ],
    correctIndex: 3,
    explanation:
      'Using $\\Delta U = q + w$ (IUPAC convention, $w$ = work done on the gas):\n- Forward ($X \\to Y$): $q = +10\\text{ J}$, $w = -18\\text{ J} \\implies \\Delta U_{X \\to Y} = 10 - 18 = -8\\text{ J}$.\n- Reverse ($Y \\to X$): $\\Delta U_{Y \\to X} = +8\\text{ J}$ and $q = -6\\text{ J}$, so:\n$$w_{Y \\to X} = \\Delta U_{Y \\to X} - q = 8 - (-6) = +14\\text{ J}$$\n\nThus $14\\text{ J}$ of work is done **on the gas** by the surroundings.',
  },
  {
    ...base(31, 'Ionic Equilibrium', 'pH of a Weak Monoprotic Acid Before Titration and at Half-Equivalence', 'Easy'),
    prompt:
      'At $25^\\circ\\text{C}$, $20.0\\text{ mL}$ of $0.2\\text{ M}$ weak monoprotic acid $\\text{HX}$ is titrated against $0.2\\text{ M NaOH}$. The $\\text{pH}$ of the solution (a) at the start of the titration (when $\\text{NaOH}$ has not been added) and (b) when $10\\text{ mL}$ of $\\text{NaOH}$ is added respectively, are:\nGiven: $K_a = 5 \\times 10^{-4},\\; pK_a = 3.3,\\; \\alpha \\ll 1$\n(a); (b)',
    options: ['$0.7;\\; 2.0$', '$2.0;\\; 3.3$', '$1.1;\\; 2.2$', '$3.0;\\; 2.2$'],
    correctIndex: 1,
    explanation:
      '- **(a) Initial weak acid ($C = 0.2\\text{ M}$):** $[\\text{H}^+] = \\sqrt{K_a C} = \\sqrt{5 \\times 10^{-4} \\times 0.2} = 10^{-2}\\text{ M} \\implies \\text{pH} = 2.0$.\n- **(b) After adding $10\\text{ mL}$ of $0.2\\text{ M NaOH}$:** Exactly half of the $4\\text{ mmol}$ of $\\text{HX}$ is neutralised ($2\\text{ mmol HX}$ and $2\\text{ mmol NaX}$), forming a half-equivalence buffer:\n$$\\text{pH} = pK_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]} = pK_a = 3.3$$',
  },
  {
    ...base(32, 'Ionic Equilibrium', 'Common-Ion Suppression of a Weak Dibasic Acid in Strong Acid Solution', 'Moderate'),
    prompt:
      'The first and second ionization constants of a weak dibasic acid $\\text{H}_2\\text{A}$ are $8.1 \\times 10^{-8}$ and $1.0 \\times 10^{-13}$ respectively. $0.1\\text{ mol}$ of $\\text{H}_2\\text{A}$ was dissolved in $1\\text{ L}$ of $0.1\\text{ M HCl}$ solution. The concentration of $\\text{HA}^-$ in the resultant solution is:',
    options: ['$0.1\\text{ M}$', '$9.53 \\times 10^{-6}\\text{ M}$', '$8.1 \\times 10^{-8}\\text{ M}$', '$1.0 \\times 10^{-13}\\text{ M}$'],
    correctIndex: 2,
    explanation:
      'Strong acid $0.1\\text{ M HCl}$ fixes $[\\text{H}^+] \\approx 0.1\\text{ M}$, strongly suppressing dissociation of $\\text{H}_2\\text{A}$ ($[\\text{H}_2\\text{A}] \\approx 0.1\\text{ M}$). From the first ionization equilibrium:\n$$K_{a1} = \\frac{[\\text{H}^+][\\text{HA}^-]}{[\\text{H}_2\\text{A}]} \\implies 8.1 \\times 10^{-8} = \\frac{(0.1)[\\text{HA}^-]}{0.1} \\implies [\\text{HA}^-] = 8.1 \\times 10^{-8}\\text{ M}$$',
  },
  {
    ...base(33, 'Classification of Elements and Periodicity in Properties', 'Identifying a Set Containing Basic, Acidic, Amphoteric, and Neutral Oxides', 'Easy'),
    prompt:
      'The correct set that contains all kinds (basic, acidic, amphoteric and neutral) of oxides is:',
    options: [
      '$\\text{Na}_2\\text{O},\\; \\text{K}_2\\text{O},\\; \\text{Al}_2\\text{O}_3$ and $\\text{As}_2\\text{O}_3$',
      '$\\text{Al}_2\\text{O}_3,\\; \\text{As}_2\\text{O}_3,\\; \\text{CO}$ and $\\text{NO}$',
      '$\\text{K}_2\\text{O},\\; \\text{Cl}_2\\text{O}_7,\\; \\text{As}_2\\text{O}_3$ and $\\text{NO}$',
      '$\\text{Na}_2\\text{O},\\; \\text{N}_2\\text{O},\\; \\text{Al}_2\\text{O}_3$ and $\\text{CO}$',
    ],
    correctIndex: 2,
    explanation:
      'In Option (C):\n- $\\text{K}_2\\text{O}$: **basic**\n- $\\text{Cl}_2\\text{O}_7$: **acidic**\n- $\\text{As}_2\\text{O}_3$: **amphoteric**\n- $\\text{NO}$: **neutral**\n\nThus Option (C) contains all four types of oxides.',
  },
  {
    ...base(34, 'General Organic Chemistry', 'Resonance Stabilization of Substituted Benzyl Carbocation and Carbanion', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement I: In $\\text{O}_2\\text{N}-\\text{C}_6\\text{H}_4-\\overset{+}{\\text{C}}\\text{H}-\\text{C}_6\\text{H}_4-\\text{OCH}_3$, the carbocation is stabilised by $+R$ effect of $-\\text{OCH}_3$ group.\nStatement II: In $\\text{O}_2\\text{N}-\\text{C}_6\\text{H}_4-\\overset{-}{\\text{C}}\\text{H}-\\text{C}_6\\text{H}_4-\\text{OCH}_3$, the carbanion is stabilised by $-R$ effect of $-\\text{NO}_2$ group.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      '- **Statement I is true:** The electron-donating $-\\text{OCH}_3$ group delocalises electron density via $+R$ resonance, stabilising the positively charged carbocation.\n- **Statement II is true:** The electron-withdrawing $-\\text{NO}_2$ group withdraws negative charge via $-R$ resonance, stabilising the carbanion.',
  },
  {
    ...base(35, 'Purification and Characterisation of Organic Compounds', 'Organic Compound Sample Mass from Combustion Analysis Percentages', 'Easy'),
    prompt:
      'Complete combustion of $X\\text{ g}$ of an organic compound gave $0.25\\text{ g}$ of $\\text{CO}_2$ and $0.12\\text{ g}$ of $\\text{H}_2\\text{O}$. If the $\\%$ of carbon is $25\\%$ and of hydrogen is $4.89\\%$, then $X =$ ___ $\\times 10^{-3}\\text{ g}$. (Nearest integer)\n(Molar mass of $\\text{C, H}$ and $\\text{O}$ are $12$, $1$ and $16\\text{ g mol}^{-1}$ respectively.)',
    options: ['$273$', '$27$', '$2730$', '$227$'],
    correctIndex: 0,
    explanation:
      'Mass of carbon in $0.25\\text{ g}$ of $\\text{CO}_2$:\n$$m_{\\text{C}} = \\frac{12}{44} \\times 0.25 = \\frac{3}{44}\\text{ g}$$\n\nSince carbon constitutes $25\\%$ of mass $X$:\n$$\\frac{3/44}{X} \\times 100 = 25 \\implies X = \\frac{3}{11}\\text{ g} \\approx 0.2727\\text{ g} = 272.7 \\times 10^{-3}\\text{ g} \\approx 273 \\times 10^{-3}\\text{ g}$$',
  },
  {
    ...base(36, 'Amines', 'Multi-Step Aromatic Transformation via Bromination, Diazotization, Deamination, and Oxidation', 'Moderate'),
    prompt: 'Identify compounds $A$ and $E$ in the following reaction sequence.',
    imageUrl: `${IMG}/q36.png`,
    options: ['Option (A)', 'Option (B)', 'Option (C)', 'Option (D)'],
    optionImages: [`${IMG}/q36a.png`, `${IMG}/q36b.png`, `${IMG}/q36c.png`, `${IMG}/q36d.png`],
    correctIndex: 1,
    explanation:
      '1. **$A$:** Electrophilic bromination ($\\text{Br}_2/\\text{AlBr}_3$) of $1$-ethyl-$4$-nitrobenzene occurs *ortho* to the activating $-\\text{C}_2\\text{H}_5$ group (and *meta* to $-\\text{NO}_2$), yielding $2$-bromo-$1$-ethyl-$4$-nitrobenzene.\n2. **$B \\to C \\to D$:** $\\text{Sn}/\\text{HCl}$ reduces $-\\text{NO}_2$ to $-\\text{NH}_2$ ($B$), $\\text{NaNO}_2/\\text{HCl}$ diazotises it ($C$), and $\\text{C}_2\\text{H}_5\\text{OH}$ removes the diazonium group to give $1$-bromo-$2$-ethylbenzene ($D$).\n3. **$E$:** Alkaline $\\text{KMnO}_4$ followed by $\\text{H}_3\\text{O}^+$ oxidises the ethyl side chain to $-\\text{COOH}$, producing **$2$-bromobenzoic acid** ($E$), matching **Option (B)**.',
  },
  {
    ...base(37, 'Hydrocarbons', 'Isomerisation, Aromatisation, and Cyclisation of n-Heptane', 'Easy'),
    prompt:
      'The compound (X) on:\n(i) heating in the presence of anhydrous $\\text{AlCl}_3$ and $\\text{HCl}$ gas gives $2,4$-dimethyl pentane\n(ii) aromatization gives toluene and\n(iii) cyclisation gives methyl cyclohexane\nThe correct name of compound (X) is:',
    options: ['Hept-2-ene', 'Hept-1,3,5-triene', 'Heptane', 'Hept-2,4,6-triene'],
    correctIndex: 2,
    explanation:
      '$n$-Heptane ($\\text{C}_7\\text{H}_{16}$) undergoes isomerisation with anhydrous $\\text{AlCl}_3/\\text{HCl}$ to branched $\\text{C}_7$ alkanes (such as $2,4$-dimethylpentane), cyclisation to methylcyclohexane, and aromatisation to toluene.',
  },
  {
    ...base(38, 'Solutions', 'Osmotic Pressure of Protein Solutions Before and After Mixing', 'Easy'),
    prompt:
      'Solution A is prepared by dissolving $1\\text{ g}$ of a protein (molar mass $= 50000\\text{ g mol}^{-1}$) in $0.5\\text{ L}$ of water at $300\\text{ K}$. Its osmotic pressure is $x\\text{ bar}$. Solution B is made by dissolving $2\\text{ g}$ of same protein in $1\\text{ L}$ of water at $300\\text{ K}$. Osmotic pressure of solution B is $y\\text{ bar}$. Entire solution of A is mixed with entire solution of B at same temperature. The osmotic pressure of resultant solution is $z\\text{ bar}$. $x$, $y$ and $z$ respectively are:\n($R = 0.083\\text{ L bar mol}^{-1}\\text{ K}^{-1}$)',
    options: [
      '$9.96 \\times 10^{-4};\\; 9.96 \\times 10^{-4};\\; 9.96 \\times 10^{-4}$',
      '$9.96 \\times 10^{-4};\\; 9.96 \\times 10^{-4};\\; 19.92 \\times 10^{-4}$',
      '$4.98 \\times 10^{-4};\\; 4.98 \\times 10^{-4};\\; 9.96 \\times 10^{-4}$',
      '$4.98 \\times 10^{-4};\\; 4.98 \\times 10^{-4};\\; 4.98 \\times 10^{-4}$',
    ],
    correctIndex: 0,
    explanation:
      'All three solutions have the exact same concentration $C = \\dfrac{1\\text{ g}}{0.5\\text{ L}} = \\dfrac{2\\text{ g}}{1\\text{ L}} = \\dfrac{3\\text{ g}}{1.5\\text{ L}} = 2\\text{ g L}^{-1}$, i.e. $\\dfrac{2}{50000} = 4 \\times 10^{-5}\\text{ mol L}^{-1}$.\n\nTherefore:\n$$x = y = z = CRT = (4 \\times 10^{-5})(0.083)(300) = 9.96 \\times 10^{-4}\\text{ bar}$$',
  },
  {
    ...base(39, 'Chemical Kinetics', 'Identifying Order and Properties from Rate Constant Units', 'Easy'),
    prompt:
      'Consider the reaction $aX \\to bY$, for which the rate constant at $30^\\circ\\text{C}$ is $1 \\times 10^{-3}\\text{ mol}^{-1}\\text{ L s}^{-1}$. Which of the following statements are true?\nA. When concentration of \'X\' is increased to four times, the rate of reaction becomes $16$ times.\nB. The reaction is a second order reaction.\nC. The half-life period is independent of the concentration of X.\nD. Decomposition of $\\text{N}_2\\text{O}_5$ is an example of the above reaction.\nE. $\\ln\\dfrac{[R]_0}{[R]}$ vs time is valid for the above reaction.\nChoose the correct answer from the options given below:',
    options: ['A and B Only', 'A, B and C Only', 'A, B, D and E Only', 'C and D Only'],
    correctIndex: 0,
    explanation:
      'The units $\\text{mol}^{-1}\\text{ L s}^{-1}$ uniquely correspond to a **second-order reaction** ($n = 2$), so **B is true** and $\\text{Rate} = k[X]^2$.\n- **A is true:** Quadrupling $[X]$ multiplies the rate by $4^2 = 16$.\n- **C, D, E are false:** For a second-order reaction, $t_{1/2} = \\dfrac{1}{k[X]_0}$ depends on $[X]_0$, whereas $\\text{N}_2\\text{O}_5$ decomposition and $\\ln([R]_0/[R]) = kt$ belong to first-order kinetics.',
  },
  {
    ...base(40, 'Coordination Compounds', 'Identifying Coordination Isomerism Among Cationic-Anionic Complexes', 'Moderate'),
    prompt:
      'Which of the following complexes will show coordination isomerism?\nA. $[\\text{Ag(NH}_3)_2][\\text{Ag(CN)}_2]$\nB. $[\\text{Co(NH}_3)_6][\\text{Cr(CN)}_6]$\nC. $[\\text{Co(NH}_3)_6][\\text{Co(CN)}_6]$\nD. $[\\text{Fe(NH}_3)_6][\\text{Co(CN)}_6]$\nE. $[\\text{Co(NH}_3)_6][\\text{Fe(CN)}_6]$\nChoose the correct answer from the options given below:',
    options: ['B, C and D Only', 'B, D and E Only', 'A, C and D Only', 'C, D and E Only'],
    correctIndex: 1,
    explanation:
      'Coordination isomerism arises from the interchange of ligands between cationic and anionic coordination spheres containing **different** central metal ions:\n- **B:** $[\\text{Co(NH}_3)_6][\\text{Cr(CN)}_6] \\leftrightarrow [\\text{Cr(NH}_3)_6][\\text{Co(CN)}_6]$ (shows coordination isomerism).\n- **D and E:** $[\\text{Fe(NH}_3)_6][\\text{Co(CN)}_6]$ and $[\\text{Co(NH}_3)_6][\\text{Fe(CN)}_6]$ are direct coordination isomers of each other.\n- **A and C** have the same metal in both complex ions.\n\nHence **B, D and E Only**.',
  },
  {
    ...base(41, 'Haloalkanes and Haloarenes', 'Properties, SN1 Reactivity, and Preparation of Alkyl and Aryl Halides', 'Easy'),
    prompt:
      'Correct statements regarding alkyl halides ($R-X$) among the following are:\nA. Alcohol being less polar solvent as compared to water, alcoholic $\\text{KOH}$ favours elimination reaction with $R-X$.\nB. Order of reactivity towards $S_N1$ mechanism is $\\text{C}_6\\text{H}_5-\\text{CH}_2-\\text{Cl} > \\text{C}_6\\text{H}_5-\\text{CHCl}-\\text{C}_6\\text{H}_5$.\nC. Non substituted aryl halides exhibit properties similar to alkyl halides.\nD. Vinyl chloride is an example of haloalkene and allyl chloride is an example of haloalkyne.\nE. $R-\\text{Cl}$ can be prepared by reacting $R-\\text{OH}$ with $\\text{SOCl}_2$ but $\\text{Ar}-\\text{Cl}$ cannot be prepared by reacting $\\text{Ar}-\\text{OH}$ with $\\text{SOCl}_2$.\nChoose the correct answer from the options given below:',
    options: ['A, B and C Only', 'B and D Only', 'A and E Only', 'D and E Only'],
    correctIndex: 2,
    explanation:
      '- **A is correct:** Alcoholic $\\text{KOH}$ (containing alkoxide ions in less polar ethanol) favours $\\beta$-elimination over substitution.\n- **B is incorrect:** Diphenylmethyl carbocation ($\\text{Ph}_2\\text{CH}^+$) is more resonance-stabilised than benzyl carbocation ($\\text{PhCH}_2^+$), so $\\text{Ph}_2\\text{CHCl}$ reacts faster in $S_N1$.\n- **C is incorrect:** Aryl halides are far less reactive toward nucleophilic substitution due to partial $\\text{C}-\\text{X}$ double-bond character.\n- **D is incorrect:** Allyl chloride ($\\text{CH}_2\\text{=CH-CH}_2\\text{Cl}$) is a haloalkene, not a haloalkyne.\n- **E is correct:** Alcohols react with $\\text{SOCl}_2$ to give $R-\\text{Cl}$, whereas phenols do not undergo $\\text{C}-\\text{O}$ cleavage with $\\text{SOCl}_2$.\n\nHence **A and E Only**.',
  },
  {
    ...base(42, 'Aldehydes, Ketones and Carboxylic Acids', 'Acidic Hydrolysis of an Enol Ether and Reactions of Propanal and Acetone', 'Moderate'),
    prompt:
      'A molecule ($X$) with following structure under mild acidic condition is hydrolysed to produce ($Y$) and ($Z$). Identify the correct statements about ($Y$) and ($Z$).\nA. Both ($Y$) and ($Z$) have same molar mass.\nB. ($Y$) and ($Z$) can be distinguished from each other by $\\text{NaHCO}_3$.\nC. ($Y$) and ($Z$) react with $\\text{HCN}$ with same rates.\nD. ($Y$) and ($Z$) undergo addition reaction with $2,4$-DNP.\nChoose the correct answer from the options given below:',
    imageUrl: `${IMG}/q42.png`,
    options: ['A, B and C Only', 'B and C Only', 'C and D Only', 'A and D Only'],
    correctIndex: 3,
    explanation:
      'Mild acidic hydrolysis of the bis-enol ether $X$ ($\\text{CH}_3\\text{CH=CH-O-C(CH}_3\\text{)=CH}_2$) yields **propanal** ($\\text{CH}_3\\text{CH}_2\\text{CHO}$) and **acetone** ($\\text{CH}_3\\text{COCH}_3$).\n- **A is correct:** Both have formula $\\text{C}_3\\text{H}_6\\text{O}$ (molar mass $58\\text{ g mol}^{-1}$).\n- **B is incorrect:** Neither aldehydes nor ketones react with $\\text{NaHCO}_3$.\n- **C is incorrect:** Propanal (aldehyde) reacts faster with $\\text{HCN}$ than acetone (ketone).\n- **D is correct:** Both carbonyl compounds form hydrazones with $2,4$-DNP.\n\nHence **A and D Only**.',
  },
  {
    ...base(43, 'Aldehydes, Ketones and Carboxylic Acids', 'Intramolecular Cannizzaro Reaction of Glyoxal to Glycolic Acid', 'Moderate'),
    prompt:
      'An organic compound "$x$" where molar ratio of $\\text{C}$, $\\text{O}$ and $\\text{H}$ are equal, on treatment with $50\\%\\text{ KOH}$ under reflux followed by acidification produced "$y$". The most likely structure of "$y$" is: [Molar mass of "$x$" is $58\\text{ g mol}^{-1}$]',
    options: ['Option (A)', 'Option (B)', 'Option (C)', 'Option (D)'],
    optionImages: [`${IMG}/q43a.png`, `${IMG}/q43b.png`, `${IMG}/q43c.png`, `${IMG}/q43d.png`],
    correctIndex: 2,
    explanation:
      'Equal molar ratio of $\\text{C}, \\text{H}, \\text{O}$ gives empirical formula $\\text{CHO}$ (mass $29$). Since molar mass of "$x$" is $58\\text{ g mol}^{-1}$, "$x$" is **glyoxal** ($\\text{C}_2\\text{H}_2\\text{O}_2$, $\\text{OHC}-\\text{CHO}$), which has no $\\alpha$-hydrogen.\n\nHeating glyoxal with concentrated ($50\\%$) $\\text{KOH}$ induces an **intramolecular Cannizzaro reaction** (one $-\\text{CHO}$ oxidised to $-\\text{COO}^-$, the other reduced to $-\\text{CH}_2\\text{OH}$), which upon acidification yields **glycolic acid** ($\\text{HO}-\\text{CH}_2-\\text{COOH}$), matching **Option (C)**.',
  },
  {
    ...base(44, 'Biomolecules', 'One-Letter Code of Tyrosine and Its Iodinated Hormone Thyroxine', 'Easy'),
    prompt:
      'Identify the correct pair having amino acid (A) and the hormone (B) that is iodinated derivative of the amino acid (A).\n(T and Y represent one letter code for amino acids)\nAmino acid (A) — Hormone (B):',
    options: ['T — Insulin', 'T — Thyroxine', 'Y — Thyroxine', 'Y — Insulin'],
    correctIndex: 2,
    explanation:
      '**Thyroxine** (thyroid hormone) is an iodinated derivative of the amino acid **tyrosine**, whose standard one-letter code is **Y** (while T stands for threonine).',
  },
  {
    ...base(45, 'd and f Block Elements', 'Borax Bead Test and Ionisation Enthalpy of 3d Metal Cations', 'Easy'),
    prompt:
      'Among $\\text{Fe}^{2+},\\; \\text{Fe}^{3+},\\; \\text{Cr}^{2+}$ and $\\text{Zn}^{2+}$, the ion that shows positive borax bead test and with highest ionisation enthalpy is:',
    options: ['$\\text{Fe}^{2+}$', '$\\text{Zn}^{2+}$', '$\\text{Cr}^{2+}$', '$\\text{Fe}^{3+}$'],
    correctIndex: 3,
    explanation:
      '$\\text{Zn}^{2+}$ ($3d^{10}$) is colourless and does not give a coloured borax bead test. Among the coloured ions $\\text{Fe}^{2+}$ ($3d^6$), $\\text{Cr}^{2+}$ ($3d^4$), and $\\text{Fe}^{3+}$ ($3d^5$), $\\text{Fe}^{3+}$ has the highest positive charge ($+3$) and a stable half-filled $3d^5$ configuration, giving it the highest ionisation enthalpy.',
  },
  {
    ...base(46, 'Structure of Atom', 'Wavelength of Radiation from Photoelectric Work Function and Kinetic Energy', 'Easy', 'numerical'),
    prompt:
      'The surface of sodium metal is irradiated with radiation of wavelength $x\\text{ nm}$. The kinetic energy of ejected electrons is $2.8 \\times 10^{-20}\\text{ J}$. The work function of sodium is $2.3\\text{ eV}$. The value of $x$ is ___ $\\times 10^2\\text{ nm}$. (Nearest integer)\n(Given: $h = 6.6 \\times 10^{-34}\\text{ J s}$; $1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$; $c = 3.0 \\times 10^8\\text{ m s}^{-1}$)',
    numericalAnswer: '5',
    explanation:
      'Work function $\\phi = 2.3 \\times 1.6 \\times 10^{-19} = 3.68 \\times 10^{-19}\\text{ J}$, and $K = 0.28 \\times 10^{-19}\\text{ J}$.\nTotal photon energy:\n$$E = \\phi + K = 3.96 \\times 10^{-19}\\text{ J}$$\n\nWavelength:\n$$\\lambda = \\frac{hc}{E} = \\frac{6.6 \\times 10^{-34} \\times 3.0 \\times 10^8}{3.96 \\times 10^{-19}} = 5 \\times 10^{-7}\\text{ m} = 500\\text{ nm} = 5 \\times 10^2\\text{ nm}$$',
  },
  {
    ...base(47, 'Electrochemistry', 'Isothermal Compression Volume Change Powered by a Methanol Fuel Cell', 'Moderate', 'numerical'),
    prompt:
      'Consider the following two half-cell reactions along with the standard reduction potential given:\n$$\\text{CO}_2 + 6\\text{H}^+ + 6e^- \\to \\text{CH}_3\\text{OH} + \\text{H}_2\\text{O} \\quad E^\\circ_{\\text{red}} = 0.02\\text{ V}$$\n$$\\frac{1}{2}\\text{O}_2 + 2\\text{H}^+ + 2e^- \\to \\text{H}_2\\text{O} \\quad E^\\circ_{\\text{red}} = 1.23\\text{ V}$$\nsuch that the cell operates under the standard condition of $1\\text{ bar}$ pressure and $298\\text{ K}$ temperature. The fuel cell works with $80\\%$ efficiency. If the work derived from the cell using $1\\text{ mol}$ of $\\text{CH}_3\\text{OH}$ is used to compress an ideal gas isothermally against a constant pressure of $1\\text{ kPa}$, then the change in the volume of the gas, $\\Delta V =$ ___ $\\text{m}^3$. (Nearest integer) [Given: $F = 96500\\text{ C mol}^{-1}$]',
    numericalAnswer: '560',
    explanation:
      'For the spontaneous methanol fuel cell ($\\text{CH}_3\\text{OH} + \\dfrac{3}{2}\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}$), $n = 6$ electrons are transferred and:\n$$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 1.23 - 0.02 = 1.21\\text{ V}$$\n\nMaximum electrical work per mole of $\\text{CH}_3\\text{OH}$:\n$$W_{\\max} = nFE^\\circ_{\\text{cell}} = 6 \\times 96500 \\times 1.21 = 700590\\text{ J}$$\n\nAt $80\\%$ efficiency, usable work is $W = 0.80 \\times 700590 = 560472\\text{ J}$. Compressing a gas against constant external pressure $P_{\\text{ext}} = 1\\text{ kPa} = 1000\\text{ Pa}$:\n$$\\Delta V = \\frac{W}{P_{\\text{ext}}} = \\frac{560472}{1000} = 560.47\\text{ m}^3 \\approx 560\\text{ m}^3$$',
  },
  {
    ...base(48, 'Chemical Kinetics', 'Partial Pressure of a Product in a Gas-Phase Reaction from Total Pressure Data', 'Easy', 'numerical'),
    prompt:
      'Consider the following gas phase reaction being carried out in a closed vessel at $25^\\circ\\text{C}$:\n$$2A(g) \\to 4B(g) + C(g)$$\nThe pressure of $C(g)$ at $30$ minutes time interval would be ___ $\\text{mm Hg}$. (Nearest integer)',
    dataTable: {
      headers: ['time (min)', 'total pressure of the system (mm Hg)'],
      rows: [
        ['$30$', '$300$'],
        ['$\\infty$', '$600$'],
      ],
    },
    numericalAnswer: '20',
    explanation:
      'Let initial pressure of $A(g)$ be $P_0$. At $t = \\infty$, $2$ moles of $A$ produce $5$ moles of gas ($4B + C$), so:\n$$P_\\infty = \\frac{5}{2}P_0 = 600 \\implies P_0 = 240\\text{ mm Hg}$$\n\nAt $t = 30\\text{ min}$, if $p_C = x$, then $p_B = 4x$ and $p_A = P_0 - 2x$, giving:\n$$P_{\\text{total}} = (P_0 - 2x) + 4x + x = P_0 + 3x = 300$$\n$$240 + 3x = 300 \\implies 3x = 60 \\implies x = 20\\text{ mm Hg}$$',
  },
  {
    ...base(49, 'd and f Block Elements', 'Counting Paramagnetic Ions Among d- and f-Block Metal Cations', 'Easy', 'numerical'),
    prompt:
      'Number of paramagnetic ions among the following $d$- and $f$-block metal ions is ___.\n$$\\text{Mn}^{2+},\\; \\text{Cu}^{2+},\\; \\text{Zn}^{2+},\\; \\text{Yb}^{2+},\\; \\text{Sc}^{3+},\\; \\text{La}^{3+},\\; \\text{Gd}^{3+},\\; \\text{Lu}^{3+},\\; \\text{Ti}^{4+},\\; \\text{Ce}^{4+}$$\n(Atomic number of $\\text{Mn} = 25$, $\\text{Cu} = 29$, $\\text{Zn} = 30$, $\\text{Yb} = 70$, $\\text{Sc} = 21$, $\\text{La} = 57$, $\\text{Gd} = 64$, $\\text{Lu} = 71$, $\\text{Ti} = 22$, $\\text{Ce} = 58$)',
    numericalAnswer: '3',
    explanation:
      'Checking unpaired electrons in each ion:\n- **Paramagnetic ($3$ ions):** $\\text{Mn}^{2+}$ ($3d^5$, $5$ unpaired), $\\text{Cu}^{2+}$ ($3d^9$, $1$ unpaired), $\\text{Gd}^{3+}$ ($4f^7$, $7$ unpaired).\n- **Diamagnetic ($7$ ions):** $\\text{Zn}^{2+}$ ($3d^{10}$), $\\text{Yb}^{2+}$ ($4f^{14}$), $\\text{Sc}^{3+}$ ($3d^0$), $\\text{La}^{3+}$ ($4f^0$), $\\text{Lu}^{3+}$ ($4f^{14}$), $\\text{Ti}^{4+}$ ($3d^0$), $\\text{Ce}^{4+}$ ($4f^0$).\n\nTotal paramagnetic ions $= 3$.',
  },
  {
    ...base(50, 'Amines', 'Carius Method Estimation of Bromine in Substituted Bromoaniline', 'Moderate', 'numerical'),
    prompt:
      'Consider the following reactions sequence. When the product ($P$) is subjected to Carius analysis using $\\text{AgNO}_3$, $1.0\\text{ g}$ of the product ($P$) will produce ___ $\\text{g}$ of the precipitate of $\\text{AgBr}$. (Nearest integer)\n[Given: molar mass in $\\text{g mol}^{-1}$: $\\text{C} : 12$, $\\text{H} : 1$, $\\text{O} : 16$, $\\text{N} : 14$, $\\text{Br} : 80$, $\\text{Ag} : 108$]',
    imageUrl: `${IMG}/q50.png`,
    numericalAnswer: '1',
    explanation:
      '1. $\\text{Sn}/\\text{HCl},\\; \\text{OH}^-$ reduces $p$-nitrotoluene to $p$-toluidine.\n2. $(\\text{CH}_3\\text{CO})_2\\text{O}$ acetylates $-\\text{NH}_2$ to $-\\text{NHCOCH}_3$.\n3. $\\text{Br}_2/\\text{AlBr}_3$ monobrominates *ortho* to $-\\text{NHCOCH}_3$.\n4. $\\text{H}_3\\text{O}^+$ hydrolyses the amide to give **$P =$ $2$-bromo-$4$-methylaniline** ($\\text{C}_7\\text{H}_8\\text{NBr}$, molar mass $= 84 + 8 + 14 + 80 = 186\\text{ g mol}^{-1}$).\n\nEach mole of $P$ yields $1$ mole of $\\text{AgBr}$ ($188\\text{ g mol}^{-1}$):\n$$m_{\\text{AgBr}} = \\frac{1.0}{186} \\times 188 \\approx 1.01\\text{ g} \\approx 1\\text{ g}$$',
  },
];
