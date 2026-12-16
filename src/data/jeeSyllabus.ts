import { ClassLevel, SyllabusTrack } from '../types/exam';

export interface SyllabusUnitMapping {
  unitCode: string;
  unitName: string;
  subject: 'Physics' | 'Chemistry' | 'Mathematics';
  classLevel: ClassLevel;
  track: SyllabusTrack;
  jeeMain: boolean;
  jeeAdvanced: boolean;
  keywords: string[];
}

export interface ResolvedSyllabusMapping {
  unitCode: string;
  unitName: string;
  classLevel: ClassLevel;
  track: SyllabusTrack;
  jeeMain: boolean;
  jeeAdvanced: boolean;
  /** Concise formatted label, e.g. "JEE Main & Advanced · PHY-U04 (Class 11)" */
  shortLabel: string;
  /** Detailed syllabus unit label, e.g. "PHY-U04: Rotational Motion (Class 11)" */
  unitLabel: string;
}

/**
 * Canonical NTA JEE Main & IIT JEE Advanced official syllabus mapping.
 * Differentiates shared JEE Main & Advanced chapters, JEE Main-specific chapters
 * (e.g. Semiconductors, Electromagnetic Waves, Statistics), and JEE Advanced-only
 * or restored chapters (e.g. Solid State, Surface Chemistry, Metallurgy, Polymers,
 * Gaseous State, s-Block / Hydrogen, Solution of Triangles).
 */
