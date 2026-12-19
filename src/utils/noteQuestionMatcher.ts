import {
  JEE_CHAPTER_NOTES,
  type JeeChapterNote,
  type JeeNoteSubject,
} from '../data/jeeNotesData';
import type { Question } from '../types/exam';

const NOTE_KEYWORDS: Record<string, string[]> = {
  // Physics
  'jee-main-phy-units-measurements-notes': [
    'units and measurements',
    'units & measurements',
    'units & dimensions',
    'units, dimensions',
    'dimensional analysis',
    'significant figures',
    'error analysis',
  ],
  'jee-main-phy-kinematics-notes': [
    'kinematics',
    'motion in a straight line',
    'motion in a plane',
    'projectile',
    'relative velocity',
  ],
  'jee-main-phy-laws-of-motion-notes': [
    'laws of motion',
    'friction',
    'circular motion',
    'newton',
  ],
  'jee-main-phy-work-energy-power-notes': [
    'work, energy and power',
    'work, power and energy',
    'work, energy',
    'work-energy',
    'collision',
    'centre of mass',
    'center of mass',
    'momentum',
  ],
  'jee-main-phy-rotational-motion-notes': [
    'rotational motion',
    'rotational mechanics',
    'rigid body',
    'moment of inertia',
    'torque',
    'angular momentum',
    'rolling',
  ],
  'jee-main-phy-gravitation-notes': [
    'gravitation',
    'kepler',
    'escape velocity',
    'satellite',
  ],
  'jee-main-phy-solids-liquids-notes': [
    'properties of solids and liquids',
    'mechanical properties of solids',
    'mechanical properties of fluids',
    'fluid mechanics',
    'properties of matter',
    'surface tension',
    'viscosity',
    'elasticity',
    'heat transfer',
    'thermal properties',
    'thermal physics',
    'thermal radiation',
    'calorimetry',
  ],
  'jee-main-phy-thermodynamics-notes': [
    'thermodynamics',
    'carnot',
    'adiabatic',
    'isothermal',
  ],
  'jee-main-phy-ktg-notes': [
    'kinetic theory',
    'ktg',
    'ideal gas',
    'mean free path',
  ],
  'jee-main-phy-oscillations-waves-notes': [
    'oscillations',
    'simple harmonic motion',
    'shm',
    'mechanical waves',
    'sound waves',
    'waves on strings',
    'waves & sound',
    'waves and oscillations',
    'doppler',
    'standing waves',
  ],
  'jee-main-phy-electrostatics-notes': [
    'electrostatics',
    'capacitor',
    'capacitance',
    'gauss',
    'electric dipole',
    'electric potential',
    'electric field',
  ],
  'jee-main-phy-current-electricity-notes': [
    'current electricity',
    'kirchhoff',
    'wheatstone',
    'rc circuit',
    'ohm',
    'potentiometer',
    'galvanometer',
  ],
  'jee-main-phy-magnetism-notes': [
    'magnetic effects of current',
    'moving charges and magnetism',
    'magnetism',
    'biot-savart',
    'ampere',
    'lorentz',
    'magnetic field',
  ],
  'jee-main-phy-emi-ac-notes': [
    'electromagnetic induction',
    'alternating current',
    'emi',
    'faraday',
    'inductance',
    'transformer',
    'lcr',
  ],
  'jee-main-phy-em-waves-notes': [
    'electromagnetic waves',
    'em waves',
    'displacement current',
    'electromagnetic spectrum',
  ],
  'jee-main-phy-optics-notes': [
    'optics',
    'ray optics',
    'wave optics',
    'refraction',
    'interference',
    'diffraction',
    'polarization',
    'prism',
    'lens',
    'mirror',
  ],
  'jee-main-phy-dual-nature-notes': [
    'dual nature',
    'photoelectric',
    'de broglie',
    'matter waves',
  ],
  'jee-main-phy-atoms-nuclei-notes': [
    'atoms',
    'nuclei',
    'atomic physics',
    'nuclear physics',
    'modern physics',
    'bohr',
    'radioactivity',
    'binding energy',
  ],
  'jee-main-phy-electronic-devices-notes': [
    'electronic devices',
    'semiconductor',
    'logic gates',
    'diode',
    'zener',
    'p-n junction',
  ],
  'jee-main-phy-experimental-skills-notes': [
    'experimental skills',
    'experimental physics',
    'vernier',
    'screw gauge',
    'meter bridge',
  ],

  // Chemistry
  'jee-chem-01-basic-concepts-notes': [
    'some basic concepts of chemistry',
    'some basic concepts in chemistry',
    'mole concept',
    'stoichiometry',
    'volumetric analysis',
    'molarity',
  ],
  'jee-chem-02-atomic-structure-notes': [
    'atomic structure',
    'structure of atom',
    'quantum number',
    'orbital',
    'heisenberg',
  ],
  'jee-chem-03-chemical-bonding-notes': [
    'chemical bonding',
    'vsepr',
    'hybridization',
    'molecular orbital',
    'dipole moment',
  ],
  'jee-chem-04-thermodynamics-notes': [
    'chemical thermodynamics',
    'thermodynamics',
    'thermochemistry',
    'enthalpy',
    'entropy',
    'gibbs',
  ],
  'jee-chem-05-solutions-notes': [
    'solutions',
    'colligative',
    'raoult',
    'osmotic pressure',
    'henry',
  ],
  'jee-chem-06-equilibrium-notes': [
    'equilibrium',
    'chemical equilibrium',
    'ionic equilibrium',
    'buffer',
    'solubility product',
    'le chatelier',
  ],
  'jee-chem-07-electrochemistry-notes': [
    'electrochemistry',
    'redox reactions',
    'nernst',
    'conductance',
    'galvanic',
    'electrolysis',
  ],
  'jee-chem-08-chemical-kinetics-notes': [
    'chemical kinetics',
    'kinetics',
    'arrhenius',
    'rate constant',
    'first order',
  ],
  'jee-chem-09-periodicity-notes': [
    'classification of elements',
    'periodicity',
    'periodic properties',
    'ionization energy',
    'electronegativity',
  ],
  'jee-chem-10-p-block-notes': [
    'p-block',
    'p block',
    'noble gas',
    'halogen',
    'interhalogen',
  ],
  'jee-chem-11-d-f-block-notes': [
    'd- and f-block',
    'd & f',
    'd-block',
    'f-block',
    'lanthanoid',
    'actinoid',
    'transition elements',
    'kmno4',
    'k2cr2o7',
  ],
  'jee-chem-12-coordination-compounds-notes': [
    'coordination compounds',
    'crystal field',
    'ligand',
    'werner',
    'chelate',
  ],
  'jee-chem-13-practical-chemistry-notes': [
    'practical chemistry',
    'qualitative analysis',
    'qualitative salt analysis',
    'salt analysis',
    'lassaigne',
    'cation',
    'anion',
  ],
  'jee-chem-14-goc-notes': [
    'general organic chemistry',
    'some basic principles and techniques',
    'purification',
    'iupac',
    'isomerism',
    'stereochemistry',
    'organic reaction mechanisms',
    'inductive',
    'resonance',
    'hyperconjugation',
  ],
  'jee-chem-15-hydrocarbons-notes': [
    'hydrocarbons',
    'alkane',
    'alkene',
    'alkyne',
    'aromatic compounds',
    'aromatic hydrocarbons',
    'benzene',
    'ozonolysis',
  ],
  'jee-chem-16-halogens-notes': [
    'haloalkanes',
    'haloarenes',
    'halogens',
    'organic halides',
    'alkyl halide',
    'sn1',
    'sn2',
  ],
  'jee-chem-17-alcohols-phenols-ethers-notes': [
    'alcohols',
    'phenols',
    'ethers',
    'reimer-tiemann',
    'kolbe',
    'lucas',
  ],
  'jee-chem-18-carbonyls-acids-notes': [
    'aldehydes',
    'ketones',
    'carboxylic acids',
    'carbonyl',
    'aldol',
    'cannizzaro',
  ],
  'jee-chem-19-nitrogen-compounds-notes': [
    'amines',
    'diazonium',
    'nitrogen',
    'gabriel',
    'hoffmann',
    'carbylamine',
  ],
  'jee-chem-20-biomolecules-notes': [
    'biomolecules',
    'carbohydrates',
    'amino acids',
    'proteins',
    'vitamins',
    'nucleic acids',
  ],

  // Mathematics
  'jee-math-01-sets-relations-functions-notes': [
    'sets, relations',
    'relations and functions',
    'functions',
    'domain',
    'equivalence relation',
  ],
  'jee-math-02-complex-numbers-notes': [
    'complex numbers',
    'argand',
    'de moivre',
    'cube roots of unity',
  ],
  'jee-math-03-quadratic-equations-notes': [
    'quadratic equations',
    'theory of equations',
    'polynomial equations',
    'discriminant',
  ],
  'jee-math-04-matrices-determinants-notes': [
    'matrices',
    'determinants',
    'adjoint',
    'cramer',
    'linear systems',
  ],
  'jee-math-05-permutations-combinations-notes': [
    'permutations and combinations',
    'permutation',
    'combination',
    'combinatorics',
    'derangement',
  ],
  'jee-math-06-binomial-theorem-notes': [
    'binomial theorem',
    'binomial coefficient',
    'multinomial',
  ],
  'jee-math-07-sequences-series-notes': [
    'sequences and series',
    'sequence and series',
    'arithmetic progression',
    'geometric progression',
    'harmonic progression',
  ],
  'jee-math-08-trigonometric-functions-notes': [
    'trigonometric functions',
    'trigonometric equations',
    'trigonometry',
    'trigonometric inequalities',
  ],
  'jee-math-09-inverse-trigonometric-notes': [
    'inverse trigonometric',
    'inverse trig',
    'arctan',
    'arcsin',
  ],
  'jee-math-10-straight-lines-notes': [
    'straight lines',
    'pair of straight lines',
    'orthocentre',
    'centroid',
  ],
  'jee-math-11-circles-notes': [
    'circles',
    'circle',
    'radical axis',
    'chord of contact',
  ],
  'jee-math-12-parabola-notes': [
    'parabola',
    'latus rectum',
  ],
  'jee-math-13-ellipse-notes': [
    'ellipse',
    'auxiliary circle',
    'eccentricity',
  ],
  'jee-math-14-hyperbola-notes': [
    'hyperbola',
    'asymptotes',
    'rectangular hyperbola',
  ],
  'jee-math-15-limits-continuity-notes': [
    'limits',
    'continuity',
    'differentiability',
    'functional equations',
    "l'hospital",
  ],
  'jee-math-16-applications-derivatives-notes': [
    'applications of derivatives',
    'application of derivatives',
    'differential calculus',
    'maxima',
    'minima',
    'monoton',
    'rolle',
    'tangent and normal',
  ],
  'jee-math-17-indefinite-integrals-notes': [
    'indefinite integral',
    'indefinite integration',
    'integration by parts',
    'partial fractions',
  ],
  'jee-math-18-definite-integrals-notes': [
    'definite integral',
    'definite integration',
    'area under curves',
    'leibniz',
    'king property',
  ],
  'jee-math-19-differential-equations-notes': [
    'differential equations',
    'integrating factor',
    'homogeneous equation',
  ],
  'jee-math-20-vector-algebra-notes': [
    'vector algebra',
    'vectors',
    'scalar triple product',
    'vector triple product',
  ],
  'jee-math-21-3d-geometry-notes': [
    'three-dimensional geometry',
    'three dimensional geometry',
    '3d geometry',
    'skew lines',
    'direction cosines',
    'shortest distance',
  ],
  'jee-math-22-statistics-notes': [
    'statistics',
    'variance',
    'standard deviation',
    'mean deviation',
  ],
  'jee-math-23-probability-notes': [
    'probability',
    'bayes',
    'binomial distribution',
    'random variable',
  ],
};

