import type { ClassLevel } from '../types/exam';

export type BitsatSubject =
  | 'Physics'
  | 'Chemistry'
  | 'Mathematics'
  | 'English Proficiency'
  | 'Logical Reasoning';

export interface BitsatSyllabusUnit {
  unitCode: string;
  unitName: string;
  subject: BitsatSubject;
  classLevel: ClassLevel;
  examWeight: string;
  keywords: string[];
}

export interface BitsatSectionSpec {
  subject: BitsatSubject;
  part: string;
  questionCount: number;
  maxMarks: number;
  positiveMarks: number;
  negativeMarks: number;
  focus: string;
}

export const BITSAT_SUBJECT_ORDER: BitsatSubject[] = [
  'Physics',
  'Chemistry',
  'English Proficiency',
  'Logical Reasoning',
  'Mathematics',
];

export const BITSAT_EXAM_CONFIG = {
  examId: 'bitsat',
  seriesId: 'bitsat-complete-2027',
  shortName: 'BITSAT',
  fullName: 'BITSAT 2027',
  durationMinutes: 180,
  totalQuestions: 130,
  totalMarks: 390,
  positiveMarks: 3,
  negativeMarks: 1,
  markingSummary: '130 Single-Correct MCQs · +3 / −1 / 0 · 390 Marks · 180 Min (No Sectional Lock)',
  sections: [
    {
      subject: 'Physics',
      part: 'Part I',
      questionCount: 30,
      maxMarks: 90,
      positiveMarks: 3,
      negativeMarks: 1,
      focus: 'Mechanics, Thermodynamics, Electromagnetism, Optics & Modern Physics',
    },
    {
      subject: 'Chemistry',
      part: 'Part II',
      questionCount: 30,
      maxMarks: 90,
      positiveMarks: 3,
      negativeMarks: 1,
      focus: 'Physical, Inorganic & Organic Chemistry (NCERT + BITSAT Application)',
    },
    {
      subject: 'English Proficiency',
      part: 'Part III (A)',
      questionCount: 10,
      maxMarks: 30,
      positiveMarks: 3,
      negativeMarks: 1,
      focus: 'Grammar, Vocabulary, Analogy, Sentence Rearrangement & Reading',
    },
    {
      subject: 'Logical Reasoning',
      part: 'Part III (B)',
      questionCount: 20,
      maxMarks: 60,
      positiveMarks: 3,
      negativeMarks: 1,
      focus: 'Verbal & Non-Verbal Reasoning, Series, Coding, Syllogisms & Puzzles',
    },
    {
      subject: 'Mathematics',
      part: 'Part IV',
      questionCount: 40,
      maxMarks: 120,
      positiveMarks: 3,
      negativeMarks: 1,
      focus: 'Algebra, Calculus, Coordinate Geometry, Vectors, 3D, Probability & LPP',
    },
  ] satisfies BitsatSectionSpec[],
};