export const JEE_SYLLABUS_UNITS: SyllabusUnitMapping[] = [
  // ==================== PHYSICS ====================
  {
    unitCode: 'PHY-U01',
    unitName: 'Physics, Measurement & Experimental Skills',
    subject: 'Physics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: [
      'units',
      'dimensions',
      'measurement',
      'error',
      'experimental physics',
      'vernier',
      'screw gauge',
    ],
  },
  {
    unitCode: 'PHY-U02',
    unitName: 'Kinematics',
    subject: 'Physics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: [
      'kinematics',
      'motion in a straight line',
      'motion in a plane',
      'projectile',
      'relative motion',
      'vectors and kinematics',
    ],
  },
  {
    unitCode: 'PHY-U03',
    unitName: 'Laws of Motion',
    subject: 'Physics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['laws of motion', 'friction', 'circular motion', 'newton'],
  },
  {
    unitCode: 'PHY-U04',
    unitName: 'Work, Energy & Power',
    subject: 'Physics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['work, energy', 'work, power', 'work energy', 'work-energy', 'collision', 'centre of mass', 'center of mass', 'impulse', 'momentum'],
  },
  {
    unitCode: 'PHY-U05',
    unitName: 'Rotational Motion & Rigid Body Dynamics',
    subject: 'Physics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['rotational', 'rigid body', 'system of particles', 'moment of inertia', 'torque', 'rolling'],
  },
  {
    unitCode: 'PHY-U06',
    unitName: 'Gravitation',
    subject: 'Physics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['gravitation', 'kepler', 'orbital', 'central forces'],
  },
  {
    unitCode: 'PHY-U07',
    unitName: 'Properties of Solids & Liquids',
    subject: 'Physics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: [
      'fluid',
      'mechanical properties',
      'properties of matter',
      'surface tension',
      'elasticity',
      'viscosity',
      'thermal properties',
      'heat transfer',
      'calorimetry',
      'thermal radiation',
      'thermal physics',
    ],
  },
  {
    unitCode: 'PHY-U08',
    unitName: 'Thermodynamics & Kinetic Theory of Gases',
    subject: 'Physics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['thermodynamics', 'kinetic theory', 'ktg', 'ideal gas', 'carnot'],
  },
  {
    unitCode: 'PHY-U09',
    unitName: 'Oscillations & Waves',
    subject: 'Physics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: [
      'oscillation',
      'shm',
      'simple harmonic',
      'waves',
      'sound',
      'acoustics',
      'doppler',
      'strings',
    ],
  },
  {
    unitCode: 'PHY-U10',
    unitName: 'Electrostatics & Capacitance',
    subject: 'Physics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: [
      'electrostatic',
      'electric charges',
      'electric field',
      'capacitor',
      'capacitance',
      'gauss',
      'dipole',
    ],
  },
  {
    unitCode: 'PHY-U11',
    unitName: 'Current Electricity',
    subject: 'Physics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['current electricity', 'kirchhoff', 'wheatstone', 'rc circuit', 'ohm', 'resistor'],
  },
  {
    unitCode: 'PHY-U12',
    unitName: 'Magnetic Effects of Current & Magnetism',
    subject: 'Physics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['magnetic', 'magnetism', 'moving charges', 'lorentz', 'biot', 'ampere'],
  },
  {
    unitCode: 'PHY-U13',
    unitName: 'Electromagnetic Induction & Alternating Currents',
    subject: 'Physics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['electromagnetic induction', 'alternating current', 'ac circuit', 'lc oscillation', 'faraday', 'inductance', 'transformer'],
  },
  {
    unitCode: 'PHY-U14',
    unitName: 'Electromagnetic Waves',
    subject: 'Physics',
    classLevel: 'Class 12',
    track: 'JEE Main',
    jeeMain: true,
    jeeAdvanced: false,
    keywords: ['electromagnetic waves', 'em waves', 'displacement current'],
  },
  {
    unitCode: 'PHY-U15',
    unitName: 'Optics (Ray & Wave Optics)',
    subject: 'Physics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['ray optics', 'wave optics', 'optics', 'interference', 'diffraction', 'polarization', 'lens', 'mirror', 'prism'],
  },
  {
    unitCode: 'PHY-U16',
    unitName: 'Dual Nature of Matter, Atoms & Nuclei',
    subject: 'Physics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: [
      'dual nature',
      'modern physics',
      'atomic physics',
      'atoms',
      'nuclei',
      'nuclear physics',
      'photoelectric',
      'bohr',
      'radioactivity',
      'de broglie',
    ],
  },
  {
    unitCode: 'PHY-U17',
    unitName: 'Electronic Devices & Semiconductors',
    subject: 'Physics',
    classLevel: 'Class 12',
    track: 'JEE Main',
    jeeMain: true,
    jeeAdvanced: false,
    keywords: ['semiconductor', 'electronic devices', 'logic gates', 'digital electronics', 'diode', 'zener'],
  },
  {
    unitCode: 'PHY-U18',
    unitName: 'Communication Systems',
    subject: 'Physics',
    classLevel: 'Class 12',
    track: 'JEE Main',
    jeeMain: true,
    jeeAdvanced: false,
    keywords: ['communication'],
  },

  // ==================== CHEMISTRY ====================
  {
    unitCode: 'CHE-U01',
    unitName: 'Some Basic Concepts in Chemistry',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['basic concepts', 'mole concept', 'stoichiometry', 'volumetric', 'equivalent'],
  },
  {
    unitCode: 'CHE-U02',
    unitName: 'Atomic Structure',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['atomic structure', 'structure of atom', 'quantum', 'bohr', 'orbital'],
  },
  {
    unitCode: 'CHE-U03',
    unitName: 'Chemical Bonding & Molecular Structure',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['chemical bonding', 'vsepr', 'hybridization', 'molecular orbital', 'bonding'],
  },
  {
    unitCode: 'CHE-U04',
    unitName: 'Chemical Thermodynamics & Thermochemistry',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['thermodynamics', 'thermochemistry', 'enthalpy', 'entropy', 'gibbs'],
  },
  {
    unitCode: 'CHE-U05',
    unitName: 'Solutions',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['solutions', 'liquid solutions', 'colligative', 'raoult'],
  },
  {
    unitCode: 'CHE-U06',
    unitName: 'Equilibrium (Chemical & Ionic)',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['equilibrium', 'ionic equilibrium', 'chemical equilibrium', 'buffer', 'solubility', 'ph'],
  },
  {
    unitCode: 'CHE-U07',
    unitName: 'Redox Reactions & Electrochemistry',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['electrochemistry', 'redox', 'nernst', 'conductance', 'electrolysis'],
  },
  {
    unitCode: 'CHE-U08',
    unitName: 'Chemical Kinetics & Nuclear Chemistry',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['chemical kinetics', 'kinetics', 'arrhenius', 'nuclear chemistry', 'half-life'],
  },
  {
    unitCode: 'CHE-U09',
    unitName: 'Classification of Elements & Periodicity',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['periodic', 'periodicity', 'ionization', 'electronegativity'],
  },
  {
    unitCode: 'CHE-U10',
    unitName: 'p-Block Elements',
    subject: 'Chemistry',
    classLevel: 'Class 11 & 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['p-block', 'p block', 'noble gas', 'halogen', 'boron', 'carbon', 'nitrogen', 'oxygen'],
  },
  {
    unitCode: 'CHE-U11',
    unitName: 'd- and f-Block Elements',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['d- and f-block', 'd & f', 'd and f', 'd-block', 'lanthanoid', 'actinoid', 'transition'],
  },
  {
    unitCode: 'CHE-U12',
    unitName: 'Coordination Compounds',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['coordination', 'crystal field', 'ligand', 'werner', 'organometallic'],
  },
  {
    unitCode: 'CHE-U13',
    unitName: 'Purification, GOC & Basic Principles of Organic Chemistry',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: [
      'general organic',
      'organic chemistry',
      'purification',
      'iupac',
      'isomerism',
      'stereochemistry',
      'reaction mechanism',
      'organic synthesis',
    ],
  },
  {
    unitCode: 'CHE-U14',
    unitName: 'Hydrocarbons',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['hydrocarbon', 'alkane', 'alkene', 'alkyne', 'aromatic', 'benzene'],
  },
  {
    unitCode: 'CHE-U15',
    unitName: 'Organic Compounds Containing Halogens',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['haloalkane', 'haloarene', 'organic halides', 'alkyl halide'],
  },
  {
    unitCode: 'CHE-U16',
    unitName: 'Organic Compounds Containing Oxygen',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['alcohol', 'phenol', 'ether', 'aldehyde', 'ketone', 'carboxylic', 'carbonyl'],
  },
  {
    unitCode: 'CHE-U17',
    unitName: 'Organic Compounds Containing Nitrogen',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['amine', 'nitrogen compound', 'diazonium', 'nitro', 'cyanide'],
  },
  {
    unitCode: 'CHE-U18',
    unitName: 'Biomolecules',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['biomolecule', 'amino acid', 'carbohydrate', 'protein', 'vitamin', 'nucleic'],
  },
  {
    unitCode: 'CHE-U19',
    unitName: 'Principles Related to Practical & Salt Analysis',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['practical', 'qualitative', 'salt analysis', 'quantitative'],
  },
  // JEE Advanced-specific / Extended Chemistry Units
  {
    unitCode: 'CHE-ADV-01',
    unitName: 'States of Matter & Gaseous State',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    track: 'JEE Advanced',
    jeeMain: false,
    jeeAdvanced: true,
    keywords: ['gaseous state', 'states of matter', 'van der waals', 'real gas'],
  },
  {
    unitCode: 'CHE-ADV-02',
    unitName: 'Solid State',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Advanced',
    jeeMain: false,
    jeeAdvanced: true,
    keywords: ['solid state', 'crystal lattice', 'bragg', 'unit cell'],
  },
  {
    unitCode: 'CHE-ADV-03',
    unitName: 'Surface Chemistry',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Advanced',
    jeeMain: false,
    jeeAdvanced: true,
    keywords: ['surface chemistry', 'colloid', 'adsorption', 'freundlich'],
  },
  {
    unitCode: 'CHE-ADV-04',
    unitName: 'Hydrogen & s-Block Elements',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    track: 'JEE Advanced',
    jeeMain: false,
    jeeAdvanced: true,
    keywords: ['hydrogen', 's-block', 's block', 'alkali', 'alkaline earth'],
  },
  {
    unitCode: 'CHE-ADV-05',
    unitName: 'General Principles of Metallurgy',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Advanced',
    jeeMain: false,
    jeeAdvanced: true,
    keywords: ['metallurgy', 'isolation of elements', 'ellingham', 'ore'],
  },
  {
    unitCode: 'CHE-ADV-06',
    unitName: 'Polymers & Environmental Chemistry',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    track: 'JEE Advanced',
    jeeMain: false,
    jeeAdvanced: true,
    keywords: ['polymer', 'environmental chemistry', 'chemistry in everyday'],
  },

  // ==================== MATHEMATICS ====================
  {
    unitCode: 'MAT-U01',
    unitName: 'Sets, Relations & Functions',
    subject: 'Mathematics',
    classLevel: 'Class 11 & 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['sets', 'relations', 'functions', 'logarithm', 'functional equation'],
  },
  {
    unitCode: 'MAT-U02',
    unitName: 'Complex Numbers & Quadratic Equations',
    subject: 'Mathematics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['complex number', 'quadratic', 'theory of equations', 'polynomial', 'argand'],
  },
  {
    unitCode: 'MAT-U03',
    unitName: 'Matrices & Determinants',
    subject: 'Mathematics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['matrices', 'matrix', 'determinant', 'linear systems', 'system of linear', 'linear equation', 'eigen'],
  },
  {
    unitCode: 'MAT-U04',
    unitName: 'Permutations & Combinations',
    subject: 'Mathematics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['permutation', 'combination', 'combinatorics', 'counting'],
  },
  {
    unitCode: 'MAT-U05',
    unitName: 'Binomial Theorem',
    subject: 'Mathematics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['binomial'],
  },
  {
    unitCode: 'MAT-U06',
    unitName: 'Sequence & Series',
    subject: 'Mathematics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['sequence', 'series', 'progression', 'arithmetic', 'geometric'],
  },
  {
    unitCode: 'MAT-U07',
    unitName: 'Limit, Continuity & Differentiability',
    subject: 'Mathematics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: [
      'limit',
      'continuity',
      'differentiability',
      'differentiation',
      'application of derivative',
      'applications of derivative',
      'differential calculus',
      'monoton',
      'maxima',
      'tangent',
    ],
  },
  {
    unitCode: 'MAT-U08',
    unitName: 'Integral Calculus & Area Under Curves',
    subject: 'Mathematics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['integral', 'integration', 'area under', 'definite', 'indefinite', 'calculus'],
  },
  {
    unitCode: 'MAT-U09',
    unitName: 'Differential Equations',
    subject: 'Mathematics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['differential equation'],
  },
  {
    unitCode: 'MAT-U10',
    unitName: 'Coordinate Geometry (Lines, Circles & Conics)',
    subject: 'Mathematics',
    classLevel: 'Class 11',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: [
      'coordinate geometry',
      'straight line',
      'circle',
      'conic',
      'parabola',
      'ellipse',
      'hyperbola',
    ],
  },
  {
    unitCode: 'MAT-U11',
    unitName: 'Three Dimensional Geometry',
    subject: 'Mathematics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['3d geometry', 'three dimensional', 'three-dimensional'],
  },
  {
    unitCode: 'MAT-U12',
    unitName: 'Vector Algebra',
    subject: 'Mathematics',
    classLevel: 'Class 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['vector'],
  },
  {
    unitCode: 'MAT-U13',
    unitName: 'Statistics & Probability',
    subject: 'Mathematics',
    classLevel: 'Class 11 & 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['probability', 'statistics', 'bayes', 'variance', 'distribution'],
  },
  {
    unitCode: 'MAT-U14',
    unitName: 'Trigonometry & Inverse Trigonometric Functions',
    subject: 'Mathematics',
    classLevel: 'Class 11 & 12',
    track: 'JEE Main & Advanced',
    jeeMain: true,
    jeeAdvanced: true,
    keywords: ['trigonometr', 'inverse trig', 'heights', 'distances'],
  },
  {
    unitCode: 'MAT-ADV-01',
    unitName: 'Properties & Solution of Triangles',
    subject: 'Mathematics',
    classLevel: 'Class 11',
    track: 'JEE Advanced',
    jeeMain: false,
    jeeAdvanced: true,
    keywords: ['properties of triangle', 'solution of triangle'],
  },
  {
    unitCode: 'MAT-MAIN-01',
    unitName: 'Mathematical Reasoning',
    subject: 'Mathematics',
    classLevel: 'Class 11',
    track: 'JEE Main',
    jeeMain: true,
    jeeAdvanced: false,
    keywords: ['mathematical reasoning', 'tautology', 'contrapositive'],
  },
];

