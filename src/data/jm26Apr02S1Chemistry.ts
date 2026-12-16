import type { Question } from '../types/exam';
import { JEE_2026_02APR_S1_TEST_ID } from './jm26Apr02S1Physics';

const IMG = '/assets/jee-main-2026-02apr-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-02a1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_02APR_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Chemistry',
  section: 'Chemistry',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (02 Apr Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_02APR_S1_CHEMISTRY: Question[] = [
  {
    ...base(26, 'Structure of Atom', 'Ionization Energy of Hydrogen-Like Lithium Ion', 'Easy'),
    prompt:
      'What is the energy (in $\\text{J atom}^{-1}$) required for the following process?\n$$\\text{Li}^{2+}(g) \\to \\text{Li}^{3+}(g) + e^-$$\n(Take the ionization energy for the $\\text{H}$ atom in the ground state as $2.18 \\times 10^{-18}\\text{ J atom}^{-1}$)',
    options: [
      '$8.72 \\times 10^{-18}$',
      '$1.962 \\times 10^{-18}$',
      '$1.962 \\times 10^{-17}$',
      '$6.54 \\times 10^{-17}$',
    ],
    correctIndex: 2,
    explanation:
      'For the one-electron species $\\text{Li}^{2+}$ ($Z = 3$), the ground-state ionization energy is:\n$$IE = IE_{\\text{H}} \\times Z^2 = 2.18 \\times 10^{-18} \\times 3^2 = 19.62 \\times 10^{-18} = 1.962 \\times 10^{-17}\\text{ J atom}^{-1}$$',
  },
  {
    ...base(27, 'Classification of Elements and Periodicity in Properties', 'Ionization Enthalpy Trends Across Period 3 and Third Ionization of Calcium', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement (I): The first ionisation enthalpy of the elements $\\text{Na, Mg, Cl}$ and $\\text{Ar}$ follows the order $\\text{Na} > \\text{Mg} > \\text{Cl} > \\text{Ar}$.\nStatement (II): Among $\\text{Ca, Al, Fe}$ and $\\text{B}$, the third ionisation enthalpy is very high for $\\text{Ca}$.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      '- **Statement I is false:** First ionisation enthalpy increases across Period 3: $\\text{Ar} > \\text{Cl} > \\text{Mg} > \\text{Na}$.\n- **Statement II is true:** Removing two electrons from $\\text{Ca}$ ($[\\text{Ar}]4s^2$) yields $\\text{Ca}^{2+}$ with a stable noble-gas $[\\text{Ar}]$ configuration, so its third ionisation enthalpy is exceptionally high.',
  },
  {
    ...base(28, 'Chemical Bonding and Molecular Structure', 'Bond Length and Unpaired Electrons of Dioxygen Species via MOT', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement (I): The correct sequence of bond lengths in the following species is: $\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}$.\nStatement (II): The correct sequence of number of unpaired electrons in the following species is: $\\text{O}_2 > \\text{O}_2^+ > \\text{O}_2^- > \\text{O}_2^{2-}$.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 2,
    explanation:
      'From molecular orbital theory:\n- $\\text{O}_2^+$: bond order $= 2.5$, unpaired electrons $= 1$\n- $\\text{O}_2$: bond order $= 2.0$, unpaired electrons $= 2$\n- $\\text{O}_2^-$: bond order $= 1.5$, unpaired electrons $= 1$\n- $\\text{O}_2^{2-}$: bond order $= 1.0$, unpaired electrons $= 0$\n\nSince bond length varies inversely with bond order, $\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}$ is **true** (Statement I). However, $\\text{O}_2^+$ and $\\text{O}_2^-$ both have $1$ unpaired electron, so Statement II is **false**.',
  },
  {
    ...base(29, 'Thermodynamics', 'Hess Law Calculation of Enthalpy of Formation of Anhydrous Al2Cl6', 'Moderate'),
    prompt:
      'Consider the following data:\n(i) $2\\text{Al}(s) + 6\\text{HCl}(aq) \\to \\text{Al}_2\\text{Cl}_6(aq) + 3\\text{H}_2(g) + 1200\\text{ kJ/mol}$\n(ii) $\\text{H}_2(g) + \\text{Cl}_2(g) \\to 2\\text{HCl}(g) + 164\\text{ kJ/mol}$\n(iii) $\\text{HCl}(g) + aq \\to \\text{HCl}(aq) + 83\\text{ kJ/mol}$\n(iv) $\\text{Al}_2\\text{Cl}_6(s) + aq \\to \\text{Al}_2\\text{Cl}_6(aq) + 663\\text{ kJ/mol}$\nThe enthalpy of formation of anhydrous solid $\\text{Al}_2\\text{Cl}_6$ is:',
    options: [
      '$-648\\text{ kJ mol}^{-1}$',
      '$-1350\\text{ kJ mol}^{-1}$',
      '$-2002\\text{ kJ mol}^{-1}$',
      '$-1527\\text{ kJ mol}^{-1}$',
    ],
    correctIndex: 3,
    explanation:
      'All four reactions release heat, so $\\Delta H_1 = -1200$, $\\Delta H_2 = -164$, $\\Delta H_3 = -83$, and $\\Delta H_4 = -663\\text{ kJ mol}^{-1}$.\n\nFor $2\\text{Al}(s) + 3\\text{Cl}_2(g) \\to \\text{Al}_2\\text{Cl}_6(s)$, combine $(\\text{i}) + 3(\\text{ii}) + 6(\\text{iii}) - (\\text{iv})$:\n$$\\Delta_f H^\\circ = -1200 + 3(-164) + 6(-83) - (-663) = -1200 - 492 - 498 + 663 = -1527\\text{ kJ mol}^{-1}$$',
  },
  {
    ...base(30, 'Ionic Equilibrium', 'Ratio of Molar Solubilities of Ag2CrO4 and AgBr from Ksp', 'Easy'),
    prompt:
      'The solubility product constants of $\\text{Ag}_2\\text{CrO}_4$ and $\\text{AgBr}$ are $32x$ and $4y$ respectively at $298\\text{ K}$. The value of $\\left(\\dfrac{\\text{molarity of } \\text{Ag}_2\\text{CrO}_4}{\\text{molarity of } \\text{AgBr}}\\right)$ can be expressed as:',
    options: [
      '$\\dfrac{2\\sqrt[3]{x}}{y}$',
      '$2\\sqrt{\\dfrac{x}{y}}$',
      '$\\sqrt{\\dfrac{x}{y}}$',
      '$\\dfrac{\\sqrt[3]{x}}{\\sqrt{y}}$',
    ],
    correctIndex: 3,
    explanation:
      'For $\\text{Ag}_2\\text{CrO}_4$: $K_{sp} = 4S_1^3 = 32x \\implies S_1^3 = 8x \\implies S_1 = 2x^{1/3}$.\nFor $\\text{AgBr}$: $K_{sp} = S_2^2 = 4y \\implies S_2 = 2\\sqrt{y}$.\n\nTaking the ratio:\n$$\\frac{S_1}{S_2} = \\frac{2\\sqrt[3]{x}}{2\\sqrt{y}} = \\frac{\\sqrt[3]{x}}{\\sqrt{y}}$$',
  },
  {
    ...base(31, 'Some Basic Concepts of Chemistry', 'Stoichiometry of Iron Reacting with Steam', 'Easy'),
    prompt:
      'The mass of iron converted into $\\text{Fe}_3\\text{O}_4$ by the action of $18\\text{ g}$ of steam is:\n(Given: Molar mass of $\\text{H, O}$ and $\\text{Fe}$ are $1$, $16$ and $56\\text{ g mol}^{-1}$ respectively; assume iron is present in excess)',
    options: ['$2.1\\text{ g}$', '$4.2\\text{ g}$', '$21\\text{ g}$', '$42\\text{ g}$'],
    correctIndex: 3,
    explanation:
      'Balanced equation: $3\\text{Fe} + 4\\text{H}_2\\text{O}(g) \\to \\text{Fe}_3\\text{O}_4 + 4\\text{H}_2$.\nMoles of steam $= \\dfrac{18}{18} = 1\\text{ mol}$, which reacts with $\\dfrac{3}{4}\\text{ mol}$ of $\\text{Fe}$.\n\nMass of $\\text{Fe}$ converted:\n$$m = \\frac{3}{4} \\times 56 = 42\\text{ g}$$',
  },
  {
    ...base(32, 'General Organic Chemistry', 'IUPAC Decreasing Priority Order of Functional Groups', 'Easy'),
    prompt:
      'In IUPAC nomenclature, the correct order of decreasing priority of functional groups is:',
    options: [
      '$-\\text{CONH}_2,\\; >\\text{C=O},\\; -\\text{CHO},\\; -\\text{NH}_2,\\; -\\text{C}\\equiv\\text{C}-$',
      '$-\\text{CONH}_2,\\; -\\text{COOCH}_3,\\; -\\text{CHO},\\; -\\text{NH}_2,\\; -\\text{OH}$',
      '$-\\text{CONH}_2,\\; -\\text{CHO},\\; >\\text{C=O},\\; -\\text{NH}_2,\\; -\\text{C}\\equiv\\text{C}-$',
      '$-\\text{CONH}_2,\\; -\\text{CHO},\\; -\\text{CN},\\; -\\text{NH}_2,\\; -\\text{C}\\equiv\\text{C}-$',
    ],
    correctIndex: 2,
    explanation:
      'The IUPAC priority sequence is:\n$$-\\text{COOH} > -\\text{SO}_3\\text{H} > -\\text{COOR} > -\\text{COX} > -\\text{CONH}_2 > -\\text{CN} > -\\text{CHO} > >\\text{C=O} > -\\text{OH} > -\\text{NH}_2 > >\\text{C=C}< > -\\text{C}\\equiv\\text{C}-$$\n\nOnly Option (C) follows this exact decreasing order: $-\\text{CONH}_2 > -\\text{CHO} > >\\text{C=O} > -\\text{NH}_2 > -\\text{C}\\equiv\\text{C}-$.',
  },
  {
    ...base(33, 'Hydrocarbons', 'Regioselectivity of Electrophilic Aromatic Substitution in Benzanilide', 'Easy'),
    prompt:
      'For the given molecule "$x$", the preferred site for the attack of the electrophile is:',
    imageUrl: `${IMG}/q33.png`,
    options: ['Predominantly at "$r$"', '"$r$" and "$u$"', '"$p$" and "$s$"', 'Predominantly at "$u$"'],
    correctIndex: 3,
    explanation:
      'In benzanilide ($\\text{Ph-CO-NH-Ph}$), the ring attached to the carbonyl carbon ($-\\text{C=O}$) is deactivated, whereas the ring attached to the nitrogen atom ($-\\text{NHCOPh}$) is activated by $+M$ lone-pair donation and is *ortho/para*-directing.\n\nBecause the $-\\text{NHCOPh}$ group is sterically bulky, the *ortho* position "$s$" is sterically hindered, so electrophilic substitution occurs predominantly at the *para* position "$u$".',
  },
  {
    ...base(34, 'Purification and Characterisation of Organic Compounds', 'Distillation of Glycerol and Azeotropic Mixtures', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement (I): $1,2,3$-Trihydroxypropane can be separated from water by simple distillation.\nStatement (II): An azeotropic mixture cannot be separated by fractional distillation.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 3,
    explanation:
      '- **Statement I is false:** $1,2,3$-Trihydroxypropane (glycerol) has a high boiling point ($290^\\circ\\text{C}$) and decomposes before boiling at atmospheric pressure; it must be purified by distillation under reduced pressure.\n- **Statement II is true:** An azeotrope boils at a constant temperature with identical liquid and vapour compositions, so it cannot be separated by fractional distillation.',
  },
  {
    ...base(35, 'Solutions', 'Acid Dissociation Constant of Fluoroacetic Acid from Freezing Point Depression', 'Moderate'),
    prompt:
      '$19.5\\text{ g}$ of fluoroacetic acid (molar mass $= 78\\text{ g mol}^{-1}$) is dissolved in $500\\text{ g}$ of water at $298\\text{ K}$. The depression in the freezing point of water was $1^\\circ\\text{C}$. What is $K_a$ of fluoroacetic acid? (For water, $K_f = 1.86\\text{ K kg mol}^{-1}$. Assume molarity and molality to have same values.)',
    options: ['$10^{-6}$', '$4 \\times 10^{-4}$', '$3 \\times 10^{-5}$', '$3 \\times 10^{-3}$'],
    correctIndex: 3,
    explanation:
      'Molality of the solution:\n$$m = \\frac{19.5 / 78}{0.5\\text{ kg}} = \\frac{0.25}{0.5} = 0.5\\text{ mol kg}^{-1}$$\n\nUsing $\\Delta T_f = i K_f m$:\n$$1 = i(1.86)(0.5) \\implies i = \\frac{1}{0.93} = \\frac{100}{93}$$\n\nFor a weak monoprotic acid, $i = 1 + \\alpha \\implies \\alpha = \\dfrac{7}{93}$. Thus:\n$$K_a = \\frac{C\\alpha^2}{1 - \\alpha} = \\frac{0.5 \\times (7/93)^2}{86/93} = \\frac{0.5 \\times 49}{93 \\times 86} \\approx 3.06 \\times 10^{-3} \\approx 3 \\times 10^{-3}$$',
  },
  {
    ...base(36, 'Electrochemistry', 'Spontaneous Cell Reaction and Standard Potential of Fe(OH)2 / AgBr Cell', 'Easy'),
    prompt:
      'An electrochemical cell is constructed using half cells in the direction of spontaneous change:\n$$\\text{Fe(OH)}_2(s) + 2e^- \\to \\text{Fe}(s) + 2\\text{OH}^-(aq) \\quad E^\\circ = -0.88\\text{ V}$$\n$$\\text{AgBr}(s) + e^- \\to \\text{Ag}(s) + \\text{Br}^-(aq) \\quad E^\\circ = +0.07\\text{ V}$$\nWhich of the following option is correct?',
    options: [
      'Overall reaction: $\\text{Fe}(s) + 2\\text{OH}^-(aq) + 2\\text{AgBr}(s) \\rightleftharpoons \\text{Fe(OH)}_2(s) + 2\\text{Ag}(s) + 2\\text{Br}^-(aq)$',
      '$E^\\circ_{\\text{cell}} = -0.95\\text{ V}$',
      '$\\text{Fe}$ is reduced in the electrochemical cell',
      '$E^\\circ_{\\text{cell}}$ is an extensive property',
    ],
    correctIndex: 0,
    explanation:
      'For spontaneity ($E^\\circ_{\\text{cell}} > 0$), the half-cell with higher $E^\\circ$ ($+0.07\\text{ V}$, $\\text{AgBr}/\\text{Ag}$) acts as cathode (reduction) and $\\text{Fe(OH)}_2/\\text{Fe}$ ($-0.88\\text{ V}$) acts as anode (oxidation):\n- Cathode: $2\\text{AgBr}(s) + 2e^- \\to 2\\text{Ag}(s) + 2\\text{Br}^-(aq)$\n- Anode: $\\text{Fe}(s) + 2\\text{OH}^-(aq) \\to \\text{Fe(OH)}_2(s) + 2e^-$\n- Overall: $\\text{Fe}(s) + 2\\text{OH}^-(aq) + 2\\text{AgBr}(s) \\rightleftharpoons \\text{Fe(OH)}_2(s) + 2\\text{Ag}(s) + 2\\text{Br}^-(aq)$\n- $E^\\circ_{\\text{cell}} = 0.07 - (-0.88) = +0.95\\text{ V}$ (an intensive property, and $\\text{Fe}$ is oxidised).',
  },
  {
    ...base(37, 'Chemical Kinetics', 'Relation Between Completion Time and Half-Life for Zero and First Order Reactions', 'Easy'),
    prompt:
      '$t_{100\\%}$ is the time required for the $100\\%$ completion of the reaction while $t_{1/2}$ is the time required for $50\\%$ of the reaction to be completed. Which of the following option correctly represents the relation between $t_{100\\%}$ and $t_{1/2}$ for zero and first order reactions respectively?',
    options: [
      '$t_{100\\%} = (t_{1/2})^2$ and $t_{100\\%} = (t_{1/2})^\\infty$',
      '$t_{100\\%} = 2t_{1/2}$ and $t_{100\\%} = (t_{1/2})^\\infty$',
      '$t_{100\\%} = 2t_{1/2}$ and $t_{100\\%} = (2t_{1/2})^2$',
      '$t_{100\\%} = (t_{1/2})^\\infty$ and $t_{100\\%} = 2t_{1/2}$',
    ],
    correctIndex: 1,
    explanation:
      '- **Zero-order reaction:** $t_{1/2} = \\dfrac{[A]_0}{2k}$ and $t_{100\\%} = \\dfrac{[A]_0}{k} = 2t_{1/2}$.\n- **First-order reaction:** $t = \\dfrac{1}{k}\\ln\\dfrac{[A]_0}{[A]_t}$, so $100\\%$ completion ($[A]_t \\to 0$) takes infinite time, represented symbolically here as $(t_{1/2})^\\infty$.',
  },
  {
    ...base(38, 'p-Block Elements', 'Oxidising Power of Halogens and the Layer Test for Bromide and Iodide', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement (I): Oxidising power of halogens decreases in the order $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$, which is the basis of "Layer test".\nStatement (II): "Layer test" to identify $\\text{Br}_2$ and $\\text{I}_2$ in aqueous solution involves the oxidation of bromide or iodide into $\\text{Br}_2$ or $\\text{I}_2$ respectively with $\\text{Cl}_2$, which is a type of displacement redox reaction.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      'Halogen oxidising power decreases down Group 17 as $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$. Because $\\text{Cl}_2$ is a stronger oxidising agent than both $\\text{Br}_2$ and $\\text{I}_2$, chlorine water displaces $\\text{Br}_2$ (orange-brown in $\\text{CHCl}_3/\\text{CCl}_4$) or $\\text{I}_2$ (violet) from $\\text{Br}^-$ or $\\text{I}^-$ in the layer test. Both statements are **true**.',
  },
  {
    ...base(39, 'd and f Block Elements', 'Reducing Agents That Turn Acidified Potassium Dichromate Green', 'Easy'),
    prompt:
      'Which of the following sets includes all the species that will change the orange colour of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ in acidic medium?',
    options: [
      '$\\text{Fe}^{2+},\\; \\text{Sn}^{2+},\\; \\text{I}^-,\\; \\text{S}^{2-}$',
      '$\\text{S}^{2-},\\; \\text{Fe}^{3+},\\; \\text{I}^-,\\; \\text{C}_2\\text{O}_4^{2-}$',
      '$\\text{Fe}^{2+},\\; \\text{NO}_2^-,\\; \\text{SO}_2,\\; \\text{Sn}^{4+}$',
      '$\\text{Fe}^{3+},\\; \\text{SO}_4^{2-},\\; \\text{S}^{2-},\\; \\text{Sn}^{4+}$',
    ],
    correctIndex: 0,
    explanation:
      'Acidified orange $\\text{Cr}_2\\text{O}_7^{2-}$ is reduced to green $\\text{Cr}^{3+}$ only by species that can act as reducing agents. In Option (A), every ion can be oxidised ($\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$, $\\text{Sn}^{2+} \\to \\text{Sn}^{4+}$, $\\text{I}^- \\to \\text{I}_2$, $\\text{S}^{2-} \\to \\text{S}$). The other options contain already-oxidised species ($\\text{Fe}^{3+}$, $\\text{Sn}^{4+}$, $\\text{SO}_4^{2-}$).',
  },
  {
    ...base(40, 'Coordination Compounds', 'Crystal Field Splitting Energy of Octahedral Chromium(III) Complexes', 'Easy'),
    prompt: 'Match List - I with List - II:\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I (Chromium III Complex)',
      rightTitle: 'List - II ($\\Delta_0$ in $\\text{cm}^{-1}$)',
      leftItems: [
        { label: 'A.', text: '$[\\text{Cr(CN)}_6]^{3-}$' },
        { label: 'B.', text: '$[\\text{CrF}_6]^{3-}$' },
        { label: 'C.', text: '$[\\text{Cr(H}_2\\text{O)}_6]^{3+}$' },
        { label: 'D.', text: '$[\\text{Cr(en)}_3]^{3+}$' },
      ],
      rightItems: [
        { label: 'I.', text: '$15,060$' },
        { label: 'II.', text: '$17,400$' },
        { label: 'III.', text: '$22,300$' },
        { label: 'IV.', text: '$26,600$' },
      ],
    },
    options: [
      'A-I, B-II, C-III, D-IV',
      'A-II, B-III, C-IV, D-I',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-I, C-II, D-III',
    ],
    correctIndex: 3,
    explanation:
      'According to the spectrochemical series, ligand field strength increases in the order:\n$$\\text{F}^- < \\text{H}_2\\text{O} < \\text{en} < \\text{CN}^-$$\n\nTherefore $\\Delta_0$ increases in the same order:\n- **A.** $[\\text{Cr(CN)}_6]^{3-}$ $\\to$ **IV.** $26,600\\text{ cm}^{-1}$\n- **B.** $[\\text{CrF}_6]^{3-}$ $\\to$ **I.** $15,060\\text{ cm}^{-1}$\n- **C.** $[\\text{Cr(H}_2\\text{O)}_6]^{3+}$ $\\to$ **II.** $17,400\\text{ cm}^{-1}$\n- **D.** $[\\text{Cr(en)}_3]^{3+}$ $\\to$ **III.** $22,300\\text{ cm}^{-1}$\n\nHence **A-IV, B-I, C-II, D-III**.',
  },
  {
    ...base(41, 'Haloalkanes and Haloarenes', 'SN1 Reactivity of Benzyl Chloride vs Ethyl Chloride', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement (I): Benzyl chloride reacts faster in $S_N1$ mechanism than ethyl chloride.\nStatement (II): Ethyl carbocation intermediate is less stabilized by hyperconjugation than benzyl carbocation by resonance.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      'In $S_N1$ reactions, the rate depends on carbocation stability. Benzyl chloride forms the resonance-stabilized benzyl carbocation ($\\text{C}_6\\text{H}_5\\text{CH}_2^+$), which is much more stable than the ethyl carbocation ($\\text{CH}_3\\text{CH}_2^+$) stabilized only by $3$ hyperconjugating $\\alpha$-H atoms. Thus both statements are **true**.',
  },
  {
    ...base(42, 'Amines', 'Steric Inhibition of Resonance in Azo Coupling of N,N-Dimethylanilines', 'Moderate'),
    prompt:
      'Consider the three aromatic molecules ($P$, $Q$ and $R$) whose structures have been given below. The correct order regarding the reactivity of these compounds with $\\text{Ph}-\\overset{+}{\\text{N}}\\equiv\\text{NCl}^-$ under optimum but slightly acidic medium is:',
    imageUrl: `${IMG}/q42.png`,
    options: ['$P > Q > R$', '$R > P > Q$', '$R > Q > P$', '$P > R > Q$'],
    correctIndex: 0,
    explanation:
      'Azo coupling is an electrophilic aromatic substitution driven by $+M$ electron donation from the $-\\text{NMe}_2$ group.\n- In **$P$**, no *ortho* methyl group is present, so $-\\text{NMe}_2$ stays coplanar with the ring (maximum $+M$ activation).\n- In **$Q$**, one *ortho* methyl causes partial twisting (moderate Steric Inhibition of Resonance, SIR).\n- In **$R$**, two *ortho* methyl groups force $-\\text{NMe}_2$ out of the ring plane (strong SIR), drastically lowering activation.\n\nTherefore, the reactivity order is $P > Q > R$.',
  },
  {
    ...base(43, 'Practical Organic Chemistry', 'Chemical Tests to Distinguish Pairs of Organic Compounds', 'Easy'),
    prompt: 'Match the Columns:\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I (Mixture of Compounds)',
      rightTitle: 'List - II (Reagent used to distinguish)',
      leftItems: [
        { label: 'A.', text: 'Diethyl amine + Ethyl amine' },
        { label: 'B.', text: 'Acetaldehyde + Acetone' },
        { label: 'C.', text: 'Ethanol + Phenol' },
        { label: 'D.', text: 'Benzoic acid + Cinnamic acid' },
      ],
      rightItems: [
        { label: 'I.', text: 'Bromine water' },
        { label: 'II.', text: '$\\text{CHCl}_3 + \\text{KOH},\\; \\Delta$' },
        { label: 'III.', text: 'Neutral $\\text{FeCl}_3$' },
        { label: 'IV.', text: 'Ammoniacal silver nitrate' },
      ],
    },
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-IV, B-II, C-III, D-I',
      'A-II, B-IV, C-I, D-III',
      'A-II, B-IV, C-III, D-I',
    ],
    correctIndex: 3,
    explanation:
      '- **A $\\to$ II:** Primary ethylamine gives the carbylamine test ($\\text{CHCl}_3 + \\text{KOH}, \\Delta$), whereas secondary diethylamine does not.\n- **B $\\to$ IV:** Acetaldehyde reduces Tollens\' reagent (ammoniacal $\\text{AgNO}_3$) to a silver mirror, whereas acetone does not.\n- **C $\\to$ III:** Phenol gives a violet colouration with neutral $\\text{FeCl}_3$, whereas ethanol does not.\n- **D $\\to$ I:** Cinnamic acid ($\\text{Ph-CH=CH-COOH}$) decolourises bromine water due to its $\\text{C=C}$ bond, whereas benzoic acid does not.\n\nHence **A-II, B-IV, C-III, D-I**.',
  },
  {
    ...base(44, 'Biomolecules', 'Chemical Names of Water-Soluble Vitamins', 'Easy'),
    prompt: 'Match List - I with List - II:\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I (Vitamin)',
      rightTitle: 'List - II (Chemical Name)',
      leftItems: [
        { label: 'A.', text: 'Vitamin $\\text{B}_1$' },
        { label: 'B.', text: 'Vitamin $\\text{B}_2$' },
        { label: 'C.', text: 'Vitamin $\\text{B}_6$' },
        { label: 'D.', text: 'Vitamin $\\text{C}$' },
      ],
      rightItems: [
        { label: 'I.', text: 'Pyridoxine' },
        { label: 'II.', text: 'Ascorbic acid' },
        { label: 'III.', text: 'Thiamine' },
        { label: 'IV.', text: 'Riboflavin' },
      ],
    },
    options: [
      'A-I, B-II, C-III, D-IV',
      'A-IV, B-III, C-II, D-I',
      'A-III, B-IV, C-I, D-II',
      'A-I, B-III, C-II, D-IV',
    ],
    correctIndex: 2,
    explanation:
      '- **A.** Vitamin $\\text{B}_1$ $\\to$ **III.** Thiamine\n- **B.** Vitamin $\\text{B}_2$ $\\to$ **IV.** Riboflavin\n- **C.** Vitamin $\\text{B}_6$ $\\to$ **I.** Pyridoxine\n- **D.** Vitamin $\\text{C}$ $\\to$ **II.** Ascorbic acid\n\nHence **A-III, B-IV, C-I, D-II**.',
  },
  {
    ...base(45, 'Qualitative Inorganic Analysis', 'Flame Test and Ammonium Molybdate Test for Salt Identification', 'Easy'),
    prompt:
      'A salt with few drops of conc. $\\text{HCl}$ gives apple green colour in flame test. The group precipitate of the salt is dissolved in acetic acid and treated with $\\text{K}_2\\text{CrO}_4$ to give yellow precipitate. When the sodium carbonate extract of the salt solution is heated with conc. $\\text{HNO}_3$ and ammonium molybdate, it resulted in a canary yellow precipitate. The cation and anion present in the salt are respectively:',
    options: [
      '$\\text{Ca}^{2+}$ and $\\text{SO}_4^{2-}$',
      '$\\text{Ba}^{2+}$ and $\\text{PO}_4^{3-}$',
      '$\\text{Mn}^{2+}$ and $\\text{PO}_4^{3-}$',
      '$\\text{Ba}^{2+}$ and $\\text{SO}_4^{2-}$',
    ],
    correctIndex: 1,
    explanation:
      '- Apple-green flame colour and yellow $\\text{BaCrO}_4$ precipitate with $\\text{K}_2\\text{CrO}_4$ in acetic acid confirm $\\text{Ba}^{2+}$.\n- Canary-yellow precipitate of ammonium phosphomolybdate, $(\\text{NH}_4)_3\\text{PO}_4\\cdot 12\\text{MoO}_3$, with conc. $\\text{HNO}_3$ and ammonium molybdate confirms $\\text{PO}_4^{3-}$.',
  },
  {
    ...base(46, 'Thermodynamics', 'Phase Transition Temperature from Standard Gibbs Energy Equation', 'Easy', 'numerical'),
    prompt:
      'At the transition temperature $T$, $A \\rightleftharpoons B$ and $\\Delta G^\\circ = 105 - 35\\log T$ where $A$ and $B$ are two states of substance $X$. The transition temperature in $^\\circ\\text{C}$ when pressure is $1\\text{ atm}$ is ___. (Nearest integer)',
    numericalAnswer: '727',
    explanation:
      'At the phase transition temperature at $1\\text{ atm}$, equilibrium holds between pure phases in their standard states, so $\\Delta G^\\circ = 0$:\n$$105 - 35\\log_{10} T = 0 \\implies \\log_{10} T = 3 \\implies T = 1000\\text{ K}$$\n\nIn Celsius:\n$$T = 1000 - 273 = 727^\\circ\\text{C}$$',
  },
  {
    ...base(47, 'Hydrocarbons', 'Complete Combustion Stoichiometry of an Alkane', 'Easy', 'numerical'),
    prompt:
      'One mole of an alkane ($x$) requires $8$ mole oxygen for complete combustion. Sum of number of carbon and hydrogen atoms in the alkane ($x$) is ___.',
    numericalAnswer: '17',
    explanation:
      'For an alkane $\\text{C}_n\\text{H}_{2n+2}$, complete combustion requires $\\dfrac{3n + 1}{2}$ moles of $\\text{O}_2$:\n$$\\frac{3n + 1}{2} = 8 \\implies 3n + 1 = 16 \\implies n = 5$$\n\nThe alkane is $\\text{C}_5\\text{H}_{12}$, so the sum of carbon and hydrogen atoms is $5 + 12 = 17$.',
  },
  {
    ...base(48, 'Hydrocarbons', 'Total Monochloro Structural Isomers from C5H10 Cycloalkanes', 'Challenging', 'numerical'),
    prompt:
      'Consider the isomers of hydrocarbon with molecular formula $\\text{C}_5\\text{H}_{10}$. These isomers do not decolourise $\\text{KMnO}_4$ solution. These isomers are subjected to chlorination with chlorine in presence of light to give monochloro compounds. The total number of monochloro compounds (structural isomers only) formed is ___.',
    numericalAnswer: '14',
    explanation:
      'Since the isomers of $\\text{C}_5\\text{H}_{10}$ ($\text{DU} = 1$) do not decolourise $\\text{KMnO}_4$, they are the $5$ structural cycloalkanes:\n1. **Cyclopentane:** $1$ type of $\\text{H}$ $\\to 1$ monochloro isomer.\n2. **Methylcyclobutane:** $4$ types of $\\text{H}$ (methyl, $C_1$, $C_2/C_4$, $C_3$) $\\to 4$ monochloro isomers.\n3. **Ethylcyclopropane:** $4$ types of $\\text{H}$ ($-\\text{CH}_3$, $-\\text{CH}_2-$, ring $C_1$, ring $C_2/C_3$) $\\to 4$ monochloro isomers.\n4. **$1,1$-Dimethylcyclopropane:** $2$ types of $\\text{H}$ (methyl, ring $\\text{CH}_2$) $\\to 2$ monochloro isomers.\n5. **$1,2$-Dimethylcyclopropane:** $3$ types of $\\text{H}$ (methyl, ring $\\text{CH}$, ring $\\text{CH}_2$) $\\to 3$ monochloro isomers.\n\nTotal structural monochloro isomers $= 1 + 4 + 4 + 2 + 3 = 14$.',
  },
  {
    ...base(49, 'Chemical Kinetics', 'Temperature Dependence of Rate Constant via Arrhenius Equation', 'Moderate', 'numerical'),
    prompt:
      'For reaction $A \\to P$, rate constant $k = 1.5 \\times 10^3\\text{ s}^{-1}$ at $27^\\circ\\text{C}$. If activation energy for the above reaction is $60\\text{ kJ mol}^{-1}$, then the temperature (in $^\\circ\\text{C}$) at which rate constant, $k = 4.5 \\times 10^3\\text{ s}^{-1}$ is ___. (Nearest integer)\n[Given: $\\log 2 = 0.30$, $\\log 3 = 0.48$, $R = 8.3\\text{ J K}^{-1}\\text{ mol}^{-1}$, $\\ln 10 = 2.3$]',
    numericalAnswer: '41',
    explanation:
      'Using the Arrhenius equation with $T_1 = 300\\text{ K}$ and $k_2 / k_1 = 3$:\n$$\\log\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{2.3 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$$\n$$0.48 = \\frac{60000}{2.3 \\times 8.3}\\left(\\frac{1}{300} - \\frac{1}{T_2}\\right) \\implies \\frac{1}{300} - \\frac{1}{T_2} = \\frac{0.48 \\times 19.09}{60000} = 1.5272 \\times 10^{-4}$$\n$$\\frac{1}{T_2} = 3.3333 \\times 10^{-3} - 0.1527 \\times 10^{-3} = 3.1806 \\times 10^{-3}\\text{ K}^{-1} \\implies T_2 \\approx 314.4\\text{ K} = 41.4^\\circ\\text{C}$$\n\nNearest integer $= 41$.',
  },
  {
    ...base(50, 'Coordination Compounds', 'Molar Ratio of Chromium Complex Reacted to AgCl Precipitated', 'Easy', 'numerical'),
    prompt:
      '$5.33\\text{ g}$ of $\\text{CrCl}_3\\cdot 6\\text{H}_2\\text{O}$, which is a $1 : 3$ electrolyte, is dissolved in water and is passed through a cation exchanger. The chloride ions in the eluted solution, on treatment with $\\text{AgNO}_3$, results in $8.61\\text{ g}$ of $\\text{AgCl}$. The ratio of moles of complex reacted and moles of $\\text{AgCl}$ formed is ___ $\\times 10^{-2}$. (Nearest integer)\n[Molar mass in $\\text{g mol}^{-1}$: $\\text{Cr} : 52$, $\\text{Ag} : 108$, $\\text{Cl} : 35.5$, $\\text{H} : 1$, $\\text{O} : 16$]',
    numericalAnswer: '33',
    explanation:
      'Molar mass of $\\text{CrCl}_3\\cdot 6\\text{H}_2\\text{O} = 52 + 3(35.5) + 6(18) = 266.5\\text{ g mol}^{-1}$, so moles of complex $= \\dfrac{5.33}{266.5} = 0.02\\text{ mol}$.\n\nMolar mass of $\\text{AgCl} = 108 + 35.5 = 143.5\\text{ g mol}^{-1}$, so moles of $\\text{AgCl} = \\dfrac{8.61}{143.5} = 0.06\\text{ mol}$ (consistent with the $1:3$ electrolyte $[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$).\n\nRatio:\n$$\\frac{0.02}{0.06} = \\frac{1}{3} \\approx 33.33 \\times 10^{-2} \\implies 33$$',
  },
];