export const BITSAT_SYLLABUS_UNITS: BitsatSyllabusUnit[] = [
  // ==================== PHYSICS ====================
  {
    unitCode: 'BIT-PHY-01',
    unitName: 'Units, Measurement & Kinematics',
    subject: 'Physics',
    classLevel: 'Class 11',
    examWeight: 'High',
    keywords: ['units', 'dimensions', 'measurement', 'error', 'kinematics', 'projectile', 'relative'],
  },
  {
    unitCode: 'BIT-PHY-02',
    unitName: 'Newton’s Laws, Work-Energy & Impulse',
    subject: 'Physics',
    classLevel: 'Class 11',
    examWeight: 'High',
    keywords: ['laws of motion', 'friction', 'circular', 'work', 'energy', 'power', 'collision', 'momentum', 'impulse'],
  },
  {
    unitCode: 'BIT-PHY-03',
    unitName: 'Rotational Motion & Gravitation',
    subject: 'Physics',
    classLevel: 'Class 11',
    examWeight: 'High',
    keywords: ['rotational', 'torque', 'inertia', 'rolling', 'gravitation', 'satellite', 'kepler', 'escape velocity'],
  },
  {
    unitCode: 'BIT-PHY-04',
    unitName: 'Mechanics of Solids, Fluids & SHM/Waves',
    subject: 'Physics',
    classLevel: 'Class 11',
    examWeight: 'Moderate',
    keywords: ['elasticity', 'fluid', 'bernoulli', 'surface tension', 'viscosity', 'shm', 'oscillation', 'wave', 'doppler', 'sound'],
  },
  {
    unitCode: 'BIT-PHY-05',
    unitName: 'Heat, Thermodynamics & Kinetic Theory',
    subject: 'Physics',
    classLevel: 'Class 11',
    examWeight: 'High',
    keywords: ['thermodynamics', 'kinetic theory', 'ktg', 'heat', 'carnot', 'calorimetry', 'radiation', 'conduction'],
  },
  {
    unitCode: 'BIT-PHY-06',
    unitName: 'Electrostatics, Capacitors & Current Electricity',
    subject: 'Physics',
    classLevel: 'Class 12',
    examWeight: 'High',
    keywords: ['electrostatic', 'gauss', 'potential', 'capacitor', 'dielectric', 'current', 'kirchhoff', 'wheatstone', 'meter bridge'],
  },
  {
    unitCode: 'BIT-PHY-07',
    unitName: 'Magnetism, EMI & Alternating Current',
    subject: 'Physics',
    classLevel: 'Class 12',
    examWeight: 'High',
    keywords: ['magnetic', 'magnetism', 'biot-savart', 'ampere', 'emi', 'faraday', 'lenz', 'inductance', 'alternating', 'lcr', 'em wave'],
  },
  {
    unitCode: 'BIT-PHY-08',
    unitName: 'Ray & Wave Optics',
    subject: 'Physics',
    classLevel: 'Class 12',
    examWeight: 'High',
    keywords: ['optic', 'lens', 'mirror', 'prism', 'refraction', 'interference', 'ydse', 'diffraction', 'polarization'],
  },
  {
    unitCode: 'BIT-PHY-09',
    unitName: 'Modern Physics & Electronic Devices',
    subject: 'Physics',
    classLevel: 'Class 12',
    examWeight: 'High',
    keywords: ['photoelectric', 'dual nature', 'de broglie', 'atom', 'bohr', 'hydrogen', 'nuclei', 'radioactivity', 'semiconductor', 'diode', 'logic gate'],
  },

  // ==================== CHEMISTRY ====================
  {
    unitCode: 'BIT-CHE-01',
    unitName: 'States of Matter, Atomic Structure & Stoichiometry',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    examWeight: 'High',
    keywords: ['mole', 'stoichiometry', 'atomic', 'bohr', 'quantum', 'gaseous', 'solid state', 'unit cell', 'crystal'],
  },
  {
    unitCode: 'BIT-CHE-02',
    unitName: 'Chemical Bonding & Periodicity',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    examWeight: 'High',
    keywords: ['bonding', 'vsepr', 'hybridization', 'molecular orbital', 'mot', 'periodic', 'ionization', 'electronegativity'],
  },
  {
    unitCode: 'BIT-CHE-03',
    unitName: 'Thermodynamics & Equilibrium',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    examWeight: 'High',
    keywords: ['thermodynamics', 'enthalpy', 'entropy', 'gibbs', 'hess', 'equilibrium', 'ph', 'buffer', 'solubility', 'ksp'],
  },
  {
    unitCode: 'BIT-CHE-04',
    unitName: 'Solutions, Electrochemistry & Chemical Kinetics',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    examWeight: 'High',
    keywords: ['solution', 'colligative', 'raoult', 'electrochem', 'nernst', 'faraday', 'kinetics', 'arrhenius', 'rate', 'surface'],
  },
  {
    unitCode: 'BIT-CHE-05',
    unitName: 'Inorganic Chemistry (s, p, d, f-Block & Coordination)',
    subject: 'Chemistry',
    classLevel: 'Class 11 & 12',
    examWeight: 'High',
    keywords: ['s-block', 'p-block', 'd-block', 'f-block', 'coordination', 'ligand', 'cft', 'metallurgy', 'hydrogen', 'noble gas'],
  },
  {
    unitCode: 'BIT-CHE-06',
    unitName: 'GOC, Isomerism & Hydrocarbons',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    examWeight: 'High',
    keywords: ['goc', 'general organic', 'isomerism', 'resonance', 'inductive', 'hyperconjugation', 'hydrocarbon', 'alkene', 'alkyne', 'benzene', 'aromatic'],
  },
  {
    unitCode: 'BIT-CHE-07',
    unitName: 'Halides, Alcohols, Carbonyls, Amines & Biomolecules',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    examWeight: 'High',
    keywords: ['haloalkane', 'sn1', 'sn2', 'alcohol', 'phenol', 'ether', 'aldehyde', 'ketone', 'carboxylic', 'amine', 'biomolecule', 'polymer'],
  },

  // ==================== ENGLISH PROFICIENCY ====================
  {
    unitCode: 'BIT-ENG-01',
    unitName: 'Grammar & Sentence Correction',
    subject: 'English Proficiency',
    classLevel: 'Class 11 & 12',
    examWeight: 'High',
    keywords: ['grammar', 'tense', 'preposition', 'subject-verb', 'article', 'error spotting', 'active', 'passive', 'voice', 'speech'],
  },
  {
    unitCode: 'BIT-ENG-02',
    unitName: 'Vocabulary, Synonyms & Antonyms',
    subject: 'English Proficiency',
    classLevel: 'Class 11 & 12',
    examWeight: 'High',
    keywords: ['vocabulary', 'synonym', 'antonym', 'meaning', 'idiom', 'phrase', 'one word', 'spelling'],
  },
  {
    unitCode: 'BIT-ENG-03',
    unitName: 'Verbal Analogy & Sentence Completion',
    subject: 'English Proficiency',
    classLevel: 'Class 11 & 12',
    examWeight: 'Moderate',
    keywords: ['analogy', 'completion', 'cloze', 'fill in', 'contextual', 'usage'],
  },
  {
    unitCode: 'BIT-ENG-04',
    unitName: 'Reading Comprehension & Para-Jumbles',
    subject: 'English Proficiency',
    classLevel: 'Class 11 & 12',
    examWeight: 'Moderate',
    keywords: ['comprehension', 'reading', 'rearrangement', 'para-jumble', 'jumbled', 'coherence', 'composition'],
  },

  // ==================== LOGICAL REASONING ====================
  {
    unitCode: 'BIT-LR-01',
    unitName: 'Number, Letter & Alpha-Numeric Series',
    subject: 'Logical Reasoning',
    classLevel: 'Class 11 & 12',
    examWeight: 'High',
    keywords: ['series', 'sequence', 'pattern', 'missing number', 'alpha-numeric', 'progression'],
  },
  {
    unitCode: 'BIT-LR-02',
    unitName: 'Coding-Decoding, Analogy & Classification',
    subject: 'Logical Reasoning',
    classLevel: 'Class 11 & 12',
    examWeight: 'High',
    keywords: ['coding', 'decoding', 'analogy', 'odd one', 'classification', 'cipher'],
  },
  {
    unitCode: 'BIT-LR-03',
    unitName: 'Direction Sense, Blood Relations & Ranking',
    subject: 'Logical Reasoning',
    classLevel: 'Class 11 & 12',
    examWeight: 'High',
    keywords: ['direction', 'blood relation', 'family', 'ranking', 'order', 'seating', 'calendar', 'clock'],
  },
  {
    unitCode: 'BIT-LR-04',
    unitName: 'Syllogisms, Logical Deduction & Data Sufficiency',
    subject: 'Logical Reasoning',
    classLevel: 'Class 11 & 12',
    examWeight: 'High',
    keywords: ['syllogism', 'deduction', 'assumption', 'conclusion', 'statement', 'sufficiency', 'venn', 'puzzle', 'dice', 'cube'],
  },
  {
    unitCode: 'BIT-LR-05',
    unitName: 'Non-Verbal & Spatial Reasoning',
    subject: 'Logical Reasoning',
    classLevel: 'Class 11 & 12',
    examWeight: 'Moderate',
    keywords: ['mirror', 'water image', 'paper folding', 'cube', 'figure', 'spatial', 'matrix', 'non-verbal', 'embedded'],
  },

  // ==================== MATHEMATICS ====================
  {
    unitCode: 'BIT-MAT-01',
    unitName: 'Algebra, Complex Numbers & Quadratics',
    subject: 'Mathematics',
    classLevel: 'Class 11',
    examWeight: 'High',
    keywords: ['complex', 'quadratic', 'inequality', 'logarithm', 'sequence', 'ap', 'gp', 'binomial', 'permutation', 'combination', 'p&c'],
  },
  {
    unitCode: 'BIT-MAT-02',
    unitName: 'Matrices, Determinants & Linear Programming',
    subject: 'Mathematics',
    classLevel: 'Class 12',
    examWeight: 'High',
    keywords: ['matrix', 'matrices', 'determinant', 'cramer', 'linear programming', 'lpp', 'feasible'],
  },
  {
    unitCode: 'BIT-MAT-03',
    unitName: 'Trigonometry & Inverse Trigonometric Functions',
    subject: 'Mathematics',
    classLevel: 'Class 11 & 12',
    examWeight: 'High',
    keywords: ['trigonometr', 'inverse trig', 'triangle', 'height', 'distance'],
  },
  {
    unitCode: 'BIT-MAT-04',
    unitName: 'Coordinate Geometry (2D)',
    subject: 'Mathematics',
    classLevel: 'Class 11',
    examWeight: 'High',
    keywords: ['straight line', 'circle', 'parabola', 'ellipse', 'hyperbola', 'conic', 'locus', 'tangent'],
  },
  {
    unitCode: 'BIT-MAT-05',
    unitName: 'Differential Calculus',
    subject: 'Mathematics',
    classLevel: 'Class 12',
    examWeight: 'High',
    keywords: ['limit', 'continuity', 'differentiab', 'derivative', 'differentiation', 'tangent', 'maxima', 'minima', 'monotonic', 'aod', 'rolle'],
  },
  {
    unitCode: 'BIT-MAT-06',
    unitName: 'Integral Calculus & Differential Equations',
    subject: 'Mathematics',
    classLevel: 'Class 12',
    examWeight: 'High',
    keywords: ['integrat', 'integral', 'area under', 'definite', 'indefinite', 'differential equation'],
  },
  {
    unitCode: 'BIT-MAT-07',
    unitName: 'Vectors, 3D Geometry, Probability & Statistics',
    subject: 'Mathematics',
    classLevel: 'Class 12',
    examWeight: 'High',
    keywords: ['vector', '3d', 'three dimensional', 'plane', 'skew', 'probability', 'bayes', 'distribution', 'statistics', 'variance', 'mean'],
  },
];

