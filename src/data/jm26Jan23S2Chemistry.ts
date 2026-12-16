import type { Question } from '../types/exam';
import { JEE_2026_23JAN_S2_TEST_ID } from './jm26Jan23S2Physics';

const IMG = '/assets/jee-main-2026-23jan-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-23j2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_23JAN_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (23 Jan Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_23JAN_S2_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Structure of Atom', 'Electromagnetic Radiation and Subatomic Particles', 'Easy'),
    prompt:
      'Identify the **INCORRECT** statements from the following:\n\nA. Notation $^{24}_{12}\\mathrm{Mg}$ represents $24$ protons and $12$ neutrons.\nB. Wavelength of a radiation of frequency $4.5 \\times 10^{15}\\text{ s}^{-1}$ is $6.7 \\times 10^{-8}\\text{ m}$.\nC. One radiation has wavelength $\\lambda_1 = 900\\text{ nm}$ (energy $E_1$) and another has $\\lambda_2 = 300\\text{ nm}$ (energy $E_2$); then $E_1 : E_2 = 3 : 1$.\nD. Number of photons of wavelength $2000\\text{ pm}$ providing $1\\text{ J}$ of energy is $1.006 \\times 10^{16}$.\n\nChoose the correct option:',
    options: ['B and C Only', 'A and D Only', 'A and C Only', 'A and B Only'],
    correctIndex: 2,
    explanation:
      '$^{24}_{12}\\mathrm{Mg}$ has $12$ protons and $24 - 12 = 12$ neutrons, so A is incorrect. $\\lambda = \\frac{3\\times 10^8}{4.5\\times 10^{15}} = 6.67\\times 10^{-8}\\text{ m}$, so B is correct. Since $E \\propto 1/\\lambda$, $E_1 : E_2 = 300 : 900 = 1 : 3$, making C incorrect. For $\\lambda = 2\\times 10^{-9}\\text{ m}$, $N = \\frac{1\\cdot\\lambda}{hc} = \\frac{2\\times 10^{-9}}{6.626\\times 10^{-34}\\times 3\\times 10^8} \\approx 1.006\\times 10^{16}$, so D is correct. Hence A and C are incorrect.',
  },
  {
    ...base(27, 'Structure of Atom', 'Photoelectric Effect', 'Easy'),
    prompt:
      'Two metals $M_A$ and $M_B$ have work functions in the ratio $1 : 2$. When irradiated by $6\\text{ eV}$ photons, the maximum kinetic energies of photoelectrons from $M_A$ and $M_B$ are in the ratio $2.642 : 1$. Find the work functions (in $\\text{eV}$) of $M_A$ and $M_B$ respectively.',
    options: ['$1.4,\\; 2.8$', '$2.3,\\; 4.6$', '$1.5,\\; 3.0$', '$3.1,\\; 6.2$'],
    correctIndex: 1,
    explanation:
      'Let $W_A = W$ and $W_B = 2W$. Using $K = h\\nu - W$: $\\dfrac{6 - W}{6 - 2W} = 2.642 \\Rightarrow 6 - W = 15.852 - 5.284W \\Rightarrow 4.284W = 9.852 \\Rightarrow W = 2.3\\text{ eV}$. Thus $W_A = 2.3\\text{ eV}$ and $W_B = 4.6\\text{ eV}$.',
  },
  {
    ...base(28, 'Classification of Elements and Periodicity', 'Ionization Enthalpy and Ionic Radii', 'Easy'),
    prompt:
      'Consider the two statements below:\n\n**Statement I:** The second ionisation enthalpy of $\\mathrm{Na}$ is larger than that of $\\mathrm{Mg}$.\n**Statement II:** The ionic radius of $\\mathrm{O}^{2-}$ is larger than that of $\\mathrm{F}^-$.\n\nChoose the correct option:',
    options: [
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
    ],
    correctIndex: 3,
    explanation:
      'Removing a second electron from $\\mathrm{Na}^+$ ($2p^6$, noble-gas core) requires much more energy than from $\\mathrm{Mg}^+$ ($3s^1$), so Statement I is true. For isoelectronic $10$-electron anions $\\mathrm{O}^{2-}$ ($Z=8$) and $\\mathrm{F}^-$ ($Z=9$), lower nuclear charge gives $\\mathrm{O}^{2-}$ a larger radius, so Statement II is also true.',
  },
  {
    ...base(29, 'Classification of Elements and Periodicity', 'Electronegativity in Group 15', 'Easy'),
    prompt:
      "Elements $X$ and $Y$ belong to Group 15. The difference in electronegativity between $X$ and phosphorus is greater than that between phosphorus and $Y$. Identify '$X$' & '$Y$' respectively:",
    options: [
      '$\\mathrm{N}$ & $\\mathrm{As}$',
      '$\\mathrm{As}$ & $\\mathrm{Sb}$',
      '$\\mathrm{Bi}$ & $\\mathrm{N}$',
      '$\\mathrm{As}$ & $\\mathrm{Bi}$',
    ],
    correctIndex: 0,
    explanation:
      'Pauling electronegativities in Group 15 are $\\mathrm{N}(3.04)$, $\\mathrm{P}(2.19)$, $\\mathrm{As}(2.18)$, $\\mathrm{Sb}(2.05)$, $\\mathrm{Bi}(2.02)$. Only for $X = \\mathrm{N}$ and $Y = \\mathrm{As}$ is $|\\chi_X - \\chi_{\\mathrm{P}}| = 0.85 > |\\chi_{\\mathrm{P}} - \\chi_Y| = 0.01$.',
  },
  {
    ...base(30, 'Chemical Bonding and Molecular Structure', 'VSEPR Geometry of XeO2F2', 'Moderate'),
    prompt:
      'Which statements are **NOT TRUE** about $\\mathrm{XeO_2F_2}$?\n\nA. It has a see-saw shape.\nB. $\\mathrm{Xe}$ has $5$ electron pairs in its valence shell in $\\mathrm{XeO_2F_2}$.\nC. The $\\mathrm{O-Xe-O}$ bond angle is close to $180^\\circ$.\nD. The $\\mathrm{F-Xe-F}$ bond angle is close to $180^\\circ$.\nE. $\\mathrm{Xe}$ has $16$ valence electrons in $\\mathrm{XeO_2F_2}$.\n\nChoose the correct option:',
    options: ['B, C and E Only', 'B and D Only', 'A and D Only', 'B, D and E Only'],
    correctIndex: 0,
    explanation:
      'In $\\mathrm{XeO_2F_2}$, $\\mathrm{Xe}$ is $sp^3d$ hybridised with $2$ equatorial $\\mathrm{Xe=O}$ bonds, $2$ axial $\\mathrm{Xe-F}$ bonds, and $1$ equatorial lone pair, giving a see-saw shape (A true) with axial $\\angle\\mathrm{F-Xe-F} \\approx 175^\\circ$ (D true) and equatorial $\\angle\\mathrm{O-Xe-O} \\approx 106^\\circ$ (C false). Including the two $\\pi$ bonds, $\\mathrm{Xe}$ has $6$ bonding pairs $+\\,1$ lone pair $= 7$ electron pairs ($14$ valence electrons), making B and E false. Thus B, C and E are not true.',
  },
  {
    ...base(31, 'p-Block Elements', 'Inert Pair Effect in Group 14', 'Easy'),
    prompt:
      'Given that $\\mathrm{Pb}^{2+}$ is more stable than $\\mathrm{Pb}^{4+}$ whereas $\\mathrm{Sn}^{2+}$ is less stable than $\\mathrm{Sn}^{4+}$, consider:\n$$\\mathrm{PbO_2 + Pb \\to 2PbO};\\quad \\Delta_r G^\\circ(1)$$\n$$\\mathrm{SnO_2 + Sn \\to 2SnO};\\quad \\Delta_r G^\\circ(2)$$\nIdentify the correct relation:',
    options: [
      '$\\Delta_r G^\\circ(1) < 0;\\; \\Delta_r G^\\circ(2) < 0$',
      '$\\Delta_r G^\\circ(1) > 0;\\; \\Delta_r G^\\circ(2) > 0$',
      '$\\Delta_r G^\\circ(1) < 0;\\; \\Delta_r G^\\circ(2) > 0$',
      '$\\Delta_r G^\\circ(1) > 0;\\; \\Delta_r G^\\circ(2) < 0$',
    ],
    correctIndex: 2,
    explanation:
      'Due to the inert pair effect, $+2$ is more stable than $+4$ for $\\mathrm{Pb}$, making comproportionation to $\\mathrm{PbO}$ spontaneous ($\\Delta_r G^\\circ(1) < 0$). For $\\mathrm{Sn}$, $+4$ is more stable than $+2$, so forming $\\mathrm{SnO}$ from $\\mathrm{SnO_2}$ is non-spontaneous ($\\Delta_r G^\\circ(2) > 0$).',
  },
  {
    ...base(32, 'Organic Chemistry - Some Basic Principles and Techniques', 'Carbocation Stability and Hyperconjugation', 'Easy'),
    prompt:
      'Consider the two statements below:\n\n**Statement I:** $(\\mathrm{CH_3})_3\\mathrm{C}^+$ is more stable than $\\mathrm{CH_3}^+$ because nine hyperconjugation interactions are possible in $(\\mathrm{CH_3})_3\\mathrm{C}^+$.\n**Statement II:** $\\mathrm{CH_3}^+$ is less stable than $(\\mathrm{CH_3})_3\\mathrm{C}^+$ because only three hyperconjugation interactions are possible in $\\mathrm{CH_3}^+$.\n\nChoose the correct option:',
    options: [
      'Statement I is false but Statement II is true',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
    ],
    correctIndex: 1,
    explanation:
      'tert-Butyl carbocation $(\\mathrm{CH_3})_3\\mathrm{C}^+$ has $9$ $\\alpha$-hydrogens, allowing $9$ hyperconjugative structures (Statement I is true). Methyl carbocation $\\mathrm{CH_3}^+$ has no $\\alpha$-carbon and therefore $0$ hyperconjugative interactions, not $3$ (Statement II is false).',
  },
  {
    ...base(33, 'Organic Chemistry - Some Basic Principles and Techniques', 'Carius Method for Chlorine Estimation', 'Easy'),
    prompt:
      'In a Carius estimation, $0.2425\\text{ g}$ of an organic compound yielded $0.5253\\text{ g}$ of $\\mathrm{AgCl}$. Find the percentage of chlorine in the compound.',
    options: ['$34.79\\%$', '$37.57\\%$', '$87.65\\%$', '$53.58\\%$'],
    correctIndex: 3,
    explanation:
      'Using $\\%\\,\\mathrm{Cl} = \\dfrac{35.5}{143.5} \\times \\dfrac{m_{\\mathrm{AgCl}}}{m_{\\text{org}}} \\times 100 = \\dfrac{35.5}{143.5} \\times \\dfrac{0.5253}{0.2425} \\times 100 \\approx 53.58\\%$.',
  },
  {
    ...base(34, 'Hydrocarbons', 'Dehalogenation and HBr Addition with Rearrangement', 'Moderate'),
    prompt: 'Identify the major product $(P)$ in the given reaction sequence:',
    imageUrl: `${IMG}/q34.png`,
    options: ['Structure A', 'Structure B', 'Structure C', 'Structure D'],
    optionImages: [`${IMG}/q34a.png`, `${IMG}/q34b.png`, `${IMG}/q34c.png`, `${IMG}/q34d.png`],
    correctIndex: 3,
    explanation:
      'Heating the vicinal dibromide with $\\mathrm{Zn}$ removes both $\\mathrm{Br}$ atoms to form 3-ethyl-5-methylcyclopent-1-ene. Protonation by $\\mathrm{HBr}$ gives a secondary carbocation, which undergoes a 1,2-hydride shift to the more stable tertiary carbocation (bearing the methyl group with $7$ $\\alpha$-H atoms vs $6$ $\\alpha$-H on the ethyl-bearing carbon). Capture by $\\mathrm{Br}^-$ yields 1-bromo-1-methyl-3-ethylcyclopentane (Structure D).',
  },
  {
    ...base(35, 'Electrochemistry', 'Concentration Cell Potential', 'Easy'),
    prompt:
      'Consider the electrochemical concentration cell shown above where metal $\\mathrm{M}$ forms $\\mathrm{M}^+$ ($\\mathrm{M} \\to \\mathrm{M}^+ + e^-$) at concentrations $c_1$ and $c_2$. Which condition ensures a positive cell potential ($E_{\\text{cell}} > 0$)?',
    imageUrl: `${IMG}/q35.png`,
    options: [
      'If $c_1$ is present at cathode, then $c_1 < c_2$.',
      'If $c_1$ is present at anode, then $c_1 > c_2$.',
      'If $c_1$ is present at cathode, then $c_1 > c_2$.',
      'If $c_1$ is present at anode, then $c_1 = c_2$.',
    ],
    correctIndex: 2,
    explanation:
      'For an electrolyte concentration cell with $E^\\circ_{\\text{cell}} = 0$, $E_{\\text{cell}} = \\dfrac{0.0591}{n}\\log\\dfrac{c_{\\text{cathode}}}{c_{\\text{anode}}}$. For $E_{\\text{cell}} > 0$, we need $c_{\\text{cathode}} > c_{\\text{anode}}$, i.e., if $c_1$ is at the cathode, then $c_1 > c_2$.',
  },
  {
    ...base(36, 'Chemical Kinetics', 'Rate of Reaction and First-Order Constant', 'Moderate'),
    prompt:
      'Consider two reactions started simultaneously at 10:00 am at temperature $T$:\n\nI. $\\mathrm{A \\to products}$ (first order)\nII. $5\\mathrm{Br^-(aq)} + \\mathrm{BrO_3^-(aq)} + 6\\mathrm{H^+(aq)} \\to 3\\mathrm{Br_2(aq)} + 3\\mathrm{H_2O(l)}$\n\nAt 10:10 am, both reactions have the same overall rate, $-\\dfrac{\\Delta[\\mathrm{Br}^-]}{\\Delta t} = 2 \\times 10^{-4}\\text{ mol L}^{-1}\\text{ min}^{-1}$, and $[\\mathrm{A}] = 10^{-2}\\text{ mol L}^{-1}$. Find the first-order rate constant (in $\\text{min}^{-1}$) of reaction I.',
    options: ['$10^{-2}$', '$10^{-3}$', '$2 \\times 10^{-3}$', '$4 \\times 10^{-3}$'],
    correctIndex: 3,
    explanation:
      'The overall rate of reaction II is $r = -\\dfrac{1}{5}\\dfrac{\\Delta[\\mathrm{Br}^-]}{\\Delta t} = \\dfrac{2\\times 10^{-4}}{5} = 4\\times 10^{-5}\\text{ mol L}^{-1}\\text{ min}^{-1}$. Since reaction I has the same rate and is first-order, $r = k[\\mathrm{A}] \\Rightarrow k = \\dfrac{4\\times 10^{-5}}{10^{-2}} = 4\\times 10^{-3}\\text{ min}^{-1}$.',
  },
  {
    ...base(37, 'Chemical Kinetics', 'Stoichiometry from Concentration-Time Graph', 'Easy'),
    prompt:
      'The concentration vs time plot shown corresponds to the dissociation reaction $\\mathrm{A} \\to n\\mathrm{B}$. From the initial $10\\text{ min}$ interval, determine the value of $n$.',
    imageUrl: `${IMG}/q37.png`,
    options: ['$3$', '$2$', '$4$', '$5$'],
    correctIndex: 0,
    explanation:
      'At $t = 0$, $[\\mathrm{A}]_0 = 0.05\\text{ M}$ and $[\\mathrm{B}]_0 = 0$. At $t = 10\\text{ min}$, $[\\mathrm{A}] = 0.04\\text{ M}$ ($\\Delta[\\mathrm{A}] = -0.01\\text{ M}$) while $[\\mathrm{B}] = 0.03\\text{ M}$ ($\\Delta[\\mathrm{B}] = +0.03\\text{ M}$). Hence $n = \\dfrac{\\Delta[\\mathrm{B}]}{-\\Delta[\\mathrm{A}]} = \\dfrac{0.03}{0.01} = 3$.',
  },
  {
    ...base(38, 'd- and f-Block Elements', 'Redox Reaction of Acidified Dichromate', 'Easy'),
    prompt:
      'What is the oxidation state of chromium in the final product when $\\mathrm{KI}$ reacts with acidified $\\mathrm{K_2Cr_2O_7}$ solution?',
    options: ['$+6$', '$+3$', '$+4$', '$+2$'],
    correctIndex: 1,
    explanation:
      'In acidic medium, $\\mathrm{Cr_2O_7^{2-}}$ oxidises $\\mathrm{I^-}$ to $\\mathrm{I_2}$ and is itself reduced to green $\\mathrm{Cr^{3+}}$ ($\\mathrm{Cr_2O_7^{2-} + 6I^- + 14H^+ \\to 2Cr^{3+} + 3I_2 + 7H_2O}$). Thus chromium has oxidation state $+3$.',
  },
  {
    ...base(39, 'Coordination Compounds', 'Valence Bond Theory and Hybridization', 'Moderate'),
    prompt:
      'Identify the **CORRECT** set of details from the following:\n\nA. $[\\mathrm{Co(NH_3)_6}]^{3+}$ : Inner orbital complex; $d^2sp^3$ hybridized\nB. $[\\mathrm{MnCl_6}]^{3-}$ : Outer orbital complex; $sp^3d^2$ hybridized\nC. $[\\mathrm{CoF_6}]^{3-}$ : Outer orbital complex; $d^2sp^3$ hybridized\nD. $[\\mathrm{FeF_6}]^{3-}$ : Outer orbital complex; $sp^3d^2$ hybridized\nE. $[\\mathrm{Ni(CN)_4}]^{2-}$ : Inner orbital complex; $sp^3$ hybridized\n\nChoose the correct option:',
    options: ['A, C & E Only', 'A, B & D Only', 'C & D Only', 'A, B, C, D & E'],
    correctIndex: 1,
    explanation:
      'A is true ($\\mathrm{Co^{3+}}$ $d^6$ with strong-field $\\mathrm{NH_3}$ is inner orbital $d^2sp^3$). B is true ($\\mathrm{Mn^{3+}}$ $d^4$ with weak-field $\\mathrm{Cl^-}$ is outer orbital $sp^3d^2$). C is false (outer orbital is $sp^3d^2$, not $d^2sp^3$). D is true ($\\mathrm{Fe^{3+}}$ $d^5$ with weak-field $\\mathrm{F^-}$ is outer orbital $sp^3d^2$). E is false ($[\\mathrm{Ni(CN)_4}]^{2-}$ is square planar $dsp^2$, not $sp^3$). Hence A, B and D only.',
  },
  {
    ...base(40, 'Alcohols, Phenols and Ethers', 'Cleavage of Ethers with HI and Iodoform Test', 'Moderate'),
    prompt:
      'A mixed ether $(P)$ on heating with excess hot concentrated $\\mathrm{HI}$ yields two different alkyl iodides, which on treatment with aqueous $\\mathrm{NaOH}$ give alcohols $(Q)$ and $(R)$. Both $(Q)$ and $(R)$ give a yellow precipitate with $\\mathrm{NaOI}$. Identify the mixed ether $(P)$:',
    options: ['Structure A', 'Structure B', 'Structure C', 'Structure D'],
    optionImages: [`${IMG}/q40a.png`, `${IMG}/q40b.png`, `${IMG}/q40c.png`, `${IMG}/q40d.png`],
    correctIndex: 0,
    explanation:
      'A positive iodoform test with $\\mathrm{NaOI}$ requires an alcohol containing the $\\mathrm{CH_3CH(OH)-}$ unit (ethanol or a methyl secondary alcohol). Cleaving Structure A (2-ethoxybutane) with excess $\\mathrm{HI}$ followed by aq. $\\mathrm{NaOH}$ produces ethanol ($\\mathrm{CH_3CH_2OH}$) and butan-2-ol ($\\mathrm{CH_3CH(OH)CH_2CH_3}$), both of which give a yellow $\\mathrm{CHI_3}$ precipitate.',
  },
  {
    ...base(41, 'Aldehydes, Ketones and Carboxylic Acids', 'Iodoform Test Differentiation', 'Easy'),
    prompt:
      'Iodoform test can differentiate between:\n\nA. Methanol and Ethanol\nB. $\\mathrm{CH_3COOH}$ and $\\mathrm{CH_3CH_2COOH}$\nC. Cyclohexene and Cyclohexanone\nD. Diethyl ether and Pentan-3-one\nE. Anisole and Acetone\n\nChoose the correct option:',
    options: ['B, C & E Only', 'A & D Only', 'A & E Only', 'A, B & E Only'],
    correctIndex: 2,
    explanation:
      'Iodoform test is positive only for $\\mathrm{CH_3CO-}$ or $\\mathrm{CH_3CH(OH)-}$ compounds. In pair A, ethanol is positive and methanol is negative. In pair E, acetone is positive and anisole is negative. In pairs B, C, and D, neither compound gives a positive test. Hence A & E only.',
  },
  {
    ...base(42, 'Aldehydes, Ketones and Carboxylic Acids', 'Haloform Reaction Concepts', 'Moderate'),
    prompt:
      'Which of the following statements are **TRUE** about the Haloform reaction?\n\nA. Sodium hypochlorite reacts with $\\mathrm{KI}$ to give $\\mathrm{KOI}$.\nB. $\\mathrm{KOI}$ is a reducing agent.\nC. $\\alpha,\\beta$-unsaturated methyl ketones ($\\mathrm{CH_3-CH=CH-CO-CH_3}$) give the iodoform reaction.\nD. Isopropyl alcohol will not give the iodoform test.\nE. Methanoic acid will give a positive iodoform test.\n\nChoose the correct option:',
    options: ['A, C & E Only', 'B, D & E Only', 'A & C Only', 'A, B & C Only'],
    correctIndex: 2,
    explanation:
      'A is true ($\\mathrm{NaOCl + KI \\to NaCl + KOI}$, generating active hypoiodite). B is false ($\\mathrm{KOI}$ acts as an oxidising/iodinating agent, not a reducing agent). C is true (compounds with $\\mathrm{CH_3CO-}$, including $\\alpha,\\beta$-unsaturated methyl ketones, give the iodoform reaction). D is false (isopropyl alcohol $\\mathrm{CH_3CH(OH)CH_3}$ DOES give a positive iodoform test). E is false (methanoic acid lacks the $\\mathrm{CH_3CO-}$ group). Thus A & C only.',
  },
  {
    ...base(43, 'Amines', 'Aromatic Amine Synthesis Sequences', 'Moderate'),
    prompt:
      'Consider the two reaction statements shown in the figure:\n\n**Statement I:** o-Phenylenediamine can be synthesized from 1,2-dipropylbenzene using reagents in the order: (i) Acidic $\\mathrm{KMnO_4}$, (ii) Ammonia, (iii) Bromine and alkali.\n**Statement II:** p-Toluidine can be converted into 3,5-dibromotoluene using reagents in the order: (i) $\\mathrm{Br_2-H_2O}$, (ii) $\\mathrm{NaNO_2/HCl\\;(0-5^\\circ C)}$, (iii) Aq. $\\mathrm{H_3PO_2}$.\n\nChoose the correct option:',
    imageUrl: `${IMG}/q43.png`,
    options: [
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are false',
    ],
    correctIndex: 1,
    explanation:
      'In Statement I, acidic $\\mathrm{KMnO_4}$ oxidises both $n$-propyl side chains to phthalic acid; heating with $\\mathrm{NH_3}$ gives phthalamide; Hofmann bromamide degradation ($\\mathrm{Br_2 + KOH}$) yields o-phenylenediamine (true). In Statement II, $\\mathrm{Br_2/H_2O}$ brominates both positions ortho to $-\\mathrm{NH_2}$ in p-toluidine; diazotisation ($\\mathrm{NaNO_2/HCl}$) followed by deamination ($\\mathrm{H_3PO_2}$) yields 3,5-dibromotoluene (true).',
    explanationImageUrl: `${IMG}/q43-sol.png`,
  },
  {
    ...base(44, 'Amines', 'Carbylamine and Hinsberg Tests', 'Moderate'),
    prompt:
      "A compound '$x$' ($\\mathrm{C_6H_7N}$) is sparingly soluble in water but dissolves in dilute mineral acid. With $\\mathrm{CHCl_3}$ and alcoholic $\\mathrm{KOH}$, '$x$' forms a foul-smelling compound '$y$'. With benzenesulphonyl chloride, '$x$' gives an alkali-soluble compound '$z$'. How many chemically distinct types of '$\\mathrm{H}$' atoms are present in '$z$'?",
    options: ['$8$', '$4$', '$5$', '$7$'],
    correctIndex: 3,
    explanation:
      "Positive carbylamine test and alkali-soluble Hinsberg product prove '$x$' is a primary aromatic amine, aniline ($\\mathrm{C_6H_5NH_2}$). Thus '$z$' is $N$-phenylbenzenesulphonamide ($\\mathrm{C_6H_5-NH-SO_2-C_6H_5}$). Its distinct proton environments are: $3$ sets (ortho, meta, para) on the aniline ring, $3$ sets (ortho, meta, para) on the sulphonyl ring, and $1$ $\\mathrm{N-H}$ proton—total $7$ distinct types of H atoms.",
    explanationImageUrl: `${IMG}/q44-sol.png`,
  },
  {
    ...base(45, 'Biomolecules', 'Chirality of Nucleic Acids', 'Easy'),
    prompt:
      'Both human DNA and RNA are chiral molecules. Their chirality arises primarily due to the presence of :',
    options: ['L-sugar component', 'Chiral phosphate unit', 'Base unit', 'D-sugar component'],
    correctIndex: 3,
    explanation:
      'DNA and RNA contain pentose sugars—2-deoxy-D-ribose and D-ribose respectively—which possess multiple stereocentres and impart chirality to nucleic acids.',
  },
  {
    ...base(46, 'Chemical Equilibrium', "Le Chatelier's Principle and Equilibrium Shift", 'Moderate', 'numerical'),
    prompt:
      'For $\\mathrm{X_2(g) + Y_2(g) \\rightleftharpoons 2Z(g)}$ in a $1\\text{ L}$ flask at temperature $T$, equilibrium is established with $3\\text{ mol}$ $\\mathrm{X_2}$, $3\\text{ mol}$ $\\mathrm{Y_2}$, and $9\\text{ mol}$ $\\mathrm{Z}$. If $10\\text{ mol}$ of $\\mathrm{Z(g)}$ are then added at constant temperature $T$, find the number of moles of $\\mathrm{Z(g)}$ at the new equilibrium (nearest integer).',
    numericalAnswer: '15',
    explanation:
      'Equilibrium constant $K_c = \\dfrac{9^2}{3 \\times 3} = 9$. After adding $10\\text{ mol}$ $\\mathrm{Z}$, initial concentrations are $[\\mathrm{X_2}] = 3, [\\mathrm{Y_2}] = 3, [\\mathrm{Z}] = 19$. Letting $2y$ mol of $\\mathrm{Z}$ dissociate, $\\dfrac{(19 - 2y)^2}{(3 + y)^2} = 9 \\Rightarrow \\dfrac{19 - 2y}{3 + y} = 3 \\Rightarrow 19 - 2y = 9 + 3y \\Rightarrow y = 2$. New moles of $\\mathrm{Z} = 19 - 4 = 15$.',
  },
  {
    ...base(47, 'Redox Reactions', "Dichromate Titration with Mohr's Salt", 'Easy', 'numerical'),
    prompt:
      "$200\\text{ cc}$ of $x \\times 10^{-3}\\text{ M}$ potassium dichromate solution is needed to oxidise $750\\text{ cc}$ of $0.6\\text{ M}$ Mohr's salt solution in acidic medium. Find $x$.",
    numericalAnswer: '375',
    explanation:
      'In acidic medium, $1\\text{ mol}$ $\\mathrm{Cr_2O_7^{2-}}$ ($n$-factor $6$) oxidises $6\\text{ mol}$ $\\mathrm{Fe^{2+}}$ ($n$-factor $1$). Equating equivalents: $6 \\times M \\times 200 = 1 \\times 0.6 \\times 750 \\Rightarrow M = \\dfrac{450}{1200} = 0.375\\text{ M} = 375 \\times 10^{-3}\\text{ M}$, so $x = 375$.',
  },
  {
    ...base(48, 'Aldehydes, Ketones and Carboxylic Acids', 'Friedel-Crafts Acylation and Intramolecular Aldol', 'Moderate', 'numerical'),
    prompt:
      'Consider the reaction sequence of benzene shown in the figure. Find the percentage of oxygen by mass in compound $(Q)$ (nearest integer).',
    imageUrl: `${IMG}/q48.png`,
    numericalAnswer: '10',
    explanation:
      'Friedel–Crafts acylation of benzene with $\\mathrm{CH_3COCH_2CH_2COCl}$ gives the 1,4-diketone $\\mathrm{PhCOCH_2CH_2COCH_3}$ $(P)$. Heating $(P)$ with aqueous $\\mathrm{NaOH}$ triggers intramolecular aldol condensation to form 3-phenylcyclopent-2-en-1-one $(Q$, $\\mathrm{C_{11}H_{10}O}$, molar mass $= 158\\text{ g/mol})$. Thus $\\%\\,\\mathrm{O} = \\dfrac{16}{158} \\times 100 = 10.13\\% \\approx 10\\%$.',
  },
  {
    ...base(49, 'Solutions', "Raoult's Law for Ideal Binary Solution", 'Easy', 'numerical'),
    prompt:
      'Two liquids $A$ and $B$ form an ideal solution. At $320\\text{ K}$, a mixture of $3\\text{ mol}$ $A$ and $1\\text{ mol}$ $B$ has vapour pressure $500\\text{ mm Hg}$. Adding $1\\text{ mol}$ more of $A$ at the same temperature raises the vapour pressure by $20\\text{ mm Hg}$. Find the vapour pressure (in $\\text{mm Hg}$) of pure $B$ (nearest integer).',
    numericalAnswer: '200',
    explanation:
      'From $P = P_A^\\circ x_A + P_B^\\circ x_B$: initially $\\frac{3}{4}P_A^\\circ + \\frac{1}{4}P_B^\\circ = 500 \\Rightarrow 3P_A^\\circ + P_B^\\circ = 2000$. After adding $1\\text{ mol}$ $A$, $\\frac{4}{5}P_A^\\circ + \\frac{1}{5}P_B^\\circ = 520 \\Rightarrow 4P_A^\\circ + P_B^\\circ = 2600$. Subtracting yields $P_A^\\circ = 600\\text{ mm Hg}$ and $P_B^\\circ = 2000 - 1800 = 200\\text{ mm Hg}$.',
  },
  {
    ...base(50, 'Coordination Compounds', 'Unpaired Electrons in Coordination Complexes', 'Easy', 'numerical'),
    prompt:
      'Find the total number of unpaired electrons present on the central metal atoms/ions across all five complexes: $[\\mathrm{Ni(CO)_4}]$, $[\\mathrm{NiCl_4}]^{2-}$, $[\\mathrm{PtCl_2(NH_3)_2}]$, $[\\mathrm{Ni(CN)_4}]^{2-}$, and $[\\mathrm{Pt(CN)_4}]^{2-}$.',
    numericalAnswer: '2',
    explanation:
      '$[\\mathrm{Ni(CO)_4}]$ ($\\mathrm{Ni}^0$, $3d^{10}$ tetrahedral): $0$ unpaired. $[\\mathrm{NiCl_4}]^{2-}$ ($\\mathrm{Ni}^{2+}$, $3d^8$ tetrahedral $e^4 t_2^4$): $2$ unpaired. $[\\mathrm{PtCl_2(NH_3)_2}]$, $[\\mathrm{Ni(CN)_4}]^{2-}$, and $[\\mathrm{Pt(CN)_4}]^{2-}$ are all square-planar $d^8$ ($dsp^2$) diamagnetic complexes with $0$ unpaired electrons each. Total $= 0 + 2 + 0 + 0 + 0 = 2$.',
  },
];
