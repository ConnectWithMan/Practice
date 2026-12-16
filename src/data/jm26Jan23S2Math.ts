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
  subject: 'Mathematics',
  section: 'Mathematics',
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

export const JM26_23JAN_S2_MATH: Question[] = [
  {
    ...base(51, 'Logarithms and Equations', 'Logarithmic Equation with Variable Bases', 'Moderate'),
    prompt:
      'Find the sum of all real solutions of the equation\n$$\\log_{(x+3)}(6x^2 + 28x + 30) = 5 - 2\\log_{(6x+10)}(x^2 + 6x + 9).$$',
    options: ['$2$', '$1$', '$0$', '$4$'],
    correctIndex: 2,
    explanation:
      'Factor $6x^2 + 28x + 30 = (6x + 10)(x + 3)$ and $x^2 + 6x + 9 = (x + 3)^2$. Putting $a = \\log_{(x+3)}(6x + 10)$ gives $a + 1 = 5 - \\dfrac{4}{a} \\Rightarrow a^2 - 4a + 4 = 0 \\Rightarrow a = 2$. Thus $(x + 3)^2 = 6x + 10 \\Rightarrow x^2 = 1 \\Rightarrow x = 1$ or $x = -1$. Both satisfy base/argument domain conditions ($x + 3 > 0, \\ne 1$ and $6x + 10 > 0, \\ne 1$). Their sum is $1 + (-1) = 0$.',
  },
  {
    ...base(52, 'Complex Numbers', "De Moivre's Theorem", 'Easy'),
    prompt:
      'If $z = \\dfrac{\\sqrt{3}}{2} + \\dfrac{i}{2}$ ($i = \\sqrt{-1}$), then $(z^{201} - i)^8$ equals :',
    options: ['$1$', '$256$', '$-1$', '$0$'],
    correctIndex: 1,
    explanation:
      'Write $z = e^{i\\pi/6}$. Then $z^{201} = e^{i\\cdot 201\\pi/6} = e^{i\\cdot 67\\pi/2} = e^{i(32\\pi + 3\\pi/2)} = -i$. Hence $(z^{201} - i)^8 = (-2i)^8 = 2^8 i^8 = 256$.',
  },
  {
    ...base(53, 'Permutations and Combinations', 'Distribution of Identical Objects', 'Easy'),
    prompt:
      'In how many ways can $16$ identical oranges be distributed among $4$ children so that every child receives at least one orange?',
    options: ['$455$', '$429$', '$403$', '$384$'],
    correctIndex: 0,
    explanation:
      'By stars and bars for positive integer solutions of $x_1 + x_2 + x_3 + x_4 = 16$, the count is $\\binom{16 - 1}{4 - 1} = \\binom{15}{3} = \\dfrac{15 \\times 14 \\times 13}{6} = 455$.',
  },
  {
    ...base(54, 'Sequences and Series', 'Sum of First n Terms of an AP', 'Easy'),
    prompt:
      'Let $\\displaystyle\\sum_{k=1}^{n} a_k = \\alpha n^2 + \\beta n$. If $a_{10} = 59$ and $a_6 = 7a_1$, find $\\alpha + \\beta$.',
    options: ['$3$', '$12$', '$7$', '$5$'],
    correctIndex: 3,
    explanation:
      'From $S_n = \\alpha n^2 + \\beta n$, we get $a_n = S_n - S_{n-1} = \\alpha(2n - 1) + \\beta$. Thus $a_1 = \\alpha + \\beta$, $a_6 = 11\\alpha + \\beta$, and $a_{10} = 19\\alpha + \\beta = 59$. From $a_6 = 7a_1$: $11\\alpha + \\beta = 7\\alpha + 7\\beta \\Rightarrow 2\\alpha = 3\\beta$. Substituting into $19\\alpha + \\beta = 59$ yields $\\frac{59}{2}\\beta = 59 \\Rightarrow \\beta = 2, \\alpha = 3$, so $\\alpha + \\beta = 5$.',
  },
  {
    ...base(55, 'Trigonometric Functions', 'Compound Angle Identities', 'Moderate'),
    prompt:
      'Given $\\dfrac{\\pi}{2} < \\theta < \\pi$ and $\\cot\\theta = -\\dfrac{1}{2\\sqrt{2}}$, evaluate\n$$\\sin\\left(\\dfrac{15\\theta}{2}\\right)(\\cos 8\\theta + \\sin 8\\theta) + \\cos\\left(\\dfrac{15\\theta}{2}\\right)(\\cos 8\\theta - \\sin 8\\theta).$$',
    options: [
      '$-\\dfrac{\\sqrt{2}}{\\sqrt{3}}$',
      '$\\dfrac{\\sqrt{2} - 1}{\\sqrt{3}}$',
      '$\\dfrac{\\sqrt{2}}{\\sqrt{3}}$',
      '$\\dfrac{1 - \\sqrt{2}}{\\sqrt{3}}$',
    ],
    correctIndex: 3,
    explanation:
      'Regrouping gives $\\left(\\cos 8\\theta\\cos\\frac{15\\theta}{2} + \\sin 8\\theta\\sin\\frac{15\\theta}{2}\\right) + \\left(\\sin\\frac{15\\theta}{2}\\cos 8\\theta - \\cos\\frac{15\\theta}{2}\\sin 8\\theta\\right) = \\cos\\frac{\\theta}{2} - \\sin\\frac{\\theta}{2}$. Since $\\theta \\in (\\frac{\\pi}{2}, \\pi)$ and $\\cot\\theta = -\\frac{1}{2\\sqrt{2}}$, we have $\\sin\\theta = \\frac{2\\sqrt{2}}{3}$. Thus $(\\cos\\frac{\\theta}{2} - \\sin\\frac{\\theta}{2})^2 = 1 - \\sin\\theta = \\frac{3 - 2\\sqrt{2}}{3} = \\frac{(\\sqrt{2} - 1)^2}{3}$. Since $\\frac{\\theta}{2} \\in (\\frac{\\pi}{4}, \\frac{\\pi}{2})$, $\\sin\\frac{\\theta}{2} > \\cos\\frac{\\theta}{2}$, giving $\\dfrac{1 - \\sqrt{2}}{\\sqrt{3}}$.',
  },
  {
    ...base(56, 'Trigonometric Functions', 'Minimum Value of Trigonometric Expression', 'Easy'),
    prompt:
      'Find the least value of $\\cos^2\\theta - 6\\sin\\theta\\cos\\theta + 3\\sin^2\\theta + 2$.',
    options: ['$-1$', '$1$', '$4 - \\sqrt{10}$', '$4 + \\sqrt{10}$'],
    correctIndex: 2,
    explanation:
      'Rewrite as $1 + 2\\sin^2\\theta - 3\\sin 2\\theta + 2 = 3 + (1 - \\cos 2\\theta) - 3\\sin 2\\theta = 4 - (\\cos 2\\theta + 3\\sin 2\\theta)$. Since the maximum of $\\cos 2\\theta + 3\\sin 2\\theta$ is $\\sqrt{1^2 + 3^2} = \\sqrt{10}$, the minimum value is $4 - \\sqrt{10}$.',
  },
  {
    ...base(57, 'Straight Lines', 'Properties of a Rhombus', 'Moderate'),
    prompt:
      'Vertices $A(1, 2)$ and $C(-3, -6)$ are diagonally opposite in a rhombus whose sides $AD$ and $BC$ are parallel to $7x - y = 14$. If the other two vertices are $B(\\alpha, \\beta)$ and $D(\\gamma, \\delta)$, find $|\\alpha + \\beta + \\gamma + \\delta|$.',
    options: ['$6$', '$9$', '$3$', '$1$'],
    correctIndex: 0,
    explanation:
      'Diagonals of a rhombus bisect each other at $M = \\left(\\frac{1-3}{2}, \\frac{2-6}{2}\\right) = (-1, -2)$. Since $M$ is also the midpoint of $BD$, we immediately have $\\alpha + \\gamma = 2(-1) = -2$ and $\\beta + \\delta = 2(-2) = -4$. Hence $|\\alpha + \\beta + \\gamma + \\delta| = |-2 - 4| = 6$.',
  },
  {
    ...base(58, 'Conic Sections', 'Circle Through Intersections of Two Ellipses', 'Moderate'),
    prompt:
      'The four intersection points of the ellipses $x^2 + 2y^2 - 6x - 12y + 23 = 0$ and $4x^2 + 2y^2 - 20x - 12y + 35 = 0$ lie on a circle of centre $(a, b)$ and radius $r$. Find $ab + 18r^2$.',
    options: ['$52$', '$53$', '$51$', '$55$'],
    correctIndex: 3,
    explanation:
      'Forming $S_1 + \\lambda S_2 = 0$, the coefficients of $x^2$ and $y^2$ become equal when $1 + 4\\lambda = 2 + 2\\lambda \\Rightarrow \\lambda = \\frac{1}{2}$. Substituting $\\lambda = \\frac{1}{2}$ gives $3x^2 + 3y^2 - 16x - 18y + \\frac{81}{2} = 0 \\Rightarrow x^2 + y^2 - \\frac{16}{3}x - 6y + \\frac{27}{2} = 0$. Thus $(a, b) = \\left(\\frac{8}{3}, 3\\right)$ and $r^2 = \\frac{64}{9} + 9 - \\frac{27}{2} = \\frac{47}{18}$. Therefore $ab + 18r^2 = 8 + 47 = 55$.',
  },
  {
    ...base(59, 'Conic Sections', 'Equilateral Triangle Inscribed in Parabola', 'Moderate'),
    prompt:
      'An equilateral triangle $OAB$ is inscribed in the parabola $y^2 = 4x$ with vertex $O$ at the origin. Find the minimum distance from the origin to the circle having $AB$ as diameter.',
    options: [
      '$2(8 - 3\\sqrt{3})$',
      '$2(3 + \\sqrt{3})$',
      '$4(6 + \\sqrt{3})$',
      '$4(3 - \\sqrt{3})$',
    ],
    correctIndex: 3,
    explanation:
      'By symmetry, $A = (t^2, 2t)$ and $B = (t^2, -2t)$ with $t > 0$. Since $\\triangle OAB$ is equilateral, $\\tan 30^\\circ = \\dfrac{2t}{t^2} = \\dfrac{2}{t} \\Rightarrow t = 2\\sqrt{3}$, so $A = (12, 4\\sqrt{3})$ and $B = (12, -4\\sqrt{3})$. The circle on diameter $AB$ has centre $(12, 0)$ and radius $4\\sqrt{3}$, so its minimum distance from the origin is $12 - 4\\sqrt{3} = 4(3 - \\sqrt{3})$.',
  },
  {
    ...base(60, 'Conic Sections', 'Equilateral Triangle in a Hyperbola', 'Moderate'),
    prompt:
      'A chord $PQ$ perpendicular to the $x$-axis of the hyperbola $\\dfrac{x^2}{4} - \\dfrac{y^2}{b^2} = 1$ (eccentricity $\\sqrt{3}$) forms an equilateral triangle $OPQ$ with the centre $O$. Find the area of $\\triangle OPQ$.',
    options: ['$2\\sqrt{3}$', '$\\dfrac{11}{5}$', '$\\dfrac{9}{5}$', '$\\dfrac{8\\sqrt{3}}{5}$'],
    correctIndex: 3,
    explanation:
      'From $e^2 = 1 + \\frac{b^2}{4} = 3$, we get $b^2 = 8$. Letting $P = (x_0, y_0)$ and $Q = (x_0, -y_0)$, $\\triangle OPQ$ equilateral gives $x_0 = \\sqrt{3}y_0$. Substituting into $\\frac{x_0^2}{4} - \\frac{y_0^2}{8} = 1$ yields $\\frac{3y_0^2}{4} - \\frac{y_0^2}{8} = \\frac{5y_0^2}{8} = 1 \\Rightarrow y_0^2 = \\frac{8}{5}$. Area $= x_0 y_0 = \\sqrt{3}y_0^2 = \\dfrac{8\\sqrt{3}}{5}$.',
  },
  {
    ...base(61, 'Statistics', 'Grouped Frequency Distribution Mean and Variance', 'Moderate'),
    prompt:
      'If the mean and variance of the grouped data given below are $\\mu$ and $19$ respectively, find the value of $\\lambda + \\mu$.',
    dataTable: {
      headers: ['Class', '4–8', '8–12', '12–16', '16–20'],
      rows: [['Frequency', '$3$', '$\\lambda$', '$4$', '$7$']],
    },
    options: ['$21$', '$19$', '$20$', '$18$'],
    correctIndex: 1,
    explanation:
      'Class midpoints are $6, 10, 14, 18$. Let $N = 14 + \\lambda$. Shifting origin to $10$ with $d_i = x_i - 10 \\in \\{-4, 0, 4, 8\\}$: $\\sum f_i d_i = -12 + 0 + 16 + 56 = 60$, so $\\mu = 10 + \\dfrac{60}{N}$. Also $\\sum f_i d_i^2 = 3(16) + 0 + 4(16) + 7(64) = 560$. Variance $19 = \\dfrac{560}{N} - \\dfrac{3600}{N^2} \\Rightarrow 19N^2 - 560N + 3600 = 0 \\Rightarrow (N - 20)(19N - 180) = 0$. Since $\\lambda$ is an integer, $N = 20 \\Rightarrow \\lambda = 6$ and $\\mu = 10 + 3 = 13$. Thus $\\lambda + \\mu = 19$.',
  },
  {
    ...base(62, 'Sets, Relations and Functions', 'Equivalence Relations and Cardinality', 'Easy'),
    prompt:
      'On $A = \\{0, 1, 2, \\dots, 9\\}$, define relation $R$ by $(x, y) \\in R \\iff |x - y|$ is a multiple of $3$.\n\n**Statement I:** $n(R) = 36$.\n**Statement II:** $R$ is an equivalence relation.\n\nChoose the correct option:',
    options: [
      'Statement I is incorrect but Statement II is correct',
      'Statement I is correct but Statement II is incorrect',
      'Both Statement I and Statement II are incorrect',
      'Both Statement I and Statement II are correct',
    ],
    correctIndex: 0,
    explanation:
      'Congruence modulo $3$ is reflexive, symmetric, and transitive, so $R$ is an equivalence relation (Statement II is correct). The equivalence classes partition $A$ into $\\{0,3,6,9\\}$ (size $4$), $\\{1,4,7\\}$ (size $3$), and $\\{2,5,8\\}$ (size $3$). Thus $n(R) = 4^2 + 3^2 + 3^2 = 16 + 9 + 9 = 34 \\ne 36$ (Statement I is incorrect).',
  },
  {
    ...base(63, 'Matrices and Determinants', 'Consistency of System of Linear Equations', 'Easy'),
    prompt:
      'The system of linear equations\n$$x + y + z = 6$$\n$$2x + 5y + az = 36$$\n$$x + 2y + 3z = b$$\nhas :',
    options: [
      'unique solution for $a = 8$ and $b = 16$',
      'infinitely many solutions for $a = 8$ and $b = 16$',
      'unique solution for $a = 8$ and $b = 14$',
      'infinitely many solutions for $a = 8$ and $b = 14$',
    ],
    correctIndex: 3,
    explanation:
      'Coefficient determinant $\\Delta = 1(15 - 2a) - 1(6 - a) + 1(4 - 5) = 8 - a$. For $a = 8$, $\\Delta = 0$. Eliminating $x$ gives $(R_2 - 2R_1): 3y + 6z = 24 \\Rightarrow y + 2z = 8$, while $(R_3 - R_1): y + 2z = b - 6$. For consistency (infinitely many solutions), $b - 6 = 8 \\Rightarrow b = 14$.',
  },
  {
    ...base(64, 'Sets, Relations and Functions', 'Number of Onto Functions', 'Moderate'),
    prompt:
      'Consider sets $A = \\{x \\in \\mathbb{Z} : |(|x - 3| - 3)| \\leqslant 1\\}$ and $B = \\left\\{x \\in \\mathbb{R} - \\{1, 2\\} : \\dfrac{(x - 2)(x - 4)}{x - 1}\\log_e(|x - 2|) = 0\\right\\}$. Find the number of onto functions $f : A \\to B$.',
    options: ['$32$', '$79$', '$62$', '$81$'],
    correctIndex: 2,
    explanation:
      'In $A$, $2 \\le |x - 3| \\le 4 \\Rightarrow x - 3 \\in \\{-4, -3, -2, 2, 3, 4\\} \\Rightarrow A = \\{-1, 0, 1, 5, 6, 7\\}$, so $|A| = 6$. In $B$ (with $x \\ne 1, 2$), either $x = 4$ or $|x - 2| = 1 \\Rightarrow x = 3$ (since $x \\ne 1$), so $B = \\{3, 4\\}$ and $|B| = 2$. The number of onto functions from a $6$-element set to a $2$-element set is $2^6 - 2 = 62$.',
  },
  {
    ...base(65, 'Continuity and Differentiability', 'Continuity at Origin', 'Easy'),
    prompt:
      'If $f(x) = \\begin{cases} \\dfrac{a|x| + x^2 - 2(\\sin|x|)(\\cos|x|)}{x} & ,\\; x \\ne 0 \\\\[6pt] b & ,\\; x = 0 \\end{cases}$ is continuous at $x = 0$, find $a + b$.',
    options: ['$4$', '$1$', '$2$', '$0$'],
    correctIndex: 2,
    explanation:
      'Using $2\\sin|x|\\cos|x| = \\sin(2|x|)$: for $x > 0$, $\\lim_{x\\to 0^+}\\left(a + x - \\frac{\\sin 2x}{x}\\right) = a - 2$; for $x < 0$, $\\lim_{x\\to 0^-}\\left(-a + x + \\frac{\\sin 2x}{x}\\right) = -a + 2$. Equating limits for continuity gives $a - 2 = 2 - a \\Rightarrow a = 2$ and $b = a - 2 = 0$. Hence $a + b = 2$.',
  },
  {
    ...base(66, 'Indefinite Integrals', 'Algebraic Substitution Integral', 'Challenging'),
    prompt:
      'Let $I(x) = \\displaystyle\\int \\dfrac{3\\,dx}{(4x + 6)\\sqrt{4x^2 + 8x + 3}}$ and $I(0) = \\dfrac{\\sqrt{3}}{4} + 20$. If $I\\left(\\dfrac{1}{2}\\right) = \\dfrac{a\\sqrt{2}}{b} + c$ with $a, b, c \\in \\mathbb{N}$ and $\\gcd(a, b) = 1$, find $a + b + c$.',
    options: ['$30$', '$31$', '$29$', '$28$'],
    correctIndex: 1,
    explanation:
      'Note $4x + 6 = 2(2x + 3)$ and $4x^2 + 8x + 3 = (2x + 3)(2x + 1)$. Putting $u = 2x + 3$ ($dx = du/2$): $I = \\frac{3}{4}\\int \\frac{du}{u^{3/2}\\sqrt{u - 2}}$. With $u = 2\\sec^2\\phi$, $I = \\frac{3}{4}\\sin\\phi + C = \\frac{3}{4}\\sqrt{\\dfrac{u - 2}{u}} + C = \\frac{3}{4}\\sqrt{\\dfrac{2x + 1}{2x + 3}} + C$. From $I(0) = \\frac{3}{4\\sqrt{3}} + C = \\frac{\\sqrt{3}}{4} + 20$, we get $C = 20$. At $x = \\frac{1}{2}$, $I\\left(\\frac{1}{2}\\right) = \\frac{3}{4}\\sqrt{\\frac{2}{4}} + 20 = \\dfrac{3\\sqrt{2}}{8} + 20$. Thus $a + b + c = 3 + 8 + 20 = 31$.',
  },
  {
    ...base(67, 'Application of Integrals', 'Area Common to Two Equal Circles', 'Easy'),
    prompt:
      'Find the area of the region enclosed between the circles $x^2 + y^2 = 4$ and $x^2 + (y - 2)^2 = 4$.',
    options: [
      '$\\dfrac{4}{3}(2\\pi - 3\\sqrt{3})$',
      '$\\dfrac{2}{3}(2\\pi - 3\\sqrt{3})$',
      '$\\dfrac{2}{3}(4\\pi - 3\\sqrt{3})$',
      '$\\dfrac{4}{3}(2\\pi - \\sqrt{3})$',
    ],
    correctIndex: 2,
    explanation:
      'Both circles have radius $r = 2$ and their centres $(0, 0)$ and $(0, 2)$ are separated by $d = r = 2$. Each circle\'s common chord subtends $\\theta = \\frac{2\\pi}{3}$ at its centre. Area of one circular segment $= \\frac{1}{2}r^2(\\theta - \\sin\\theta) = 2\\left(\\frac{2\\pi}{3} - \\frac{\\sqrt{3}}{2}\\right) = \\frac{4\\pi}{3} - \\sqrt{3}$. Doubling for both symmetric halves gives $\\dfrac{8\\pi}{3} - 2\\sqrt{3} = \\dfrac{2}{3}(4\\pi - 3\\sqrt{3})$.',
  },
  {
    ...base(68, 'Vector Algebra', 'Vector Triple and Cross Product Identities', 'Moderate'),
    prompt:
      'Let $\\vec{a}, \\vec{b}, \\vec{c}$ satisfy $\\vec{a} \\times \\vec{b} = 2(\\vec{a} \\times \\vec{c})$ with $|\\vec{a}| = 1$, $|\\vec{b}| = 4$, $|\\vec{c}| = 2$, and angle $60^\\circ$ between $\\vec{b}$ and $\\vec{c}$. Find $|\\vec{a} \\cdot \\vec{c}|$.',
    options: ['$1$', '$2$', '$0$', '$4$'],
    correctIndex: 0,
    explanation:
      'From $\\vec{a}\\times(\\vec{b} - 2\\vec{c}) = \\vec{0}$, we write $\\vec{b} - 2\\vec{c} = k\\vec{a}$ for some scalar $k$. Taking squared norms using $|\\vec{b}| = 4, |\\vec{c}| = 2, \\vec{b}\\cdot\\vec{c} = 4\\cdot 2\\cdot\\cos 60^\\circ = 4$: $k^2|\\vec{a}|^2 = |\\vec{b}|^2 + 4|\\vec{c}|^2 - 4(\\vec{b}\\cdot\\vec{c}) = 16 + 16 - 16 = 16 \\Rightarrow k = \\pm 4$. Now dotting $\\vec{b} - 2\\vec{c} = k\\vec{a}$ with $\\vec{c}$: $4 - 2(4) = k(\\vec{a}\\cdot\\vec{c}) \\Rightarrow \\vec{a}\\cdot\\vec{c} = -\\dfrac{4}{k} = \\mp 1$, so $|\\vec{a}\\cdot\\vec{c}| = 1$.',
  },
  {
    ...base(69, 'Vector Algebra', 'Projection of a Vector', 'Easy'),
    prompt:
      'Let $\\vec{a} = \\hat{i} - 2\\hat{j} + 3\\hat{k}$, $\\vec{b} = 2\\hat{i} + \\hat{j} - \\hat{k}$, $\\vec{c} = \\lambda\\hat{i} + \\hat{j} + \\hat{k}$, and $\\vec{v} = \\vec{a} \\times \\vec{b}$. If $\\vec{v} \\cdot \\vec{c} = 11$ and $p$ is the length of projection of $\\vec{b}$ on $\\vec{c}$, find $9p^2$.',
    options: ['$12$', '$6$', '$4$', '$9$'],
    correctIndex: 0,
    explanation:
      '$\\vec{v} = \\vec{a}\\times\\vec{b} = (-1, 7, 5)$. From $\\vec{v}\\cdot\\vec{c} = -\\lambda + 7 + 5 = 11$, we get $\\lambda = 1$, so $\\vec{c} = (1, 1, 1)$ with $|\\vec{c}| = \\sqrt{3}$. Projection length $p = \\dfrac{|\\vec{b}\\cdot\\vec{c}|}{|\\vec{c}|} = \\dfrac{|2 + 1 - 1|}{\\sqrt{3}} = \\dfrac{2}{\\sqrt{3}}$. Thus $9p^2 = 9 \\times \\dfrac{4}{3} = 12$.',
  },
  {
    ...base(70, 'Probability', 'Law of Total Probability', 'Easy'),
    prompt:
      'Bag A holds $9$ white and $8$ black balls; Bag B holds $6$ white and $4$ black balls. One ball is drawn randomly from Bag B and placed in Bag A, after which a ball is drawn randomly from Bag A. If the probability that this ball is white is $\\dfrac{p}{q}$ with $\\gcd(p, q) = 1$, find $p + q$.',
    options: ['$23$', '$24$', '$21$', '$22$'],
    correctIndex: 0,
    explanation:
      'By total probability: $P(W) = \\dfrac{6}{10}\\cdot\\dfrac{10}{18} + \\dfrac{4}{10}\\cdot\\dfrac{9}{18} = \\dfrac{60 + 36}{180} = \\dfrac{96}{180} = \\dfrac{8}{15}$. Since $\\gcd(8, 15) = 1$, $p + q = 8 + 15 = 23$.',
  },
  {
    ...base(71, 'Permutations and Combinations', 'Counting Strictly Decreasing and Digit-Product Numbers', 'Moderate', 'numerical'),
    prompt:
      'Let $S$ be the set of $4$-digit numbers $abcd$ satisfying $a > b > c > d$, and $P$ be the set of $5$-digit numbers whose digits have product $20$. Find $n(S) + n(P)$.',
    numericalAnswer: '260',
    explanation:
      'Any $4$ distinct digits chosen from $\\{0, 1, \\dots, 9\\}$ form a unique strictly decreasing $4$-digit number (automatically $a \\ge 3 \\ne 0$), so $n(S) = \\binom{10}{4} = 210$. For $P$, $20 = 2^2 \\cdot 5$ gives two digit multisets of size $5$: $\\{5, 4, 1, 1, 1\\}$ ($\\frac{5!}{3!} = 20$ numbers) and $\\{5, 2, 2, 1, 1\\}$ ($\\frac{5!}{2!2!} = 30$ numbers), so $n(P) = 50$. Total $= 210 + 50 = 260$.',
  },
  {
    ...base(72, 'Matrices and Determinants', 'Skew-Symmetric Matrix and Cayley Transform', 'Moderate', 'numerical'),
    prompt:
      'Let $A = \\begin{bmatrix} 0 & 2 & -3 \\\\ -2 & 0 & 1 \\\\ 3 & -1 & 0 \\end{bmatrix}$ and $B$ be a matrix satisfying $B(I - A) = I + A$. Find the sum of the diagonal elements of $B^T B$.',
    numericalAnswer: '3',
    explanation:
      'Since $A^T = -A$ is skew-symmetric, $B = (I + A)(I - A)^{-1}$ is an orthogonal matrix (Cayley transform): $B^T = ((I - A)^T)^{-1}(I + A)^T = (I + A)^{-1}(I - A)$. Because $(I + A)$ and $(I - A)$ commute, $B^T B = (I + A)^{-1}(I - A)(I + A)(I - A)^{-1} = I_3$. Hence $\\mathrm{tr}(B^T B) = \\mathrm{tr}(I_3) = 3$.',
  },
  {
    ...base(73, 'Definite Integrals', 'Integral Equation Solution Count', 'Moderate', 'numerical'),
    prompt:
      'Find the number of elements in the set $S = \\left\\{x : x \\in [0, 100] \\text{ and } \\displaystyle\\int_0^x t^2\\sin(x - t)\\,dt = x^2\\right\\}$.',
    numericalAnswer: '16',
    explanation:
      'Integrating by parts twice (or substituting $u = x - t$), $\\int_0^x t^2\\sin(x - t)\\,dt = x^2 - 2 + 2\\cos x$. Setting this equal to $x^2$ gives $2\\cos x - 2 = 0 \\Rightarrow \\cos x = 1 \\Rightarrow x = 2n\\pi$ ($n \\in \\mathbb{Z}$). In $[0, 100]$, $0 \\le 2n\\pi \\le 100 \\Rightarrow 0 \\le n \\le \\lfloor 50/\\pi \\rfloor = 15$, yielding $16$ values ($n = 0, 1, \\dots, 15$).',
  },
  {
    ...base(74, 'Differential Equations', 'Linear Differential Equation and Local Maximum', 'Moderate', 'numerical'),
    prompt:
      'If the solution curve $y = f(x)$ of $(x^2 - 4)y\' - 2xy + 2x(4 - x^2)^2 = 0$ ($x > 2$) passes through $(3, 15)$, find the local maximum value of $f$.',
    numericalAnswer: '16',
    explanation:
      'Dividing by $(x^2 - 4)^2$ gives $\\dfrac{d}{dx}\\left(\\dfrac{y}{x^2 - 4}\\right) = -2x \\Rightarrow \\dfrac{y}{x^2 - 4} = C - x^2$. Passing through $(3, 15)$: $\\frac{15}{5} = C - 9 \\Rightarrow C = 12$. Thus $f(x) = (x^2 - 4)(12 - x^2)$. Setting $u = x^2 > 4$, $f = (u - 4)(12 - u)$ achieves its maximum at $u = \\frac{4 + 12}{2} = 8$ ($x = 2\\sqrt{2} > 2$), where $f_{\\max} = (8 - 4)(12 - 8) = 16$.',
  },
  {
    ...base(75, 'Three Dimensional Geometry', 'Image of a Point in Two Lines', 'Challenging', 'numerical'),
    prompt:
      'If the reflection of $P(a, 2, a)$ in the line $\\dfrac{x}{2} = \\dfrac{y + a}{1} = \\dfrac{z}{1}$ is $Q$, and the reflection of $Q$ in the line $\\dfrac{x - 2b}{2} = \\dfrac{y - a}{1} = \\dfrac{z + 2b}{-5}$ is $P$, find $a + b$.',
    numericalAnswer: '3',
    explanation:
      'For $Q$ to reflect back to $P$ across the second line, the midpoint $M$ of $PQ$ must lie on BOTH lines (so the two lines intersect at $M$), and $\\overrightarrow{PM}$ must be perpendicular to both lines! Equating parametric points $(2\\lambda, \\lambda - a, \\lambda) = (2\\mu + 2b, \\mu + a, -5\\mu - 2b)$: from $y$-coordinates $\\lambda - \\mu = 2a$; from $x$: $2(\\lambda - \\mu) = 2b \\Rightarrow b = 2a$; from $z$: $\\lambda + 5\\mu = -2b = -4a$, solving with $\\lambda - \\mu = 2a$ gives $\\mu = -a, \\lambda = a$. Thus $M = (2a, 0, a)$, so $\\overrightarrow{PM} = (a, -2, 0)$. Orthogonality to $(2, 1, 1)$ gives $2a - 2 = 0 \\Rightarrow a = 1$, hence $b = 2$ and $a + b = 3$.',
    explanationImageUrl: `${IMG}/q75-sol.png`,
  },
];
