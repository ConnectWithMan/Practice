import type { Exam, ExamTest, Question, TestSeries } from '../types/exam';
import {
  JEE_2025_22JAN_S1_QUESTIONS,
  JEE_2025_22JAN_S1_TEST,
  JEE_2025_22JAN_S1_TEST_ID,
} from './jeeMain2025Jan22Shift1';

export { JEE_2025_22JAN_S1_QUESTIONS, JEE_2025_22JAN_S1_TEST, JEE_2025_22JAN_S1_TEST_ID };

export const ASSET_IMAGES = {
  hero: '/src/assets/images/hero_exam_study_1796233245870.jpg',
  stem: '/src/assets/images/exam_stem_prep_1796233245562.jpg',
  medical: '/src/assets/images/exam_medical_prep_1796233246281.jpg',
  aptitude: '/src/assets/images/exam_aptitude_prep_1796233248381.jpg',
} as const;

export const LEGACY_STARTER_EXAM_IDS = new Set([
  'neet-ug',
  'upsc-cse',
  'cat-mba',
  'gate-cs',
  'ssc-cgl',
]);

export const SEED_EXAMS: Exam[] = [
  {
    id: 'jee-main',
    name: 'JEE Main 2026',
    shortName: 'JEE Main',
    category: 'JEE Main',
    description:
      'National entrance assessment for undergraduate engineering programs across NITs, IIITs, and CFTIs covering Physics, Chemistry, and Mathematics on the latest NTA CBT pattern.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    imageKey: 'stem',
    aspirantCount: 142800,
    isPublished: true,
  },
  {
    id: 'jee-advanced',
    name: 'JEE Advanced 2026',
    shortName: 'JEE Advanced',
    category: 'JEE Advanced',
    description:
      'Premier two-paper IIT entrance examination testing deep analytical mastery, multi-concept synthesis, and mathematical rigor across Physics, Chemistry, and Mathematics.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    imageKey: 'aptitude',
    aspirantCount: 68400,
    isPublished: true,
  },
];

export const SEED_TEST_SERIES: TestSeries[] = [
  {
    id: 'jee-main-complete-2026',
    examId: 'jee-main',
    title: 'JEE Main 2026 Complete Mock Series',
    description:
      'Full-length NTA pattern CBT mocks plus chapter-wise diagnostic papers with step-by-step derivations and percentile benchmarking.',
    price: 999,
    currency: 'INR',
    isFree: false,
    totalTests: 24,
    highlights: [
      '15 Full-Length NTA Pattern CBT Mocks',
      '9 Subject-Wise Precision Tests (PCM)',
      'Detailed Time-Per-Question & Accuracy Audit',
    ],
    featured: true,
    isPublished: true,
  },
  {
    id: 'jee-main-starter-free',
    examId: 'jee-main',
    title: 'JEE Main Foundation Free Series',
    description:
      'Diagnostic full mock and core subject drills designed to establish your baseline score and speed before full-syllabus testing.',
    price: 0,
    currency: 'INR',
    isFree: true,
    totalTests: 6,
    highlights: [
      '2 Full-Length Baseline Mock Tests',
      '3 Subject Drills (Physics, Chemistry, Math)',
      '2025 & 2024 Official Shift Papers with Solutions',
    ],
    featured: true,
    isPublished: true,
  },
  {
    id: 'jee-adv-iit-ranker-2026',
    examId: 'jee-advanced',
    title: 'JEE Advanced 2026 IIT Ranker Series',
    description:
      'Paper 1 and Paper 2 simulated IIT-level mock tests engineered around multi-concept problems, rigorous derivations, and negative-marking discipline.',
    price: 1499,
    currency: 'INR',
    isFree: false,
    totalTests: 20,
    highlights: [
      '12 Full-Length Paper 1 & Paper 2 Simulations',
      '8 Advanced Subject Mastery Drills (PCM)',
      'All-India Rank Projection & Error Taxonomy',
    ],
    featured: true,
    isPublished: true,
  },
  {
    id: 'jee-adv-diagnostic-free',
    examId: 'jee-advanced',
    title: 'JEE Advanced Starter Free Series',
    description:
      'Free IIT-level benchmark mock and previous-year official papers to evaluate conceptual depth across Physics, Chemistry, and Mathematics.',
    price: 0,
    currency: 'INR',
    isFree: true,
    totalTests: 4,
    highlights: [
      '1 Full-Length Paper 1 Diagnostic Simulation',
      '1 Advanced Calculus & Algebra Subject Drill',
      '2025 & 2024 Official Solved Papers',
    ],
    featured: false,
    isPublished: true,
  },
];