export function resolveBitsatSyllabusUnit(params: {
  subject?: string;
  chapter?: string;
  topic?: string;
  explicitUnit?: string;
  explicitClassLevel?: ClassLevel;
}) {
  const normSub = (params.subject || '').toLowerCase();
  const haystack = `${params.chapter || ''} ${params.topic || ''}`.toLowerCase();

  const candidates = BITSAT_SYLLABUS_UNITS.filter((u) => {
    const s = u.subject.toLowerCase();
    if (!normSub) return true;
    return s === normSub || normSub.includes(s) || s.includes(normSub);
  });

  let best: BitsatSyllabusUnit | undefined;
  let bestScore = 0;

  for (const unit of candidates.length > 0 ? candidates : BITSAT_SYLLABUS_UNITS) {
    for (const kw of unit.keywords) {
      if (haystack.includes(kw)) {
        const inChapter = (params.chapter || '').toLowerCase().includes(kw);
        const score = kw.length + (inChapter ? 15 : 0);
        if (score > bestScore) {
          bestScore = score;
          best = unit;
        }
      }
    }
  }

  const fallbackCode = normSub.includes('phys')
    ? 'BIT-PHY-CORE'
    : normSub.includes('chem')
    ? 'BIT-CHE-CORE'
    : normSub.includes('eng')
    ? 'BIT-ENG-CORE'
    : normSub.includes('log') || normSub.includes('reason')
    ? 'BIT-LR-CORE'
    : 'BIT-MAT-CORE';

  const unitCode = best?.unitCode ?? fallbackCode;
  const unitName = params.explicitUnit?.trim() || best?.unitName || params.chapter || 'BITSAT Core Syllabus';
  const classLevel: ClassLevel = params.explicitClassLevel || best?.classLevel || 'Class 11 & 12';

  return {
    unitCode,
    unitName,
    classLevel,
    track: 'BITSAT' as const,
    jeeMain: false,
    jeeAdvanced: false,
    shortLabel: `BITSAT · ${unitCode} (${classLevel})`,
    unitLabel: `${unitCode}: ${unitName} (${classLevel})`,
  };
}
