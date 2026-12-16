import type { Question } from '../types/exam';
import { JEE_2026_23JAN_S1_TEST_ID } from './jm26Jan23S1Physics';

const IMG = '/assets/jee-main-2026-23jan-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-23j1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_23JAN_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (23 Jan Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_23JAN_S1_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Structure of Atom', 'Bohr Model Energy Levels', 'Easy'),
    prompt:
      'Which of the following statements regarding the energy of the stationary state is true in the following one-electron systems ?',
    options: [
      '$+2.18 \\times 10^{-18}\\text{ J}$ for second orbit of $\\mathrm{He^+}$ ion',
      '$-2.18 \\times 10^{-18}\\text{ J}$ for third orbit of $\\mathrm{Li^{2+}}$ ion',
      '$-1.09 \\times 10^{-18}\\text{ J}$ for second orbit of $\\mathrm{H}$ atom',
      '$+8.72 \\times 10^{-18}\\text{ J}$ for first orbit of $\\mathrm{He^+}$ ion',
    ],
    correctIndex: 1,
    explanation:
      'For a one-electron species, $E_n = -2.18 \\times 10^{-18} \\times \\dfrac{Z^2}{n^2}\\text{ J}$ (always negative for bound states). For the third orbit ($n=3$) of $\\mathrm{Li^{2+}}$ ($Z=3$), $E_3 = -2.18 \\times 10^{-18} \\times \\dfrac{3^2}{3^2} = -2.18 \\times 10^{-18}\\text{ J}$, matching Option B.',
  },
  {
    ...base(27, 'Structure of Atom', 'Quantum Numbers', 'Easy'),
    prompt:
      'Given,\n\n(A) $n = 5,\\; m_l = -1$\n(B) $n = 3,\\; l = 2,\\; m_l = -1,\\; m_s = +\\dfrac{1}{2}$\n\nThe maximum number of electron(s) in an atom that can have the quantum numbers as given in (A) and (B) respectively are :',
    options: ['$8$ and $1$', '$2$ and $4$', '$26$ and $1$', '$4$ and $1$'],
    correctIndex: 0,
    explanation:
      'For (A), $n = 5$ allows $l \\in \\{0, 1, 2, 3, 4\\}$, of which $l = 1, 2, 3, 4$ each contain one orbital with $m_l = -1$. That gives $4$ orbitals $\\times\\,2$ electrons $= 8$ electrons. For (B), all four quantum numbers are specified, uniquely identifying $1$ electron. Hence $8$ and $1$.',
  },
  {
    ...base(28, 'Classification of Elements and Periodicity', 'Ionization Enthalpy', 'Easy'),
    prompt:
      'The correct trend in the first ionization enthalpies of the elements in the $3^{\\text{rd}}$ period of periodic table is :',
    options: [
      '$\\mathrm{Si < S < Al < P < Cl}$',
      '$\\mathrm{Al < S < P < Si < Cl}$',
      '$\\mathrm{Al < Si < S < P < Cl}$',
      '$\\mathrm{S < Si < Al < P < Cl}$',
    ],
    correctIndex: 2,
    explanation:
      'Across period 3, first ionization enthalpy generally increases with effective nuclear charge, except that $\\mathrm{P}$ ($3p^3$, half-filled subshell stability) has a higher $\\mathrm{IE}_1$ than $\\mathrm{S}$ ($3p^4$). Hence $\\mathrm{Al < Si < S < P < Cl}$.',
  },
  {
    ...base(29, 'Chemical Bonding and Molecular Structure', 'VSEPR Theory and Lone Pairs', 'Moderate'),
    prompt:
      'Identify the molecule ($X$) with maximum number of lone pairs of electrons (obtained using Lewis dot structure) among $\\mathrm{HNO_3}$, $\\mathrm{H_2SO_4}$, $\\mathrm{NF_3}$ and $\\mathrm{O_3}$. Choose the correct bond angle made by the central atom of the molecule ($X$).',
    options: ['$116^\\circ$', '$102^\\circ$', '$107^\\circ$', '$120^\\circ$'],
    correctIndex: 1,
    explanation:
      'Counting total lone pairs in the Lewis structures: $\\mathrm{HNO_3}$ has $7$ lone pairs, $\\mathrm{H_2SO_4}$ has $8$ lone pairs, $\\mathrm{O_3}$ has $6$ lone pairs, and $\\mathrm{NF_3}$ has $10$ lone pairs ($3$ on each $\\mathrm{F}$ + $1$ on $\\mathrm{N}$). Thus $X = \\mathrm{NF_3}$, which is trigonal pyramidal ($sp^3$ with one lone pair) with an $\\mathrm{F-N-F}$ bond angle of $\\approx 102^\\circ$.',
  },
  {
    ...base(30, 'Thermodynamics', 'First Law of Thermodynamics', 'Easy'),
    prompt:
      'A cup of water at $5^\\circ\\text{C}$ (system) is placed in a microwave oven and the oven is turned on for one minute during which the water begins to boil. Which of the following option is true ?',
    options: [
      '$q = +\\text{ve},\\; w = 0,\\; \\Delta U = -\\text{ve}$',
      '$q = +\\text{ve},\\; w = -\\text{ve},\\; \\Delta U = -\\text{ve}$',
      '$q = -\\text{ve},\\; w = -\\text{ve},\\; \\Delta U = -\\text{ve}$',
      '$q = +\\text{ve},\\; w = -\\text{ve},\\; \\Delta U = +\\text{ve}$',
    ],
    correctIndex: 3,
    explanation:
      'Water absorbs energy from microwaves ($q = +\\text{ve}$). As it heats up and boils into vapour, it expands against atmospheric pressure, doing work on the surroundings ($w = -\\text{ve}$). Because its temperature rises from $5^\\circ\\text{C}$ to $100^\\circ\\text{C}$ and it vaporises, internal energy increases ($\\Delta U = +\\text{ve}$).',
  },
  {
    ...base(31, 'Chemical Equilibrium', 'Relation Between Kp and Kc', 'Moderate'),
    prompt:
      'Consider the general reaction given below at $400\\text{ K}$\n$$x\\,\\mathrm{A(g)} \\rightleftharpoons y\\,\\mathrm{B(g)}$$\nThe values of $K_p$ and $K_c$ are studied under the same condition of temperature but variation in $x$ and $y$.\n\n(i) $K_p = 85.87$ and $K_c = 2.586$ appropriate units\n(ii) $K_p = 0.862$ and $K_c = 28.62$ appropriate units.\n\nThe values of $x$ and $y$ in (i) and (ii) respectively are :',
    options: [
      '(i) $1, 3$ ; (ii) $2, 1$',
      '(i) $4, 1$ ; (ii) $4, 1$',
      '(i) $3, 1$ ; (ii) $3, 1$',
      '(i) $1, 2$ ; (ii) $2, 1$',
    ],
    correctIndex: 3,
    explanation:
      'Using $K_p = K_c (RT)^{\\Delta n_g}$ with $\\Delta n_g = y - x$ and $RT = 0.08314 \\times 400 \\approx 33.26$ (or $0.0821 \\times 400 = 32.84$): in (i), $K_p / K_c = 85.87 / 2.586 \\approx 33.2 \\approx (RT)^1 \\Rightarrow y - x = 1$ (so $x=1, y=2$). In (ii), $K_p / K_c = 0.862 / 28.62 \\approx 0.0301 \\approx (RT)^{-1} \\Rightarrow y - x = -1$ (so $x=2, y=1$).',
  },
  {
    ...base(32, 'p-Block Elements', 'Group 13 Periodic Trends', 'Moderate'),
    prompt:
      'The correct statements from the following are :\n\nA. Ionic radii of trivalent cations of group 13 elements decreases down the group.\nB. Electronegativity of group 13 elements decreases down the group.\nC. Among the group 13 elements, Boron has highest first ionisation enthalpy.\nD. The trichloride and triiodide of group 13 elements are covalent in nature.\n\nChoose the correct answer from the options given below :',
    options: ['C and D Only', 'A and D Only', 'A and C Only', 'B and D Only'],
    correctIndex: 0,
    explanation:
      'Statement A is false (ionic radii of $M^{3+}$ increase down the group). Statement B is false (electronegativity decreases from $\\mathrm{B}$ to $\\mathrm{Al}$ and then increases marginally from $\\mathrm{Al}$ to $\\mathrm{Tl}$). Statement C is true ($\\mathrm{B}$ has the smallest size and highest $\\mathrm{IE}_1 = 801\\text{ kJ/mol}$). Statement D is true (anhydrous trichlorides and triiodides of group 13 are covalent). Hence C and D only.',
  },
  {
    ...base(33, 'Organic Chemistry - Some Basic Principles and Techniques', 'Purification Methods', 'Easy'),
    prompt:
      'Given below are two statements :\n\n**Statement I :** Sublimation is used for the separation and purification of compounds with low melting point.\n\n**Statement II :** The boiling point of a liquid increases as the external pressure is reduced.\n\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both Statement I and Statement II are true',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 2,
    explanation:
      'Sublimation separates sublimable solids (which pass directly from solid to vapour without melting) from non-sublimable impurities, not simply low-melting solids—so Statement I is false. Lowering external pressure lowers the temperature at which vapour pressure equals external pressure, so the boiling point decreases—making Statement II false as well.',
  },
  {
    ...base(34, 'Hydrocarbons', 'Reduction of Alkynes', 'Easy'),
    prompt:
      'But-2-yne and hydrogen (one mole each) are separately treated with (i) $\\mathrm{Pd/C}$ and (ii) $\\mathrm{Na/liq.\\,NH_3}$ to give the products $X$ and $Y$ respectively.\n\nIdentify the **incorrect** statements.\nA. $X$ and $Y$ are stereoisomers.\nB. Dipole moment of $X$ is zero.\nC. Boiling point of $X$ is higher than $Y$.\nD. $X$ and $Y$ react with $\\mathrm{O_3/Zn + H_2O}$ to give different products.\n\nChoose the correct answer from the options given below :',
    imageUrl: `${IMG}/q34.png`,
    options: ['B and D Only', 'A and C Only', 'A and B Only', 'B and C Only'],
    correctIndex: 0,
    explanation:
      'Syn-hydrogenation of but-2-yne with $\\mathrm{Pd/C}$ ($1\\text{ mol H}_2$) yields cis-but-2-ene ($X$), while Birch reduction ($\\mathrm{Na/liq.\\,NH_3}$) yields trans-but-2-ene ($Y$). $X$ and $Y$ are geometrical stereoisomers (A true), cis-$X$ has a non-zero dipole moment (B false), cis-$X$ has a higher boiling point than trans-$Y$ (C true), and both give the same reductive ozonolysis product ethanal (D false). Thus B and D are incorrect.',
  },
  {
    ...base(35, 'Hydrocarbons', 'Electrophilic Aromatic Substitution', 'Easy'),
    prompt:
      'Consider the following compounds.\n\nArrange these compounds in the increasing order of reactivity with nitrating mixture.',
    imageUrl: `${IMG}/q35.png`,
    options: ['$c < a < b$', '$b < a < c$', '$c < b < a$', '$b < c < a$'],
    correctIndex: 1,
    explanation:
      'Nitration is an electrophilic aromatic substitution accelerated by electron-donating groups and retarded by electron-withdrawing groups. Anisole ($c$, $-\\mathrm{OCH_3}$, strong $+M$ activator) is most reactive, chlorobenzene ($a$, $-\\mathrm{Cl}$, weakly deactivating $-I > +M$) is intermediate, and nitrobenzene ($b$, $-\\mathrm{NO_2}$, strong $-M/-I$ deactivator) is least reactive. Increasing order: $b < a < c$.',
  },
  {
    ...base(36, 'Solutions', "Raoult's Law and Positive Deviation", 'Moderate'),
    prompt:
      'Which one of the following graphs accurately represents the plot of partial pressure of $\\mathrm{CS_2}$ vs its mole fraction in a mixture of acetone and $\\mathrm{CS_2}$ at constant temperature?',
    options: ['Graph A', 'Graph B', 'Graph C', 'Graph D'],
    optionImages: [`${IMG}/q36a.png`, `${IMG}/q36b.png`, `${IMG}/q36c.png`, `${IMG}/q36d.png`],
    correctIndex: 0,
    explanation:
      "Acetone–$\\mathrm{CS_2}$ forms a non-ideal solution exhibiting positive deviation from Raoult's law because $\\mathrm{CS_2}$ disrupts dipole–dipole interactions between acetone molecules. Therefore the partial pressure curve of $\\mathrm{CS_2}$ vs $x_{\\mathrm{CS_2}}$ bows upward above the Raoult's law dashed line and is tangent to Henry's law at $x_{\\mathrm{CS_2}} \\to 0$, as shown in Graph A.",
  },
  {
    ...base(37, 'Electrochemistry', 'Nernst Equation', 'Moderate'),
    prompt:
      'In the given electrochemical cell, $\\mathrm{Ag(s)|AgCl(s)|FeCl_2(aq),FeCl_3(aq)|Pt(s)}$ at $298\\text{ K}$, the cell potential ($E_{\\text{cell}}$) will increase when :\n\nA. Concentration of $\\mathrm{Fe^{2+}}$ is increased.\nB. Concentration of $\\mathrm{Fe^{3+}}$ is decreased.\nC. Concentration of $\\mathrm{Fe^{2+}}$ is decreased.\nD. Concentration of $\\mathrm{Fe^{3+}}$ is increased.\nE. Concentration of $\\mathrm{Cl^-}$ is increased.\n\nChoose the correct answer from the options given below :',
    options: ['B Only', 'A and E Only', 'C, D and E Only', 'A and B Only'],
    correctIndex: 2,
    explanation:
      'Anode: $\\mathrm{Ag(s) + Cl^-(aq) \\to AgCl(s) + e^-}$. Cathode: $\\mathrm{Fe^{3+}(aq) + e^- \\to Fe^{2+}(aq)}$. Net reaction: $\\mathrm{Ag(s) + Cl^-(aq) + Fe^{3+}(aq) \\to AgCl(s) + Fe^{2+}(aq)}$. By Nernst equation, $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - 0.059\\log\\dfrac{[\\mathrm{Fe^{2+}}]}{[\\mathrm{Fe^{3+}}][\\mathrm{Cl^-}]}$. Thus $E_{\\text{cell}}$ increases when $[\\mathrm{Fe^{2+}}]$ decreases (C), $[\\mathrm{Fe^{3+}}]$ increases (D), or $[\\mathrm{Cl^-}]$ increases (E).',
  },
  {
    ...base(38, 'Coordination Compounds', 'Nickel-DMG Complex', 'Moderate'),
    prompt:
      'The statements that are **incorrect** about the nickel(II) complex of dimethylglyoxime are :\n\nA. It is red in colour.\nB. It has a high solubility in water at $\\mathrm{pH} = 9$.\nC. The $\\mathrm{Ni}$ ion has two unpaired d-electrons.\nD. The $\\mathrm{N-Ni-N}$ bond angle is almost close to $90^\\circ$.\nE. The complex contains four five-membered metallacycles (metal containing rings).\n\nChoose the correct answer from the options given below :',
    options: ['C and D Only', 'C and E Only', 'B, C and E Only', 'A, D and B Only'],
    correctIndex: 2,
    explanation:
      '$[\\mathrm{Ni(DMG)_2}]$ is a rosy-red precipitate (A is true) that is insoluble in ammoniacal water at $\\mathrm{pH}\\approx 9$ (B is incorrect). It is a square-planar $dsp^2$ complex of $\\mathrm{Ni^{2+}}$ ($d^8$), so all electrons are paired with $0$ unpaired electrons (C is incorrect) and $\\angle\\mathrm{N-Ni-N} \\approx 90^\\circ$ (D is true). It has two five-membered chelate rings and two six-membered hydrogen-bonded rings, not four five-membered rings (E is incorrect). Hence B, C and E are incorrect.',
  },
  {
    ...base(39, 'Coordination Compounds', 'Crystal Field Splitting and Spectrochemical Series', 'Easy'),
    prompt:
      'Given below are two statements :\n\n**Statement I :** $[\\mathrm{CoBr_4}]^{2-}$ ion will absorb light of lower energy than $[\\mathrm{CoCl_4}]^{2-}$ ion.\n\n**Statement II :** In $[\\mathrm{CoI_4}]^{2-}$ ion, the energy separation between the two set of d-orbitals is more than $[\\mathrm{CoCl_4}]^{2-}$ ion.\n\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both Statement I and Statement II are false',
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
      'Statement I is true but Statement II is false',
    ],
    correctIndex: 3,
    explanation:
      'By the spectrochemical series, ligand field strength follows $\\mathrm{I^- < Br^- < Cl^-}$. Hence $\\Delta_t([\\mathrm{CoI_4}]^{2-}) < \\Delta_t([\\mathrm{CoBr_4}]^{2-}) < \\Delta_t([\\mathrm{CoCl_4}]^{2-})$. Consequently $[\\mathrm{CoBr_4}]^{2-}$ absorbs lower-energy light than $[\\mathrm{CoCl_4}]^{2-}$ (Statement I is true), whereas $[\\mathrm{CoI_4}]^{2-}$ has a smaller d-orbital splitting than $[\\mathrm{CoCl_4}]^{2-}$ (Statement II is false).',
  },
  {
    ...base(40, 'Organic Chemistry - Some Basic Principles and Techniques', 'Qualitative Functional Group Tests', 'Easy'),
    prompt:
      'Match List - I with List - II.\n\nChoose the correct answer from the options given below :',
    matchTable: {
      leftTitle: 'List - I (Functional group / detection)',
      rightTitle: 'List - II (Change observed during detection)',
      leftItems: [
        { label: 'A', text: "Unsaturation (Baeyer's test)" },
        { label: 'B', text: 'Alcoholic group (Ceric ammonium nitrate test)' },
        { label: 'C', text: "Aldehyde group (Tollen's reagent)" },
        { label: 'D', text: 'Phenolic group ($\\mathrm{FeCl_3}$ test)' },
      ],
      rightItems: [
        { label: 'I', text: 'Red colour appears' },
        { label: 'II', text: 'Silver mirror appears' },
        { label: 'III', text: 'Violet colour appears' },
        { label: 'IV', text: 'Discharge of pink colour' },
      ],
    },
    options: [
      'A-III, B-IV, C-II, D-I',
      'A-IV, B-I, C-II, D-III',
      'A-IV, B-III, C-II, D-I',
      'A-III, B-IV, C-I, D-II',
    ],
    correctIndex: 1,
    explanation:
      "Baeyer's test discharges the pink colour of cold alkaline $\\mathrm{KMnO_4}$ (A-IV); alcohols give a red colour with ceric ammonium nitrate (B-I); aldehydes give a silver mirror with Tollens' reagent (C-II); phenols give a violet colour with neutral $\\mathrm{FeCl_3}$ (D-III).",
  },
  {
    ...base(41, 'Aldehydes, Ketones and Carboxylic Acids', 'Multi-Step Organic Conversion', 'Moderate'),
    prompt:
      'The correct sequence of reagents for the above conversion of $X$ to $Y$ is :',
    imageUrl: `${IMG}/q41.png`,
    options: [
      '(i) $\\mathrm{NaOH(aq)}$; (ii) Jones reagent; (iii) $\\mathrm{H_3O^+}$',
      '(i) $\\mathrm{B_2H_6/H_2O_2}$; (ii) $\\mathrm{NaOEt}$; (iii) Jones reagent',
      '(i) Jones reagent; (ii) $\\mathrm{NaOEt}$; (iii) Hot $\\mathrm{KMnO_4/KOH}$',
      '(i) $\\mathrm{NaOEt}$; (ii) $\\mathrm{B_2H_6/H_2O_2}$; (iii) Jones reagent',
    ],
    correctIndex: 3,
    explanation:
      'Starting from 1-bromo-1-phenylethane ($X$): (i) $\\mathrm{NaOEt}$ performs E2 elimination to give styrene ($\\mathrm{PhCH=CH_2}$); (ii) hydroboration-oxidation ($\\mathrm{B_2H_6/H_2O_2}$) adds $-\\mathrm{OH}$ anti-Markovnikov to form 2-phenylethanol ($\\mathrm{PhCH_2CH_2OH}$); (iii) Jones reagent oxidizes this primary alcohol to 2-phenylacetic acid ($Y$, $\\mathrm{PhCH_2COOH}$).',
  },
  {
    ...base(42, 'Aldehydes, Ketones and Carboxylic Acids', 'Stephen Reduction, Ozonolysis and Cross-Aldol', 'Moderate'),
    prompt:
      "'$x$' is the product which is obtained from propanenitrile and stannous chloride in the presence of hydrochloric acid followed by hydrolysis. '$y$' is the product which is obtained from the but-2-ene by the ozonolysis followed by hydrolysis. From the following, which product is **not** obtained when one mole of '$x$' and one mole of '$y$' react with each other in the presence of alkali followed by heating?",
    options: [
      '2-Methylpent-2-enal',
      'Pent-2-enal',
      '2-Methylbut-2-enal',
      '3-Methylbut-2-enal',
    ],
    correctIndex: 3,
    explanation:
      'Stephen reduction of $\\mathrm{CH_3CH_2CN}$ gives propanal ($x$). Reductive ozonolysis of but-2-ene gives ethanal ($y$). Self- and cross-aldol condensations of propanal and ethanal produce: 2-methylpent-2-enal (propanal + propanal), but-2-enal (ethanal + ethanal), pent-2-enal (propanal electrophile + ethanal nucleophile), and 2-methylbut-2-enal (ethanal electrophile + propanal nucleophile). 3-Methylbut-2-enal cannot be formed.',
  },
  {
    ...base(43, 'Amines', 'Hofmann Bromamide and Carbylamine Reactions', 'Moderate'),
    prompt: "Compound 'P' undergoes the following sequence of reactions. 'P' is :",
    imageUrl: `${IMG}/q43.png`,
    options: ['Structure A', 'Structure B', 'Structure C', 'Structure D'],
    optionImages: [`${IMG}/q43a.png`, `${IMG}/q43b.png`, `${IMG}/q43c.png`, `${IMG}/q43d.png`],
    correctIndex: 3,
    explanation:
      "Working backwards from cyclohexyl isocyanide ($\\mathrm{C_6H_{11}NC}$): the carbylamine step ($\\mathrm{CHCl_3, KOH(alc), \\Delta}$) converts cyclohexylamine ($\\mathrm{C_6H_{11}NH_2}$) into the isocyanide. Prior Hofmann bromamide degradation ($\\mathrm{KOH, Br_2}$) forms cyclohexylamine from cyclohexanecarboxamide ($Q$, $\\mathrm{C_6H_{11}CONH_2}$). Treatment with $\\mathrm{NH_3}$ and heat converts cyclohexanecarboxylic acid ('P', $\\mathrm{C_6H_{11}COOH}$, Structure D) into $Q$.",
  },
  {
    ...base(44, 'Amines', 'Stoichiometry in Aromatic Amine Synthesis', 'Moderate'),
    prompt:
      'Consider the following sequence of reactions.\n\nAssuming that the reaction proceeds to completion, then $137\\text{ mg}$ of 4-nitrotoluene will produce ____ $\\text{mg}$ of $B$. (Given molar mass in $\\mathrm{g\\,mol^{-1}}$: $\\mathrm{H}: 1,\\; \\mathrm{C}: 12,\\; \\mathrm{N}: 14,\\; \\mathrm{O}: 16,\\; \\mathrm{Br}: 80$)',
    imageUrl: `${IMG}/q44.png`,
    options: ['$208$', '$301$', '$228$', '$146$'],
    correctIndex: 2,
    explanation:
      '4-Nitrotoluene ($\\mathrm{C_7H_7NO_2}$, $M = 137\\text{ g/mol}$) corresponds to $137\\text{ mg} / 137 = 1\\text{ mmol}$. Reduction with $\\mathrm{Sn/HCl}$ followed by neutralisation yields 4-methylaniline ($A$). Acetylation with $(\\mathrm{CH_3CO})_2\\mathrm{O}$ followed by monobromination with $\\mathrm{Br_2/AcOH}$ gives $N$-(2-bromo-4-methylphenyl)acetamide ($B$, $\\mathrm{C_9H_{10}BrNO}$), whose molar mass is $9(12) + 10(1) + 80 + 14 + 16 = 228\\text{ g/mol}$. Thus $1\\text{ mmol}$ produces $228\\text{ mg}$ of $B$.',
  },
  {
    ...base(45, 'Biomolecules', 'Reducing and Non-Reducing Carbohydrates', 'Moderate'),
    prompt:
      "From the given following (A to D) cyclic structures, those which will **not** react with Tollen's reagent are :",
    imageUrl: `${IMG}/q45.png`,
    options: ['A and B', 'A and D', 'B and D', 'B and C'],
    correctIndex: 3,
    explanation:
      "Only reducing sugars with a free hemiacetal (anomeric $-\\mathrm{OH}$) group open in aqueous solution to react with Tollens' reagent. Structures A and D possess a free anomeric $-\\mathrm{OH}$, whereas structures B and C are methyl glycosides (acetals with an anomeric $-\\mathrm{OCH_3}$ group) and cannot mutarotate or reduce Tollens' reagent. Hence B and C.",
  },
  {
    ...base(46, 'Chemical Equilibrium', 'Degree of Dissociation and Kp', 'Moderate', 'numerical'),
    prompt:
      'For the following gas phase equilibrium reaction at constant temperature,\n$$\\mathrm{NH_3(g)} \\rightleftharpoons \\frac{1}{2}\\mathrm{N_2(g)} + \\frac{3}{2}\\mathrm{H_2(g)}$$\nif the total pressure is $\\sqrt{3}\\text{ atm}$ and the pressure equilibrium constant ($K_p$) is $9\\text{ atm}$, then the degree of dissociation is given as $(x \\times 10^{-2})^{-1/2}$. The value of $x$ is ____. (nearest integer)',
    numericalAnswer: '125',
    explanation:
      'Starting with $1\\text{ mol}$ $\\mathrm{NH_3}$, at equilibrium moles are $1-\\alpha$, $\\alpha/2$, $3\\alpha/2$ with total moles $1+\\alpha$. Then $K_p = \\dfrac{(\\alpha/2)^{1/2}(3\\alpha/2)^{3/2}}{(1-\\alpha)(1+\\alpha)} P_T = \\dfrac{3\\sqrt{3}\\alpha^2}{4(1-\\alpha^2)} \\cdot \\sqrt{3} = \\dfrac{9\\alpha^2}{4(1-\\alpha^2)}$. Setting $K_p = 9$ gives $\\dfrac{\\alpha^2}{4} = 1 - \\alpha^2 \\Rightarrow \\alpha^2 = \\dfrac{4}{5} = 0.8 \\Rightarrow \\alpha = (1.25)^{-1/2} = (125 \\times 10^{-2})^{-1/2}$, so $x = 125$.',
  },
  {
    ...base(47, 'Some Basic Concepts of Chemistry', 'Acid-Base Titration', 'Easy', 'numerical'),
    prompt:
      '$x\\text{ mg}$ of pure $\\mathrm{HCl}$ was used to make an aqueous solution. $25.0\\text{ mL}$ of $0.1\\text{ M}\\;\\mathrm{Ba(OH)_2}$ solution is used when the $\\mathrm{HCl}$ solution was titrated against it. The numerical value of $x$ is ____ $\\times 10^{-1}$. (Nearest integer)\nGiven : Molar mass of $\\mathrm{HCl}$ and $\\mathrm{Ba(OH)_2}$ are $36.5$ and $171.0\\text{ g mol}^{-1}$ respectively.',
    numericalAnswer: '1825',
    explanation:
      'Neutralisation: $2\\mathrm{HCl} + \\mathrm{Ba(OH)_2} \\to \\mathrm{BaCl_2} + 2\\mathrm{H_2O}$. Millimoles of $\\mathrm{Ba(OH)_2} = 25.0 \\times 0.1 = 2.5\\text{ mmol}$, so millimoles of $\\mathrm{HCl} = 2 \\times 2.5 = 5.0\\text{ mmol}$. Mass of $\\mathrm{HCl} = 5.0 \\times 36.5 = 182.5\\text{ mg} = 1825 \\times 10^{-1}\\text{ mg}$. Hence the answer is $1825$.',
  },
  {
    ...base(48, 'Chemical Kinetics', 'Zero Order Reaction Half-Life', 'Easy', 'numerical'),
    prompt:
      "For the thermal decomposition of reactant $\\mathrm{AB(g)}$, the following plot is constructed.\n\nThe half life of the reaction is '$x$' $\\text{min}$. $x =$ ____ $\\text{min}$. (Nearest integer)",
    imageUrl: `${IMG}/q48.png`,
    numericalAnswer: '10',
    explanation:
      'The linear plot of $[\\mathrm{AB}]$ vs $t$ indicates zero-order kinetics: $[\\mathrm{AB}] = [\\mathrm{AB}]_0 - kt$. From the graph, $[\\mathrm{AB}]_0 = 0.6\\text{ M}$ and at $t = 200\\text{ s}$, $[\\mathrm{AB}] = 0.5\\text{ M}$, so $k = \\dfrac{0.6 - 0.5}{200} = 5 \\times 10^{-4}\\text{ M s}^{-1}$. Half-life $t_{1/2} = \\dfrac{[\\mathrm{AB}]_0}{2k} = \\dfrac{0.6}{2 \\times 5 \\times 10^{-4}} = 600\\text{ s} = 10\\text{ min}$.',
  },
  {
    ...base(49, 'Coordination Compounds', 'Crystal Field Stabilization Energy', 'Easy', 'numerical'),
    prompt:
      "The crystal field splitting (stabilization) energy of $[\\mathrm{Co(oxalate)_3}]^{3-}$ complex is '$n$' times that of the $[\\mathrm{Cr(oxalate)_3}]^{3-}$ complex. Here '$n$' is ____. (Assume $\\Delta_0 \\gg P$)",
    numericalAnswer: '2',
    explanation:
      'In $[\\mathrm{Co(ox)_3}]^{3-}$, $\\mathrm{Co^{3+}}$ ($d^6$, low-spin since $\\Delta_0 \\gg P$) has configuration $t_{2g}^6 e_g^0$ with $|\\mathrm{CFSE}| = 6(0.4\\Delta_0) = 2.4\\Delta_0$. In $[\\mathrm{Cr(ox)_3}]^{3-}$, $\\mathrm{Cr^{3+}}$ ($d^3$) has configuration $t_{2g}^3 e_g^0$ with $|\\mathrm{CFSE}| = 3(0.4\\Delta_0) = 1.2\\Delta_0$. Therefore $n = \\dfrac{2.4\\Delta_0}{1.2\\Delta_0} = 2$.',
  },
  {
    ...base(50, 'Haloalkanes and Haloarenes', 'Optical Isomerism of Substitution Products', 'Moderate', 'numerical'),
    prompt:
      'Consider all the structural isomers with molecular formula $\\mathrm{C_5H_{11}Br}$ are separately treated with $\\mathrm{KOH(aq)}$ to give respective substitution products, without any rearrangement. The number of products which can exhibit optical isomerism from these is ____.',
    numericalAnswer: '3',
    numericalRanges: [
      [3, 3],
      [6, 6],
    ],
    explanation:
      'Among the $8$ structural isomers of $\\mathrm{C_5H_{11}Br}$, aqueous $\\mathrm{KOH}$ substitution without rearrangement replaces $-\\mathrm{Br}$ by $-\\mathrm{OH}$. The alcohols possessing a chiral centre are: pentan-2-ol (from 2-bromopentane), 2-methylbutan-1-ol (from 1-bromo-2-methylbutane), and 3-methylbutan-2-ol (from 2-bromo-3-methylbutane)—giving $3$ structurally distinct chiral alcohols (or $6$ individual enantiomers). Both $3$ and $6$ were accepted in the official NTA key.',
  },
];