export const SEED_TESTS: ExamTest[] = [
  // ================= JEE MAIN TESTS =================
  {
    id: 'jee-full-mock-1',
    examId: 'jee-main',
    seriesId: 'jee-main-complete-2026',
    type: 'mock_full',
    title: 'JEE Main Full-Length Mock Test 01',
    durationMinutes: 45,
    totalMarks: 36,
    positiveMarks: 4,
    negativeMarks: 1,
    sections: ['Physics', 'Chemistry', 'Mathematics'],
    difficulty: 'Moderate',
    isFree: true,
    isPopular: true,
    isPublished: true,
  },
  {
    id: 'jee-physics-mechanics',
    examId: 'jee-main',
    seriesId: 'jee-main-starter-free',
    type: 'mock_subject',
    title: 'JEE Main Physics: Mechanics & Electromagnetism Drill',
    subject: 'Physics',
    durationMinutes: 20,
    totalMarks: 16,
    positiveMarks: 4,
    negativeMarks: 1,
    sections: ['Physics'],
    difficulty: 'Challenging',
    isFree: true,
    isPopular: true,
    isPublished: true,
  },
  JEE_2025_22JAN_S1_TEST,
  {
    id: 'jee-pyq-2025-s1',
    examId: 'jee-main',
    type: 'pyq',
    title: 'JEE Main 2025 January Shift 1 Official Paper',
    year: 2025,
    durationMinutes: 30,
    totalMarks: 24,
    positiveMarks: 4,
    negativeMarks: 1,
    sections: ['Physics', 'Chemistry', 'Mathematics'],
    difficulty: 'Moderate',
    isFree: true,
    isPopular: true,
    isPublished: true,
  },
  {
    id: 'jee-pyq-2024-s2',
    examId: 'jee-main',
    type: 'pyq',
    title: 'JEE Main 2024 April Shift 2 Official Paper',
    year: 2024,
    durationMinutes: 30,
    totalMarks: 24,
    positiveMarks: 4,
    negativeMarks: 1,
    sections: ['Physics', 'Chemistry', 'Mathematics'],
    difficulty: 'Moderate',
    isFree: true,
    isPopular: false,
    isPublished: true,
  },

  // ================= JEE ADVANCED TESTS =================
  {
    id: 'jee-adv-paper1-mock-1',
    examId: 'jee-advanced',
    seriesId: 'jee-adv-iit-ranker-2026',
    type: 'mock_full',
    title: 'JEE Advanced 2026 Paper 1 — Full Simulation 01',
    durationMinutes: 60,
    totalMarks: 36,
    positiveMarks: 4,
    negativeMarks: 2,
    sections: ['Physics', 'Chemistry', 'Mathematics'],
    difficulty: 'Challenging',
    isFree: true,
    isPopular: true,
    isPublished: true,
  },
  {
    id: 'jee-adv-math-calculus',
    examId: 'jee-advanced',
    seriesId: 'jee-adv-diagnostic-free',
    type: 'mock_subject',
    title: 'JEE Advanced Mathematics: Calculus & Algebra Drill',
    subject: 'Mathematics',
    durationMinutes: 25,
    totalMarks: 16,
    positiveMarks: 4,
    negativeMarks: 2,
    sections: ['Mathematics'],
    difficulty: 'Challenging',
    isFree: true,
    isPopular: true,
    isPublished: true,
  },
  {
    id: 'jee-adv-pyq-2025-p1',
    examId: 'jee-advanced',
    type: 'pyq',
    title: 'JEE Advanced 2025 Paper 1 Official Solved Paper',
    year: 2025,
    durationMinutes: 45,
    totalMarks: 24,
    positiveMarks: 4,
    negativeMarks: 2,
    sections: ['Physics', 'Chemistry', 'Mathematics'],
    difficulty: 'Challenging',
    isFree: true,
    isPopular: true,
    isPublished: true,
  },
  {
    id: 'jee-adv-pyq-2024-p2',
    examId: 'jee-advanced',
    type: 'pyq',
    title: 'JEE Advanced 2024 Paper 2 Official Solved Paper',
    year: 2024,
    durationMinutes: 45,
    totalMarks: 24,
    positiveMarks: 4,
    negativeMarks: 2,
    sections: ['Physics', 'Chemistry', 'Mathematics'],
    difficulty: 'Challenging',
    isFree: true,
    isPopular: false,
    isPublished: true,
  },
];

