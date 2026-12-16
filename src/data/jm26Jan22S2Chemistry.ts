import type { Question } from '../types/exam';
import { JEE_2026_22JAN_S2_TEST_ID } from './jm26Jan22S2Physics';

const IMG = '/assets/jee-main-2026-22jan-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-22j2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_22JAN_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (22 Jan Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_22JAN_S2_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Some Basic Concepts of Chemistry', 'Limiting Reagent and Stoichiometry', 'Easy'),
    prompt:
      '$\\mathrm{A + 2B \\longrightarrow AB_2}$\n\n$36.0\\,\\mathrm{g}$ of $\\mathrm{A}$ (Molar mass: $60\\,\\mathrm{g\\,mol^{-1}}$) and $56.0\\,\\mathrm{g}$ of $\\mathrm{B}$ (Molar mass: $80\\,\\mathrm{g\\,mol^{-1}}$) are allowed to react. Which of the following statements are correct?\n\nA. $\\mathrm{A}$ is the limiting reagent.\nB. $77.0\\,\\mathrm{g}$ of $\\mathrm{AB_2}$ is formed.\nC. Molar mass of $\\mathrm{AB_2}$ is $140\\,\\mathrm{g\\,mol^{-1}}$.\nD. $15.0\\,\\mathrm{g}$ of $\\mathrm{A}$ is left unreacted after the completion of reaction.\n\nChoose the correct answer from the options given below:',
    options: [
      'C and D Only',
      'A and B Only',
      'A and C Only',
      'B and D Only',
    ],
    correctIndex: 3,
    explanation:
      'Initial moles: $n_A = 36/60 = 0.60\\,\\mathrm{mol}$ and $n_B = 56/80 = 0.70\\,\\mathrm{mol}$. Since $1\\,\\mathrm{mol}$ of $\\mathrm{A}$ needs $2\\,\\mathrm{mol}$ of $\\mathrm{B}$, $\\mathrm{B}$ is the limiting reagent (A is false). Moles of $\\mathrm{AB_2}$ formed $= 0.70/2 = 0.35\\,\\mathrm{mol}$ with molar mass $60 + 2(80) = 220\\,\\mathrm{g\\,mol^{-1}}$ (C is false), giving mass $0.35 \\times 220 = 77.0\\,\\mathrm{g}$ (B is true). Unreacted $\\mathrm{A} = (0.60 - 0.35)\\times 60 = 15.0\\,\\mathrm{g}$ (D is true).',
  },
  {
    ...base(27, 'Structure of Atom', 'Hydrogen Emission Spectrum', 'Easy'),
    prompt:
      'The energy of first (lowest) Balmer line of $\\mathrm{H}$ atom is $x\\,\\mathrm{J}$. The energy (in $\\mathrm{J}$) of second Balmer line of $\\mathrm{H}$ atom is:',
    options: ['$1.35x$', '$x^2$', '$2x$', '$\\dfrac{x}{1.35}$'],
    correctIndex: 0,
    explanation:
      'The first Balmer line corresponds to $n = 3 \\to 2$ ($E_1 \\propto \\frac{1}{4} - \\frac{1}{9} = \\frac{5}{36}$) and the second to $n = 4 \\to 2$ ($E_2 \\propto \\frac{1}{4} - \\frac{1}{16} = \\frac{3}{16}$). Thus $\\dfrac{E_2}{E_1} = \\dfrac{3/16}{5/36} = \\dfrac{27}{20} = 1.35$, giving $E_2 = 1.35x\\,\\mathrm{J}$.',
  },
  {
    ...base(28, 'Classification of Elements and Periodicity', 'Ionization and Electron Gain Enthalpy', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** $\\mathrm{C < O < N < F}$ is the correct order in terms of first ionization enthalpy values.\n\n**Statement II:** $\\mathrm{S > Se > Te > Po > O}$ is the correct order in terms of the magnitude of electron gain enthalpy values.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
      'Both Statement I and Statement II are true',
    ],
    correctIndex: 3,
    explanation:
      'Across Period 2, $\\mathrm{N}$ ($2p^3$, half-filled) has a higher first ionization enthalpy than $\\mathrm{O}$ ($2p^4$), so $\\mathrm{C < O < N < F}$ is true. In Group 16, strong inter-electronic repulsion in oxygen’s compact $2p$ subshell makes its electron gain enthalpy magnitude the smallest in the group, giving $\\mathrm{S > Se > Te > Po > O}$. Both statements are true.',
  },
  {
    ...base(29, 'Chemical Bonding and Molecular Structure', 'Dipole Moment and Lone Pairs', 'Easy'),
    prompt:
      'Among $\\mathrm{H_2S}$, $\\mathrm{H_2O}$, $\\mathrm{NF_3}$, $\\mathrm{NH_3}$ and $\\mathrm{CHCl_3}$, identify the molecule ($X$) with lowest dipole moment value. The number of lone pairs of electrons present on the central atom of the molecule ($X$) is:',
    options: ['$0$', '$3$', '$2$', '$1$'],
    correctIndex: 3,
    explanation:
      'In $\\mathrm{NF_3}$ ($\\mu \\approx 0.24\\,\\mathrm{D}$), the resultant of the three polar $\\mathrm{N-F}$ bond dipoles opposes the orbital dipole of the lone pair on nitrogen, yielding the lowest dipole moment among the five molecules ($\\mathrm{H_2S} \\approx 0.97\\,\\mathrm{D}$, $\\mathrm{CHCl_3} \\approx 1.04\\,\\mathrm{D}$, $\\mathrm{NH_3} \\approx 1.42\\,\\mathrm{D}$, $\\mathrm{H_2O} \\approx 1.85\\,\\mathrm{D}$). Central nitrogen in $\\mathrm{NF_3}$ has $1$ lone pair.',
  },
  {
    ...base(30, 'Equilibrium', 'Buffer Solutions', 'Moderate'),
    prompt:
      'Which of the following mixture gives a buffer solution with $\\mathrm{pH} = 9.25$?\n\nGiven: $\\mathrm{p}K_b(\\mathrm{NH_4OH}) = 4.75$',
    options: [
      '$0.2\\,\\mathrm{M\\,NH_4OH}\\,(0.5\\,\\mathrm{L}) + 0.1\\,\\mathrm{M\\,HCl}\\,(0.5\\,\\mathrm{L})$',
      '$0.2\\,\\mathrm{M\\,NH_4OH}\\,(0.4\\,\\mathrm{L}) + 0.1\\,\\mathrm{M\\,HCl}\\,(1\\,\\mathrm{L})$',
      '$0.4\\,\\mathrm{M\\,NH_4OH}\\,(1\\,\\mathrm{L}) + 0.1\\,\\mathrm{M\\,HCl}\\,(1\\,\\mathrm{L})$',
      '$0.5\\,\\mathrm{M\\,NH_4OH}\\,(0.2\\,\\mathrm{L}) + 0.2\\,\\mathrm{M\\,HCl}\\,(0.5\\,\\mathrm{L})$',
    ],
    correctIndex: 0,
    explanation:
      'For $\\mathrm{pH} = 9.25$, $\\mathrm{pOH} = 14 - 9.25 = 4.75 = \\mathrm{p}K_b$, which requires equimolar amounts of weak base ($\\mathrm{NH_4OH}$) and its conjugate salt ($\\mathrm{NH_4Cl}$) after neutralization. In Option (A), $0.10\\,\\mathrm{mol}$ $\\mathrm{NH_4OH}$ reacts with $0.05\\,\\mathrm{mol}$ $\\mathrm{HCl}$ to leave $0.05\\,\\mathrm{mol}$ $\\mathrm{NH_4OH}$ and $0.05\\,\\mathrm{mol}$ $\\mathrm{NH_4Cl}$.',
  },
  {
    ...base(31, 'Practical Chemistry', 'Volumetric Analysis and Primary Standards', 'Moderate'),
    prompt:
      'Identify the correct statements:\n\nA. Hydrated salts can be used as primary standard.\nB. Primary standard should not undergo any reaction with air.\nC. Reactions of primary standard with another substance should be instantaneous and stoichiometric.\nD. Primary standard should not be soluble in water.\nE. Primary standard should have low relative molar mass.\n\nChoose the correct answer from the options given below:',
    options: [
      'A, B, C and E Only',
      'A, B and E Only',
      'A, B and C Only',
      'D and E Only',
    ],
    correctIndex: 2,
    explanation:
      'Certain stable hydrated salts (e.g., $\\mathrm{H_2C_2O_4\\cdot 2H_2O}$ and Mohr’s salt) serve as primary standards (A is true). A primary standard must remain unaffected by atmospheric moisture/$\\mathrm{CO_2}$ (B is true) and react rapidly and stoichiometrically (C is true). It must be readily soluble and possess a high molar mass to minimize weighing errors, so D and E are false.',
  },
  {
    ...base(32, 'The p-Block Elements', 'Oxides of Group 15 and Boron Halides', 'Moderate'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** Elements $X$ and $Y$ are the most and least electronegative elements, respectively among $\\mathrm{N}$, $\\mathrm{As}$, $\\mathrm{Sb}$ and $\\mathrm{P}$. The nature of the oxides $X_2\\mathrm{O}_3$ and $Y_2\\mathrm{O}_3$ is acidic and amphoteric, respectively.\n\n**Statement II:** $\\mathrm{BCl_3}$ is covalent in nature and gets hydrolysed in water. It produces $[\\mathrm{B(OH)_4}]^-$ and $[\\mathrm{B(H_2O)_6}]^{3+}$ in aqueous medium.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are false',
      'Both Statement I and Statement II are true',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 2,
    explanation:
      'Among $\\mathrm{N, P, As, Sb}$, electronegativity decreases down the group, so $X = \\mathrm{N}$ ($\\mathrm{N_2O_3}$ is acidic) and $Y = \\mathrm{Sb}$ ($\\mathrm{Sb_2O_3}$ is amphoteric); Statement I is true. Boron lacks vacant $d$-orbitals and cannot expand its covalency beyond $4$, so $\\mathrm{BCl_3}$ hydrolyzes to $\\mathrm{H_3BO_3}$ and does not form $[\\mathrm{B(H_2O)_6}]^{3+}$; Statement II is false.',
  },
  {
    ...base(33, 'Organic Chemistry: Basic Principles and Techniques', 'Kjeldahl Method of Estimation', 'Easy'),
    prompt:
      'When $1\\,\\mathrm{g}$ of compound ($X$) is subjected to Kjeldahl’s method for estimation of nitrogen, $15\\,\\mathrm{mL}$ of $1\\,\\mathrm{M}$ $\\mathrm{H_2SO_4}$ was neutralized by ammonia evolved. The percentage of nitrogen in compound ($X$) is:',
    options: ['$0.21$', '$21$', '$42$', '$0.42$'],
    correctIndex: 2,
    explanation:
      'Equivalents of $\\mathrm{H_2SO_4}$ neutralized $= 15\\,\\mathrm{mL} \\times 2\\,\\mathrm{N} = 30\\,\\mathrm{meq} = 0.030\\,\\mathrm{mol}$ of $\\mathrm{NH_3}$ (and hence $\\mathrm{N}$). Therefore $\\%\\mathrm{N} = \\dfrac{0.030 \\times 14}{1.0} \\times 100 = 42\\%$.',
  },
  {
    ...base(34, 'Organic Chemistry: Basic Principles and Techniques', 'IUPAC Nomenclature', 'Easy'),
    prompt: 'The IUPAC name of the following compound is:',
    imageUrl: `${IMG}/q34.png`,
    options: [
      'n-propyl-2-bromo-5-methylheptanoate',
      'n-propyl-1-bromo-4-methylhexanoate',
      '2-bromo-5-methylpropanoate',
      '2-bromo-5-methylhexylpropanoate',
    ],
    correctIndex: 0,
    explanation:
      'The compound is an ester whose alkoxy group is $n$-propyl ($-\\mathrm{OCH_2CH_2CH_3}$). Starting from the ester carbonyl as $\\mathrm{C1}$, the longest continuous acyl chain has $7$ carbons (heptanoate) with a bromo substituent at $\\mathrm{C2}$ and a methyl substituent at $\\mathrm{C5}$, giving $n$-propyl-2-bromo-5-methylheptanoate.',
  },
  {
    ...base(35, 'Hydrocarbons', 'Synthesis and Alkylation of Alkynes', 'Moderate'),
    prompt: 'Consider the following reaction:\n\nThe product $Y$ formed is:',
    imageUrl: `${IMG}/q35.png`,
    options: [
      '5-methylhex-2-yne',
      'Isopropylbut-1-yne',
      '2-methylhex-3-yne',
      '2-methylhex-2-yne',
    ],
    correctIndex: 2,
    explanation:
      'Double dehydrohalogenation of $1,2$-dibromobutane with $2\\,\\mathrm{NaNH_2}$ gives but-1-yne ($X$). Subsequent deprotonation by $\\mathrm{NaNH_2}$ generates the acetylide anion, which upon alkylation with $2$-bromopropane yields $2$-methylhex-3-yne ($Y$).',
    explanationImageUrl: `${IMG}/q35-sol.png`,
  },
  {
    ...base(36, 'Solutions', 'Concentration Terms and Mole Fraction', 'Easy'),
    prompt:
      'At $T\\,(\\mathrm{K})$, $100\\,\\mathrm{g}$ of $98\\%$ $\\mathrm{H_2SO_4\\,(w/w)}$ aqueous solution is mixed with $100\\,\\mathrm{g}$ of $49\\%$ $\\mathrm{H_2SO_4\\,(w/w)}$ aqueous solution. What is the mole fraction of $\\mathrm{H_2SO_4}$ in the resultant solution?\n\n(Given: Atomic mass $\\mathrm{H} = 1\\,\\mathrm{u}$; $\\mathrm{S} = 32\\,\\mathrm{u}$; $\\mathrm{O} = 16\\,\\mathrm{u}$). (Assume that temperature after mixing remains constant)',
    options: ['$0.663$', '$0.9$', '$0.337$', '$0.1$'],
    correctIndex: 2,
    explanation:
      'Total mass of $\\mathrm{H_2SO_4} = 98 + 49 = 147\\,\\mathrm{g} \\Rightarrow n(\\mathrm{H_2SO_4}) = 147/98 = 1.50\\,\\mathrm{mol}$. Total mass of water $= 2 + 51 = 53\\,\\mathrm{g} \\Rightarrow n(\\mathrm{H_2O}) = 53/18 \\approx 2.944\\,\\mathrm{mol}$. Hence $x(\\mathrm{H_2SO_4}) = \\dfrac{1.50}{1.50 + 2.944} \\approx 0.337$.',
  },
  {
    ...base(37, 'Electrochemistry', 'Electrode Potentials and Reducing Power', 'Easy'),
    prompt:
      'Consider the following reduction processes:\n\n$\\mathrm{Al^{3+} + 3e^- \\longrightarrow Al(s)},\\; E^\\circ = -1.66\\,\\mathrm{V}$\n$\\mathrm{Fe^{3+} + e^- \\longrightarrow Fe^{2+}},\\; E^\\circ = +0.77\\,\\mathrm{V}$\n$\\mathrm{Co^{3+} + e^- \\longrightarrow Co^{2+}},\\; E^\\circ = +1.81\\,\\mathrm{V}$\n$\\mathrm{Cr^{3+} + 3e^- \\longrightarrow Cr(s)},\\; E^\\circ = -0.74\\,\\mathrm{V}$\n\nThe tendency to act as reducing agent decreases in the order:',
    options: [
      '$\\mathrm{Al > Cr > Fe^{2+} > Co^{2+}}$',
      '$\\mathrm{Cr > Fe^{2+} > Al > Co^{2+}}$',
      '$\\mathrm{Al > Fe^{2+} > Cr > Co^{2+}}$',
      '$\\mathrm{Al > Cr > Co^{2+} > Fe^{2+}}$',
    ],
    correctIndex: 0,
    explanation:
      'A more negative standard reduction potential means the reduced form oxidizes more readily and is therefore a stronger reducing agent. Ordering from lowest to highest $E^\\circ_{\\text{red}}$ ($-1.66 < -0.74 < +0.77 < +1.81\\,\\mathrm{V}$) gives $\\mathrm{Al > Cr > Fe^{2+} > Co^{2+}}$.',
  },
  {
    ...base(38, 'Chemical Kinetics', 'Arrhenius Equation', 'Easy'),
    prompt:
      'Correct statements regarding Arrhenius equation among the following are:\n\nA. Factor $e^{-E_a/RT}$ corresponds to fraction of molecules having kinetic energy less than $E_a$.\nB. At a given temperature, lower the $E_a$, faster is the reaction.\nC. Increase in temperature by about $10^\\circ\\mathrm{C}$ doubles the rate of reaction.\nD. Plot of $\\log k$ vs $\\dfrac{1}{T}$ gives a straight line with slope $= -\\dfrac{E_a}{R}$.\n\nChoose the correct answer from the options given below:',
    options: [
      'B and D Only',
      'A and B Only',
      'B and C only',
      'A and C Only',
    ],
    correctIndex: 2,
    explanation:
      'The Boltzmann factor $e^{-E_a/RT}$ represents the fraction of molecules with kinetic energy equal to or greater than $E_a$ (A is false). Lower activation energy yields a larger rate constant $k$ (B is true), and raising temperature by $10^\\circ\\mathrm{C}$ typically doubles the rate (C is true). A plot of $\\log_{10} k$ vs $1/T$ has slope $-\\dfrac{E_a}{2.303R}$, not $-\\dfrac{E_a}{R}$ (D is false).',
  },
  {
    ...base(39, 'The d- and f-Block Elements', 'Ionization Enthalpies of Transition Metals', 'Moderate'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** The first ionization enthalpy of $\\mathrm{Cr}$ is lower than that of $\\mathrm{Mn}$.\n\n**Statement II:** The second and third ionization enthalpies of $\\mathrm{Cr}$ are higher than those of $\\mathrm{Mn}$.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
      'Statement I is true but Statement II is false',
    ],
    correctIndex: 3,
    explanation:
      'Removing the first electron from $\\mathrm{Cr}$ ($3d^5 4s^1$) takes less energy than from $\\mathrm{Mn}$ ($3d^5 4s^2$), so Statement I is true. For $\\mathrm{IE_2}$, removing from half-filled $\\mathrm{Cr^+}$ ($3d^5$) exceeds $\\mathrm{Mn^+}$ ($3d^5 4s^1$), but for $\\mathrm{IE_3}$, removing from half-filled $\\mathrm{Mn^{2+}}$ ($3d^5$) is higher than from $\\mathrm{Cr^{2+}}$ ($3d^4$). Thus Statement II is false.',
  },
  {
    ...base(40, 'Coordination Compounds', 'Geometry, Magnetism and CFSE', 'Moderate'),
    prompt:
      '$[\\mathrm{Ni(PPh_3)_2Cl_2}]$ is a paramagnetic complex. Identify the INCORRECT statements about this complex.\n\nA. The complex exhibits geometrical isomerism.\nB. The complex is white in colour.\nC. The calculated spin-only magnetic moment of the complex is $2.84\\,\\mathrm{BM}$.\nD. The calculated CFSE (Crystal Field Stabilization Energy) of $\\mathrm{Ni}$ in this complex is $-0.8\\,\\Delta_o$.\nE. The geometrical arrangement of ligands in this complex is similar to that in $\\mathrm{Ni(CO)_4}$.\n\nChoose the correct answer from the options given below:',
    options: [
      'C, D and E Only',
      'C and D Only',
      'A, B and D Only',
      'A and B Only',
    ],
    correctIndex: 2,
    explanation:
      'Because the $4$-coordinate $d^8$ $\\mathrm{Ni(II)}$ complex is paramagnetic, it is tetrahedral ($sp^3$, like $\\mathrm{Ni(CO)_4}$, so E is true) with $2$ unpaired electrons ($\\mu = \\sqrt{8} \\approx 2.83\\text{–}2.84\\,\\mathrm{BM}$, so C is true). Tetrahedral $\\mathrm{MA_2B_2}$ complexes do not show geometrical isomerism (A is incorrect), the complex is colored due to $d\\text{–}d$ transitions (B is incorrect), and its tetrahedral CFSE is $-0.8\\,\\Delta_t$, not $-0.8\\,\\Delta_o$ (D is incorrect).',
  },
  {
    ...base(41, 'Haloalkanes and Haloarenes', 'Elimination and Alkyne Hydration', 'Moderate'),
    prompt:
      'The dibromo compound $[P]$ (molecular formula: $\\mathrm{C_9H_{10}Br_2}$) when heated with excess sodamide followed by treatment with dilute $\\mathrm{HCl}$ gives $[Q]$. On warming $[Q]$ with mercuric sulphate and dilute sulphuric acid yields $[R]$ which gives positive Iodoform test but negative Tollen’s test. The compound $[P]$ is:',
    options: ['Structure (A)', 'Structure (B)', 'Structure (C)', 'Structure (D)'],
    optionImages: [
      `${IMG}/q41a.png`,
      `${IMG}/q41b.png`,
      `${IMG}/q41c.png`,
      `${IMG}/q41d.png`,
    ],
    correctIndex: 3,
    explanation:
      'A positive iodoform test and negative Tollens’ test identify $[R]$ as a methyl ketone ($\\mathrm{Ar-COCH_3}$), formed by Markovnikov hydration of a terminal aryl alkyne $[Q]$ ($\\mathrm{Ar-C\\equiv CH}$). Among the options matching $\\mathrm{C_9H_{10}Br_2}$, the gem-dibromide in Option (D) undergoes double dehydrohalogenation with excess $\\mathrm{NaNH_2}$ to give $4$-ethynyltoluene ($[Q]$), which hydrates to $4$-methylacetophenone ($[R]$).',
    explanationImageUrl: `${IMG}/q41-sol.png`,
  },
  {
    ...base(42, 'Alcohols, Phenols and Ethers', 'Preparation of Alcohols', 'Moderate'),
    prompt:
      '$3,3$-Dimethyl-$2$-butanol cannot be prepared by:\n\nChoose the correct answer from the options given below:',
    imageUrl: `${IMG}/q42.png`,
    options: [
      'B and C Only',
      'B and E Only',
      'B Only',
      'B, C and E Only',
    ],
    correctIndex: 1,
    explanation:
      'Reactions A (Grignard addition to $2,2$-dimethylpropanal), C (reductive ozonolysis to $3,3$-dimethylbutan-$2$-one followed by $\\mathrm{NaBH_4}$ reduction), and D ($\\mathrm{LiAlH_4}$ reduction of pinacolone) all produce $3,3$-dimethyl-$2$-butanol. Acid-catalyzed hydration in B proceeds via carbocation rearrangement to a tertiary alcohol (with a different carbon skeleton), while $\\mathrm{Hg^{2+}/H^+}$ hydration of the alkyne in E produces the ketone pinacolone rather than an alcohol.',
    explanationImageUrl: `${IMG}/q42-sol.png`,
  },
  {
    ...base(43, 'Aldehydes, Ketones and Carboxylic Acids', 'Cross-Aldol and Cannizzaro Reactions', 'Moderate'),
    prompt:
      'The compound $A$, $\\mathrm{C_8H_8O_2}$ reacts with acetophenone to form a single product via cross-Aldol condensation. The compound $A$ on reaction with conc. $\\mathrm{NaOH}$ forms a substituted benzyl alcohol as one of the two products. The compound $A$ is:',
    options: [
      '2-hydroxy acetophenone',
      '4-methyl benzoic acid',
      '4-methoxy benzaldehyde',
      '4-hydroxy benzaldehyde',
    ],
    correctIndex: 2,
    explanation:
      'Undergoing the Cannizzaro reaction with conc. $\\mathrm{NaOH}$ to yield a substituted benzyl alcohol and forming a single cross-aldol product with acetophenone implies $A$ is an aromatic aldehyde lacking $\\alpha$-hydrogens. Matching the molecular formula $\\mathrm{C_8H_8O_2}$ uniquely identifies $4$-methoxybenzaldehyde ($4$-hydroxybenzaldehyde is $\\mathrm{C_7H_6O_2}$).',
    explanationImageUrl: `${IMG}/q43-sol.png`,
  },
  {
    ...base(44, 'Amines', 'Acylation and Amide Reduction', 'Easy'),
    prompt: 'The final product $[B]$ is:',
    imageUrl: `${IMG}/q44.png`,
    options: ['Structure (A)', 'Structure (B)', 'Structure (C)', 'Structure (D)'],
    optionImages: [
      `${IMG}/q44a.png`,
      `${IMG}/q44b.png`,
      `${IMG}/q44c.png`,
      `${IMG}/q44d.png`,
    ],
    correctIndex: 3,
    explanation:
      'Schotten–Baumann benzoylation of cyclohexylmethanamine with $\\mathrm{C_6H_5COCl/NaOH}$ gives the secondary amide $N$-(cyclohexylmethyl)benzamide ($[A]$). Complete reduction of the amide carbonyl ($-\\mathrm{CONH}-$) by $\\mathrm{LiAlH_4/H_2O}$ yields the secondary amine $N$-benzyl-1-cyclohexylmethanamine, shown in Option (D).',
  },
  {
    ...base(45, 'Biomolecules', 'Reactions of Glucose', 'Easy'),
    prompt:
      'Match List - I with List - II.\n\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I (Reaction of Glucose with)',
      rightTitle: 'List - II (Product formed)',
      leftItems: [
        { label: 'A', text: 'Hydroxylamine' },
        { label: 'B', text: '$\\mathrm{Br_2}$ water' },
        { label: 'C', text: 'Excess acetic anhydride' },
        { label: 'D', text: 'Concentrated $\\mathrm{HNO_3}$' },
      ],
      rightItems: [
        { label: 'I', text: 'Gluconic acid' },
        { label: 'II', text: 'Glucose pentaacetate' },
        { label: 'III', text: 'Saccharic acid' },
        { label: 'IV', text: 'Glucoxime' },
      ],
    },
    options: [
      'A-III, B-I, C-IV, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-IV, B-III, C-II, D-I',
      'A-IV, B-I, C-II, D-III',
    ],
    correctIndex: 3,
    explanation:
      'Glucose condenses with $\\mathrm{NH_2OH}$ to form glucoxime (A–IV), is mildly oxidized by $\\mathrm{Br_2}$ water to gluconic acid (B–I), is fully acetylated by excess acetic anhydride to glucose pentaacetate (C–II), and is strongly oxidized by conc. $\\mathrm{HNO_3}$ to saccharic acid (D–III).',
  },
  {
    ...base(46, 'Thermodynamics', 'Born-Haber Cycle', 'Easy', 'numerical'),
    prompt:
      'If the enthalpy of sublimation of $\\mathrm{Li}$ is $155\\,\\mathrm{kJ\\,mol^{-1}}$, enthalpy of dissociation of $\\mathrm{F_2}$ is $150\\,\\mathrm{kJ\\,mol^{-1}}$, ionization enthalpy of $\\mathrm{Li}$ is $520\\,\\mathrm{kJ\\,mol^{-1}}$, electron gain enthalpy of $\\mathrm{F}$ is $-313\\,\\mathrm{kJ\\,mol^{-1}}$, standard enthalpy of formation of $\\mathrm{LiF}$ is $-594\\,\\mathrm{kJ\\,mol^{-1}}$. The magnitude of lattice enthalpy of $\\mathrm{LiF}$ is ______ $\\mathrm{kJ\\,mol^{-1}}$. (Nearest Integer)',
    numericalAnswer: '1031',
    explanation:
      'By the Born–Haber cycle, $\\Delta_f H^\\circ(\\mathrm{LiF}) = \\Delta_{\\text{sub}}H(\\mathrm{Li}) + \\frac{1}{2}\\Delta_{\\text{diss}}H(\\mathrm{F_2}) + \\mathrm{IE}(\\mathrm{Li}) + \\Delta_{\\text{eg}}H(\\mathrm{F}) - U$. Substituting values: $-594 = 155 + 75 + 520 - 313 - U = 437 - U \\Rightarrow U = 437 + 594 = 1031\\,\\mathrm{kJ\\,mol^{-1}}$.',
  },
  {
    ...base(47, 'Electrochemistry', 'Nernst Equation and pH Dependence', 'Moderate', 'numerical'),
    prompt:
      'Consider the following electrochemical cell:\n\n$\\mathrm{Pt\\,|\\,O_2(g)\\,(1\\,bar)\\,|\\,HCl(aq)\\,||\\,M^{2+}(aq,\\,1.0\\,M)\\,|\\,M(s)}$\n\nThe $\\mathrm{pH}$ above which oxygen gas would start to evolve at anode is ______ (nearest integer).\n\n(Given standard reduction potentials: $E^\\circ_{\\mathrm{M^{2+}/M}} = 0.994\\,\\mathrm{V}$ and $E^\\circ_{\\mathrm{O_2/H_2O}} = 1.23\\,\\mathrm{V}$)',
    numericalAnswer: '4',
    explanation:
      'For the $\\mathrm{O_2/H_2O}$ electrode ($\\mathrm{O_2 + 4H^+ + 4e^- \\rightleftharpoons 2H_2O}$), the reduction potential at $P_{\\mathrm{O_2}} = 1\\,\\mathrm{bar}$ is $E_{\\text{anode}} = 1.23 - \\dfrac{0.059}{4}\\log\\dfrac{1}{[\\mathrm{H^+}]^4} = 1.23 - 0.059\\,\\mathrm{pH}$. Oxygen evolution becomes spontaneous when $E_{\\text{cell}} = E_{\\text{cathode}} - E_{\\text{anode}} > 0$, i.e., $0.994 > 1.23 - 0.059\\,\\mathrm{pH} \\Rightarrow \\mathrm{pH} > \\dfrac{0.236}{0.059} = 4$.',
  },
  {
    ...base(48, 'Chemical Kinetics', 'Activation Energy from Arrhenius Plot', 'Easy', 'numerical'),
    prompt:
      'Consider $\\mathrm{A \\xrightarrow{k_1} B}$ and $\\mathrm{C \\xrightarrow{k_2} D}$ are two reactions. If the rate constant ($k_1$) of the $\\mathrm{A \\to B}$ reaction can be expressed by the following equation $\\log_{10} k = 14.34 - \\dfrac{1.5 \\times 10^4}{T/\\mathrm{K}}$ and activation energy of $\\mathrm{C \\to D}$ reaction ($E_{a_2}$) is $\\dfrac{1}{5}$th of the $\\mathrm{A \\to B}$ reaction ($E_{a_1}$), then the value of $E_{a_2}$ is ______ $\\mathrm{kJ\\,mol^{-1}}$. (Nearest Integer)',
    numericalAnswer: '57',
    explanation:
      'Comparing with $\\log_{10} k = \\log_{10} A - \\dfrac{E_{a_1}}{2.303 R T}$ gives $\\dfrac{E_{a_1}}{2.303 R} = 1.5 \\times 10^4\\,\\mathrm{K}$. Hence $E_{a_1} = 1.5\\times 10^4 \\times 2.303 \\times 8.314 \\approx 287.2\\,\\mathrm{kJ\\,mol^{-1}}$, so $E_{a_2} = \\dfrac{E_{a_1}}{5} \\approx 57.4 \\approx 57\\,\\mathrm{kJ\\,mol^{-1}}$.',
  },
  {
    ...base(49, 'The d- and f-Block Elements', 'Oxides of 3d Transition Metals', 'Easy', 'numerical'),
    prompt:
      'Among the following oxides of $3d$ elements, the number of mixed oxides are ______.\n\n$\\mathrm{Ti_2O_3,\\; V_2O_4,\\; Cr_2O_3,\\; Mn_3O_4,\\; Fe_3O_4,\\; Fe_2O_3,\\; Co_3O_4}$',
    numericalAnswer: '3',
    explanation:
      'Mixed oxides contain the metal in two distinct oxidation states: $\\mathrm{Mn_3O_4}$ ($\\mathrm{MnO\\cdot Mn_2O_3}$), $\\mathrm{Fe_3O_4}$ ($\\mathrm{FeO\\cdot Fe_2O_3}$), and $\\mathrm{Co_3O_4}$ ($\\mathrm{CoO\\cdot Co_2O_3}$). The remaining four are simple oxides, giving $3$ mixed oxides.',
  },
  {
    ...base(50, 'Amines', 'Benzoylation Stoichiometry and Yield', 'Moderate', 'numerical'),
    prompt:
      'The mass of benzanilide obtained from the benzoylation reaction of $5.8\\,\\mathrm{g}$ of aniline, if yield of product is $82\\%$, is ______ $\\mathrm{g}$ (nearest integer). (Given molar mass in $\\mathrm{g\\,mol^{-1}}$: $\\mathrm{H}: 1$, $\\mathrm{C}: 12$, $\\mathrm{N}: 14$, $\\mathrm{O}: 16$)',
    numericalAnswer: '10',
    explanation:
      'Aniline ($\\mathrm{C_6H_5NH_2}$, $M = 93\\,\\mathrm{g\\,mol^{-1}}$) converts $1:1$ to benzanilide ($\\mathrm{C_6H_5NHCOC_6H_5}$, $M = 197\\,\\mathrm{g\\,mol^{-1}}$). Actual mass obtained $= \\dfrac{5.8}{93} \\times 197 \\times 0.82 \\approx 10.08 \\approx 10\\,\\mathrm{g}$.',
  },
];
