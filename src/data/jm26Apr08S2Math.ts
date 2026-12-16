import type { Question } from '../types/exam';
import { JEE_2026_08APR_S2_TEST_ID } from './jm26Apr08S2Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-08a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_08APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (08 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_08APR_S2_MATH: Question[] = [
  {
    ...base(51, 'Complex Numbers and Quadratic Equations', 'Intersection Points of a Circle and Concentric Ellipse in Complex Plane', 'Easy'),
    prompt:
      'The number of values of $z \\in \\mathbb{C}$, satisfying the equations $|z - (4 + 8i)| = \\sqrt{10}$ and $|z - (3 + 5i)| + |z - (5 + 11i)| = 4\\sqrt{5}$, is:',
    options: ['$0$', '$2$', '$1$', '$4$'],
    correctIndex: 1,
    explanation:
      'The first locus is a circle centred at $(4, 8)$ with radius $r = \\sqrt{10}$.\nThe second locus is an ellipse with foci $(3, 5)$ and $(5, 11)$, whose centre is also $(4, 8)$, focal distance $2ae = \\sqrt{4 + 36} = 2\\sqrt{10}$, and $2a = 4\\sqrt{5} \\implies a = 2\\sqrt{5}$.\nThus $b = \\sqrt{a^2 - (ae)^2} = \\sqrt{20 - 10} = \\sqrt{10} = r$.\nThe inscribed circle touches the concentric ellipse at the $2$ endpoints of its minor axis, giving $2$ solutions.',
  },
  {
    ...base(52, 'Permutations and Combinations', 'Distributing Four Distinct Books into Three Distinct Non-Empty Bags', 'Easy'),
    prompt:
      'A person has three different bags and four different books. The number of ways, in which he can put these books in the bags so that no bag is empty, is:',
    options: ['$18$', '$36$', '$39$', '$72$'],
    correctIndex: 1,
    explanation:
      'To leave no bag empty, the book counts must be $(2, 1, 1)$.\nChoose $2$ books to pair together in ${}^4C_2 = 6$ ways, then assign the $3$ distinct groups to the $3$ distinct bags in $3! = 6$ ways.\nTotal ways $= 6 \\times 6 = 36$.',
  },
  {
    ...base(53, 'Sequences and Series', 'Interleaved Arithmetic Series Coupled with Trigonometric Quadratic', 'Easy'),
    prompt:
      'Let $\\alpha = 3 + 4 + 8 + 9 + 13 + 14 + \\dots$ upto $40$ terms. If $(\\tan\\beta)^{\\frac{\\alpha}{1020}}$ is a root of the equation $x^2 + x - 2 = 0,\\ \\beta \\in \\left(0, \\dfrac{\\pi}{2}\\right)$, then $\\sin^2\\beta + 3\\cos^2\\beta$ is equal to:',
    options: ['$2$', '$\\dfrac{7}{4}$', '$\\dfrac{5}{2}$', '$\\dfrac{3}{2}$'],
    correctIndex: 0,
    explanation:
      'Splitting into two $20$-term APs:\n- $S_1 = 3 + 8 + 13 + \\dots$ ($20$ terms) $= 10(6 + 95) = 1010$.\n- $S_2 = 4 + 9 + 14 + \\dots$ ($20$ terms) $= 10(8 + 95) = 1030$.\nThus $\\alpha = 2040$ and $\\dfrac{\\alpha}{1020} = 2$.\nSo $\\tan^2\\beta$ is the non-negative root of $(x + 2)(x - 1) = 0 \\implies \\tan^2\\beta = 1 \\implies \\beta = \\dfrac{\\pi}{4}$.\nHence $\\sin^2(\\pi/4) + 3\\cos^2(\\pi/4) = \\dfrac{1}{2} + \\dfrac{3}{2} = 2$.',
  },
  {
    ...base(54, 'Binomial Theorem', 'Weighted Binomial Series Evaluation Using Absorption Identity', 'Moderate'),
    prompt:
      'If $26\\left(\\dfrac{2^3}{3}\\binom{12}{2} + \\dfrac{2^5}{5}\\binom{12}{4} + \\dfrac{2^7}{7}\\binom{12}{6} + \\dots + \\dfrac{2^{13}}{13}\\binom{12}{12}\\right) = 3^{13} - \\alpha$, then $\\alpha$ is equal to:',
    options: ['$45$', '$48$', '$51$', '$54$'],
    correctIndex: 2,
    explanation:
      'Using $\\dfrac{1}{r+1}\\binom{12}{r} = \\dfrac{1}{13}\\binom{13}{r+1}$, the left-hand side becomes:\n$$2\\left(2^3\\binom{13}{3} + 2^5\\binom{13}{5} + \\dots + 2^{13}\\binom{13}{13}\\right)$$\nNow $(1 + 2)^{13} - (1 - 2)^{13} = 2\\left(2\\binom{13}{1} + 2^3\\binom{13}{3} + \\dots + 2^{13}\\binom{13}{13}\\right) = 3^{13} + 1$.\nSubtracting $2\\cdot 2\\binom{13}{1} = 52$ gives $3^{13} + 1 - 52 = 3^{13} - 51$, so $\\alpha = 51$.',
  },
  {
    ...base(55, 'Straight Lines', 'Locus of Midpoint of Intercept Segment Through Fixed Intersection Point', 'Easy'),
    prompt:
      'If a straight line drawn through the point of intersection of the lines $4x + 3y - 1 = 0$ and $3x + 4y - 1 = 0$, meets the co-ordinate axes at the points $P$ and $Q$, then the locus of the mid point of $PQ$ is:',
    options: [
      '$x - y - 7 = 0$',
      '$x + y - 14xy = 0$',
      '$2x + y + 14xy = 0$',
      '$x + 2y - 14xy = 0$',
    ],
    correctIndex: 1,
    explanation:
      'Solving $4x + 3y = 1$ and $3x + 4y = 1$ gives the intersection point $\\left(\\dfrac{1}{7}, \\dfrac{1}{7}\\right)$.\nA line $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$ through $\\left(\\dfrac{1}{7}, \\dfrac{1}{7}\\right)$ satisfies $\\dfrac{1}{a} + \\dfrac{1}{b} = 7$.\nFor midpoint $(h, k) = (a/2, b/2)$, we have $a = 2h,\\ b = 2k$, so $\\dfrac{1}{2h} + \\dfrac{1}{2k} = 7 \\implies h + k = 14hk$.\nLocus: $x + y - 14xy = 0$.',
  },
  {
    ...base(56, 'Conic Sections', 'Locus of Midpoint of Chords Subtending a Right Angle at Parabola Vertex', 'Easy'),
    prompt:
      'Let $O$ be the vertex of the parabola $y^2 = 4x$ and its chords $OP$ and $OQ$ are perpendicular to each other. If the locus of the mid-point of the line segment $PQ$ is a conic $C$, then the length of its latus rectum is:',
    options: ['$1$', '$2$', '$4$', '$8$'],
    correctIndex: 1,
    explanation:
      'Let $P(t_1^2, 2t_1)$ and $Q(t_2^2, 2t_2)$. Since $OP \\perp OQ$, $\\dfrac{2}{t_1}\\cdot\\dfrac{2}{t_2} = -1 \\implies t_1 t_2 = -4$.\nFor midpoint $(h, k)$: $2h = t_1^2 + t_2^2$ and $k = t_1 + t_2$.\nThus $k^2 = (t_1 + t_2)^2 = 2h + 2(-4) \\implies y^2 = 2(x - 4)$, a parabola with latus rectum $2$.',
  },
  {
    ...base(57, 'Conic Sections', 'Major Axis Condition on Ellipse with Strictly Decreasing Positive Function', 'Easy'),
    prompt:
      'Let $\\dfrac{x^2}{f(a^2 + 7a + 3)} + \\dfrac{y^2}{f(3a + 15)} = 1$ represent an ellipse with major axis along $y$-axis, where $f$ is a strictly decreasing positive function on $\\mathbb{R}$. If the set of all possible values of $a$ is $\\mathbb{R} - [\\alpha, \\beta]$, then $\\alpha^2 + \\beta^2$ is equal to:',
    options: ['$28$', '$40$', '$61$', '$24$'],
    correctIndex: 1,
    explanation:
      'For major axis along the $y$-axis, $f(3a + 15) > f(a^2 + 7a + 3)$.\nSince $f$ is strictly decreasing, $3a + 15 < a^2 + 7a + 3 \\implies a^2 + 4a - 12 > 0 \\implies (a + 6)(a - 2) > 0$.\nThus $a \\in \\mathbb{R} - [-6, 2]$, giving $\\alpha = -6,\\ \\beta = 2$ and $\\alpha^2 + \\beta^2 = 36 + 4 = 40$.',
  },
  {
    ...base(58, 'Statistics', 'Combined Variance of Two Groups of Observations', 'Easy'),
    prompt:
      'A set of four observations has mean $1$ and variance $13$. Another set of six observations has mean $2$ and variance $1$. Then, the variance of all these $10$ observations is equal to:',
    options: ['$5.96$', '$6.14$', '$6.04$', '$6.24$'],
    correctIndex: 2,
    explanation:
      '- Group 1 ($n_1=4, \\bar{x}_1=1, \\sigma_1^2=13$): $\\sum x_i = 4$, $\\sum x_i^2 = 4(13 + 1) = 56$.\n- Group 2 ($n_2=6, \\bar{x}_2=2, \\sigma_2^2=1$): $\\sum y_i = 12$, $\\sum y_i^2 = 6(1 + 4) = 30$.\nCombined mean $\\bar{z} = \\dfrac{16}{10} = 1.6$ and combined variance $\\sigma^2 = \\dfrac{56 + 30}{10} - (1.6)^2 = 8.6 - 2.56 = 6.04$.',
  },
  {
    ...base(59, 'Relations and Functions', 'Cardinality and Equivalence Property of Relation 1 + ab > 0', 'Easy'),
    prompt:
      'Consider the relation $R$ on the set $\\{-2, -1, 0, 1, 2\\}$ defined by $(a, b) \\in R$ if and only if $1 + ab > 0$. Then, among the statements:\n\nI. The number of elements in $R$ is $17$\nII. $R$ is an equivalence relation',
    options: [
      'Only I is true',
      'Only II is true',
      'Both I and II are true',
      'Neither I nor II is true',
    ],
    correctIndex: 0,
    explanation:
      'Total pairs in $A\\times A$ is $25$. Pairs failing $1 + ab > 0$ satisfy $ab \\le -1$: $(-2, 1), (-2, 2), (-1, 1), (-1, 2), (1, -2), (1, -1), (2, -2), (2, -1)$ ($8$ pairs). Thus $|R| = 25 - 8 = 17$ (Statement I is true).\nHowever $(-2, 0) \\in R$ and $(0, 2) \\in R$, yet $(-2, 2) \\notin R$, so $R$ is not transitive and hence not an equivalence relation (Statement II is false).',
  },
  {
    ...base(60, 'Matrices and Determinants', 'Determinant of Adjoint Matrix via Perturbed Adjoint Matrix', 'Moderate'),
    prompt:
      'Let $A = \\begin{bmatrix} \\alpha & 1 & 2 \\\\ 2 & 3 & 0 \\\\ 0 & 4 & 5 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & -5\\alpha & 0 \\\\ 0 & 4\\alpha & -2\\alpha \\end{bmatrix} + \\operatorname{adj}(A)$. If $\\det(B) = 66$, then $\\det(\\operatorname{adj}(A))$ equals:',
    options: ['$289$', '$361$', '$441$', '$529$'],
    correctIndex: 2,
    explanation:
      'Computing cofactors of $A$ gives $\\operatorname{adj}(A) = \\begin{bmatrix} 15 & 3 & -6 \\\\ -10 & 5\\alpha & 4 \\\\ 8 & -4\\alpha & 3\\alpha - 2 \\end{bmatrix}$.\nAdding gives $B = \\begin{bmatrix} 16 & 3 & -6 \\\\ -10 & 0 & 4 \\\\ 8 & 0 & \\alpha - 2 \\end{bmatrix}$.\nExpanding along column 2: $\\det(B) = -3[-10(\\alpha - 2) - 32] = 30\\alpha + 36 = 66 \\implies \\alpha = 1$.\nThen $\\det(A) = 15(1) + 6 = 21$, so $\\det(\\operatorname{adj}(A)) = (\\det A)^2 = 21^2 = 441$.',
  },
  {
    ...base(61, 'Matrices and Determinants', 'Parameters for Infinitely Many Solutions of a 3x3 Linear System', 'Easy'),
    prompt:
      'If the system of linear equations:\n$$x + y + z = 6$$\n$$x + 2y + 5z = 10$$\n$$2x + 3y + \\lambda z = \\mu$$\nhas infinitely many solutions, then the value of $\\lambda + \\mu$ equals:',
    options: ['$12$', '$16$', '$22$', '$28$'],
    correctIndex: 2,
    explanation:
      'Notice $(x + y + z) + (x + 2y + 5z) = 2x + 3y + 6z = 16$.\nFor infinitely many solutions, the third equation must be this exact linear combination: $\\lambda = 6$ and $\\mu = 16$.\nHence $\\lambda + \\mu = 22$.',
  },
  {
    ...base(62, 'Inverse Trigonometric Functions', 'Quadrant Analysis for Signs of Cosines of Inverse Trig Expressions', 'Moderate'),
    prompt:
      'Let $\\alpha = 3\\sin^{-1}\\left(\\dfrac{6}{11}\\right)$ and $\\beta = 3\\cos^{-1}\\left(\\dfrac{4}{9}\\right)$, where inverse trigonometric functions take only the principal values.\n\nGiven below are two statements:\n\n**Statement I:** $\\cos(\\alpha + \\beta) > 0$.\n\n**Statement II:** $\\cos(\\alpha) < 0$.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      'Since $\\dfrac{1}{2} < \\dfrac{6}{11} < \\dfrac{1}{\\sqrt{2}}$, we have $\\dfrac{\\pi}{6} < \\sin^{-1}\\left(\\dfrac{6}{11}\\right) < \\dfrac{\\pi}{4} \\implies \\dfrac{\\pi}{2} < \\alpha < \\dfrac{3\\pi}{4}$, so $\\cos\\alpha < 0$ (Statement II is true).\nSince $0 < \\dfrac{4}{9} < \\dfrac{1}{2}$, $\\dfrac{\\pi}{3} < \\cos^{-1}\\left(\\dfrac{4}{9}\\right) < \\dfrac{\\pi}{2} \\implies \\pi < \\beta < \\dfrac{3\\pi}{2}$.\nAdding gives $\\dfrac{3\\pi}{2} < \\alpha + \\beta < \\dfrac{9\\pi}{4}$, where $\\cos(\\alpha + \\beta) > 0$ (Statement I is true).',
  },
  {
    ...base(63, 'Application of Integrals', 'Area Bounded by Periodic Function Iteration and Straight Line', 'Moderate'),
    prompt:
      'Let $f : (1, \\infty) \\to \\mathbb{R}$ be a function defined as $f(x) = \\dfrac{x - 1}{x + 1}$. Let $f^{i+1}(x) = f(f^i(x)),\\ i = 1, 2, \\dots, 25$, where $f^1(x) = f(x)$. If $g(x) + f^{26}(x) = 0,\\ x \\in (1, \\infty)$, then the area of the region bounded by the curves $y = g(x),\\ 2y = 2x - 3,\\ y = 0$ and $x = 4$ is:',
    options: [
      '$\\dfrac{1}{8} + \\log_e 2$',
      '$\\dfrac{1}{4} + \\log_e 2$',
      '$\\dfrac{5}{6} + 3\\log_e 2$',
      '$\\dfrac{5}{6} + \\log_e 2$',
    ],
    correctIndex: 0,
    explanation:
      'Iterating $f$: $f^2(x) = -\\dfrac{1}{x}$, $f^3(x) = \\dfrac{x + 1}{1 - x}$, and $f^4(x) = x$ (period $4$).\nThus $f^{26}(x) = f^2(x) = -\\dfrac{1}{x}$, giving $g(x) = \\dfrac{1}{x}$.\nIntersection of $y = \\dfrac{1}{x}$ and $y = x - \\dfrac{3}{2}$ in $(1, \\infty)$ is $x = 2$, and $y = x - \\dfrac{3}{2}$ meets $y = 0$ at $x = \\dfrac{3}{2}$.\n$$\\text{Area} = \\int_{3/2}^2 \\left(x - \\frac{3}{2}\\right)dx + \\int_2^4 \\frac{1}{x}\\,dx = \\frac{1}{8} + \\log_e 2$$',
  },
  {
    ...base(64, 'Continuity and Differentiability', 'Continuity Parameter Applied to Definite Integral of Absolute Quadratic', 'Moderate'),
    prompt:
      'Let $f(x) = \\begin{cases} \\dfrac{1}{3}, & x \\le \\pi/2 \\\\ \\dfrac{b(1 - \\sin x)}{(\\pi - 2x)^2}, & x > \\pi/2 \\end{cases}$. If $f$ is continuous at $x = \\pi/2$, then the value of $\\displaystyle\\int_0^{3b - 6} |x^2 + 2x - 3|\\,dx$ is:',
    options: ['$5$', '$2$', '$3$', '$4$'],
    correctIndex: 3,
    explanation:
      'Setting $x = \\dfrac{\\pi}{2} + h$: $\\lim_{h\\to 0^+} \\dfrac{b(1 - \\cos h)}{4h^2} = \\dfrac{b}{8} = \\dfrac{1}{3} \\implies b = \\dfrac{8}{3}$, so $3b - 6 = 2$.\nSince $x^2 + 2x - 3 = (x + 3)(x - 1)$ changes sign at $x = 1$:\n$$I = \\int_0^1 (3 - 2x - x^2)\\,dx + \\int_1^2 (x^2 + 2x - 3)\\,dx = \\frac{5}{3} + \\frac{7}{3} = 4$$',
  },
  {
    ...base(65, 'Application of Derivatives', 'Differentiability and Monotonicity of e^(sin|x|) - |x|', 'Moderate'),
    prompt:
      'For the function $f(x) = e^{\\sin |x|} - |x|,\\ x \\in \\mathbb{R}$, consider the following statements:\n\n**Statement I:** $f$ is differentiable for all $x \\in \\mathbb{R}$.\n\n**Statement II:** $f$ is increasing in $\\left(-\\pi, -\\dfrac{\\pi}{2}\\right)$.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correctIndex: 0,
    explanation:
      'For $x > 0$, $f\'(x) = e^{\\sin x}\\cos x - 1 \\implies f\'(0^+) = 0$.\nFor $x < 0$, $f(x) = e^{-\\sin x} + x$, so $f\'(x) = 1 - e^{-\\sin x}\\cos x \\implies f\'(0^-) = 0$.\nSince $f\'(0^+) = f\'(0^-) = 0$, $f$ is differentiable everywhere (Statement I is true).\nOn $(-\\pi, -\\pi/2)$, $\\cos x < 0$, so $-e^{-\\sin x}\\cos x > 0 \\implies f\'(x) > 1 > 0$, hence $f$ is strictly increasing (Statement II is true).',
  },
  {
    ...base(66, 'Integrals', 'Algebraic Factorisation and Substitution in Definite Integral', 'Moderate'),
    prompt:
      'The value of the integral $\\displaystyle\\int_0^2 \\dfrac{\\sqrt{x(x^2 + x + 1)}}{\\sqrt{(x + 1)(x^4 + x^2 + 1)}}\\,dx$ is equal to:',
    options: [
      '$\\dfrac{1}{3}\\log_e(3 - 2\\sqrt{2})$',
      '$\\dfrac{2}{3}\\log_e(4 + \\sqrt{2})$',
      '$\\dfrac{2}{3}\\log_e(3 + 2\\sqrt{2})$',
      '$\\dfrac{1}{3}\\log_e(1 + 6\\sqrt{2})$',
    ],
    correctIndex: 2,
    explanation:
      'Factor $x^4 + x^2 + 1 = (x^2 + x + 1)(x^2 - x + 1)$ and cancel $\\sqrt{x^2 + x + 1}$:\n$$I = \\int_0^2 \\frac{\\sqrt{x}}{\\sqrt{(x + 1)(x^2 - x + 1)}}\\,dx = \\int_0^2 \\frac{\\sqrt{x}}{\\sqrt{x^3 + 1}}\\,dx$$\nSubstituting $t = x^{3/2}$ ($\\sqrt{x}\\,dx = \\frac{2}{3}dt$):\n$$I = \\frac{2}{3}\\int_0^{2\\sqrt{2}} \\frac{dt}{\\sqrt{t^2 + 1}} = \\frac{2}{3}\\log_e(2\\sqrt{2} + 3)$$',
  },
  {
    ...base(67, 'Differential Equations', 'Exact Differential Equation with Inverse Cosine Integration by Parts', 'Moderate'),
    prompt:
      'Let $y = y(x)$ be the solution of the differential equation $x\\sqrt{1 - x^2}\\,dy + (y\\sqrt{1 - x^2} - x\\cos^{-1} x)\\,dx = 0,\\ x \\in (0, 1),\\ \\lim_{x \\to 1^-} y(x) = 1$. Then $y\\left(\\dfrac{1}{2}\\right)$ equals:',
    options: [
      '$3 - \\dfrac{\\pi}{\\sqrt{3}}$',
      '$4 - \\sqrt{3}\\pi$',
      '$4 - \\dfrac{2\\pi}{\\sqrt{3}}$',
      '$3 - \\dfrac{\\pi}{2\\sqrt{3}}$',
    ],
    correctIndex: 0,
    explanation:
      'Divide by $\\sqrt{1 - x^2}$: $d(xy) = \\dfrac{x\\cos^{-1} x}{\\sqrt{1 - x^2}}\\,dx$.\nIntegrating by parts ($u = \\cos^{-1} x$, $dv = \\dfrac{x\\,dx}{\\sqrt{1-x^2}}$):\n$$xy = -\\sqrt{1 - x^2}\\cos^{-1} x - x + C$$\nAs $x \\to 1^-$, $1 = 0 - 1 + C \\implies C = 2$.\nAt $x = \\dfrac{1}{2}$: $\\dfrac{1}{2}y\\left(\\dfrac{1}{2}\\right) = 2 - \\dfrac{1}{2} - \\dfrac{\\sqrt{3}}{2}\\cdot\\dfrac{\\pi}{3} = \\dfrac{3}{2} - \\dfrac{\\pi}{2\\sqrt{3}} \\implies y\\left(\\dfrac{1}{2}\\right) = 3 - \\dfrac{\\pi}{\\sqrt{3}}$.',
  },
  {
    ...base(68, 'Vector Algebra', 'Collinearity from Cross Product Equation and Vector Dot Product', 'Easy'),
    prompt:
      'Let $\\vec{a} = 4\\hat{i} - \\hat{j} + 3\\hat{k},\\ \\vec{b} = 10\\hat{i} + 2\\hat{j} - \\hat{k}$ and a vector $\\vec{c}$ be such that $2(\\vec{a} \\times \\vec{b}) + 3(\\vec{b} \\times \\vec{c}) = \\vec{0}$. If $\\vec{a} \\cdot \\vec{c} = 15$, then $\\vec{c} \\cdot (\\hat{i} + \\hat{j} - 3\\hat{k})$ is equal to:',
    options: ['$-6$', '$-5$', '$-4$', '$-3$'],
    correctIndex: 1,
    explanation:
      'Rewrite as $(2\\vec{a} - 3\\vec{c}) \\times \\vec{b} = \\vec{0} \\implies 3\\vec{c} = 2\\vec{a} - \\lambda\\vec{b}$.\nDotting with $\\vec{a}$ (where $|\\vec{a}|^2 = 26,\\ \\vec{a}\\cdot\\vec{b} = 35$): $3(15) = 2(26) - 35\\lambda \\implies \\lambda = \\dfrac{1}{5}$.\nNow dot $3\\vec{c} = 2\\vec{a} - \\dfrac{1}{5}\\vec{b}$ with $\\vec{v} = (1, 1, -3)$ (where $\\vec{a}\\cdot\\vec{v} = -6,\\ \\vec{b}\\cdot\\vec{v} = 15$):\n$$3(\\vec{c}\\cdot\\vec{v}) = 2(-6) - \\frac{1}{5}(15) = -15 \\implies \\vec{c}\\cdot\\vec{v} = -5$$',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Foot of Perpendicular and Distance Between Two Parallel Lines in 3D', 'Moderate'),
    prompt:
      'Let the foot of perpendicular from the point $(\\lambda, 2, 3)$ on the line $\\dfrac{x - 4}{1} = \\dfrac{y - 9}{2} = \\dfrac{z - 5}{1}$ be the point $(1, \\mu, 2)$. Then the distance between the lines $\\dfrac{x - 1}{2} = \\dfrac{y - 2}{3} = \\dfrac{z + 4}{6}$ and $\\dfrac{x - \\lambda}{2} = \\dfrac{y - \\mu}{3} = \\dfrac{z + 5}{6}$ is equal to:',
    options: ['$\\dfrac{12}{7}$', '$\\dfrac{\\sqrt{145}}{7}$', '$\\dfrac{\\sqrt{146}}{7}$', '$\\dfrac{\\sqrt{143}}{7}$'],
    correctIndex: 2,
    explanation:
      'Since $(1, \\mu, 2)$ lies on the line, $\\dfrac{1-4}{1} = \\dfrac{\\mu-9}{2} = -3 \\implies \\mu = 3$.\nPerpendicularity of $(1 - \\lambda, 1, -1)$ to $(1, 2, 1)$ gives $(1 - \\lambda) + 2 - 1 = 0 \\implies \\lambda = 2$.\nThe two parallel lines have direction $\\vec{b} = (2, 3, 6)$ ($|\\vec{b}| = 7$) and pass through $\\vec{a}_1 = (1, 2, -4)$ and $\\vec{a}_2 = (2, 3, -5)$.\nSince $(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b} = (1, 1, -1) \\times (2, 3, 6) = (9, -8, 1)$, the distance is $\\dfrac{\\sqrt{81 + 64 + 1}}{7} = \\dfrac{\\sqrt{146}}{7}$.',
  },
  {
    ...base(70, 'Probability', 'Bayes Theorem for Mode of Transport Given Late Arrival', 'Easy'),
    prompt:
      'A candidate has to go to the examination centre to appear in an examination. The candidate uses only one means of transportation for the entire distance out of bus, scooter and car. The probabilities of the candidate going by bus, scooter and car, respectively, are $\\dfrac{2}{5},\\ \\dfrac{1}{5}$ and $\\dfrac{2}{5}$. The probabilities that the candidate reaches late at the examination centre are $\\dfrac{1}{5},\\ \\dfrac{1}{3}$ and $\\dfrac{1}{4}$ if the candidate uses bus, scooter and car, respectively. Given that the candidate reached late at the examination centre, the probability that the candidate travelled by bus is:',
    options: ['$\\dfrac{11}{37}$', '$\\dfrac{12}{37}$', '$\\dfrac{13}{37}$', '$\\dfrac{14}{37}$'],
    correctIndex: 1,
    explanation:
      'By Bayes\' theorem:\n$$P(\\text{Bus} \\mid \\text{Late}) = \\frac{\\frac{2}{5}\\cdot\\frac{1}{5}}{\\frac{2}{5}\\cdot\\frac{1}{5} + \\frac{1}{5}\\cdot\\frac{1}{3} + \\frac{2}{5}\\cdot\\frac{1}{4}} = \\frac{2/25}{2/25 + 1/15 + 1/10} = \\frac{12}{12 + 10 + 15} = \\frac{12}{37}$$',
  },
  {
    ...base(71, 'Quadratic Equations', 'Sum of Squares of Real Solutions of a Base-Variable Logarithmic Equation', 'Moderate', 'numerical'),
    prompt:
      'The sum of squares of all the real solutions of the equation $\\log_{(x+1)}(2x^2 + 5x + 3) = 4 - \\log_{(2x+3)}(x^2 + 2x + 1)$ is equal to ___.',
    numericalAnswer: '2',
    explanation:
      'Domain: $x > -1$ and $x \\neq 0$. Factoring $2x^2 + 5x + 3 = (2x + 3)(x + 1)$ and $x^2 + 2x + 1 = (x + 1)^2$:\n$$\\log_{x+1}(2x+3) + 1 = 4 - \\frac{2}{\\log_{x+1}(2x+3)}$$\nSetting $t = \\log_{x+1}(2x+3)$: $t^2 - 3t + 2 = 0 \\implies t = 1$ or $t = 2$.\n- $t = 1 \\implies 2x + 3 = x + 1 \\implies x = -2$ (rejected, outside domain).\n- $t = 2 \\implies 2x + 3 = (x + 1)^2 \\implies x^2 = 2 \\implies x = \\sqrt{2}$ (since $x > -1$, $-\\sqrt{2}$ is rejected).\nSum of squares $= (\\sqrt{2})^2 = 2$.',
  },
  {
    ...base(72, 'Circles', 'Locus of Foot of Perpendicular from Origin to Chord Subtending Right Angle', 'Moderate', 'numerical'),
    prompt:
      'Consider the circle $C : x^2 + y^2 - 6x - 8y - 11 = 0$. Let a variable chord $AB$ of the circle $C$ subtend a right angle at the origin. If the locus of the foot of the perpendicular drawn from the origin on the chord $AB$ is the circle $x^2 + y^2 - \\alpha x - \\beta y - \\gamma = 0$, then $\\alpha + \\beta + 2\\gamma$ is equal to ___.',
    numericalAnswer: '18',
    explanation:
      'If $P(h, k)$ is the foot of perpendicular from origin to chord $AB$, the chord is $\\dfrac{hx + ky}{h^2 + k^2} = 1$.\nHomogenizing the circle equation with this line and setting the sum of coefficients of $x^2$ and $y^2$ to zero (since $OA \\perp OB$):\n$$2 - \\frac{6h + 8k}{h^2 + k^2} - \\frac{11}{h^2 + k^2} = 0 \\implies x^2 + y^2 - 3x - 4y - \\frac{11}{2} = 0$$\nComparing gives $\\alpha = 3,\\ \\beta = 4,\\ \\gamma = \\dfrac{11}{2}$, so $\\alpha + \\beta + 2\\gamma = 3 + 4 + 11 = 18$.',
  },
  {
    ...base(73, 'Relations and Functions', 'Polynomial Functional Equation from Logarithmic Infinite GP Identity', 'Moderate', 'numerical'),
    prompt:
      'Let $f$ be a polynomial function such that $\\log_2(f(x)) = \\left(\\log_2\\left(2 + \\dfrac{2}{3} + \\dfrac{2}{9} + \\dots\\infty\\right)\\right) \\cdot \\log_3\\left(1 + \\dfrac{f(x)}{f(1/x)}\\right),\\ x > 0$ and $f(6) = 37$. Then $\\displaystyle\\sum_{n=1}^{10} f(n)$ is equal to ___.',
    numericalAnswer: '395',
    explanation:
      'The infinite GP sums to $\\dfrac{2}{1 - 1/3} = 3$. Using change of base, $\\log_2(3)\\cdot\\log_3\\left(1 + \\dfrac{f(x)}{f(1/x)}\\right) = \\log_2\\left(1 + \\dfrac{f(x)}{f(1/x)}\\right)$.\nThus $f(x) = 1 + \\dfrac{f(x)}{f(1/x)} \\implies f(x)f(1/x) = f(x) + f(1/x)$, so $f(x) = 1 \\pm x^n$.\nSince $f(6) = 37 = 1 + 6^2$, we have $f(x) = x^2 + 1$.\n$$\\sum_{n=1}^{10} (n^2 + 1) = \\frac{10 \\times 11 \\times 21}{6} + 10 = 385 + 10 = 395$$',
  },
  {
    ...base(74, 'Integrals', 'Definite Trigonometric Integral Involving Cotangent Shifts by pi/3', 'Challenging', 'numerical'),
    prompt:
      'If $\\displaystyle\\int_{\\pi/6}^{\\pi/4} \\left(\\cot\\left(x - \\dfrac{\\pi}{3}\\right)\\cot\\left(x + \\dfrac{\\pi}{3}\\right) + 1\\right)dx = \\alpha\\log_e(\\sqrt{3} - 1)$, then $9\\alpha^2$ is equal to ___.',
    numericalAnswer: '12',
    explanation:
      'Using $\\cot A \\cot B + 1 = \\dfrac{\\cos(A - B)}{\\sin A \\sin B}$:\n$$\\cot\\left(x - \\frac{\\pi}{3}\\right)\\cot\\left(x + \\frac{\\pi}{3}\\right) + 1 = \\frac{\\cos(-2\\pi/3)}{\\sin^2 x - \\sin^2(\\pi/3)} = \\frac{2}{3 - 4\\sin^2 x} = \\frac{2\\sec^2 x}{3 - \\tan^2 x}$$\nSubstituting $t = \\tan x$ ($t \\in [1/\\sqrt{3}, 1]$):\n$$I = \\int_{1/\\sqrt{3}}^1 \\frac{2}{3 - t^2}\\,dt = \\frac{1}{\\sqrt{3}}\\left[\\ln\\left|\\frac{\\sqrt{3} + t}{\\sqrt{3} - t}\\right|\\right]_{1/\\sqrt{3}}^1 = \\frac{1}{\\sqrt{3}}\\ln\\left(\\frac{\\sqrt{3} + 1}{2(\\sqrt{3} - 1)}\\right) = -\\frac{2}{\\sqrt{3}}\\ln(\\sqrt{3} - 1)$$\nHence $\\alpha = -\\dfrac{2}{\\sqrt{3}}$ and $9\\alpha^2 = 9 \\times \\dfrac{4}{3} = 12$.',
  },
  {
    ...base(75, 'Three Dimensional Geometry', 'Common Perpendicular Line Through Origin and Integer Point on Third Line', 'Challenging', 'numerical'),
    prompt:
      'Let a line $L_1$ pass through the origin and be perpendicular to the lines $L_2 : \\vec{r} = (3 + t)\\hat{i} + (2t - 1)\\hat{j} + (2t + 4)\\hat{k}$ and $L_3 : \\vec{r} = (3 + 2s)\\hat{i} + (3 + 2s)\\hat{j} + (2 + s)\\hat{k},\\ t, s \\in \\mathbb{R}$. If $(a, b, c),\\ a \\in \\mathbb{Z}$, is the point on $L_3$ at a distance of $\\sqrt{17}$ from the point of intersection of $L_1$ and $L_2$, then $(a + b + c)^2$ is equal to ___.',
    numericalAnswer: '4',
    explanation:
      'Direction of $L_1$: $(1, 2, 2) \\times (2, 2, 1) = (-2, 3, -2)$, so $L_1$ is $\\lambda(-2, 3, -2)$.\nIntersection $P$ of $L_1$ and $L_2$: solving $-2\\lambda = 3 + t$, $3\\lambda = 2t - 1$, $-2\\lambda = 2t + 4$ gives $t = -1,\\ \\lambda = -1$, so $P = (2, -3, 2)$.\nFor $Q(3 + 2s, 3 + 2s, 2 + s)$ on $L_3$: $PQ^2 = (2s + 1)^2 + (2s + 6)^2 + s^2 = 17 \\implies 9s^2 + 28s + 20 = 0 \\implies (9s + 10)(s + 2) = 0$.\nFor $a \\in \\mathbb{Z}$, $s = -2 \\implies Q = (-1, -1, 0)$, so $(a + b + c)^2 = (-2)^2 = 4$.',
  },
];