function normalizeSubject(subject?: string): 'Physics' | 'Chemistry' | 'Mathematics' | null {
  const s = (subject || '').trim().toLowerCase();
  if (s.includes('phys')) return 'Physics';
  if (s.includes('chem')) return 'Chemistry';
  if (s.includes('math')) return 'Mathematics';
  return null;
}

/**
 * Resolves any question/chapter into its official JEE Main / JEE Advanced syllabus unit.
 * Respects explicit overrides (`syllabusTrack`, `syllabusUnit`, `classLevel`) when provided.
 */
export function resolveSyllabusMapping(params: {
  subject?: string;
  chapter?: string;
  topic?: string;
  examId?: string;
  explicitTrack?: SyllabusTrack;
  explicitUnit?: string;
  explicitClassLevel?: ClassLevel;
}): ResolvedSyllabusMapping {
  const normSubject = normalizeSubject(params.subject);
  const haystack = `${params.chapter || ''} ${params.topic || ''}`.toLowerCase();

  // First try subject-scoped exact/keyword match (longest keyword match wins for specificity)
  const candidates = normSubject
    ? JEE_SYLLABUS_UNITS.filter((u) => u.subject === normSubject)
    : JEE_SYLLABUS_UNITS;

  let bestUnit: SyllabusUnitMapping | undefined;
  let bestScore = 0;

  for (const unit of candidates) {
    for (const kw of unit.keywords) {
      if (haystack.includes(kw)) {
        // Prefer matches appearing earlier in chapter string and longer keywords
        const inChapter = (params.chapter || '').toLowerCase().includes(kw);
        const score = kw.length + (inChapter ? 15 : 0);
        if (score > bestScore) {
          bestScore = score;
          bestUnit = unit;
        }
      }
    }
  }

  // Fallback across all subjects if chapter had a cross-subject name
  if (!bestUnit && normSubject) {
    for (const unit of JEE_SYLLABUS_UNITS) {
      for (const kw of unit.keywords) {
        if (haystack.includes(kw)) {
          const score = kw.length;
          if (score > bestScore) {
            bestScore = score;
            bestUnit = unit;
          }
        }
      }
    }
  }

  const isAdvExam = (params.examId || '').toLowerCase().includes('adv');
  const isMainExam = (params.examId || '').toLowerCase().includes('main');

  const unitCode = bestUnit?.unitCode ?? (normSubject === 'Physics' ? 'PHY-CORE' : normSubject === 'Chemistry' ? 'CHE-CORE' : 'MAT-CORE');
  const unitName = params.explicitUnit?.trim() || bestUnit?.unitName || params.chapter || 'Core JEE Syllabus';
  const classLevel: ClassLevel = params.explicitClassLevel || bestUnit?.classLevel || 'Class 11 & 12';

  let track: SyllabusTrack;
  if (params.explicitTrack) {
    track = params.explicitTrack;
  } else if (bestUnit) {
    track = bestUnit.track;
  } else if (isAdvExam) {
    track = 'JEE Advanced';
  } else if (isMainExam) {
    track = 'JEE Main';
  } else {
    track = 'JEE Main & Advanced';
  }

  const jeeMain = track === 'JEE Main' || track === 'JEE Main & Advanced';
  const jeeAdvanced = track === 'JEE Advanced' || track === 'JEE Main & Advanced';

  return {
    unitCode,
    unitName,
    classLevel,
    track,
    jeeMain,
    jeeAdvanced,
    shortLabel: `${track} · ${unitCode} (${classLevel})`,
    unitLabel: `${unitCode}: ${unitName} (${classLevel})`,
  };
}
