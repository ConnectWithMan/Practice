import type { Question } from '../types/exam';
import { JEE_2026_24JAN_S2_TEST_ID } from './jm26Jan24S2Physics';

const IMG = '/assets/jee-main-2026-24jan-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-24j2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_24JAN_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (24 Jan Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_24JAN_S2_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Structure of Atom', 'Hydrogen-like Atomic Spectrum (Li2+)', 'Easy'),
    prompt:
      'The wavelength of spectral line obtained in the spectrum of $\\text{Li}^{2+}$ ion, when the transition takes place between two levels whose sum is $4$ and difference is $2$, is:',
    options: [
      '$1.14 \\times 10^{-7}\\text{ cm}$',
      '$1.14 \\times 10^{-6}\\text{ cm}$',
      '$2.28 \\times 10^{-7}\\text{ cm}$',
      '$2.28 \\times 10^{-6}\\text{ cm}$',
    ],
    correctIndex: 1,
    explanation:
      'Let the two energy levels be $n_1$ and $n_2$ ($n_2 > n_1$). From $n_2 + n_1 = 4$ and $n_2 - n_1 = 2$, we obtain $n_2 = 3$ and $n_1 = 1$.\n\nFor $\\text{Li}^{2+}$ ($Z = 3$), using the Rydberg equation with $R_H = 1.097 \\times 10^5\\text{ cm}^{-1}$:\n$$\\frac{1}{\\lambda} = R_H Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right) = 1.097 \\times 10^5 \\times 9 \\times \\left(1 - \\frac{1}{9}\\right) = 8.776 \\times 10^5\\text{ cm}^{-1}$$\n$$\\lambda = \\frac{1}{8.776 \\times 10^5}\\text{ cm} = 1.14 \\times 10^{-6}\\text{ cm}$$',
  },
  {
    ...base(27, 'p-Block Elements', 'Properties and Isotopes of Carbon', 'Easy'),
    prompt: 'Choose the INCORRECT statement:',
    options: [
      '$\\text{CO}_2$ is the most acidic oxide among the dioxides of group 14 elements.',
      'Carbon exhibits negative oxidation states along with $+4$ and $+2$.',
      'Carbon cannot exceed its covalency more than four.',
      'Among the isotopes of carbon, $^{13}\\text{C}$ is a radioactive isotope.',
    ],
    correctIndex: 3,
    explanation:
      'Carbon has three naturally occurring isotopes: $^{12}\\text{C}$ and $^{13}\\text{C}$ are both stable (non-radioactive), whereas $^{14}\\text{C}$ is the radioactive isotope used in radiocarbon dating.\n\nAll other statements are correct: acidity of group 14 dioxides decreases down the group (making $\\text{CO}_2$ the most acidic), carbon shows negative oxidation states (e.g., $-4$ in $\\text{CH}_4$) as well as $+2$ and $+4$, and lacking $d$-orbitals limits its maximum covalency to $4$.',
  },
  {
    ...base(28, 'Classification of Elements and Periodicity', 'Second Ionisation Enthalpy Trends', 'Easy'),
    prompt:
      'The correct order of $\\text{C}, \\text{N}, \\text{O}$ and $\\text{F}$ in terms of second ionisation potential is:',
    options: [
      '$\\text{C} < \\text{N} < \\text{F} < \\text{O}$',
      '$\\text{C} < \\text{O} < \\text{N} < \\text{F}$',
      '$\\text{C} < \\text{F} < \\text{N} < \\text{O}$',
      '$\\text{F} < \\text{N} < \\text{C} < \\text{O}$',
    ],
    correctIndex: 0,
    explanation:
      'The second ionisation potential ($\\text{IE}_2$) is the energy needed to remove an electron from the unipositive gaseous cation:\n- $\\text{C}^+ : 1s^2 2s^2 2p^1$\n- $\\text{N}^+ : 1s^2 2s^2 2p^2$\n- $\\text{O}^+ : 1s^2 2s^2 2p^3$ (extra-stable half-filled $2p$ subshell)\n- $\\text{F}^+ : 1s^2 2s^2 2p^4$\n\nMoving across the period, nuclear charge increases, so $\\text{C}^+ < \\text{N}^+ < \\text{F}^+$. However, removing an electron from the symmetrically half-filled $2p^3$ configuration of $\\text{O}^+$ requires more energy than from $\\text{F}^+$ ($2p^4$). Hence $\\text{C} < \\text{N} < \\text{F} < \\text{O}$.',
  },
  {
    ...base(29, 'Chemical Bonding and Molecular Structure', 'Molecular Orbital Theory: Bond Order and Magnetism', 'Easy'),
    prompt:
      'Pair of species among the following having the same bond order as well as paramagnetic character will be:',
    options: [
      '$\\text{O}_2^-,\\; \\text{N}_2^+$',
      '$\\text{O}_2^+,\\; \\text{N}_2^{2-}$',
      '$\\text{O}_2^-,\\; \\text{N}_2^-$',
      '$\\text{O}_2^+,\\; \\text{N}_2^-$',
    ],
    correctIndex: 3,
    explanation:
      'Evaluating bond order (BO) and unpaired electrons via Molecular Orbital Theory:\n- $\\text{O}_2^-$ ($17e^-$): $\\text{BO} = 1.5$, $1$ unpaired $e^-$ (paramagnetic)\n- $\\text{O}_2^+$ ($15e^-$): $\\text{BO} = 2.5$, $1$ unpaired $e^-$ (paramagnetic)\n- $\\text{N}_2^+$ ($13e^-$): $\\text{BO} = 2.5$, $1$ unpaired $e^-$ (paramagnetic)\n- $\\text{N}_2^-$ ($15e^-$): $\\text{BO} = 2.5$, $1$ unpaired $e^-$ (paramagnetic)\n- $\\text{N}_2^{2-}$ ($16e^-$): $\\text{BO} = 2.0$, $2$ unpaired $e^-$ (paramagnetic)\n\nAmong the given choices, $\\text{O}_2^+$ and $\\text{N}_2^-$ are isoelectronic ($15e^-$), both having $\\text{BO} = 2.5$ and paramagnetic character.',
  },
  {
    ...base(30, 'Chemical Thermodynamics', 'Enthalpy of Atomisation and Bond Dissociation Wavelength', 'Moderate'),
    prompt:
      'The heat of atomisation of methane and ethane are $x\\text{ kJ mol}^{-1}$ and $y\\text{ kJ mol}^{-1}$ respectively. The longest wavelength ($\\lambda$) of light capable of breaking the $\\text{C}-\\text{C}$ bond can be expressed in SI unit as:',
    options: [
      '$\\dfrac{N_A hc}{250(4y - 6x)}$',
      '$\\dfrac{hc}{1000}\\left(\\dfrac{y - 6x}{4}\\right)^{-1}$',
      '$\\dfrac{N_A hc}{250(y - 6x)}$',
      '$N_A hc\\left(y - \\dfrac{6x}{4}\\right)^{-1}$',
    ],
    correctIndex: 0,
    explanation:
      'Methane contains $4$ $\\text{C}-\\text{H}$ bonds, and ethane contains $1$ $\\text{C}-\\text{C}$ bond and $6$ $\\text{C}-\\text{H}$ bonds:\n$$4 E_{\\text{C}-\\text{H}} = x \\implies E_{\\text{C}-\\text{H}} = \\frac{x}{4}\\text{ kJ mol}^{-1}$$\n$$E_{\\text{C}-\\text{C}} + 6 E_{\\text{C}-\\text{H}} = y \\implies E_{\\text{C}-\\text{C}} = y - \\frac{6x}{4} = \\frac{4y - 6x}{4}\\text{ kJ mol}^{-1}$$\n\nConverting to $\\text{J mol}^{-1}$ gives $E_{\\text{C}-\\text{C}} = 250(4y - 6x)\\text{ J mol}^{-1}$, so the energy to break a single $\\text{C}-\\text{C}$ bond is $\\dfrac{250(4y - 6x)}{N_A}\\text{ J}$. Equating to $\\dfrac{hc}{\\lambda}$:\n$$\\lambda = \\frac{N_A hc}{250(4y - 6x)}$$',
  },
  {
    ...base(31, 'Equilibrium', 'Le Chatelier Principle and Equilibrium Moles', 'Easy'),
    prompt:
      'Consider the following gaseous equilibrium in a closed container of volume $V$ at $T(\\text{K})$:\n$$\\text{P}_2(g) + \\text{Q}_2(g) \\rightleftharpoons 2\\text{PQ}(g)$$\n$2$ moles each of $\\text{P}_2(g)$, $\\text{Q}_2(g)$ and $\\text{PQ}(g)$ are present at equilibrium. Now one mole each of $\\text{P}_2$ and $\\text{Q}_2$ are added to the equilibrium keeping the temperature at $T(\\text{K})$. The number of moles of $\\text{P}_2$, $\\text{Q}_2$ and $\\text{PQ}$ at the new equilibrium, respectively, are:',
    options: [
      '$1.66, 1.66, 1.66$',
      '$2.56, 1.62, 2.24$',
      '$2.67, 2.67, 2.67$',
      '$1.21, 2.24, 1.56$',
    ],
    correctIndex: 2,
    explanation:
      'Since $\\Delta n_g = 0$, the equilibrium constant is independent of volume:\n$$K_c = \\frac{[\\text{PQ}]^2}{[\\text{P}_2][\\text{Q}_2]} = \\frac{2^2}{2 \\times 2} = 1$$\n\nAfter adding $1\\text{ mol}$ each of $\\text{P}_2$ and $\\text{Q}_2$, the moles become $3, 3, 2$. Let $x$ moles of $\\text{P}_2$ react to reach the new equilibrium ($3 - x,\\; 3 - x,\\; 2 + 2x$):\n$$\\frac{(2 + 2x)^2}{(3 - x)^2} = 1 \\implies \\frac{2 + 2x}{3 - x} = 1 \\implies 3x = 1 \\implies x = \\frac{1}{3}$$\n\nNew equilibrium moles: $n_{\\text{P}_2} = n_{\\text{Q}_2} = 3 - \\frac{1}{3} = 2.67$ and $n_{\\text{PQ}} = 2 + \\frac{2}{3} = 2.67$.',
  },
  {
    ...base(32, 'Redox Reactions', 'Disproportionation of Chlorine in Cold Alkali', 'Easy'),
    prompt:
      'One mole of $\\text{Cl}_2(g)$ was passed into $2\\text{ L}$ of cold $2\\text{ M}$ $\\text{KOH}$ solution. After the reaction, the concentrations of $\\text{Cl}^-$, $\\text{ClO}^-$ and $\\text{OH}^-$ are respectively (assume volume remains constant):',
    options: [
      '$0.5\\text{ M},\\; 0.5\\text{ M},\\; 1\\text{ M}$',
      '$0.75\\text{ M},\\; 0.75\\text{ M},\\; 1\\text{ M}$',
      '$0.5\\text{ M},\\; 0.5\\text{ M},\\; 0.5\\text{ M}$',
      '$1\\text{ M},\\; 1\\text{ M},\\; 1\\text{ M}$',
    ],
    correctIndex: 0,
    explanation:
      'In cold dilute alkali, chlorine disproportionates as:\n$$\\text{Cl}_2 + 2\\text{OH}^- \\longrightarrow \\text{Cl}^- + \\text{ClO}^- + \\text{H}_2\\text{O}$$\n\nInitial moles: $n(\\text{Cl}_2) = 1\\text{ mol}$ and $n(\\text{OH}^-) = 2\\text{ L} \\times 2\\text{ M} = 4\\text{ mol}$.\n\nSince $\\text{Cl}_2$ is the limiting reagent, $2\\text{ mol}$ of $\\text{OH}^-$ are consumed and $1\\text{ mol}$ each of $\\text{Cl}^-$ and $\\text{ClO}^-$ are formed, leaving $2\\text{ mol}$ of unreacted $\\text{OH}^-$. Dividing by $V = 2\\text{ L}$:\n$$[\\text{Cl}^-] = 0.5\\text{ M},\\quad [\\text{ClO}^-] = 0.5\\text{ M},\\quad [\\text{OH}^-] = 1\\text{ M}$$',
  },
  {
    ...base(33, 'Organic Chemistry: Some Basic Principles', 'Electronic Effects, Resonance and Alkene Stability', 'Moderate'),
    prompt:
      'Find out the statements which are **not** true:\n\nA. Resonating structures with more number of covalent bonds and lesser charge separation are more stable.\nB. In electromeric effect, an unsaturated system shows $+E$ effect with nucleophile and $-E$ effect with electrophile.\nC. Inductive effect is responsible for high melting point, boiling point and dipole moment of polar compounds.\nD. The greater the number of alkyl groups attached to the doubly bonded carbon atoms, higher is the heat of hydrogenation.\nE. Stability of carbanion increases with the increase in $s$-character of the carbon carrying the negative charge.\n\nChoose the correct answer from the options given below:',
    options: ['B & D only', 'A, C & D only', 'B, D & E only', 'A, D & E only'],
    correctIndex: 0,
    explanation:
      'Evaluating each statement:\n- **A (True):** More covalent bonds and minimal formal charge separation stabilize a resonance contributor.\n- **B (False):** In the electromeric effect, $+E$ occurs when $\\pi$-electrons shift toward the attacking reagent (electrophile), while $-E$ occurs when they shift away from the attacking reagent (nucleophile) — the reverse of what is stated.\n- **C (True):** Permanent polarity induced by the inductive effect increases dipole moment and intermolecular dipole–dipole attractions, raising melting and boiling points.\n- **D (False):** More alkyl substituents stabilize an alkene via hyperconjugation, which **lowers** its heat of hydrogenation.\n- **E (True):** Greater $s$-character increases carbon electronegativity and better stabilizes a negative charge.\n\nThus only statements **B** and **D** are untrue.',
  },
  {
    ...base(34, 'Hydrocarbons', 'Conformational Analysis of n-Butane', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** There are several conformers for $n$-butane. Out of those conformers, (X) is the least stable and (Y) is the most stable conformer.\n\n**Statement II:** As the dihedral angle increases from $0^\\circ$ to $180^\\circ$, torsional strain decreases from (X) to (Y).\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    imageUrl: `${IMG}/q34.png`,
    options: [
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
    ],
    correctIndex: 1,
    explanation:
      'Conformer (X) is the **fully eclipsed** ($\\theta = 0^\\circ$) conformation of $n$-butane, where the two bulky $-\\text{CH}_3$ groups directly eclipse each other, producing maximum torsional and steric repulsion (least stable).\n\nConformer (Y) is the **anti (staggered)** ($\\theta = 180^\\circ$) conformation, where all bonds are staggered and the methyl groups are maximally separated (minimum torsional and steric strain, most stable).\n\nMoving from (X) to (Y), torsional strain drops from its maximum to its minimum. Hence both Statement I and Statement II are true.',
  },
  {
    ...base(35, 'Solutions', 'Raoult’s Law and Vapour Phase Composition', 'Easy'),
    prompt:
      'Two liquids $A$ and $B$ form an ideal solution at temperature $T\\text{ K}$. At $T\\text{ K}$, the vapour pressures of pure $A$ and $B$ are $55$ and $15\\text{ kN m}^{-2}$ respectively. What is the mole fraction of $A$ in a solution of $A$ and $B$ in equilibrium with a vapour in which the mole fraction of $A$ is $0.8$?',
    options: ['$0.340$', '$0.663$', '$0.5217$', '$0.480$'],
    correctIndex: 2,
    explanation:
      'By Raoult’s law and Dalton’s law, the vapour-phase mole fraction $y_A$ is related to the liquid-phase mole fraction $x_A$ by:\n$$y_A = \\frac{x_A P_A^0}{x_A P_A^0 + (1 - x_A) P_B^0}$$\n\nSubstituting $y_A = 0.8$, $P_A^0 = 55$, and $P_B^0 = 15$:\n$$0.8 = \\frac{55 x_A}{55 x_A + 15(1 - x_A)} = \\frac{55 x_A}{15 + 40 x_A}$$\n$$12 + 32 x_A = 55 x_A \\implies 23 x_A = 12 \\implies x_A = \\frac{12}{23} \\approx 0.5217$$',
  },
  {
    ...base(36, 'Solutions', 'Henry’s Law Calculation', 'Easy'),
    prompt:
      'At $298\\text{ K}$, the mole percentage of $\\text{N}_2(g)$ in air is $80\\%$. Water is in equilibrium with air at a pressure of $10\\text{ atm}$. What is the mole fraction of $\\text{N}_2(g)$ in water at $298\\text{ K}$? ($K_H$ for $\\text{N}_2$ is $6.5 \\times 10^7\\text{ mmHg}$)',
    options: [
      '$1.23 \\times 10^{-7}$',
      '$1.17 \\times 10^{-4}$',
      '$9.35 \\times 10^{5}$',
      '$9.35 \\times 10^{-5}$',
    ],
    correctIndex: 3,
    explanation:
      'Partial pressure of $\\text{N}_2$ above water:\n$$p_{\\text{N}_2} = 0.80 \\times 10\\text{ atm} = 8\\text{ atm} = 8 \\times 760\\text{ mmHg} = 6080\\text{ mmHg}$$\n\nUsing Henry’s law $p_{\\text{N}_2} = K_H x_{\\text{N}_2}$:\n$$x_{\\text{N}_2} = \\frac{6080}{6.5 \\times 10^7} = 9.35 \\times 10^{-5}$$',
  },
  {
    ...base(37, 'd- and f-Block Elements', 'Potassium Manganate Colour and Oxidation State', 'Easy'),
    prompt:
      '$X$ is an oxoanion of the lightest element of group 7 (in the periodic table). The metal is in $+6$ oxidation state in $X$. The color of the potassium salt of $X$ is:',
    options: ['purple', 'orange', 'yellow', 'green'],
    correctIndex: 3,
    explanation:
      'The lightest element of group 7 is manganese ($\\text{Mn}$). Its oxoanion in the $+6$ oxidation state is the manganate ion, $\\text{MnO}_4^{2-}$.\n\nIts potassium salt, potassium manganate ($\\text{K}_2\\text{MnO}_4$), is **dark green** in colour (unlike potassium permanganate $\\text{KMnO}_4$, where $\\text{Mn}$ is in $+7$ and the salt is deep purple).',
  },
  {
    ...base(38, 'Coordination Compounds', 'Crystal Field Splitting and Wavelength Absorbed', 'Easy'),
    prompt:
      'The wavelength of light absorbed for the following complexes are in the order:\n$$\\underset{\\text{(I)}}{[\\text{Co}(\\text{NH}_3)_6]^{3+}};\\; \\underset{\\text{(II)}}{[\\text{Co}(\\text{H}_2\\text{O})_6]^{3+}};\\; \\underset{\\text{(III)}}{[\\text{Co}(\\text{CN})_6]^{3-}};\\; \\underset{\\text{(IV)}}{[\\text{Co}(\\text{NH}_3)_5(\\text{H}_2\\text{O})]^{3+}};\\; \\underset{\\text{(V)}}{[\\text{CoF}_6]^{3-}}$$',
    options: [
      '$\\text{III} < \\text{I} < \\text{IV} < \\text{V} < \\text{II}$',
      '$\\text{III} < \\text{I} < \\text{IV} < \\text{II} < \\text{V}$',
      '$\\text{III} < \\text{I} < \\text{II} < \\text{IV} < \\text{V}$',
      '$\\text{III} < \\text{IV} < \\text{I} < \\text{II} < \\text{V}$',
    ],
    correctIndex: 1,
    explanation:
      'By the spectrochemical series, ligand field strength decreases in the order $\\text{CN}^- > \\text{NH}_3 > \\text{H}_2\\text{O} > \\text{F}^-$.\n\nThus the octahedral crystal field splitting energy $\\Delta_o$ decreases as:\n$$\\text{III } [\\text{Co}(\\text{CN})_6]^{3-} > \\text{I } [\\text{Co}(\\text{NH}_3)_6]^{3+} > \\text{IV } [\\text{Co}(\\text{NH}_3)_5(\\text{H}_2\\text{O})]^{3+} > \\text{II } [\\text{Co}(\\text{H}_2\\text{O})_6]^{3+} > \\text{V } [\\text{CoF}_6]^{3-}$$\n\nSince absorbed wavelength is inversely proportional to splitting energy ($\\lambda = hc/\\Delta_o$), the absorbed wavelength increases in the reverse order: $\\text{III} < \\text{I} < \\text{IV} < \\text{II} < \\text{V}$.',
  },
  {
    ...base(39, 'Aldehydes, Ketones and Carboxylic Acids', 'Hydrolysis of Vinyl Ethers and Carbonyl Tests', 'Moderate'),
    prompt:
      'The unsaturated ether on acidic hydrolysis produces carbonyl compounds as shown below:\n$$\\text{CH}_3-\\text{CH}=\\text{CH}-\\text{O}-\\text{CH}=\\text{CH}_2 \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{CH}_3-\\text{CH}_2-\\text{CH}=\\text{O} + \\text{O}=\\text{CH}-\\text{CH}_3$$\nBased on this, predict the solution/reagent that will help to distinguish $P$ and $Q$ obtained in the following reaction:',
    imageUrl: `${IMG}/q39.png`,
    options: [
      'Fehling solution',
      'Lucas reagent',
      '2, 4-DNP reagent',
      'Saturated $\\text{NaHSO}_3$ solution',
    ],
    correctIndex: 0,
    explanation:
      'Acid-catalysed hydrolysis of both vinyl ether linkages cleaves $\\text{CH}_3-\\text{CH}=\\text{CH}-\\text{O}-\\text{C}(\\text{CH}_3)=\\text{CH}_2$ into two enols that tautomerise into:\n- $P$: $\\text{CH}_3-\\text{CH}_2-\\text{CHO}$ (propanal, an aliphatic aldehyde)\n- $Q$: $\\text{CH}_3-\\text{CO}-\\text{CH}_3$ (acetone, a methyl ketone)\n\nEvaluating the reagents:\n- **Fehling solution** oxidises aliphatic aldehydes (giving a brick-red $\\text{Cu}_2\\text{O}$ precipitate) but gives no reaction with ketones — cleanly distinguishing $P$ and $Q$.\n- **2,4-DNP** and **saturated $\\text{NaHSO}_3$** react with both propanal and acetone.\n- **Lucas reagent** distinguishes alcohols, not carbonyl compounds.',
  },
  {
    ...base(40, 'Alcohols, Phenols and Ethers', 'Classification of Secondary Alcohols', 'Moderate'),
    prompt:
      'From the following, how many compounds contain at least one secondary alcohol?\n\nChoose the correct answer from the options given below:',
    imageUrl: `${IMG}/q40.png`,
    options: ['Three', 'Five', 'Four', 'Two'],
    correctIndex: 0,
    explanation:
      'A secondary ($2^\\circ$) alcohol has its $-\\text{OH}$ group attached to a saturated carbon bonded to exactly two other carbon atoms ($-\\text{CH(OH)}-$):\n- **(I):** Contains two primary ($1^\\circ$) $-\\text{CH}_2\\text{OH}$ groups and one carboxylic acid ($-\\text{COOH}$) group — **no** $2^\\circ$ alcohol.\n- **(II):** Butane-1,2-diol has one $1^\\circ$ $-\\text{OH}$ and one $2^\\circ$ $-\\text{CH(OH)}-$ at C2 — **yes**.\n- **(III):** Both $-\\text{OH}$ groups lie on tertiary ($3^\\circ$) carbons — **no** $2^\\circ$ alcohol.\n- **(IV):** Contains two $2^\\circ$ $-\\text{CH(OH)}-$ groups (one on the side chain and one on the tetrahydrofuran ring) — **yes**.\n- **(V):** 3-Methylpentane-2,3-diol has a $2^\\circ$ $-\\text{CH(OH)CH}_3$ group at C2 — **yes**.\n- **(VI):** Contains two $3^\\circ$ $-\\text{OH}$ groups and one $1^\\circ$ $-\\text{CH}_2\\text{OH}$ group — **no** $2^\\circ$ alcohol.\n\nHence **three** compounds ((II), (IV), and (V)) contain at least one secondary alcohol.',
  },
  {
    ...base(41, 'Aldehydes, Ketones and Carboxylic Acids', 'Cross Aldol Condensation and Semicarbazone Formation', 'Moderate'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** Cross aldol condensation between two different aldehydes will always produce four different products.\n\n**Statement II:** When semicarbazide reacts with a mixture of benzaldehyde and acetophenone under optimum $\\text{pH}$, it forms a condensation product with acetophenone only.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
      'Both Statement I and Statement II are true',
      'Statement I is true but Statement II is false',
    ],
    correctIndex: 1,
    explanation:
      '- **Statement I is false:** Cross aldol condensation produces four products only when **both** aldehydes contain $\\alpha$-hydrogen atoms. If one aldehyde lacks $\\alpha$-H (e.g., $\\text{HCHO}$ or $\\text{PhCHO}$), only two products form; if neither has $\\alpha$-H, no aldol reaction occurs.\n- **Statement II is false:** Aldehydes (benzaldehyde) are more reactive than ketones (acetophenone) toward nucleophilic addition by semicarbazide due to lower steric hindrance and higher carbonyl electrophilicity. Thus semicarbazide preferentially reacts with benzaldehyde, not exclusively with acetophenone.\n\nBoth statements are false.',
  },
  {
    ...base(42, 'Amines', 'Percentage Yield in Preparation of Acetanilide', 'Easy'),
    prompt:
      'A student has planned to prepare acetanilide from aniline using acetic anhydride. The student has started from $9.3\\text{ g}$ of aniline. However, the student has managed to obtain $11\\text{ g}$ of dry acetanilide. The $\\%$ yield of this reaction is:',
    options: ['$59.5\\%$', '$72.5\\%$', '$97.5\\%$', '$81.5\\%$'],
    correctIndex: 3,
    explanation:
      'Acetylation of aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$, molar mass $93\\text{ g mol}^{-1}$) gives acetanilide ($\\text{C}_6\\text{H}_5\\text{NHCOCH}_3$, molar mass $135\\text{ g mol}^{-1}$) in a $1:1$ molar ratio:\n$$n(\\text{aniline}) = \\frac{9.3}{93} = 0.1\\text{ mol}$$\n$$\\text{Theoretical mass of acetanilide} = 0.1 \\times 135 = 13.5\\text{ g}$$\n$$\\text{Percentage yield} = \\frac{11}{13.5} \\times 100\\% = 81.48\\% \\approx 81.5\\%$$',
  },
  {
    ...base(43, 'Amines', 'Cyanides vs Isocyanides: Dipole Moment and Conversions', 'Moderate'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** The dipole moment of $\\text{R}-\\text{CN}$ is greater than $\\text{R}-\\text{NC}$ and $\\text{R}-\\text{NC}$ can undergo hydrolysis under acidic medium to produce $\\text{R}-\\text{COOH}$.\n\n**Statement II:** $\\text{R}-\\text{CN}$ hydrolyses under acidic medium to produce a compound which on treatment with $\\text{SOCl}_2$, followed by the addition of $\\text{NH}_3$ gives another compound $(x)$. This compound $(x)$ on treatment with $\\text{NaOCl}/\\text{NaOH}$ gives a product, that on treatment with $\\text{CHCl}_3/\\text{KOH}/\\Delta$ produces $\\text{R}-\\text{NC}$.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
      'Statement I is true but Statement II is false',
    ],
    correctIndex: 1,
    explanation:
      '- **Statement I is false:** Although alkyl cyanides ($\\text{R}-\\text{CN}$) indeed have a larger dipole moment than isocyanides ($\\text{R}-\\text{NC}$), acidic hydrolysis of an isocyanide yields a primary amine and formic acid ($\\text{R}-\\text{NC} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{R}-\\text{NH}_2 + \\text{HCOOH}$), **not** $\\text{R}-\\text{COOH}$.\n- **Statement II is true:** Following the reaction sequence:\n$$\\text{R}-\\text{CN} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{R}-\\text{COOH} \\xrightarrow{\\text{SOCl}_2} \\text{R}-\\text{COCl} \\xrightarrow{\\text{NH}_3} \\underset{(x)}{\\text{R}-\\text{CONH}_2} \\xrightarrow{\\text{NaOCl/NaOH}} \\text{R}-\\text{NH}_2 \\xrightarrow{\\text{CHCl}_3/\\text{KOH}/\\Delta} \\text{R}-\\text{NC}$$\n\nTherefore Statement I is false and Statement II is true.',
  },
  {
    ...base(44, 'Biomolecules', 'Counting Possible Tripeptides', 'Easy'),
    prompt:
      'The number of possible tripeptides formed involving alanine (ala), glycine (gly) and valine (val), where no amino acid has been used more than once is:',
    options: ['$3$', '$8$', '$6$', '$4$'],
    correctIndex: 2,
    explanation:
      'Because a tripeptide has three ordered positions (from N-terminus to C-terminus) and each of the three distinct amino acids (ala, gly, val) is used once, the total number of distinct tripeptides is:\n$$3! = 6$$\n\nSpecifically: Ala–Gly–Val, Ala–Val–Gly, Gly–Ala–Val, Gly–Val–Ala, Val–Ala–Gly, and Val–Gly–Ala.',
  },
  {
    ...base(45, 'Principles Related to Practical Chemistry', 'Qualitative Analysis of Group V Cations', 'Easy'),
    prompt:
      'In the Group analysis of cations, $\\text{Ba}^{2+}$ & $\\text{Ca}^{2+}$ are precipitated respectively as:',
    options: [
      'sulphide & sulphide',
      'chromate & sulphide',
      'carbonate & carbonate',
      'hydroxide & carbonate',
    ],
    correctIndex: 2,
    explanation:
      'Both $\\text{Ba}^{2+}$ and $\\text{Ca}^{2+}$ belong to Group V of qualitative cation analysis. They are precipitated using ammonium carbonate in the presence of $\\text{NH}_4\\text{OH}$ and $\\text{NH}_4\\text{Cl}$ as insoluble white carbonates: $\\text{BaCO}_3$ and $\\text{CaCO}_3$.',
  },
  {
    ...base(46, 'Organic Chemistry: Some Basic Principles', 'Quantitative Combustion Analysis (Liebig Method)', 'Easy', 'numerical'),
    prompt:
      '$0.25\\text{ g}$ of an organic compound $A$ containing carbon, hydrogen and oxygen was analysed using the combustion method. There was an increase in mass of $\\text{CaCl}_2$ tube and potash tube at the end of the experiment. The amount was found to be $0.15\\text{ g}$ and $0.1837\\text{ g}$, respectively. The percentage of oxygen in compound $A$ is ___ $\\%$. (Nearest integer)\n(Given: molar mass in $\\text{g mol}^{-1}$: $\\text{H}: 1,\\; \\text{C}: 12,\\; \\text{O}: 16$)',
    numericalAnswer: '73',
    explanation:
      'The $\\text{CaCl}_2$ tube absorbs $\\text{H}_2\\text{O}$ ($0.15\\text{ g}$) and the potash tube absorbs $\\text{CO}_2$ ($0.1837\\text{ g}$):\n$$m_{\\text{H}} = \\frac{2}{18} \\times 0.15 = 0.01667\\text{ g}$$\n$$m_{\\text{C}} = \\frac{12}{44} \\times 0.1837 = 0.05010\\text{ g}$$\n$$m_{\\text{O}} = 0.25 - (0.05010 + 0.01667) = 0.18323\\text{ g}$$\n$$\\%\\,\\text{O} = \\frac{0.18323}{0.25} \\times 100\\% = 73.29\\% \\approx 73\\%$$',
  },
  {
    ...base(47, 'Electrochemistry', 'Molar Conductivity and Weak Acid Dissociation Constant', 'Moderate', 'numerical'),
    prompt:
      'Molar conductivity of a weak acid $\\text{HQ}$ of concentration $0.18\\text{ M}$ was found to be $1/30$ of the molar conductivity of another weak acid $\\text{HZ}$ with concentration of $0.02\\text{ M}$. If $\\lambda^\\circ \\text{Q}^-$ happened to be equal with $\\lambda^\\circ \\text{Z}^-$, then the difference of the $\\text{p}K_a$ values of the two weak acids ($\\text{p}K_a(\\text{HQ}) - \\text{p}K_a(\\text{HZ})$) is ___. (Nearest integer)\n[Given: degree of dissociation ($\\alpha$) $\\ll 1$ for both weak acids, $\\lambda^\\circ$: limiting molar conductivity of ions]',
    numericalAnswer: '2',
    explanation:
      'Since $\\lambda^\\circ(\\text{Q}^-) = \\lambda^\\circ(\\text{Z}^-)$, both acids share the same limiting molar conductivity $\\Lambda_m^\\circ$. Using $\\alpha = \\Lambda_m / \\Lambda_m^\\circ$:\n$$\\frac{\\alpha_{\\text{HQ}}}{\\alpha_{\\text{HZ}}} = \\frac{\\Lambda_m(\\text{HQ})}{\\Lambda_m(\\text{HZ})} = \\frac{1}{30}$$\n\nFor weak acids ($\\alpha \\ll 1$), $K_a \\approx C\\alpha^2$, so:\n$$\\frac{K_a(\\text{HZ})}{K_a(\\text{HQ})} = \\frac{C_{\\text{HZ}}}{C_{\\text{HQ}}} \\left(\\frac{\\alpha_{\\text{HZ}}}{\\alpha_{\\text{HQ}}}\\right)^2 = \\frac{0.02}{0.18} \\times 30^2 = \\frac{1}{9} \\times 900 = 100$$\n\nTaking $\\log_{10}$ on both sides:\n$$\\text{p}K_a(\\text{HQ}) - \\text{p}K_a(\\text{HZ}) = \\log_{10}\\left(\\frac{K_a(\\text{HZ})}{K_a(\\text{HQ})}\\right) = \\log_{10}(100) = 2$$',
  },
  {
    ...base(48, 'Chemical Kinetics', 'First-Order Radioactive Decay', 'Easy', 'numerical'),
    prompt:
      'The half-life of $^{65}\\text{Zn}$ is $245$ days. After $x$ days, $75\\%$ of original activity remained. The value of $x$ in days is ___. (Nearest integer)\n(Given: $\\log 3 = 0.4771$ and $\\log 2 = 0.3010$)',
    numericalAnswer: '102',
    explanation:
      'For first-order radioactive decay, $A = A_0 \\left(\\dfrac{1}{2}\\right)^{x / t_{1/2}}$. Setting $A / A_0 = 0.75 = \\dfrac{3}{4}$:\n$$\\frac{3}{4} = \\left(\\frac{1}{2}\\right)^{x/245} \\implies \\frac{x}{245} = \\frac{\\log(4/3)}{\\log 2} = \\frac{2\\log 2 - \\log 3}{\\log 2}$$\n$$x = 245 \\times \\frac{0.6020 - 0.4771}{0.3010} = 245 \\times \\frac{0.1249}{0.3010} \\approx 101.66 \\approx 102\\text{ days}$$',
  },
  {
    ...base(49, 'Coordination Compounds', 'Ionisation Isomers and Cation Exchange Stoichiometry', 'Moderate', 'numerical'),
    prompt:
      'A chromium complex with a formula $\\text{CrCl}_3 \\cdot 6\\text{H}_2\\text{O}$ has a spin only magnetic moment value of $3.87\\text{ BM}$ and its solution conductivity corresponds to $1:2$ electrolyte. $2.75\\text{ g}$ of the complex solution was initially passed through a cation exchanger. The solution obtained after the process was reacted with excess of $\\text{AgNO}_3$. The amount of $\\text{AgCl}$ formed in the above process is ___ $\\text{g}$. (Nearest integer)\n[Given: Molar mass in $\\text{g mol}^{-1}$: $\\text{Cr}: 52,\\; \\text{Cl}: 35.5,\\; \\text{Ag}: 108,\\; \\text{O}: 16,\\; \\text{H}: 1$]',
    numericalAnswer: '3',
    explanation:
      'A $1:2$ electrolyte of formula $\\text{CrCl}_3 \\cdot 6\\text{H}_2\\text{O}$ has two ionisable chloride counter-ions outside the coordination sphere:\n$$[\\text{Cr}(\\text{H}_2\\text{O})_5\\text{Cl}]\\text{Cl}_2 \\cdot \\text{H}_2\\text{O}$$\n(Consistent with $\\text{Cr}^{3+}$ having $3$ unpaired $3d$ electrons and $\\mu = \\sqrt{3(3+2)} = 3.87\\text{ BM}$.)\n\nMolar mass of $\\text{CrCl}_3 \\cdot 6\\text{H}_2\\text{O} = 52 + 3(35.5) + 6(18) = 266.5\\text{ g mol}^{-1}$.\n\nMoles of complex $= \\dfrac{2.75}{266.5} = 0.01032\\text{ mol}$.\n\nPassing through a cation exchanger retains the complex cation $[\\text{Cr}(\\text{H}_2\\text{O})_5\\text{Cl}]^{2+}$ and releases $2\\text{ mol}$ of free $\\text{Cl}^-$ (as $\\text{HCl}$) per mole of complex:\n$$n(\\text{Cl}^-) = 2 \\times 0.01032 = 0.02064\\text{ mol}$$\n\nMass of $\\text{AgCl}$ precipitated (molar mass $143.5\\text{ g mol}^{-1}$):\n$$m(\\text{AgCl}) = 0.02064 \\times 143.5 = 2.96\\text{ g} \\approx 3\\text{ g}$$',
  },
  {
    ...base(50, 'Aldehydes, Ketones and Carboxylic Acids', 'Grignard Reagent with Water and Dry Ice', 'Easy', 'numerical'),
    prompt:
      'Grignard reagent $\\text{RMgBr}$ ($P$) reacts with water and forms a gas ($Q$). One gram of $Q$ occupies $1.4\\text{ dm}^3$ at STP. ($P$) on reaction with dry ice in dry ether followed by $\\text{H}_3\\text{O}^+$ forms a compound ($Z$). $0.1$ mole of ($Z$) will weigh ___ $\\text{g}$. (Nearest integer)',
    numericalAnswer: '6',
    explanation:
      'At STP ($1\\text{ mol} = 22.4\\text{ dm}^3$), the molar mass of gas $Q$ ($\\text{RH}$) is:\n$$M_Q = \\frac{22.4}{1.4} \\times 1\\text{ g} = 16\\text{ g mol}^{-1} \\implies Q = \\text{CH}_4$$\n\nHence the Grignard reagent is $P = \\text{CH}_3\\text{MgBr}$.\n\nCarbonation with dry ice ($\\text{CO}_2$) followed by acidic workup gives acetic acid:\n$$\\text{CH}_3\\text{MgBr} \\xrightarrow{\\text{(i) CO}_2,\\;\\text{dry ether}} \\xrightarrow{\\text{(ii) H}_3\\text{O}^+} \\underset{(Z)}{\\text{CH}_3\\text{COOH}}$$\n\nMolar mass of $\\text{CH}_3\\text{COOH}$ is $60\\text{ g mol}^{-1}$, so $0.1\\text{ mol}$ weighs $0.1 \\times 60 = 6\\text{ g}$.',
  },
];