function normalizeSubject(subject?: string): JeeNoteSubject | null {
  const s = (subject || '').trim().toLowerCase();
  if (s.includes('phys')) return 'Physics';
  if (s.includes('chem')) return 'Chemistry';
  if (s.includes('math')) return 'Mathematics';
  return null;
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreNoteAgainstQuestion(
  note: JeeChapterNote,
  question: { subject?: string; chapter?: string; topic?: string }
): number {
  const normSubject = normalizeSubject(question.subject);
  if (normSubject && note.subject !== normSubject) return 0;

  const chapRaw = normalizeText(question.chapter || '');
  const topicRaw = normalizeText(question.topic || '');
  const noteTitleNorm = normalizeText(note.title);

  if (!chapRaw && !topicRaw) return 0;

  // Exact or close chapter title match gets highest priority
  if (chapRaw === noteTitleNorm) return 100;
  if (chapRaw.includes(noteTitleNorm) && noteTitleNorm.length >= 5) return 85;
  if (noteTitleNorm.includes(chapRaw) && chapRaw.length >= 5) return 75;

  let bestScore = 0;
  const keywords = NOTE_KEYWORDS[note.id] || [];
  for (const kw of keywords) {
    const cleanKw = normalizeText(kw);
    if (!cleanKw) continue;
    if (chapRaw === cleanKw) {
      bestScore = Math.max(bestScore, 95);
    } else if (chapRaw.includes(cleanKw)) {
      bestScore = Math.max(bestScore, 45 + Math.min(35, cleanKw.length));
    } else if (topicRaw.includes(cleanKw)) {
      bestScore = Math.max(bestScore, 20 + Math.min(25, cleanKw.length));
    }
  }

  // Fallback on note topics
  if (bestScore === 0) {
    for (const t of note.topics) {
      const cleanT = normalizeText(t);
      if (cleanT.length >= 6 && (chapRaw.includes(cleanT) || topicRaw.includes(cleanT))) {
        bestScore = Math.max(bestScore, 28);
      }
    }
  }

  // Handle combined Conic Sections questions so Parabola / Ellipse / Hyperbola notes each match cleanly
  if (
    bestScore === 0 &&
    note.subject === 'Mathematics' &&
    chapRaw.includes('conic section') &&
    ['parabola', 'ellipse', 'hyperbola'].some((name) => noteTitleNorm.includes(name))
  ) {
    if (topicRaw.includes(noteTitleNorm)) {
      bestScore = 60;
    } else if (
      !topicRaw.includes('parabola') &&
      !topicRaw.includes('ellipse') &&
      !topicRaw.includes('hyperbola')
    ) {
      bestScore = 18;
    }
  }

  return bestScore;
}

export function findQuestionsForChapterNote(
  note: JeeChapterNote,
  allQuestions: Question[],
  hasQuestionAccess: (q: Question) => boolean,
  limitCount = 8
): {
  matched: Question[];
  totalMatchedCount: number;
  bestBankChapter: string | undefined;
} {
  const scored: Array<{ question: Question; score: number; unlocked: boolean }> = [];

  for (const q of allQuestions) {
    const score = scoreNoteAgainstQuestion(note, q);
    if (score >= 22) {
      scored.push({
        question: q,
        score,
        unlocked: hasQuestionAccess(q),
      });
    }
  }

  // Sort unlocked first, then highest relevance score, then newest year
  scored.sort((a, b) => {
    if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
    if (b.score !== a.score) return b.score - a.score;
    return (b.question.year || 0) - (a.question.year || 0);
  });

  // Find the most frequent exact bank chapter name for deep-linking into PracticePage
  const chapterFreq = new Map<string, number>();
  for (const item of scored) {
    const ch = item.question.chapter;
    chapterFreq.set(ch, (chapterFreq.get(ch) || 0) + 1);
  }
  let bestBankChapter: string | undefined;
  let maxFreq = 0;
  for (const [ch, count] of chapterFreq.entries()) {
    if (count > maxFreq) {
      maxFreq = count;
      bestBankChapter = ch;
    }
  }

  return {
    matched: scored.slice(0, limitCount).map((s) => s.question),
    totalMatchedCount: scored.length,
    bestBankChapter,
  };
}

export function findChapterNoteForQuestion(question: {
  subject?: string;
  chapter?: string;
  topic?: string;
}): JeeChapterNote | null {
  let bestNote: JeeChapterNote | null = null;
  let bestScore = 0;

  for (const note of JEE_CHAPTER_NOTES) {
    const score = scoreNoteAgainstQuestion(note, question);
    if (score > bestScore) {
      bestScore = score;
      bestNote = note;
    }
  }

  if (bestScore >= 20 && bestNote) return bestNote;

  // Subject fallback so every question links to at least the subject's notes library
  const subj = normalizeSubject(question.subject);
  if (subj) {
    return JEE_CHAPTER_NOTES.find((n) => n.subject === subj) || null;
  }
  return null;
}

export interface BookmarkedFormulaItem {
  bookmarkKey: string;
  note: JeeChapterNote;
  sectionIndex: number;
  sectionHeading: string;
  formulaIndex: number;
  formula: string;
}

export function makeFormulaBookmarkKey(
  noteId: string,
  sectionIndex: number,
  formulaIndex: number
): string {
  return `${noteId}::${sectionIndex}::${formulaIndex}`;
}

export function resolveBookmarkedFormulas(keys: string[]): BookmarkedFormulaItem[] {
  const noteMap = new Map(JEE_CHAPTER_NOTES.map((n) => [n.id, n]));
  const items: BookmarkedFormulaItem[] = [];

  for (const key of keys) {
    const parts = key.split('::');
    if (parts.length !== 3) continue;
    const [noteId, secRaw, formulaRaw] = parts;
    const sectionIndex = Number(secRaw);
    const formulaIndex = Number(formulaRaw);
    if (!Number.isInteger(sectionIndex) || !Number.isInteger(formulaIndex)) continue;

    const note = noteMap.get(noteId);
    const section = note?.sections[sectionIndex];
    const formula = section?.formulas?.[formulaIndex];
    if (!note || !section || !formula) continue;

    items.push({
      bookmarkKey: key,
      note,
      sectionIndex,
      sectionHeading: section.heading,
      formulaIndex,
      formula,
    });
  }

  return items;
}
