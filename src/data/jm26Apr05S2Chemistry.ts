import type { Question } from '../types/exam';
import { JEE_2026_05APR_S2_TEST_ID } from './jm26Apr05S2Physics';

const IMG = '/assets/jee-main-2026-05apr-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-05a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_05APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (05 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_05APR_S2_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Some Basic Concepts of Chemistry', 'Limiting Reagent and Volume of Hydrogen Liberated from Zinc and Sulfuric Acid', 'Easy'),
    prompt:
      'What volume of hydrogen gas at STP would be liberated by action of $50\\text{ mL}$ of $\\mathrm{H_2SO_4}$ of $50\\%$ purity ($\\text{density} = 1.3\\text{ g mL}^{-1}$) on $20\\text{ g}$ of zinc? Given: Molar mass of $\\mathrm{H}$, $\\mathrm{O}$, $\\mathrm{S}$, $\\mathrm{Zn}$ are $1$, $16$, $32$, $65\\text{ g mol}^{-1}$ respectively.',
    options: ['$5.824\\text{ L}$', '$7.428\\text{ L}$', '$6.892\\text{ L}$', '$8.375\\text{ L}$'],
    correctIndex: 2,
    explanation:
      'Mass of pure $\\mathrm{H_2SO_4} = 50 \\times 1.3 \\times 0.50 = 32.5\\text{ g} \\implies n_{\\mathrm{H_2SO_4}} = \\dfrac{32.5}{98} \\approx 0.3316\\text{ mol}$.\nMoles of $\\mathrm{Zn} = \\dfrac{20}{65} \\approx 0.3077\\text{ mol}$ (limiting reagent).\n\nFrom $\\mathrm{Zn + H_2SO_4 \\to ZnSO_4 + H_2}$, volume of $\\mathrm{H_2}$ at STP:\n$$V = \\frac{20}{65} \\times 22.4\\text{ L} \\approx 6.892\\text{ L}$$',
  },
  {
    ...base(27, 'Structure of Atom', 'Orbital Energies, Size Trends and Radial Nodes', 'Easy'),
    prompt:
      'Which of the following statement(s) is/are true?\nA. If two orbitals have the same value of $(n + l)$, the orbital with lower value of $n$ will have lower energy.\nB. Energies of the orbitals in the same subshell increase with increase in atomic number.\nC. The size of $2p_z$ orbital is less than the size of $3p_z$ orbital.\nD. Among $5f$, $6s$, $4d$, $5p$ and $5d$ orbitals, none of the orbitals have $2$ radial nodes.\n\nChoose the correct answer from the options given below:',
    options: ['A, B and C only', 'A and C only', 'C and D only', 'A only'],
    correctIndex: 1,
    explanation:
      '- **A (True):** By the $(n + l)$ rule, for equal $(n + l)$, lower $n$ has lower energy.\n- **B (False):** Increasing atomic number $Z$ increases nuclear attraction, which **decreases** (makes more negative) the energy of orbitals in the same subshell.\n- **C (True):** Orbital size increases with principal quantum number $n$, so $2p_z < 3p_z$.\n- **D (False):** Number of radial nodes $= n - l - 1$. For $5d$, radial nodes $= 5 - 2 - 1 = 2$.\n\nHence A and C only are true.',
  },
  {
    ...base(28, 'Classification of Elements and Periodicity', 'Acidic, Basic, Amphoteric and Neutral Nature of Oxides', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** The number of pairs among $[\\mathrm{Al_2O_3,\\ Cr_2O_3}]$, $[\\mathrm{Cl_2O_7,\\ Mn_2O_7}]$, $[\\mathrm{Na_2O,\\ V_2O_3}]$ and $[\\mathrm{CO,\\ N_2O}]$ that contain oxides of same nature (acidic, basic, neutral or amphoteric) is $4$.\n**Statement II:** Among $\\mathrm{Na_2O}$, $\\mathrm{Al_2O_3}$, $\\mathrm{CO}$ and $\\mathrm{Cl_2O_7}$, the most basic and acidic oxides are $\\mathrm{Na_2O}$ and $\\mathrm{Cl_2O_7}$, respectively.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      '**Statement I is true:**\n- $\\mathrm{Al_2O_3, Cr_2O_3}$: both amphoteric\n- $\\mathrm{Cl_2O_7, Mn_2O_7}$: both acidic\n- $\\mathrm{Na_2O, V_2O_3}$: both basic\n- $\\mathrm{CO, N_2O}$: both neutral\nAll $4$ pairs contain oxides of the same nature.\n\n**Statement II is true:** Among $\\mathrm{Na_2O}$ (strongly basic), $\\mathrm{Al_2O_3}$ (amphoteric), $\\mathrm{CO}$ (neutral), and $\\mathrm{Cl_2O_7}$ (strongly acidic), the most basic is $\\mathrm{Na_2O}$ and the most acidic is $\\mathrm{Cl_2O_7}$.',
  },
  {
    ...base(29, 'Chemical Bonding and Molecular Structure', 'Covalent Bond Length and Total Length of a Heteronuclear Diatomic Molecule', 'Easy'),
    prompt:
      'The covalent radii of atoms $A$ and $B$ are $r_A$ and $r_B$, respectively. The covalent bond length and total length of $AB$ molecule are respectively',
    options: [
      '$(r_A + r_B),\\ 2(r_A + r_B)$',
      '$\\dfrac{1}{2}(r_A + r_B),\\ (r_A + r_B)$',
      '$(r_A + r_B),\\ (r_A + r_B)$',
      '$2(r_A + r_B),\\ \\dfrac{1}{2}(r_A + r_B)$',
    ],
    correctIndex: 0,
    explanation:
      'The covalent bond length is the internuclear distance $r_A + r_B$. The total length of the $AB$ molecule along the internuclear axis includes the radius of $A$ on one end, the bond length, and the radius of $B$ on the other end:\n$$\\text{Total length} = r_A + (r_A + r_B) + r_B = 2(r_A + r_B)$$',
  },
  {
    ...base(30, 'Thermodynamics', 'Comparison of Molar Heat Capacities of Liquid Bromine, Solid Copper and Helium Gas', 'Easy'),
    prompt: 'The correct order of molar heat capacities measured at $298\\text{ K}$ and $1\\text{ bar}$ is:',
    options: [
      '$\\text{Copper}(s) > \\text{Bromine}(l) > \\text{Helium}(g)$',
      '$\\text{Bromine}(l) > \\text{Copper}(s) > \\text{Helium}(g)$',
      '$\\text{Helium}(g) > \\text{Bromine}(l) > \\text{Copper}(s)$',
      '$\\text{Helium}(g) > \\text{Bromine}(l) = \\text{Copper}(s)$',
    ],
    correctIndex: 1,
    explanation:
      'At $298\\text{ K}$ and $1\\text{ bar}$:\n- $\\mathrm{He}(g)$ (monoatomic gas): $C_p = \\dfrac{5}{2}R \\approx 20.8\\text{ J K}^{-1}\\text{ mol}^{-1}$.\n- $\\mathrm{Cu}(s)$ (metallic solid, Dulong-Petit): $C_p \\approx 3R \\approx 24.9\\text{ J K}^{-1}\\text{ mol}^{-1}$.\n- $\\mathrm{Br_2}(l)$ (diatomic molecular liquid with vibrational/rotational and intermolecular contributions): $C_p \\approx 75.7\\text{ J K}^{-1}\\text{ mol}^{-1}$.\n\nHence $\\text{Bromine}(l) > \\text{Copper}(s) > \\text{Helium}(g)$.',
  },
  {
    ...base(31, 'Thermodynamics', 'Standard Gibbs Energy Change of Reaction at 600 K from Enthalpy and Entropy Data', 'Easy'),
    prompt:
      'Consider the following data for the reaction\n$$X_2(g) + Y_2(g) \\rightleftharpoons 2XY(g)$$\nat $600\\text{ K}$. The $\\Delta_r G^\\ominus$ (in $\\text{kJ mol}^{-1}$) for the reaction is:',
    dataTable: {
      headers: [
        'Compound',
        '$\\Delta_f H^\\ominus_{600\\text{ K}}\\ (\\text{kJ mol}^{-1})$',
        '$S^\\ominus_{600\\text{ K}}\\ (\\text{J mol}^{-1}\\text{ K}^{-1})$',
      ],
      rows: [
        ['$XY(g)$', '$42$', '$200$'],
        ['$X_2(g)$', '$8$', '$140$'],
        ['$Y_2(g)$', '$80$', '$250$'],
      ],
    },
    options: ['$-21000$', '$-10$', '$-1000$', '$-9.012$'],
    correctIndex: 1,
    explanation:
      'Standard reaction enthalpy and entropy:\n$$\\Delta_r H^\\ominus = 2(42) - (8 + 80) = 84 - 88 = -4\\text{ kJ mol}^{-1}$$\n$$\\Delta_r S^\\ominus = 2(200) - (140 + 250) = 400 - 390 = 10\\text{ J mol}^{-1}\\text{ K}^{-1} = 0.01\\text{ kJ mol}^{-1}\\text{ K}^{-1}$$\n\nAt $T = 600\\text{ K}$:\n$$\\Delta_r G^\\ominus = \\Delta_r H^\\ominus - T\\Delta_r S^\\ominus = -4 - (600 \\times 0.01) = -10\\text{ kJ mol}^{-1}$$',
  },
  {
    ...base(32, 'Equilibrium', 'Expression for Kp of Gas-Phase Dissociation A(g) -> B(g) + C(g)', 'Easy'),
    prompt:
      'The reaction $A(g) \\rightleftharpoons B(g) + C(g)$ was initiated with the amount \'$a$\' of $A(g)$. At equilibrium it is found that the amount of $A(g)$ remaining is $(a - x)$ at a total pressure of $p$. The equilibrium constant $K_p$ of the reaction can be calculated from the expression:',
    options: [
      '$\\dfrac{x^2}{a^2 + x^2} \\times p$',
      '$\\dfrac{x^2}{a^2 - x^2} \\times p$',
      '$\\dfrac{a + x^2}{x^2} \\times p$',
      '$\\dfrac{a^2 - x^2}{x^2} \\times p$',
    ],
    correctIndex: 1,
    explanation:
      'At equilibrium: $n_A = a - x$, $n_B = x$, $n_C = x$, so total moles $= a + x$.\nPartial pressures are $p_A = \\dfrac{a - x}{a + x}p$ and $p_B = p_C = \\dfrac{x}{a + x}p$.\nTherefore:\n$$K_p = \\frac{p_B p_C}{p_A} = \\frac{x^2}{(a + x)(a - x)}\\,p = \\frac{x^2}{a^2 - x^2} \\times p$$',
  },
  {
    ...base(33, 'Chemical Bonding and Molecular Structure', 'Aluminate Complex in Aqueous NaOH and VSEPR Geometries of Interhalogen Ions', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** Aluminium upon reaction with $\\mathrm{NaOH}$ forms $[\\mathrm{Al(OH)_6}]^{3-}$ ion.\n**Statement II:** The geometry of $\\mathrm{ICl_4^-}$, $\\mathrm{ClO_3^-}$ and $\\mathrm{IBr_2^-}$ is square planar, pyramidal and linear respectively.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      '**Statement I is false:** Aluminium reacts with aqueous $\\mathrm{NaOH}$ to form the tetrahydroxoaluminate(III) complex $[\\mathrm{Al(OH)_4}]^-$ (with $\\mathrm{H_2}$ gas), not $[\\mathrm{Al(OH)_6}]^{3-}$.\n**Statement II is true:** By VSEPR theory, $\\mathrm{ICl_4^-}$ ($4$ bp, $2$ lp) is square planar, $\\mathrm{ClO_3^-}$ ($3$ bp, $1$ lp) is trigonal pyramidal, and $\\mathrm{IBr_2^-}$ ($2$ bp, $3$ lp) is linear.',
  },
  {
    ...base(34, 'Hydrocarbons', 'Identifying Alkane Isomer with Molar Mass 72 and Three Primary Carbons', 'Easy'),
    prompt:
      'Identify the correct IUPAC name of hydrocarbon ($x$) containing three primary carbon atoms and with molar mass $72\\text{ g mol}^{-1}$.',
    options: ['1,1-Dimethylcyclopropane', '2,2-Dimethylpropane', '2-Methylbutane', '$n$-pentane'],
    correctIndex: 2,
    explanation:
      'For an alkane $\\mathrm{C}_n\\mathrm{H}_{2n+2}$, $14n + 2 = 72 \\implies n = 5$ ($\\mathrm{C_5H_{12}}$).\nCounting primary ($-\\mathrm{CH_3}$) carbons among pentane isomers:\n- $n$-pentane: $2$ primary carbons\n- **2-methylbutane** ($\\mathrm{CH_3-CH(CH_3)-CH_2-CH_3}$): $3$ primary carbons\n- 2,2-dimethylpropane: $4$ primary carbons\n\nThus the hydrocarbon is **2-Methylbutane**.',
  },
  {
    ...base(35, 'Organic Chemistry: Basic Principles', 'Matching Distillation Purification Techniques with Separation Criteria', 'Easy'),
    prompt: 'Match List-I with List-II. Choose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I (Purification technique)',
      rightTitle: 'List - II (Used to separate)',
      leftItems: [
        { label: 'A', text: 'Simple distillation' },
        { label: 'B', text: 'Fractional distillation' },
        { label: 'C', text: 'Steam distillation' },
        { label: 'D', text: 'Distillation under reduced pressure' },
      ],
      rightItems: [
        { label: 'I', text: 'Two liquids with large difference in boiling points' },
        { label: 'II', text: 'Two liquids with close boiling points' },
        { label: 'III', text: 'Steam volatile compound' },
        { label: 'IV', text: 'Liquid decomposing at its boiling point' },
      ],
    },
    options: [
      'A-II, B-III, C-I, D-IV',
      'A-I, B-II, C-III, D-IV',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-III, C-II, D-I',
    ],
    correctIndex: 1,
    explanation:
      'Each purification technique corresponds directly to its standard NCERT application:\n- Simple distillation: liquids with large boiling point differences (**A-I**)\n- Fractional distillation: liquids with close boiling points (**B-II**)\n- Steam distillation: steam-volatile substances immiscible with water (**C-III**)\n- Distillation under reduced pressure: liquids that decompose at or below their normal boiling points (**D-IV**).',
  },
  {
    ...base(36, 'Hydrocarbons', 'Relative Stability Order of Alkenes via Hyperconjugation', 'Easy'),
    prompt:
      'IUPAC name of the some alkenes are given below. Find out the correct stability order.\nA. 2-Methylbut-2-ene\nB. *cis*-But-2-ene\nC. 2,3-Dimethylbut-2-ene\nD. Prop-1-ene\n\nChoose the correct answer from the options given below:',
    options: ['$C > A > B > D$', '$C > A > D > B$', '$B > D > A > C$', '$A > B > C > D$'],
    correctIndex: 0,
    explanation:
      'Alkene stability increases with the number of $\\alpha$-hydrogens (hyperconjugation):\n- **C** (2,3-dimethylbut-2-ene): $12\\ \\alpha\\text{-H}$\n- **A** (2-methylbut-2-ene): $9\\ \\alpha\\text{-H}$\n- **B** (*cis*-but-2-ene): $6\\ \\alpha\\text{-H}$\n- **D** (prop-1-ene): $3\\ \\alpha\\text{-H}$\n\nHence the stability order is $C > A > B > D$.',
  },
  {
    ...base(37, 'Electrochemistry', 'Finding Silver Ion Concentration from Cell EMF Using the Nernst Equation', 'Easy'),
    prompt:
      'One half cell in a voltaic cell is constructed by dipping silver rod in $\\mathrm{AgNO_3}$ solution of unknown concentration, other half cell is $\\mathrm{Zn}$ rod dipped in $1\\text{ molar}$ solution of $\\mathrm{ZnSO_4}$. A voltage of $1.60\\text{ V}$ is measured at $298\\text{ K}$ for this cell. What is the concentration of $\\mathrm{Ag^+}$ ions used in terms of $\\log x$ ($x = [\\mathrm{Ag^+}]$)?\n($E^\\ominus_{\\mathrm{Zn^{2+}/Zn}} = -0.76\\text{ V}$, $E^\\ominus_{\\mathrm{Ag^+/Ag}} = +0.80\\text{ V}$, $\\dfrac{2.303 RT}{F} = 0.059\\text{ V}$)',
    options: ['$\\dfrac{2}{3.9}$', '$\\dfrac{4}{5.9}$', '$\\dfrac{2.9}{2}$', '$\\dfrac{5.9}{4}$'],
    correctIndex: 1,
    explanation:
      'For $\\mathrm{Zn(s) + 2Ag^+(aq) \\to Zn^{2+}(aq) + 2Ag(s)}$ ($n = 2$), $E^\\ominus_{\\text{cell}} = 0.80 - (-0.76) = 1.56\\text{ V}$.\nBy the Nernst equation with $[\\mathrm{Zn^{2+}}] = 1\\text{ M}$:\n$$1.60 = 1.56 - \\frac{0.059}{2}\\log\\frac{1}{x^2} = 1.56 + 0.059\\log x$$\n$$0.04 = 0.059\\log x \\implies \\log x = \\frac{0.04}{0.059} = \\frac{4}{5.9}$$',
  },
  {
    ...base(38, 'd- and f-Block Elements', 'Qualitative Test for Sulphur Dioxide Using Acidified Potassium Dichromate', 'Easy'),
    prompt:
      'A paper dipped in a dil. $\\mathrm{H_2SO_4}$ solution of \'$X$\' upon treatment with $\\mathrm{SO_2}$ gas turns into green. The compound \'$X$\' is:',
    options: ['$\\mathrm{KI}$-starch', '$\\mathrm{KMnO_4}$', '$\\mathrm{Pb(CH_3COO)_2}$', '$\\mathrm{K_2Cr_2O_7}$'],
    correctIndex: 3,
    explanation:
      'Sulphur dioxide reduces orange acidified potassium dichromate ($\\mathrm{K_2Cr_2O_7}$) to green chromium(III) sulphate ($\\mathrm{Cr_2(SO_4)_3}$):\n$$\\mathrm{K_2Cr_2O_7 + H_2SO_4 + 3SO_2 \\to K_2SO_4 + Cr_2(SO_4)_3 + H_2O}$$\n\nHence compound $X$ is $\\mathrm{K_2Cr_2O_7}$.',
  },
  {
    ...base(39, 'Coordination Compounds', 'Enthalpy of Atomisation of Transition Metals and Octahedral vs Tetrahedral d-Orbital Splitting', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** Presence of large number of unpaired electrons in transition metal atoms results in higher enthalpies of their atomisation.\n**Statement II:** $d_{xy} = d_{xz} = d_{yz} < d_{x^2 - y^2} = d_{z^2}$ and $d_{x^2 - y^2} = d_{z^2} < d_{xy} = d_{xz} = d_{yz}$ are the $d$-orbital splittings in $[\\mathrm{Fe(H_2O)_6}]^{3+}$ and $[\\mathrm{Ni(Cl)_4}]^{2-}$ complex ions respectively.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correctIndex: 0,
    explanation:
      '**Statement I is correct:** More unpaired valence $d$-electrons lead to stronger metallic bonding and higher enthalpies of atomisation.\n**Statement II is correct:** $[\\mathrm{Fe(H_2O)_6}]^{3+}$ is octahedral ($t_{2g} < e_g$), whereas $[\\mathrm{NiCl_4}]^{2-}$ is tetrahedral ($e < t_2$, inverted splitting). Hence both statements are correct.',
  },
  {
    ...base(40, 'Coordination Compounds', 'Chelate Effect, Inner-Orbital Hybridisation and Ambidentate Ligands', 'Easy'),
    prompt:
      'Identify the correct statements from the following:\nA. $[\\mathrm{Fe(C_2O_4)_3}]^{3-}$ is the most stable complex among $[\\mathrm{Fe(OH)_6}]^{3-}$, $[\\mathrm{Fe(C_2O_4)_3}]^{3-}$ and $[\\mathrm{Fe(SCN)_6}]^{3-}$.\nB. The stability of $[\\mathrm{Cu(NH_3)_4}]^{2+}$ is greater than that of $[\\mathrm{Cu(en)_2}]^{2+}$.\nC. The hybridization of $\\mathrm{Fe}$ in $\\mathrm{K_4[Fe(CN)_6]}$ is $d^2sp^3$.\nD. $[\\mathrm{Fe(NO_2)_3Cl_3}]^{3-}$ exhibits linkage isomerism.\nE. $\\mathrm{NO_2^-}$ and $\\mathrm{SCN^-}$ ligands are NOT ambidentate ligands.\n\nChoose the correct answer from the options given below:',
    options: ['A, B, C, D and E', 'B, C and D only', 'A, C and D only', 'A, C and E only'],
    correctIndex: 2,
    explanation:
      '- **A (Correct):** Bidentate oxalate forms stable chelate rings.\n- **B (Incorrect):** $[\\mathrm{Cu(en)_2}]^{2+}$ is more stable than $[\\mathrm{Cu(NH_3)_4}]^{2+}$ due to the chelate effect.\n- **C (Correct):** Strong-field $\\mathrm{CN^-}$ pairs the $3d^6$ electrons of $\\mathrm{Fe^{2+}}$, giving inner-orbital $d^2sp^3$ hybridisation.\n- **D (Correct):** $\\mathrm{NO_2^-}$ is ambidentate ($\\mathrm{N}$- or $\\mathrm{O}$-bonded), giving linkage isomerism.\n- **E (Incorrect):** Both $\\mathrm{NO_2^-}$ and $\\mathrm{SCN^-}$ are classic ambidentate ligands.\n\nHence A, C and D only.',
  },
  {
    ...base(41, 'Aldehydes, Ketones and Carboxylic Acids', 'Regioselectivity of Semicarbazone Formation and Acid Hydrolysis of Hemiacetals', 'Moderate'),
    prompt:
      'Given below are two statements (refer to the three structures shown in the figure):\n\n**Statement-I:** The condensation reaction between $\\mathrm{CH_3-CH=O}$ and the shown **Statement-I Reactant** (semicarbazide) under optimum $\\text{pH}$ will produce the shown **Statement-I Proposed Product**.\n\n**Statement-II:** The shown **Statement-II Molecule** will generate $\\mathrm{Ph-CH=O}$ in the presence of dilute acid.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    imageUrl: `${IMG}/q41.png`,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      '**Statement-I is false:** In semicarbazide ($\\mathrm{H_2N-NH-CO-NH_2}$), the amide $-\\mathrm{NH_2}$ next to $\\mathrm{C=O}$ has its lone pair delocalised by resonance, making it far less nucleophilic than the terminal hydrazinic $-\\mathrm{NH_2}$. Condensation with acetaldehyde therefore occurs at the terminal $-\\mathrm{NH_2}$ to give $\\mathrm{CH_3CH=N-NH-CONH_2}$, not the amide-condensed isomer shown.\n\n**Statement-II is true:** The shown molecule $\\mathrm{Ph-CH(OH)(OCH_3)}$ is a hemiacetal, which readily hydrolyses in dilute aqueous acid to regenerate benzaldehyde ($\\mathrm{Ph-CH=O}$) and methanol.',
  },
  {
    ...base(42, 'Aldehydes, Ketones and Carboxylic Acids', 'Nitrile Hydrolysis Followed by Hell-Volhard-Zelinsky Halogenation', 'Easy'),
    prompt:
      'Complete the following reaction sequence and give the name of major product \'$P$\':\n$$\\mathrm{CH_3-CH_2-C\\equiv N} \\xrightarrow[\\text{(ii) } \\mathrm{H_3O^+}]{{\\text{(i) } \\mathrm{OH^-/H_2O/\\Delta}}} \\xrightarrow[\\text{(iv) } \\mathrm{H_2O}]{{\\text{(iii) } \\mathrm{Cl_2 / Red\\ P}}} P\\ (\\text{Major product})$$',
    options: ['2-Chloropropanoic acid', '3-Chloropropanoic acid', '1-Chloropropane', '2-Chloropropane'],
    correctIndex: 0,
    explanation:
      '1. Alkaline hydrolysis of propanenitrile followed by acidification yields propanoic acid ($\\mathrm{CH_3CH_2COOH}$).\n2. Treatment with $\\mathrm{Cl_2 / Red\\ P}$ followed by $\\mathrm{H_2O}$ is the Hell–Volhard–Zelinsky (HVZ) reaction, which selectively substitutes an $\\alpha$-hydrogen with chlorine to form **2-Chloropropanoic acid** ($\\mathrm{CH_3CH(Cl)COOH}$).',
  },
  {
    ...base(43, 'Amines', 'Hofmann Bromamide Degradation of Benzamide and Direct Nitration of Aniline', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** Heating benzamide with bromine in an ethanolic solution of sodium hydroxide will give benzylamine.\n**Statement II:** Nitration of aniline with $\\mathrm{HNO_3/H_2SO_4}$ at $288\\text{ K}$ produces $m$-nitroaniline in higher amount than $o$-nitroaniline ($\\text{pH}$ adjusted).\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      '**Statement I is false:** Hofmann bromamide degradation of benzamide ($\\mathrm{C_6H_5CONH_2}$) loses the carbonyl carbon to yield **aniline** ($\\mathrm{C_6H_5NH_2}$), not benzylamine.\n**Statement II is true:** Direct nitration of aniline at $288\\text{ K}$ gives $51\\%$ *para*, $47\\%$ *meta* (via the meta-directing anilinium ion $\\mathrm{C_6H_5NH_3^+}$), and $2\\%$ *ortho*, so $m$-nitroaniline exceeds $o$-nitroaniline.',
  },
  {
    ...base(44, 'Biomolecules', 'Anomers of D-(+)-Glucose and Shared Chiral Centres of Glucose and Fructose', 'Easy'),
    prompt:
      'Given below are two statements:\n\n**Statement I:** The two cyclic forms of D-(+)-glucose ($\\alpha$ and $\\beta$ anomers differing at $\\mathrm{C1}$ hydroxyl orientation) are two anomers of D-(+)-glucose.\n**Statement II:** The open chain forms of D-glucose and D-fructose contain three similar chiral carbons at $\\mathrm{C_3}$, $\\mathrm{C_4}$ and $\\mathrm{C_5}$.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      '**Statement I is true:** $\\alpha$- and $\\beta$-D-(+)-glucose are cyclic hemiacetal diastereomers (anomers) differing only in configuration at $\\mathrm{C1}$.\n**Statement II is true:** Open-chain D-glucose and D-fructose have identical configurations at $\\mathrm{C_3}$, $\\mathrm{C_4}$, and $\\mathrm{C_5}$ (which is why they form the same osazone).',
  },
  {
    ...base(45, 'Biomolecules', 'Stabilising Forces and pH Denaturation of Protein Tertiary Structure', 'Easy'),
    prompt: 'Identify the **incorrect** statement about tertiary structure of proteins.',
    options: [
      'They can be fibrous or globular in structure.',
      'The main forces that stabilize the structure are hydrogen bonding, disulphide links, van der Waals and electrostatic forces of attraction.',
      'The structure remains intact when exposed to $\\text{pH}$ changes.',
      'A linear polypeptide chain will convert to a secondary structure and then further folding of the secondary structure will convert to tertiary structure.',
    ],
    correctIndex: 2,
    explanation:
      'Changes in $\\text{pH}$ or temperature disrupt hydrogen bonds and electrostatic interactions in a protein\'s tertiary (and secondary) structure, causing unfolding and loss of biological activity (**denaturation**). Thus stating that the structure remains intact under $\\text{pH}$ changes is incorrect.',
  },
  {
    ...base(46, 'Solutions', 'Molar Mass of Hemoglobin from Hydrostatic Osmotic Pressure', 'Easy', 'numerical'),
    prompt:
      '$20\\text{ g}$ hemoglobin in a $1\\text{ L}$ aqueous solution ($A$) at $300\\text{ K}$ is separated from pure water by semi permeable membrane. At equilibrium the height of solution in a tube dipped in a solution ($A$) is found to be $80.0\\text{ mm}$ higher than the tube dipped in water. The molar mass of hemoglobin is ___ $\\text{kg mol}^{-1}$. (Nearest integer)\n(Given: $g = 10\\text{ m s}^{-2}$, $R = 8.3\\text{ kPa dm}^3\\text{ K}^{-1}\\text{ mol}^{-1}$, density of solution $= 1000\\text{ kg m}^{-3}$)',
    numericalAnswer: '62',
    explanation:
      'Osmotic pressure equals hydrostatic head:\n$$\\pi = \\rho g h = 1000 \\times 10 \\times 0.080 = 800\\text{ Pa} = 0.8\\text{ kPa}$$\n\nFrom $\\pi = \\dfrac{w}{MV}RT$ with $w = 0.02\\text{ kg}$ and $V = 1\\text{ dm}^3$:\n$$M = \\frac{0.02 \\times 8.3 \\times 300}{0.8 \\times 1} = \\frac{49.8}{0.8} = 62.25\\text{ kg mol}^{-1} \\approx 62$$',
  },
  {
    ...base(47, 'Electrochemistry', 'Mass Percentage of Electrolyte Solution from Conductance and Molar Conductivity', 'Moderate', 'numerical'),
    prompt:
      'At $298\\text{ K}$, the molar conductivity of $x\\%$ ($\\text{w/w}$) $MX$ solution (aqueous) is $123.5\\text{ S cm}^2\\text{ mol}^{-1}$. The conductance of same solution is $1.9 \\times 10^{-3}\\text{ S}$. The value of $x$ is ___ $\\times 10^{-2}$.\n(Given: cell constant $= 1.3\\text{ cm}^{-1}$, molar mass of $MX$ is $75\\text{ g mol}^{-1}$, density of aqueous solution of $MX$ at $298\\text{ K}$ is $1.0\\text{ g mL}^{-1}$)',
    numericalAnswer: '15',
    explanation:
      'Specific conductivity $\\kappa = G \\times G^* = 1.9 \\times 10^{-3} \\times 1.3 = 2.47 \\times 10^{-3}\\text{ S cm}^{-1}$.\nFrom $\\Lambda_m = \\dfrac{1000\\kappa}{C}$:\n$$C = \\frac{1000 \\times 2.47 \\times 10^{-3}}{123.5} = 0.02\\text{ mol L}^{-1}$$\n\nRelating molarity to mass percentage ($d = 1.0\\text{ g mL}^{-1}$, $M = 75\\text{ g mol}^{-1}$):\n$$0.02 = \\frac{10 \\cdot x \\cdot d}{M} = \\frac{10x}{75} \\implies x = 0.15 = 15 \\times 10^{-2}$$',
  },
  {
    ...base(48, 'Chemical Kinetics', 'Half-Life of a Zero-Order Reaction from Linear t_1/2 vs [A]_0 Graph', 'Easy', 'numerical'),
    prompt:
      'For a reaction $A \\to P$ at $T\\text{ K}$, the half life ($t_{1/2}$) is plotted as a function of initial concentration $[A]_0$ of $A$ as given below. The value of $x$ in the given figure is ___ $\\text{s}$ (Nearest integer).',
    imageUrl: `${IMG}/q48.png`,
    numericalAnswer: '90',
    explanation:
      'The straight line passing through the origin indicates a zero-order reaction with $t_{1/2} \\propto [A]_0$. Using proportionality from the two points on the line:\n$$\\frac{x}{1.5 \\times 10^{-3}} = \\frac{240}{4 \\times 10^{-3}} \\implies x = 60 \\times 1.5 = 90\\text{ s}$$',
  },
  {
    ...base(49, 'Coordination Compounds', 'Total Unpaired Electrons Across Five Octahedral d-Electron Configurations', 'Easy', 'numerical'),
    prompt:
      'The total number of unpaired electrons present in the $d^3$, $d^4$ (low spin), $d^5$ (high spin), $d^6$ (high spin) and $d^7$ (low spin) octahedral complex systems is ___.',
    numericalAnswer: '15',
    explanation:
      'Counting unpaired electrons in octahedral crystal fields:\n- $d^3$: $t_{2g}^3 e_g^0 \\to 3$\n- $d^4$ (low spin): $t_{2g}^4 e_g^0 \\to 2$\n- $d^5$ (high spin): $t_{2g}^3 e_g^2 \\to 5$\n- $d^6$ (high spin): $t_{2g}^4 e_g^2 \\to 4$\n- $d^7$ (low spin): $t_{2g}^6 e_g^1 \\to 1$\n\nTotal unpaired electrons $= 3 + 2 + 5 + 4 + 1 = 15$.',
  },
  {
    ...base(50, 'Hydrocarbons', 'Grignard Hydrolysis Followed by Iodination and Wurtz Coupling', 'Moderate', 'numerical'),
    prompt:
      '$R\\mathrm{MgI}$ when treated with ice cold water liberated a gas which occupied $1.4\\text{ dm}^3/\\text{g}$ at STP. The gas produced is further reacted with iodine in presence of $\\mathrm{HIO_3}$ to give compound ($X$). Compound ($X$) in presence of $\\mathrm{Na}$ and dry ether produced compound ($Y$). Molar mass of compound ($Y$) is ___ $\\text{g mol}^{-1}$. (Nearest integer)',
    numericalAnswer: '30',
    explanation:
      'Hydrolysis gives alkane $R\\mathrm{H}$ whose molar mass is:\n$$M = \\frac{22.4\\text{ dm}^3\\text{ mol}^{-1}}{1.4\\text{ dm}^3\\text{ g}^{-1}} = 16\\text{ g mol}^{-1} \\implies R\\mathrm{H} = \\mathrm{CH_4}\\ (\\text{methane})$$\n\nIodination with $\\mathrm{I_2/HIO_3}$ forms iodomethane ($X = \\mathrm{CH_3I}$). Wurtz coupling of $\\mathrm{CH_3I}$ with $\\mathrm{Na}$ in dry ether yields **ethane** ($Y = \\mathrm{C_2H_6}$), whose molar mass is $2(12) + 6(1) = 30\\text{ g mol}^{-1}$.',
  },
];