export const SEED_QUESTIONS: Question[] = [
  // ================= JEE MAIN: FULL MOCK 01 =================
  {
    id: 'q-jee-p1',
    examId: 'jee-main',
    testId: 'jee-full-mock-1',
    subject: 'Physics',
    chapter: 'Kinematics',
    topic: 'Projectile Motion',
    section: 'Physics',
    prompt:
      'A projectile is launched from horizontal ground with speed 20 m/s at an angle of 30° above the horizontal. Taking g = 10 m/s², what is the maximum height reached by the projectile?',
    options: ['5 m', '10 m', '15 m', '20 m'],
    correctIndex: 0,
    explanation:
      'Maximum height H = (u² sin²θ) / (2g). Substituting u = 20 m/s, sin 30° = 1/2, and g = 10 m/s² gives H = (400 × 0.25) / 20 = 100 / 20 = 5 m.',
    difficulty: 'Easy',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-p2',
    examId: 'jee-main',
    testId: 'jee-full-mock-1',
    subject: 'Physics',
    chapter: 'Electrostatics',
    topic: 'Capacitors & Energy',
    section: 'Physics',
    prompt:
      'A parallel-plate capacitor of capacitance 4 µF is charged to a potential difference of 50 V and then disconnected from the battery. If the plate separation is then doubled, what is the new electrostatic energy stored?',
    options: ['2.5 mJ', '5.0 mJ', '10.0 mJ', '20.0 mJ'],
    correctIndex: 2,
    explanation:
      'Because the battery is disconnected, charge Q remains constant. Initial energy U₁ = ½CV² = ½(4×10⁻⁶)(2500) = 5.0 mJ. Doubling plate separation halves C to C/2. Since U = Q²/(2C), U doubles to 10.0 mJ.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-p3',
    examId: 'jee-main',
    testId: 'jee-full-mock-1',
    subject: 'Physics',
    chapter: 'Modern Physics',
    topic: 'Photoelectric Effect',
    section: 'Physics',
    prompt:
      'Light of photon energy 4.6 eV illuminates a metal surface whose work function is 2.1 eV. What is the stopping potential required to halt the fastest emitted photoelectrons?',
    options: ['1.25 V', '2.50 V', '4.60 V', '6.70 V'],
    correctIndex: 1,
    explanation:
      'By Einstein’s photoelectric equation, eV₀ = hν − φ = 4.6 eV − 2.1 eV = 2.5 eV. Hence the stopping potential V₀ = 2.50 V.',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-jee-c1',
    examId: 'jee-main',
    testId: 'jee-full-mock-1',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding',
    topic: 'VSEPR Geometry',
    section: 'Chemistry',
    prompt:
      'Which of the following species possesses a square planar molecular geometry according to VSEPR theory?',
    options: ['SF₄', 'XeF₄', 'BF₄⁻', 'NH₄⁺'],
    correctIndex: 1,
    explanation:
      'XeF₄ has 4 bonding pairs and 2 lone pairs around Xe (steric number 6, octahedral electron geometry). The two lone pairs occupy axial positions to minimize repulsion, yielding a square planar shape.',
    difficulty: 'Easy',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-c2',
    examId: 'jee-main',
    testId: 'jee-full-mock-1',
    subject: 'Chemistry',
    chapter: 'Chemical Kinetics',
    topic: 'First-Order Reactions',
    section: 'Chemistry',
    prompt:
      'For a first-order reaction with half-life 20 minutes, how long does it take for 75% of the initial reactant to be consumed?',
    options: ['30 minutes', '40 minutes', '60 minutes', '80 minutes'],
    correctIndex: 1,
    explanation:
      '75% consumption leaves 25% = (1/2)² of the initial concentration, which corresponds to exactly 2 half-lives. Thus t = 2 × 20 = 40 minutes.',
    difficulty: 'Easy',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-c3',
    examId: 'jee-main',
    testId: 'jee-full-mock-1',
    subject: 'Chemistry',
    chapter: 'Thermodynamics',
    topic: 'Gibbs Free Energy',
    section: 'Chemistry',
    prompt:
      'A chemical reaction has ΔH = +40 kJ/mol and ΔS = +100 J/(mol·K). Above which temperature does the reaction become thermodynamically spontaneous?',
    options: ['250 K', '300 K', '400 K', '500 K'],
    correctIndex: 2,
    explanation:
      'Spontaneity requires ΔG = ΔH − TΔS < 0, so T > ΔH / ΔS = 40,000 J / 100 J·K⁻¹ = 400 K.',
    difficulty: 'Moderate',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-jee-m1',
    examId: 'jee-main',
    testId: 'jee-full-mock-1',
    subject: 'Mathematics',
    chapter: 'Calculus',
    topic: 'Definite Integrals',
    section: 'Mathematics',
    prompt:
      'Evaluate the definite integral I = ∫₀^(π/2) [sin x / (sin x + cos x)] dx.',
    options: ['π/6', 'π/4', 'π/3', 'π/2'],
    correctIndex: 1,
    explanation:
      'Using King’s property f(a + b − x), replacing x with π/2 − x gives I = ∫₀^(π/2) [cos x / (cos x + sin x)] dx. Adding both forms gives 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-m2',
    examId: 'jee-main',
    testId: 'jee-full-mock-1',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    topic: 'Eigenvalues & Trace',
    section: 'Mathematics',
    prompt:
      'If A is a 2×2 real matrix with trace 7 and determinant 12, what are the eigenvalues of A?',
    options: ['2 and 5', '3 and 4', '1 and 6', '−3 and −4'],
    correctIndex: 1,
    explanation:
      'The characteristic equation is λ² − (tr A)λ + det(A) = 0 → λ² − 7λ + 12 = 0 → (λ − 3)(λ − 4) = 0, giving eigenvalues 3 and 4.',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-jee-m3',
    examId: 'jee-main',
    testId: 'jee-full-mock-1',
    subject: 'Mathematics',
    chapter: 'Probability',
    topic: 'Conditional Probability',
    section: 'Mathematics',
    prompt:
      'Two fair six-sided dice are rolled simultaneously. Given that the sum of the two faces is 8, what is the probability that at least one die shows a 5?',
    options: ['1/5', '2/5', '1/3', '3/5'],
    correctIndex: 1,
    explanation:
      'Outcomes summing to 8 are (2,6), (3,5), (4,4), (5,3), (6,2) — 5 equally likely cases. Two of them — (3,5) and (5,3) — contain a 5. Thus P = 2/5.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },

  // ================= JEE MAIN: PHYSICS DRILL =================
  {
    id: 'q-jee-p4',
    examId: 'jee-main',
    testId: 'jee-physics-mechanics',
    subject: 'Physics',
    chapter: 'Rotational Motion',
    topic: 'Moment of Inertia',
    section: 'Physics',
    prompt:
      'A solid sphere and a hollow thin spherical shell of identical mass M and radius R roll without slipping from rest down the same incline. Which reaches the bottom first, and why?',
    options: [
      'Solid sphere, because its moment of inertia factor (2/5) is smaller than the shell’s (2/3)',
      'Hollow shell, because mass concentrated at the rim stores more rotational kinetic energy',
      'Both reach simultaneously, because acceleration on an incline is independent of mass distribution',
      'Hollow shell, because friction acts only on the solid sphere',
    ],
    correctIndex: 0,
    explanation:
      'Linear acceleration down an incline is a = g sin θ / (1 + k²/R²). For a solid sphere k²/R² = 2/5, whereas for a hollow shell k²/R² = 2/3. Smaller k²/R² gives larger acceleration.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-p5',
    examId: 'jee-main',
    testId: 'jee-physics-mechanics',
    subject: 'Physics',
    chapter: 'Magnetism',
    topic: 'Lorentz Force',
    section: 'Physics',
    prompt:
      'A proton enters a uniform magnetic field of 0.5 T perpendicular to the field lines with speed v. If the magnetic field is doubled to 1.0 T while speed stays unchanged, the radius of its circular path becomes:',
    options: ['Four times larger', 'Twice as large', 'Half as large', 'Unchanged'],
    correctIndex: 2,
    explanation:
      'Cyclotron radius r = mv / (qB). Since r is inversely proportional to B, doubling B halves the radius.',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-jee-p6',
    examId: 'jee-main',
    testId: 'jee-physics-mechanics',
    subject: 'Physics',
    chapter: 'Work, Energy & Power',
    topic: 'Spring Mechanics',
    section: 'Physics',
    prompt:
      'A spring of stiffness k = 200 N/m is compressed by 0.10 m and launches a 0.5 kg block along a frictionless horizontal track. What is the speed of the block upon leaving the spring?',
    options: ['1.0 m/s', '2.0 m/s', '4.0 m/s', '5.0 m/s'],
    correctIndex: 1,
    explanation:
      'By conservation of mechanical energy, ½kx² = ½mv² → v = x√(k/m) = 0.10 × √(200 / 0.5) = 0.10 × √400 = 0.10 × 20 = 2.0 m/s.',
    difficulty: 'Easy',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-p7',
    examId: 'jee-main',
    testId: 'jee-physics-mechanics',
    subject: 'Physics',
    chapter: 'Current Electricity',
    topic: 'Equivalent Resistance',
    section: 'Physics',
    prompt:
      'Three identical resistors of 12 Ω each are connected to form a closed triangle ABC. What is the equivalent resistance between vertices A and B?',
    options: ['4 Ω', '6 Ω', '8 Ω', '18 Ω'],
    correctIndex: 2,
    explanation:
      'Between A and B, one 12 Ω resistor is in parallel with the series combination of the other two (12 + 12 = 24 Ω). R_eq = (12 × 24) / (12 + 24) = 288 / 36 = 8 Ω.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },

  // ================= JEE MAIN: PYQ 2025 SHIFT 1 =================
  {
    id: 'q-jee-pyq-1',
    examId: 'jee-main',
    testId: 'jee-pyq-2025-s1',
    subject: 'Physics',
    chapter: 'Gravitation',
    topic: 'Escape Velocity',
    section: 'Physics',
    prompt:
      'A planet has twice the mass of Earth and twice the radius of Earth. If Earth’s escape velocity is 11.2 km/s, what is the escape velocity on that planet?',
    options: ['5.6 km/s', '11.2 km/s', '15.8 km/s', '22.4 km/s'],
    correctIndex: 1,
    explanation:
      'Escape velocity v_e = √(2GM/R). Scaling both M and R by a factor of 2 keeps the ratio M/R unchanged, so v_e remains 11.2 km/s.',
    difficulty: 'Easy',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-pyq-2',
    examId: 'jee-main',
    testId: 'jee-pyq-2025-s1',
    subject: 'Chemistry',
    chapter: 'Organic Chemistry',
    topic: 'Carbocation Stability',
    section: 'Chemistry',
    prompt:
      'Which of the following alkyl carbocations exhibits the highest stability due to hyperconjugation and inductive donation?',
    options: ['CH₃⁺', 'CH₃CH₂⁺', '(CH₃)₂CH⁺', '(CH₃)₃C⁺'],
    correctIndex: 3,
    explanation:
      'The tert-butyl carbocation (CH₃)₃C⁺ is stabilized by 9 α-hydrogens (hyperconjugation) plus strong +I inductive donation from three methyl groups, making it the most stable among the four.',
    difficulty: 'Easy',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-pyq-3',
    examId: 'jee-main',
    testId: 'jee-pyq-2025-s1',
    subject: 'Mathematics',
    chapter: 'Sequences & Series',
    topic: 'Infinite Geometric Series',
    section: 'Mathematics',
    prompt:
      'The sum of an infinite geometric progression is 12, and the sum of the squares of its terms is 48. What is the first term a?',
    options: ['4', '6', '8', '9'],
    correctIndex: 1,
    explanation:
      'S = a/(1−r) = 12 and S₂ = a²/(1−r²) = 48. Dividing S₂ by S gives a/(1+r) = 4. From a = 12(1−r) and a = 4(1+r), we get 12−12r = 4+4r → 16r = 8 → r = 1/2, hence a = 6.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-pyq-4',
    examId: 'jee-main',
    testId: 'jee-pyq-2025-s1',
    subject: 'Physics',
    chapter: 'Optics',
    topic: 'Young’s Double Slit',
    section: 'Physics',
    prompt:
      'In Young’s double-slit experiment performed in air, the fringe width is 0.60 mm. If the entire apparatus is immersed in a liquid of refractive index 1.5, what is the new fringe width?',
    options: ['0.30 mm', '0.40 mm', '0.60 mm', '0.90 mm'],
    correctIndex: 1,
    explanation:
      'In a medium of refractive index µ, wavelength becomes λ/µ, so fringe width β′ = β/µ = 0.60 / 1.5 = 0.40 mm.',
    difficulty: 'Easy',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-pyq-5',
    examId: 'jee-main',
    testId: 'jee-pyq-2025-s1',
    subject: 'Chemistry',
    chapter: 'Coordination Compounds',
    topic: 'Crystal Field Theory',
    section: 'Chemistry',
    prompt:
      'How many unpaired electrons are present in the low-spin octahedral complex [Fe(CN)₆]⁴⁻?',
    options: ['0', '2', '4', '5'],
    correctIndex: 0,
    explanation:
      'Iron is in the +2 oxidation state (3d⁶). Because CN⁻ is a strong-field ligand, all six electrons pair up in the lower-energy t₂g orbitals (t₂g⁶ e_g⁰), leaving 0 unpaired electrons.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-jee-pyq-6',
    examId: 'jee-main',
    testId: 'jee-pyq-2025-s1',
    subject: 'Mathematics',
    chapter: 'Coordinate Geometry',
    topic: 'Circles & Tangents',
    section: 'Mathematics',
    prompt:
      'What is the length of the tangent drawn from the point (5, 1) to the circle x² + y² + 6x − 4y − 3 = 0?',
    options: ['5', '6', '7', '8'],
    correctIndex: 2,
    explanation:
      'Length of tangent L = √(S₁) = √(5² + 1² + 6(5) − 4(1) − 3) = √(25 + 1 + 30 − 4 − 3) = √49 = 7.',
    difficulty: 'Easy',
    year: 2025,
    isPublished: true,
  },

  // ================= JEE MAIN: PYQ 2024 SHIFT 2 =================
  {
    id: 'q-jee-pyq24-1',
    examId: 'jee-main',
    testId: 'jee-pyq-2024-s2',
    subject: 'Physics',
    chapter: 'Thermodynamics',
    topic: 'Carnot Efficiency',
    section: 'Physics',
    prompt:
      'A Carnot engine operates between a source at 600 K and a sink at 300 K. If it absorbs 800 J of heat per cycle from the source, how much mechanical work does it deliver per cycle?',
    options: ['200 J', '300 J', '400 J', '600 J'],
    correctIndex: 2,
    explanation:
      'Efficiency η = 1 − T₂/T₁ = 1 − 300/600 = 0.5. Work done W = η × Q₁ = 0.5 × 800 J = 400 J.',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-jee-pyq24-2',
    examId: 'jee-main',
    testId: 'jee-pyq-2024-s2',
    subject: 'Physics',
    chapter: 'Alternating Current',
    topic: 'Series LCR Resonance',
    section: 'Physics',
    prompt:
      'In a series LCR circuit with L = 40 mH and C = 10 µF, what is the angular resonant frequency ω₀?',
    options: ['500 rad/s', '1000 rad/s', '1581 rad/s', '2500 rad/s'],
    correctIndex: 2,
    explanation:
      'ω₀ = 1/√(LC) = 1/√(40×10⁻³ × 10×10⁻⁶) = 1/√(4×10⁻⁷) = 10⁴ / √40 ≈ 1581.1 rad/s.',
    difficulty: 'Moderate',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-jee-pyq24-3',
    examId: 'jee-main',
    testId: 'jee-pyq-2024-s2',
    subject: 'Chemistry',
    chapter: 'Electrochemistry',
    topic: 'Nernst Equation',
    section: 'Chemistry',
    prompt:
      'For the half-cell Zn²⁺(aq) + 2e⁻ → Zn(s) at 298 K, if [Zn²⁺] is diluted by a factor of 100, how does the electrode potential E change? (Take 2.303RT/F = 0.059 V)',
    options: ['Increases by 0.059 V', 'Decreases by 0.059 V', 'Decreases by 0.118 V', 'Increases by 0.118 V'],
    correctIndex: 1,
    explanation:
      'By Nernst equation, E = E° − (0.059/2) log(1/[Zn²⁺]). Diluting [Zn²⁺] by 10² increases log(1/[Zn²⁺]) by 2, so E decreases by (0.059/2) × 2 = 0.059 V.',
    difficulty: 'Moderate',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-jee-pyq24-4',
    examId: 'jee-main',
    testId: 'jee-pyq-2024-s2',
    subject: 'Chemistry',
    chapter: 'Solutions',
    topic: 'Colligative Properties',
    section: 'Chemistry',
    prompt:
      'Assuming complete dissociation in dilute aqueous solution, which 0.1 M solution exhibits the highest osmotic pressure at 300 K?',
    options: ['Urea', 'NaCl', 'CaCl₂', 'Al₂(SO₄)₃'],
    correctIndex: 3,
    explanation:
      'Osmotic pressure π = iCRT. Van’t Hoff factor i = 1 (Urea), 2 (NaCl), 3 (CaCl₂), and 5 (Al₂(SO₄)₃ → 2Al³⁺ + 3SO₄²⁻). Hence Al₂(SO₄)₃ has the highest osmotic pressure.',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-jee-pyq24-5',
    examId: 'jee-main',
    testId: 'jee-pyq-2024-s2',
    subject: 'Mathematics',
    chapter: 'Vectors & 3D Geometry',
    topic: 'Vector Projection',
    section: 'Mathematics',
    prompt:
      'What is the scalar projection of vector a = 2i + 3j + 6k onto vector b = i + 2j + 2k?',
    options: ['16/3', '20/3', '7', '22/3'],
    correctIndex: 1,
    explanation:
      'Scalar projection = (a · b) / |b| = (2×1 + 3×2 + 6×2) / √(1² + 2² + 2²) = (2 + 6 + 12) / 3 = 20/3.',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-jee-pyq24-6',
    examId: 'jee-main',
    testId: 'jee-pyq-2024-s2',
    subject: 'Mathematics',
    chapter: 'Differential Equations',
    topic: 'Integrating Factor',
    section: 'Mathematics',
    prompt:
      'What is the integrating factor of the first-order linear differential equation x(dy/dx) + 2y = x² (for x > 0)?',
    options: ['x', 'x²', '2x', 'e^(2x)'],
    correctIndex: 1,
    explanation:
      'Rewriting in standard form: dy/dx + (2/x)y = x. Integrating factor IF = e^(∫(2/x)dx) = e^(2 ln x) = x².',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },

  // ================= JEE ADVANCED: PAPER 1 FULL SIMULATION 01 =================
  {
    id: 'q-adv-p1',
    examId: 'jee-advanced',
    testId: 'jee-adv-paper1-mock-1',
    subject: 'Physics',
    chapter: 'Rigid Body Dynamics',
    topic: 'Instantaneous Axis & Impulse',
    section: 'Physics',
    prompt:
      'A uniform rod of mass M and length L lies at rest on a smooth horizontal table. A horizontal impulse J is delivered perpendicular to the rod at one end. What is the distance of the instantaneous center of rotation from the struck end immediately after the impulse?',
    options: ['L/2', '2L/3', '3L/4', 'L/3'],
    correctIndex: 1,
    explanation:
      'Center of mass velocity v_cm = J/M. Angular velocity ω = (J·L/2) / (ML²/12) = 6J/(ML). For the point at distance x from the CM toward the unstruck end to have zero velocity: v_cm − ωx = 0 → x = v_cm/ω = L/6. Thus distance from the struck end = L/2 + L/6 = 2L/3.',
    difficulty: 'Challenging',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-p2',
    examId: 'jee-advanced',
    testId: 'jee-adv-paper1-mock-1',
    subject: 'Physics',
    chapter: 'Electromagnetic Induction',
    topic: 'Motional EMF & Terminal Velocity',
    section: 'Physics',
    prompt:
      'A conducting rod of mass m and length l slides without friction down two vertical conducting rails connected at the top through a resistor R, in a uniform horizontal magnetic field B perpendicular to the rails. What is the terminal velocity of the rod?',
    options: ['mgR / (B²l²)', 'mgR / (Bl)', '2mgR / (B²l²)', 'mgB²l² / R'],
    correctIndex: 0,
    explanation:
      'At terminal velocity v_T, magnetic braking force balances gravity: BIl = mg. Induced current I = Blv_T / R, so B²l²v_T / R = mg → v_T = mgR / (B²l²).',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-p3',
    examId: 'jee-advanced',
    testId: 'jee-adv-paper1-mock-1',
    subject: 'Physics',
    chapter: 'Thermodynamics',
    topic: 'Polytropic Processes',
    section: 'Physics',
    prompt:
      'One mole of a monoatomic ideal gas undergoes a reversible polytropic process governed by PV² = constant. What is the molar heat capacity C of the gas during this process?',
    options: ['R/2', '3R/2', '5R/2', '−R/2'],
    correctIndex: 0,
    explanation:
      'For a polytropic process PV^n = constant, molar heat capacity C = C_v + R / (1 − n). For a monoatomic ideal gas C_v = 3R/2 and n = 2, giving C = 3R/2 + R/(1 − 2) = 3R/2 − R = R/2.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-c1',
    examId: 'jee-advanced',
    testId: 'jee-adv-paper1-mock-1',
    subject: 'Chemistry',
    chapter: 'Quantum Structure of Atom',
    topic: 'Radial & Angular Nodes',
    section: 'Chemistry',
    prompt:
      'For a hydrogen-like atom, how many radial nodes and angular nodes are present in a 4d orbital respectively?',
    options: ['1 radial, 2 angular', '2 radial, 1 angular', '1 radial, 3 angular', '2 radial, 2 angular'],
    correctIndex: 0,
    explanation:
      'For a 4d orbital, principal quantum number n = 4 and azimuthal quantum number l = 2. Number of radial nodes = n − l − 1 = 4 − 2 − 1 = 1. Number of angular nodes = l = 2.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-c2',
    examId: 'jee-advanced',
    testId: 'jee-adv-paper1-mock-1',
    subject: 'Chemistry',
    chapter: 'Organic Reaction Mechanisms',
    topic: 'Stereochemistry & Elimination',
    section: 'Chemistry',
    prompt:
      'Which statement accurately characterizes the stereochemical requirement of a concerted E2 elimination reaction in substituted cyclohexanes?',
    options: [
      'The β-hydrogen and leaving group must adopt a trans-diaxial (anti-periplanar) conformation',
      'The β-hydrogen and leaving group must both occupy equatorial positions',
      'A planar carbocation intermediate is formed prior to proton abstraction',
      'The reaction proceeds strictly with syn-coplanar elimination',
    ],
    correctIndex: 0,
    explanation:
      'Concerted E2 elimination requires an anti-periplanar (180° dihedral) alignment between the C–H and C–LG bonds so the developing π-orbitals overlap smoothly. On a cyclohexane chair, this requires both groups to be trans-diaxial.',
    difficulty: 'Challenging',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-c3',
    examId: 'jee-advanced',
    testId: 'jee-adv-paper1-mock-1',
    subject: 'Chemistry',
    chapter: 'Ionic Equilibrium',
    topic: 'Solubility Product & Common Ion',
    section: 'Chemistry',
    prompt:
      'The solubility product K_sp of Ag₂CrO₄ is 4 × 10⁻¹² at 298 K. What is the molar solubility of Ag₂CrO₄ in pure water?',
    options: ['1 × 10⁻⁴ M', '2 × 10⁻⁴ M', '1 × 10⁻⁶ M', '4 × 10⁻⁴ M'],
    correctIndex: 0,
    explanation:
      'Ag₂CrO₄(s) ⇌ 2Ag⁺ + CrO₄²⁻ gives K_sp = (2s)²(s) = 4s³. Thus 4s³ = 4 × 10⁻¹² → s³ = 10⁻¹² → s = 1 × 10⁻⁴ M.',
    difficulty: 'Moderate',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-adv-m1',
    examId: 'jee-advanced',
    testId: 'jee-adv-paper1-mock-1',
    subject: 'Mathematics',
    chapter: 'Complex Numbers',
    topic: 'Roots of Unity & Geometry',
    section: 'Mathematics',
    prompt:
      'Let z be a complex number satisfying |z − 3 − 4i| = 2. What is the maximum possible value of |z|?',
    options: ['5', '7', '9', '√29'],
    correctIndex: 1,
    explanation:
      'The locus is a circle centered at (3, 4) with radius 2. Distance from the origin to the center is √(3² + 4²) = 5. By the triangle inequality, max |z| = 5 + 2 = 7.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-m2',
    examId: 'jee-advanced',
    testId: 'jee-adv-paper1-mock-1',
    subject: 'Mathematics',
    chapter: 'Definite Integration',
    topic: 'Leibniz Rule',
    section: 'Mathematics',
    prompt:
      'If F(x) = ∫₀^(x²) e^(−t²) dt, what is the value of F′(1)?',
    options: ['1/e', '2/e', 'e', '2e'],
    correctIndex: 1,
    explanation:
      'By Newton-Leibniz differentiation under the integral sign, F′(x) = e^(−(x²)²) · d(x²)/dx = 2x · e^(−x⁴). Evaluating at x = 1 gives F′(1) = 2(1)e^(−1) = 2/e.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-m3',
    examId: 'jee-advanced',
    testId: 'jee-adv-paper1-mock-1',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    topic: 'Cayley-Hamilton Theorem',
    section: 'Mathematics',
    prompt:
      'Let A be a 3×3 invertible matrix with det(A) = 5. What is the value of det(2 · adj(A))?',
    options: ['50', '100', '200', '250'],
    correctIndex: 2,
    explanation:
      'For an n×n matrix, det(kB) = kⁿ det(B) and det(adj(A)) = (det A)^(n−1). Here n = 3, k = 2: det(2·adj(A)) = 2³ × (det A)² = 8 × 25 = 200.',
    difficulty: 'Challenging',
    year: 2025,
    isPublished: true,
  },

  // ================= JEE ADVANCED: MATH DRILL =================
  {
    id: 'q-adv-m4',
    examId: 'jee-advanced',
    testId: 'jee-adv-math-calculus',
    subject: 'Mathematics',
    chapter: 'Limits & Continuity',
    topic: 'Exponential Indeterminate Forms',
    section: 'Mathematics',
    prompt:
      'Evaluate the limit L = lim(x → 0) (1 + 3x + 2x²)^(1/x).',
    options: ['e²', 'e³', 'e⁵', 'e⁶'],
    correctIndex: 1,
    explanation:
      'For the 1^∞ form, L = exp(lim(x→0) [(1 + 3x + 2x² − 1) / x]) = exp(lim(x→0) (3 + 2x)) = e³.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-m5',
    examId: 'jee-advanced',
    testId: 'jee-adv-math-calculus',
    subject: 'Mathematics',
    chapter: 'Application of Derivatives',
    topic: 'Global Extrema',
    section: 'Mathematics',
    prompt:
      'For x > 0, at what value of x does the function f(x) = x^(1/x) attain its global maximum?',
    options: ['x = 1', 'x = 2', 'x = e', 'x = π'],
    correctIndex: 2,
    explanation:
      'Taking ln f(x) = (ln x)/x and differentiating gives (1 − ln x)/x² = 0 → ln x = 1 → x = e. Since the derivative changes sign from positive to negative at x = e, f(x) has its global maximum at x = e.',
    difficulty: 'Moderate',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-adv-m6',
    examId: 'jee-advanced',
    testId: 'jee-adv-math-calculus',
    subject: 'Mathematics',
    chapter: 'Combinatorics',
    topic: 'Derangements',
    section: 'Mathematics',
    prompt:
      'Five distinct letters are placed randomly into five addressed envelopes, one letter per envelope. In how many ways can NO letter go into its correct envelope?',
    options: ['24', '44', '45', '60'],
    correctIndex: 1,
    explanation:
      'The number of derangements of n = 5 objects is D₅ = 5! (1 − 1/1! + 1/2! − 1/3! + 1/4! − 1/5!) = 120(1/2 − 1/6 + 1/24 − 1/120) = 60 − 20 + 5 − 1 = 44.',
    difficulty: 'Challenging',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-m7',
    examId: 'jee-advanced',
    testId: 'jee-adv-math-calculus',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    topic: 'Focal Chords of a Parabola',
    section: 'Mathematics',
    prompt:
      'For the parabola y² = 8x, one end of a focal chord is at (8, 8). What is the length of this focal chord?',
    options: ['12.5', '15', '18', '20'],
    correctIndex: 0,
    explanation:
      'Here 4a = 8 → a = 2. For (at², 2at) = (8, 8), t = 2. The length of a focal chord is a(t + 1/t)² = 2(2 + 1/2)² = 2 × 25/4 = 12.5.',
    difficulty: 'Challenging',
    year: 2025,
    isPublished: true,
  },

  // ================= JEE ADVANCED: PYQ 2025 PAPER 1 =================
  {
    id: 'q-adv-pyq25-1',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2025-p1',
    subject: 'Physics',
    chapter: 'Electrostatics',
    topic: 'Gauss’s Law & Cavity Fields',
    section: 'Physics',
    prompt:
      'A uniformly charged solid non-conducting sphere of radius R and volume charge density ρ has a spherical cavity carved inside it whose center is displaced by vector d from the sphere’s center. What is the electric field E inside the cavity?',
    options: [
      'Uniform field E = ρd / (3ε₀)',
      'Zero everywhere inside the cavity',
      'Radial field increasing linearly from the cavity center',
      'Uniform field E = ρd / ε₀',
    ],
    correctIndex: 0,
    explanation:
      'By superposition of a complete sphere (+ρ) and a smaller sphere (−ρ) occupying the cavity, E = (ρ/3ε₀)r − (ρ/3ε₀)(r − d) = ρd / (3ε₀), which is completely uniform inside the cavity.',
    difficulty: 'Challenging',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-pyq25-2',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2025-p1',
    subject: 'Physics',
    chapter: 'Optics',
    topic: 'Prism Minimum Deviation',
    section: 'Physics',
    prompt:
      'An equilateral glass prism (A = 60°) produces a minimum deviation of 30° for a monochromatic ray of light. What is the refractive index of the prism glass?',
    options: ['1.25', '√2', '√3', '1.5'],
    correctIndex: 1,
    explanation:
      'Using µ = sin((A + δ_m)/2) / sin(A/2) = sin(45°) / sin(30°) = (1/√2) / (1/2) = √2 ≈ 1.414.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-pyq25-3',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2025-p1',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding',
    topic: 'Molecular Orbital Theory',
    section: 'Chemistry',
    prompt:
      'According to Molecular Orbital Theory, which of the following diatomic species is paramagnetic and has a bond order of 2.5?',
    options: ['O₂⁺', 'O₂⁻', 'N₂', 'C₂'],
    correctIndex: 0,
    explanation:
      'O₂⁺ has 15 electrons: removing one electron from the antibonding π*2p orbital of O₂ raises bond order from 2.0 to 2.5 while leaving 1 unpaired π* electron, making it paramagnetic.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-pyq25-4',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2025-p1',
    subject: 'Chemistry',
    chapter: 'Aldehydes & Ketones',
    topic: 'Cannizzaro Reaction',
    section: 'Chemistry',
    prompt:
      'Which of the following aldehydes lacks an α-hydrogen atom and therefore undergoes Cannizzaro disproportionation with concentrated NaOH?',
    options: ['Ethanal', 'Propanal', '2,2-Dimethylpropanal', '2-Methylpropanal'],
    correctIndex: 2,
    explanation:
      '2,2-Dimethylpropanal ((CH₃)₃C–CHO, pivaldehyde) has a quaternary α-carbon with zero α-hydrogens, so it cannot form an enolate and undergoes Cannizzaro reaction instead of aldol condensation.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-pyq25-5',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2025-p1',
    subject: 'Mathematics',
    chapter: 'Definite Integrals',
    topic: 'Even-Odd & Periodic Properties',
    section: 'Mathematics',
    prompt:
      'What is the value of the definite integral I = ∫_(−1)^(1) [x³ cos x / (1 + x²)] dx?',
    options: ['0', '1', '2 ln 2', 'π/4'],
    correctIndex: 0,
    explanation:
      'Let f(x) = x³ cos x / (1 + x²). Since f(−x) = (−x)³ cos(−x) / (1 + (−x)²) = −f(x), the integrand is an odd continuous function over the symmetric interval [−1, 1], so the integral equals 0.',
    difficulty: 'Easy',
    year: 2025,
    isPublished: true,
  },
  {
    id: 'q-adv-pyq25-6',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2025-p1',
    subject: 'Mathematics',
    chapter: 'Probability',
    topic: 'Bayes’ Theorem',
    section: 'Mathematics',
    prompt:
      'Bag A contains 3 red and 2 black balls; Bag B contains 2 red and 3 black balls. A bag is chosen at random and a ball drawn from it is red. What is the probability it came from Bag A?',
    options: ['2/5', '1/2', '3/5', '3/4'],
    correctIndex: 2,
    explanation:
      'P(Red | A) = 3/5 and P(Red | B) = 2/5 with equal priors P(A) = P(B) = 1/2. By Bayes’ theorem, P(A | Red) = (3/5) / (3/5 + 2/5) = 3/5.',
    difficulty: 'Moderate',
    year: 2025,
    isPublished: true,
  },

  // ================= JEE ADVANCED: PYQ 2024 PAPER 2 =================
  {
    id: 'q-adv-pyq24-1',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2024-p2',
    subject: 'Physics',
    chapter: 'Nuclear Physics',
    topic: 'Radioactive Decay Kinetics',
    section: 'Physics',
    prompt:
      'A radioactive sample has decay constant λ = 0.01 s⁻¹. What is its mean lifetime τ?',
    options: ['50 s', '69.3 s', '100 s', '144 s'],
    correctIndex: 2,
    explanation:
      'Mean lifetime τ = 1 / λ = 1 / 0.01 s⁻¹ = 100 s. (By contrast, half-life t₁/₂ = ln 2 / λ ≈ 69.3 s.)',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-adv-pyq24-2',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2024-p2',
    subject: 'Physics',
    chapter: 'Simple Harmonic Motion',
    topic: 'Oscillation Energy Partition',
    section: 'Physics',
    prompt:
      'A particle executes SHM with amplitude A. At what displacement x from the mean position is its kinetic energy equal to three times its potential energy?',
    options: ['A / 4', 'A / 2', 'A / √2', '√3 A / 2'],
    correctIndex: 1,
    explanation:
      'Total energy E = ½kA² and U = ½kx². Given K = 3U → E = K + U = 4U → ½kA² = 4(½kx²) → x² = A²/4 → |x| = A/2.',
    difficulty: 'Moderate',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-adv-pyq24-3',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2024-p2',
    subject: 'Chemistry',
    chapter: 'Coordination Chemistry',
    topic: 'Geometrical Isomerism',
    section: 'Chemistry',
    prompt:
      'How many geometrical isomers are possible for the octahedral complex [Ma₃b₃]?',
    options: ['2 (fac and mer)', '3', '4', 'None'],
    correctIndex: 0,
    explanation:
      'An octahedral [Ma₃b₃] complex forms exactly 2 geometrical isomers: facial (fac), where three identical ligands occupy one triangular face, and meridional (mer), where they lie along a meridian plane.',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-adv-pyq24-4',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2024-p2',
    subject: 'Chemistry',
    chapter: 'Thermodynamics',
    topic: 'Isothermal Reversible Expansion',
    section: 'Chemistry',
    prompt:
      'Two moles of an ideal gas expand isothermally and reversibly from 10 L to 20 L at 300 K. What is the change in internal energy ΔU of the gas?',
    options: ['0 J', '−3458 J', '+3458 J', '+4988 J'],
    correctIndex: 0,
    explanation:
      'For an ideal gas, internal energy U depends solely on temperature T. Because the expansion is isothermal (ΔT = 0), ΔU = 0 J identically.',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-adv-pyq24-5',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2024-p2',
    subject: 'Mathematics',
    chapter: '3D Geometry',
    topic: 'Distance Between Parallel Planes',
    section: 'Mathematics',
    prompt:
      'What is the perpendicular distance between the parallel planes 2x − 2y + z + 3 = 0 and 4x − 4y + 2z + 18 = 0?',
    options: ['1', '2', '3', '5'],
    correctIndex: 1,
    explanation:
      'Dividing the second plane by 2 yields 2x − 2y + z + 9 = 0. Distance d = |9 − 3| / √(2² + (−2)² + 1²) = 6 / 3 = 2.',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },
  {
    id: 'q-adv-pyq24-6',
    examId: 'jee-advanced',
    testId: 'jee-adv-pyq-2024-p2',
    subject: 'Mathematics',
    chapter: 'Sequences & Series',
    topic: 'Telescoping Sums',
    section: 'Mathematics',
    prompt:
      'Evaluate the finite sum S = ∑(k = 1 to 99) 1 / [k(k + 1)].',
    options: ['98/99', '99/100', '100/101', '1'],
    correctIndex: 1,
    explanation:
      'Using partial fractions, 1/[k(k+1)] = 1/k − 1/(k+1). The series telescopes to 1 − 1/100 = 99/100.',
    difficulty: 'Easy',
    year: 2024,
    isPublished: true,
  },
  ...JEE_2025_22JAN_S1_QUESTIONS,
];

export function isQuestionAnswered(answer: number | string | undefined): boolean {
  if (typeof answer === 'number') return Number.isFinite(answer);
  if (typeof answer === 'string') return answer.trim().length > 0;
  return false;
}

export function isAnswerCorrect(q: Question, answer: number | string | undefined): boolean {
  if (!isQuestionAnswered(answer)) return false;
  if (q.questionType === 'numerical') {
    const expectedRaw = (q.numericalAnswer ?? '').trim();
    const givenRaw = String(answer).trim();
    if (!expectedRaw || !givenRaw) return false;
    const expectedNum = Number(expectedRaw);
    const givenNum = Number(givenRaw);
    if (Number.isFinite(expectedNum) && Number.isFinite(givenNum)) {
      return Math.abs(expectedNum - givenNum) < 1e-6;
    }
    return givenRaw.toLowerCase() === expectedRaw.toLowerCase();
  }
  return typeof answer === 'number' && answer === q.correctIndex;
}

export function getQuestionsForTest(test: ExamTest, allQuestions: Question[]): Question[] {
  const direct = allQuestions
    .filter((q) => q.testId === test.id)
    .sort((a, b) => a.id.localeCompare(b.id));
  if (direct.length > 0) return direct;
  const byExam = allQuestions.filter((q) => q.examId === test.examId);
  if (test.subject) {
    const bySubj = byExam.filter((q) => q.subject === test.subject);
    if (bySubj.length > 0) return bySubj;
  }
  return byExam.slice(0, 10);
}

