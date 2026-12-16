import type { Question } from '../types/exam';
import { JEE_2026_04APR_S1_TEST_ID } from './jm26Apr04S1Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-04a1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_04APR_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (04 Apr Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_04APR_S1_MATH: Question[] = [
  {
    ...base(51, 'Quadratic Equations', 'Solution Set of a Triangle-Equality Modulus Equation', 'Easy'),
    prompt:
      'If the set of all solutions of $|x^2 + x - 9| = |x| + |x^2 - 9|$ is $[\\alpha, \\beta] \\cup [\\gamma, \\infty)$, then $(\\alpha^2 + \\beta^2 + \\gamma^2)$ is equal to:',
    options: ['$9$', '$18$', '$36$', '$72$'],
    correctIndex: 1,
    explanation:
      'Since $|A + B| = |A| + |B| \\iff AB \\ge 0$, taking $A = x$ and $B = x^2 - 9$ gives:\n$$x(x^2 - 9) \\ge 0 \\implies x(x - 3)(x + 3) \\ge 0$$\n\nHence $x \\in [-3, 0] \\cup [3, \\infty)$, so $\\alpha = -3$, $\\beta = 0$, $\\gamma = 3$, and $\\alpha^2 + \\beta^2 + \\gamma^2 = 9 + 0 + 9 = 18$.',
  },
  {
    ...base(52, 'Complex Numbers', 'Modulus Squared of a Complex Number from Perpendicular Bisector and Argument', 'Easy'),
    prompt:
      'Let $z$ be a complex number such that $|z + 2| = |z - 2|$ and $\\arg\\left(\\dfrac{z + 3}{z - i}\\right) = \\dfrac{\\pi}{4}$. Then $|z|^2$ is equal to:',
    options: ['$9$', '$4$', '$5$', '$1$'],
    correctIndex: 0,
    explanation:
      '$|z + 2| = |z - 2|$ implies $z$ lies on the imaginary axis, so $z = iy$ ($y \\in \\mathbb{R}$).\n$$\\frac{iy + 3}{i(y - 1)} = \\frac{y - 3i}{y - 1} = \\frac{y}{y - 1} + i\\left(\\frac{-3}{y - 1}\\right)$$\n\nFor argument $\\dfrac{\\pi}{4}$, real and imaginary parts must be equal and positive:\n$$\\frac{y}{y - 1} = \\frac{-3}{y - 1} > 0 \\implies y = -3$$\n\nChecking: $\\dfrac{-3}{-4} = \\dfrac{3}{4} > 0$. Thus $z = -3i$ and $|z|^2 = 9$.',
  },
  {
    ...base(53, 'Permutations and Combinations', 'Arranging Boys and Girls in a Queue Such That All Girls Are Not Together', 'Easy'),
    prompt:
      'The number of ways of forming a queue of $4$ boys and $3$ girls such that all the girls are not together, is:',
    options: ['$5040$', '$3050$', '$3410$', '$4320$'],
    correctIndex: 3,
    explanation:
      '- Total arrangements of $7$ children $= 7! = 5040$.\n- Arrangements where all $3$ girls stay together (treating them as $1$ block with $4$ boys) $= 5! \\times 3! = 120 \\times 6 = 720$.\n\nRequired number of ways $= 5040 - 720 = 4320$.',
  },
  {
    ...base(54, 'Sequences and Series', 'Common Difference of a 30-Term Arithmetic Progression Whose Sum Equals the Cube of Its Last Term', 'Easy'),
    prompt:
      'The first term of an A.P. of $30$ non-negative terms is $\\dfrac{10}{3}$. If the sum of this A.P. is the cube of its last term, then its common difference is:',
    options: ['$\\dfrac{5}{87}$', '$\\dfrac{25}{83}$', '$\\dfrac{15}{29}$', '$\\dfrac{5}{29}$'],
    correctIndex: 0,
    explanation:
      'Let the last term be $l$. Then $S_{30} = \\dfrac{30}{2}\\left(\\dfrac{10}{3} + l\\right) = 50 + 15l = l^3$, so:\n$$l^3 - 15l - 50 = (l - 5)(l^2 + 5l + 10) = 0$$\n\nSince $l^2 + 5l + 10 > 0$, we get $l = 5$. From $l = a + 29d$:\n$$\\frac{10}{3} + 29d = 5 \\implies 29d = \\frac{5}{3} \\implies d = \\frac{5}{87}$$',
  },
  {
    ...base(55, 'Binomial Theorem', 'Coefficient of x^3 in a Sum of Binomial Expansions', 'Moderate'),
    prompt:
      'Let the smallest value of $k \\in \\mathbb{N}$, for which the coefficient of $x^3$ in\n$$(1 + x)^3 + (1 + x)^4 + (1 + x)^5 + \\dots + (1 + x)^{99} + (1 + kx)^{100},\\; x \\ne 0,$$\nis $\\left(43n + \\dfrac{101}{4}\\right)\\left({}^{100}C_3\\right)$ for some $n \\in \\mathbb{N}$, be $p$. Then the value of $p + n$ is:',
    options: ['$10$', '$11$', '$12$', '$13$'],
    correctIndex: 1,
    explanation:
      'Using the hockey-stick identity $\\sum_{r=3}^{99} {}^{r}C_3 = {}^{100}C_4$, the coefficient of $x^3$ is:\n$${}^{100}C_4 + k^3\\,{}^{100}C_3 = \\left(43n + \\frac{101}{4}\\right){}^{100}C_3$$\n\nDividing by ${}^{100}C_3$ and using $\\dfrac{{}^{100}C_4}{{}^{100}C_3} = \\dfrac{97}{4}$:\n$$\\frac{97}{4} + k^3 = 43n + \\frac{101}{4} \\implies k^3 - 1 = 43n$$\n\nTesting $k \\ge 4$: for $k = 6$, $6^3 - 1 = 215 = 43 \\times 5$. Thus $p = 6$, $n = 5$, and $p + n = 11$.',
  },
  {
    ...base(56, 'Straight Lines', 'Circumcenter of a Triangle from Vertex, Midpoint, and Centroid', 'Moderate'),
    prompt:
      'Let the vertex $A$ of a triangle $ABC$ be $(1, 2)$, and the mid-point of the side $AB$ be $(5, -1)$. If the centroid of this triangle is $(3, 4)$ and its circumcenter is $(\\alpha, \\beta)$, then $21(\\alpha + \\beta)$ is equal to:',
    options: ['$309$', '$403$', '$497$', '$524$'],
    correctIndex: 2,
    explanation:
      'From the midpoint of $AB$, $B = (2(5) - 1,\\; 2(-1) - 2) = (9, -4)$. From centroid $(3, 4)$, $C = (9 - 1 - 9,\\; 12 - 2 + 4) = (-1, 14)$.\n- Perpendicular bisector of $AB$ (slope $-3/4$, midpoint $(5, -1)$): $4x - 3y = 23$.\n- Perpendicular bisector of $AC$ (slope $-6$, midpoint $(0, 8)$): $x - 6y = -48$.\n\nSolving gives $\\alpha = \\dfrac{94}{7}$ and $\\beta = \\dfrac{215}{21}$, so:\n$$21(\\alpha + \\beta) = 3(94) + 215 = 282 + 215 = 497$$',
  },
  {
    ...base(57, 'Straight Lines', 'Ratio of Segments Divided by the Obtuse Angle Bisector of Two Lines', 'Moderate'),
    prompt:
      'Let the line $L_1 : x + 3 = 0$ intersect the lines $L_2 : x - y = 0$ and $L_3 : 3x + y = 0$ at the points $A$ and $B$, respectively. Let the bisector of the obtuse angle between the lines $L_2$ and $L_3$ intersect the line $L_1$ at the point $C$. Then $BC^2 : AC^2$ is equal to:',
    options: ['$5 : 1$', '$1 : 5$', '$2 : 3$', '$3 : 2$'],
    correctIndex: 0,
    explanation:
      '$L_1: x = -3$ meets $L_2$ at $A(-3, -3)$ and $L_3$ at $B(-3, 9)$, while $L_2$ and $L_3$ meet at $O(0, 0)$.\n\nSince $\\overrightarrow{OA} \\cdot \\overrightarrow{OB} = (-3)(-3) + (-3)(9) = -18 < 0$, $\\angle AOB$ is obtuse. Thus $OC$ is the internal angle bisector of $\\triangle AOB$.\n\nBy the internal angle bisector theorem:\n$$\\frac{AC}{BC} = \\frac{OA}{OB} = \\frac{3\\sqrt{2}}{3\\sqrt{10}} = \\frac{1}{\\sqrt{5}} \\implies \\frac{BC^2}{AC^2} = 5 : 1$$',
  },
  {
    ...base(58, 'Circles', 'Midpoint of Other Endpoints of Chords Bisected by the y-Axis', 'Easy'),
    prompt:
      'Suppose that two chords, drawn from the point $(1, 2)$ on the circle $x^2 + y^2 + x - 3y = 0$ are bisected by the $y$-axis. If the other ends of these chords are $R$ and $S$, and the mid point of the line segment $RS$ is $(\\alpha, \\beta)$, then $6(\\alpha + \\beta)$ is equal to:',
    options: ['$1$', '$3$', '$4$', '$6$'],
    correctIndex: 1,
    explanation:
      'If the chord from $(1, 2)$ to $(x_1, y_1)$ is bisected by the $y$-axis, then $\\dfrac{x_1 + 1}{2} = 0 \\implies x_1 = -1$.\n\nSubstituting $x_1 = -1$ into the circle $x^2 + y^2 + x - 3y = 0$:\n$$1 + y_1^2 - 1 - 3y_1 = 0 \\implies y_1(y_1 - 3) = 0 \\implies y_1 = 0,\\; 3$$\n\nSo $R(-1, 0)$ and $S(-1, 3)$, giving midpoint $(\\alpha, \\beta) = \\left(-1, \\dfrac{3}{2}\\right)$ and $6(\\alpha + \\beta) = 6\\left(\\dfrac{1}{2}\\right) = 3$.',
  },
  {
    ...base(59, 'Statistics', 'Finding Unknown Data Points from Mean, Median, and Mean Deviation About Median', 'Moderate'),
    prompt:
      'Suppose that the mean and median of the non-negative numbers $21, 8, 17, a, 51, 103, b, 13, 67,\\; (a > b)$, are $40$ and $21$, respectively. If the mean deviation about the median is $26$, then $2a$ is equal to:',
    options: ['$109$', '$117$', '$161$', '$131$'],
    correctIndex: 3,
    explanation:
      'Sum of the $9$ observations $= 9 \\times 40 = 360$. Sum of the $7$ known values $= 280$, so $a + b = 80$.\n\nSorted known values: $8, 13, 17, 21, 51, 67, 103$. For $21$ to be the median ($5^{\\text{th}}$ value) with $a > b$, we need $b \\le 21 \\le a$.\n\nSum of absolute deviations from $21$ is $9 \\times 26 = 234$, and for the $7$ known values it is $13 + 8 + 4 + 0 + 30 + 46 + 82 = 183$. Thus:\n$$|a - 21| + |b - 21| = (a - 21) + (21 - b) = a - b = 234 - 183 = 51$$\n\nAdding $a + b = 80$ and $a - b = 51$ yields $2a = 131$.',
  },
  {
    ...base(60, 'Matrices and Determinants', 'Sum of Elements of Nested Adjugate Matrix Expression', 'Moderate'),
    prompt:
      'Let $A = \\begin{bmatrix} 1 & 1 & 2 \\\\ -2 & 0 & 1 \\\\ 1 & 3 & 5 \\end{bmatrix}$. Then the sum of all elements of the matrix $\\operatorname{adj}(\\operatorname{adj}(2(\\operatorname{adj} A)^{-1}))$ is equal to:',
    options: ['$3$', '$4$', '$-4$', '$-3$'],
    correctIndex: 3,
    explanation:
      'First compute $|A| = 1(0 - 3) - 1(-10 - 1) + 2(-6 - 0) = -3 + 11 - 12 = -4$.\n\nSince $(\\operatorname{adj} A)^{-1} = \\dfrac{A}{|A|} = -\\dfrac{1}{4}A$, let $B = 2(\\operatorname{adj} A)^{-1} = -\\dfrac{1}{2}A$.\n\nFor a $3 \\times 3$ matrix, $\\operatorname{adj}(\\operatorname{adj} B) = |B|^{3-2} B = |B|B$, where $|B| = \\left(-\\dfrac{1}{2}\\right)^3 |A| = -\\dfrac{1}{8}(-4) = \\dfrac{1}{2}$.\n\nThus $\\operatorname{adj}(\\operatorname{adj} B) = \\dfrac{1}{2}\\left(-\\dfrac{1}{2}A\\right) = -\\dfrac{1}{4}A$. Sum of elements of $A$ is $1 + 1 + 2 - 2 + 0 + 1 + 1 + 3 + 5 = 12$, so the required sum is $-\\dfrac{1}{4}(12) = -3$.',
  },
  {
    ...base(61, 'Matrices and Determinants', 'Counting 2x2 Matrices Satisfying a Cayley-Hamilton Quadratic Equation', 'Moderate'),
    prompt:
      'Let $S = \\left\\{A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} : a, b, c, d \\in \\{0, 1, 2, 3, 4\\} \\text{ and } A^2 - 4A + 3I = 0\\right\\}$ be a set of $2 \\times 2$ matrices. Then the number of matrices in $S$, for which the sum of the diagonal elements is equal to $4$, is:',
    options: ['$20$', '$17$', '$21$', '$19$'],
    correctIndex: 3,
    explanation:
      'By Cayley-Hamilton, $A^2 - (a + d)A + (ad - bc)I = 0$. Given $a + d = 4$ and $A^2 - 4A + 3I = 0$, we need $ad - bc = 3$ with $a, b, c, d \\in \\{0, 1, 2, 3, 4\\}$:\n- $(a, d) = (0, 4)$ or $(4, 0)$: $bc = -3$ ($0$ solutions).\n- $(a, d) = (1, 3)$: $bc = 0 \\implies 5 + 5 - 1 = 9$ pairs.\n- $(a, d) = (2, 2)$: $bc = 1 \\implies (1, 1)$ ($1$ pair).\n- $(a, d) = (3, 1)$: $bc = 0 \\implies 9$ pairs.\n\nTotal matrices $= 9 + 1 + 9 = 19$.',
  },
  {
    ...base(62, 'Continuity and Differentiability', 'Derivative of Sum of Inverse Tangent Trigonometric and Algebraic Expressions', 'Easy'),
    prompt:
      'If $y = \\tan^{-1}\\left(\\dfrac{3\\cos x - 4\\sin x}{4\\cos x + 3\\sin x}\\right) + 2\\tan^{-1}\\left(\\dfrac{x}{1 + \\sqrt{1 - x^2}}\\right)$, then $\\dfrac{dy}{dx}$ at $x = \\dfrac{\\sqrt{3}}{2}$ is equal to:',
    options: ['$3$', '$-1$', '$1$', '$2$'],
    correctIndex: 2,
    explanation:
      '- First term: $y_1 = \\tan^{-1}\\left(\\dfrac{\\frac{3}{4} - \\tan x}{1 + \\frac{3}{4}\\tan x}\\right) = \\tan^{-1}\\left(\\dfrac{3}{4}\\right) - x \\implies \\dfrac{dy_1}{dx} = -1$.\n- Second term: putting $x = \\sin\\theta$ gives $y_2 = 2\\tan^{-1}\\left(\\dfrac{\\sin\\theta}{1 + \\cos\\theta}\\right) = 2\\tan^{-1}\\left(\\tan\\dfrac{\\theta}{2}\\right) = \\theta = \\sin^{-1} x \\implies \\dfrac{dy_2}{dx} = \\dfrac{1}{\\sqrt{1 - x^2}}$.\n\nAt $x = \\dfrac{\\sqrt{3}}{2}$:\n$$\\frac{dy}{dx} = -1 + \\frac{1}{\\sqrt{1 - 3/4}} = -1 + 2 = 1$$',
  },
  {
    ...base(63, 'Relations and Functions', 'Counting Non-Surjective Functions Between Finite Sets', 'Easy'),
    prompt: 'The number of functions $f : \\{1, 2, 3, 4\\} \\to \\{a, b, c\\}$, which are not onto, is:',
    options: ['$48$', '$45$', '$51$', '$35$'],
    correctIndex: 1,
    explanation:
      'Total functions $= 3^4 = 81$. By inclusion-exclusion, the number of onto functions is:\n$$3^4 - {}^3C_1 \\cdot 2^4 + {}^3C_2 \\cdot 1^4 = 81 - 48 + 3 = 36$$\n\nTherefore, the number of functions that are not onto is $81 - 36 = 45$.',
  },
  {
    ...base(64, 'Relations and Functions', 'Domain of an Inverse Cosine Function Involving Greatest Integer Function', 'Moderate'),
    prompt:
      'Let $[\\cdot]$ denote the greatest integer function. If the domain of the function $f(x) = \\cos^{-1}\\left(\\dfrac{4x + 2[x]}{3}\\right)$ is $[\\alpha, \\beta]$, then $12(\\alpha + \\beta)$ is equal to:',
    options: ['$6$', '$8$', '$9$', '$4$'],
    correctIndex: 0,
    explanation:
      'Write $x = I + f$ with $I = [x] \\in \\mathbb{Z}$ and $f \\in [0, 1)$. The domain condition $-1 \\le \\dfrac{4x + 2[x]}{3} \\le 1$ becomes:\n$$-3 \\le 6I + 4f \\le 3$$\n\nSince $0 \\le 4f < 4$, only $I = 0$ and $I = -1$ yield solutions:\n- $I = 0$: $0 \\le 4f \\le 3 \\implies x \\in \\left[0, \\dfrac{3}{4}\\right]$.\n- $I = -1$: $3 \\le 4f < 4 \\implies x \\in \\left[-\\dfrac{1}{4}, 0\\right)$.\n\nUnion gives $\\left[-\\dfrac{1}{4}, \\dfrac{3}{4}\\right]$, so $12(\\alpha + \\beta) = 12\\left(-\\dfrac{1}{4} + \\dfrac{3}{4}\\right) = 6$.',
  },
  {
    ...base(65, 'Applications of Derivatives', 'Determining a Polynomial Satisfying f(x) = f\'(x)f\'\'(x)', 'Moderate'),
    prompt:
      'Let $f$ be a real polynomial of degree $n$ such that $f(x) = f\'(x)f\'\'(x)$, for all $x \\in \\mathbb{R}$. If $f(0) = 0$, then $36\\left(f\'(2) + f\'\'(2) + \\int_0^2 f(x)\\,dx\\right)$ is equal to:',
    options: ['$42$', '$46$', '$56$', '$66$'],
    correctIndex: 2,
    explanation:
      'Comparing degrees: $n = (n - 1) + (n - 2) \\implies n = 3$. Since $f(0) = 0$, write $f(x) = ax^3 + bx^2 + cx$.\n\nEquating coefficients in $ax^3 + bx^2 + cx = (3ax^2 + 2bx + c)(6ax + 2b)$:\n- $x^3$: $a = 18a^2 \\implies a = \\dfrac{1}{18}$.\n- Constant: $2bc = 0$, and $x$: $c = 4b^2 + 6ac = 4b^2 + \\dfrac{c}{3} \\implies c = 6b^2$. Both give $b = c = 0$.\n\nThus $f(x) = \\dfrac{x^3}{18}$, giving $f\'(2) = \\dfrac{2}{3}$, $f\'\'(2) = \\dfrac{2}{3}$, and $\\int_0^2 \\dfrac{x^3}{18}\\,dx = \\dfrac{2}{9}$.\n$$36\\left(\\frac{2}{3} + \\frac{2}{3} + \\frac{2}{9}\\right) = 36 \\cdot \\frac{14}{9} = 56$$',
  },
  {
    ...base(66, 'Definite Integration', 'Definite Integral Involving Absolute Sine and Greatest Integer of x sin x', 'Challenging'),
    prompt:
      'Let $\\int_{-2}^{2} \\left(|\\sin x| + [x\\sin x]\\right)\\,dx = 2(3 - \\cos 2) + \\beta$, where $[\\cdot]$ is the greatest integer function. Then $\\beta\\sin\\left(\\dfrac{\\beta}{2}\\right)$ equals:',
    options: ['$1$', '$2$', '$4$', '$8$'],
    correctIndex: 1,
    explanation:
      'Both $|\\sin x|$ and $[x\\sin x]$ are even functions:\n- $I_1 = 2\\int_0^2 \\sin x\\,dx = 2(1 - \\cos 2)$.\n- On $[0, 2]$, $x\\sin x$ increases strictly from $0$ to $2\\sin 2 \\approx 1.818$, crossing $1$ at a unique $\\alpha \\in (0, 2)$ where $\\alpha\\sin\\alpha = 1$. Thus $[x\\sin x] = 0$ on $[0, \\alpha)$ and $1$ on $[\\alpha, 2]$, so $I_2 = 2(2 - \\alpha) = 4 - 2\\alpha$.\n\nAdding gives $I = 6 - 2\\cos 2 - 2\\alpha = 2(3 - \\cos 2) + \\beta \\implies \\beta = -2\\alpha$.\nTherefore:\n$$\\beta\\sin\\left(\\frac{\\beta}{2}\\right) = (-2\\alpha)\\sin(-\\alpha) = 2\\alpha\\sin\\alpha = 2$$',
  },
  {
    ...base(67, 'Area Under Curves', 'Area Bounded by y <= pi - |x| and y <= |x sin x|', 'Moderate'),
    prompt:
      'The area of the region $\\{(x, y) : y \\le \\pi - |x|,\\; y \\le |x\\sin x|,\\; y \\ge 0\\}$ is:',
    options: [
      '$1 + \\dfrac{\\pi^2}{8}$',
      '$2 + \\dfrac{\\pi^2}{4}$',
      '$\\dfrac{\\pi^2}{8} - 1$',
      '$4 + \\dfrac{\\pi^2}{2}$',
    ],
    correctIndex: 1,
    explanation:
      'By symmetry about the $y$-axis, double the first-quadrant area ($x \\in [0, \\pi]$). The curves $y = x\\sin x$ and $y = \\pi - x$ intersect at $x = \\dfrac{\\pi}{2}$ (since $\\dfrac{\\pi}{2}\\sin\\dfrac{\\pi}{2} = \\dfrac{\\pi}{2} = \\pi - \\dfrac{\\pi}{2}$).\n\nFirst-quadrant area:\n$$A_1 = \\int_0^{\\pi/2} x\\sin x\\,dx + \\int_{\\pi/2}^{\\pi} (\\pi - x)\\,dx = 1 + \\frac{\\pi^2}{8}$$\n\nTotal area $= 2A_1 = 2 + \\dfrac{\\pi^2}{4}$.',
  },
  {
    ...base(68, 'Differential Equations', 'Variable-Separable Differential Equation Yielding an Inverse Tangent Solution', 'Moderate'),
    prompt:
      'Let $y = y(x)$ be the solution of the differential equation $\\dfrac{dy}{dx} = (1 + x + x^2)(1 - y + y^2),\\; y(0) = \\dfrac{1}{2}$. Then $(2y(1) - 1)$ is equal to:',
    options: [
      '$\\sqrt{3}\\tan\\left(\\dfrac{11\\sqrt{3}}{6}\\right)$',
      '$\\dfrac{\\sqrt{3}}{2}\\tan\\left(\\dfrac{11\\sqrt{3}}{12}\\right)$',
      '$\\sqrt{3}\\tan\\left(\\dfrac{11\\sqrt{3}}{12}\\right)$',
      '$\\dfrac{\\sqrt{3}}{2}\\tan\\left(\\dfrac{11\\sqrt{3}}{6}\\right)$',
    ],
    correctIndex: 2,
    explanation:
      'Separating variables and integrating:\n$$\\int \\frac{dy}{\\left(y - \\frac{1}{2}\\right)^2 + \\frac{3}{4}} = \\int (1 + x + x^2)\\,dx \\implies \\frac{2}{\\sqrt{3}}\\tan^{-1}\\left(\\frac{2y - 1}{\\sqrt{3}}\\right) = x + \\frac{x^2}{2} + \\frac{x^3}{3} + C$$\n\nUsing $y(0) = \\dfrac{1}{2}$ gives $C = 0$. At $x = 1$:\n$$\\frac{2}{\\sqrt{3}}\\tan^{-1}\\left(\\frac{2y(1) - 1}{\\sqrt{3}}\\right) = 1 + \\frac{1}{2} + \\frac{1}{3} = \\frac{11}{6} \\implies 2y(1) - 1 = \\sqrt{3}\\tan\\left(\\frac{11\\sqrt{3}}{12}\\right)$$',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Distance of a Point from a 3D Line Measured Parallel to Another Line', 'Easy'),
    prompt:
      'The square of the distance of the point $(-2, -8, 6)$ from the line $\\dfrac{x - 1}{1} = \\dfrac{y - 1}{2} = \\dfrac{z}{-1}$ along the line $\\dfrac{x + 5}{1} = \\dfrac{y + 5}{-1} = \\dfrac{z}{2}$ is equal to:',
    options: ['$3$', '$6$', '$8$', '$12$'],
    correctIndex: 1,
    explanation:
      'A point on the line through $P(-2, -8, 6)$ parallel to $(1, -1, 2)$ is $Q(\\lambda - 2,\\; -\\lambda - 8,\\; 2\\lambda + 6)$. Requiring $Q$ to lie on $\\dfrac{x - 1}{1} = \\dfrac{y - 1}{2} = \\dfrac{z}{-1}$:\n$$\\frac{\\lambda - 3}{1} = \\frac{-\\lambda - 9}{2} = \\frac{2\\lambda + 6}{-1} \\implies \\lambda = -1$$\n\nHence $Q(-3, -7, 4)$, and:\n$$PQ^2 = (-1)^2 + 1^2 + (-2)^2 = 6$$',
  },
  {
    ...base(70, 'Three Dimensional Geometry', 'Length of a Transversal Segment with Given Direction Ratios Between Two Skew Lines', 'Moderate'),
    prompt:
      'A line with direction ratios $1, -1, 2$ intersects the lines $\\dfrac{x}{2} = \\dfrac{y}{3} = \\dfrac{z + 1}{3}$ and $\\dfrac{x + 1}{-1} = \\dfrac{y - 2}{1} = \\dfrac{z}{4}$ at the points $P$ and $Q$, respectively. If the length of the line segment $PQ$ is $\\alpha$, then $225\\alpha^2$ is equal to:',
    options: ['$1024$', '$1014$', '$1104$', '$1204$'],
    correctIndex: 1,
    explanation:
      'Let $P(2\\lambda, 3\\lambda, 3\\lambda - 1)$ and $Q(-\\mu - 1, \\mu + 2, 4\\mu)$. Setting $\\overrightarrow{PQ} = k(1, -1, 2)$:\n- $-\\mu - 2\\lambda - 1 = k$\n- $\\mu - 3\\lambda + 2 = -k$\n- $4\\mu - 3\\lambda + 1 = 2k$\n\nAdding the first two equations gives $-5\\lambda + 1 = 0 \\implies \\lambda = \\dfrac{1}{5}$. Substituting into the remaining equations yields $\\mu = -\\dfrac{8}{15}$ and $k = -\\dfrac{13}{15}$.\n\nThus $\\alpha^2 = PQ^2 = 6k^2 = 6 \\cdot \\dfrac{169}{225} = \\dfrac{1014}{225} \\implies 225\\alpha^2 = 1014$.',
  },
  {
    ...base(71, 'Trigonometric Functions', 'Telescoping Sum of sin(x)/cos(3x) Terms', 'Easy', 'numerical'),
    prompt:
      'If $A = \\dfrac{\\sin 3^\\circ}{\\cos 9^\\circ} + \\dfrac{\\sin 9^\\circ}{\\cos 27^\\circ} + \\dfrac{\\sin 27^\\circ}{\\cos 81^\\circ}$ and $B = \\tan 81^\\circ - \\tan 3^\\circ$, then $\\dfrac{B}{A}$ is equal to ___.',
    numericalAnswer: '2',
    explanation:
      'Using $\\dfrac{\\sin\\theta}{\\cos 3\\theta} = \\dfrac{2\\sin\\theta\\cos\\theta}{2\\cos 3\\theta\\cos\\theta} = \\dfrac{\\sin(3\\theta - \\theta)}{2\\cos 3\\theta\\cos\\theta} = \\dfrac{1}{2}(\\tan 3\\theta - \\tan\\theta)$:\n$$A = \\frac{1}{2}\\left[(\\tan 9^\\circ - \\tan 3^\\circ) + (\\tan 27^\\circ - \\tan 9^\\circ) + (\\tan 81^\\circ - \\tan 27^\\circ)\\right] = \\frac{1}{2}(\\tan 81^\\circ - \\tan 3^\\circ) = \\frac{B}{2}$$\n\nTherefore, $\\dfrac{B}{A} = 2$.',
  },
  {
    ...base(72, 'Conic Sections', 'Eccentricity of an Ellipse Sharing a Common Latus Rectum with a Parabola', 'Easy', 'numerical'),
    prompt:
      'Consider the parabola $P : y^2 = 4kx$ and the ellipse $E : \\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$. Let the line segment joining the points of intersection of $P$ and $E$, be their latus rectums. If the eccentricity of $E$ is $e$, then $e^2 + 2\\sqrt{2}$ is equal to ___.',
    numericalAnswer: '3',
    explanation:
      'Equating the latus rectum endpoints $(k, \\pm 2k)$ of $P$ with $\\left(ae, \\pm \\dfrac{b^2}{a}\\right)$ of $E$:\n$$k = ae \\quad \\text{and} \\quad 2k = \\frac{b^2}{a} \\implies 2a^2 e = b^2 = a^2(1 - e^2)$$\n$$e^2 + 2e - 1 = 0 \\implies e = \\sqrt{2} - 1 \\quad (0 < e < 1)$$\n\nTherefore:\n$$e^2 + 2\\sqrt{2} = (3 - 2\\sqrt{2}) + 2\\sqrt{2} = 3$$',
  },
  {
    ...base(73, 'Continuity and Differentiability', 'Points of Non-Differentiability of a Composite Max and Modulus Function', 'Challenging', 'numerical'),
    prompt:
      'The number of points, at which the function $f(x) = \\max\\{6x,\\; 2 + 3x^2\\} + |x - 1|\\left|\\cos\\left|x^2 - \\dfrac{1}{4}\\right|\\right|$, $x \\in (-\\pi, \\pi)$, is not differentiable, is ___.',
    numericalAnswer: '3',
    explanation:
      '- $g(x) = \\max\\{6x, 2 + 3x^2\\}$ has slope changes where $3x^2 - 6x + 2 = 0 \\implies x = 1 \\pm \\dfrac{1}{\\sqrt{3}} \\in (-\\pi, \\pi)$ ($2$ points).\n- The factor $|x - 1|$ contributes a non-differentiable corner at $x = 1$ (since $\\cos(3/4) \\ne 0$), giving $2 + 1 = 3$ core points.\n- Note: Under the literal outer modulus $\\left|\\cos\\left(x^2 - \\frac{1}{4}\\right)\\right|$, the $6$ zeros of $\\cos\\left(x^2 - \\frac{1}{4}\\right)$ in $(-\\pi, \\pi)$ would give $9$ points; however, the official NTA final answer key gives **$3$**.',
  },
  {
    ...base(74, 'Vector Algebra', 'Ratio of Sums of Squared Magnitudes of Trigonometric Vectors Using Angle-Doubling Identity', 'Challenging', 'numerical'),
    prompt:
      'Let $\\vec{a}_k = (\\tan\\theta_k)\\hat{i} + \\hat{j}$ and $\\vec{b}_k = \\hat{i} - (\\cot\\theta_k)\\hat{j}$, where $\\theta_k = \\dfrac{2^{k-1}\\pi}{2^n + 1}$, for some $n \\in \\mathbb{N},\\; n > 5$. Then the value of $\\dfrac{\\sum_{k=1}^{n} |\\vec{a}_k|^2}{\\sum_{k=1}^{n} |\\vec{b}_k|^2}$ is ___.',
    numericalAnswer: '3',
    explanation:
      'We have $|\\vec{a}_k|^2 = \\sec^2\\theta_k$, $|\\vec{b}_k|^2 = \\csc^2\\theta_k$, and $\\theta_{k+1} = 2\\theta_k$. Using $\\sec^2\\theta + \\csc^2\\theta = 4\\csc^2(2\\theta)$, we obtain:\n$$\\sec^2\\theta_k = 4\\csc^2\\theta_{k+1} - \\csc^2\\theta_k$$\n\nSumming from $k = 1$ to $n$ and denoting $S_b = \\sum_{k=1}^n \\csc^2\\theta_k$:\n$$\\sum_{k=1}^n \\sec^2\\theta_k = 4\\left(S_b - \\csc^2\\theta_1 + \\csc^2\\theta_{n+1}\\right) - S_b = 3S_b + 4\\left(\\csc^2\\theta_{n+1} - \\csc^2\\theta_1\\right)$$\n\nSince $\\theta_1 + \\theta_{n+1} = \\dfrac{(1 + 2^n)\\pi}{2^n + 1} = \\pi$, $\\csc^2\\theta_{n+1} = \\csc^2\\theta_1$, so the ratio is $\\dfrac{3S_b}{S_b} = 3$.',
  },
  {
    ...base(75, 'Probability', 'Overlapping Head-Count Conditions in Eight Coin Tosses', 'Moderate', 'numerical'),
    prompt:
      'A coin is tossed $8$ times. If the probability that exactly $4$ heads appear in the first six tosses and exactly $3$ heads appear in the last five tosses is $p$, then $96p$ is equal to ___.',
    numericalAnswer: '9',
    explanation:
      'Partition the $8$ tosses into $A$ (first $3$), $B$ (middle $3$, overlap), and $C$ (last $2$). We need $A + B = 4$ and $B + C = 3$ with $0 \\le A, B \\le 3$ and $0 \\le C \\le 2$:\n- $B = 1 \\implies A = 3,\\; C = 2$: ${}^3C_3 \\cdot {}^3C_1 \\cdot {}^2C_2 = 3$.\n- $B = 2 \\implies A = 2,\\; C = 1$: ${}^3C_2 \\cdot {}^3C_2 \\cdot {}^2C_1 = 18$.\n- $B = 3 \\implies A = 1,\\; C = 0$: ${}^3C_1 \\cdot {}^3C_3 \\cdot {}^2C_0 = 3$.\n\nTotal favourable outcomes $= 3 + 18 + 3 = 24$, so $p = \\dfrac{24}{256} = \\dfrac{3}{32}$ and $96p = 9$.',
  },
];
