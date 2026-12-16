import type { Question } from '../types/exam';
import { JEE_2026_02APR_S2_TEST_ID } from './jm26Apr02S2Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-02a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_02APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (02 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_02APR_S2_MATH: Question[] = [
  {
    ...base(51, 'Quadratic Equations', 'Relations Between Roots of Three Related Quadratic Equations', 'Easy'),
    prompt:
      'Let $\\alpha, \\beta$ be the roots of the equation $x^2 - 3x + r = 0$, and $\\dfrac{\\alpha}{2}, 2\\beta$ be the roots of the equation $x^2 + 3x + r = 0$. If the roots of the equation $x^2 + 6x = m$ are $2\\alpha + \\beta + 2r$ and $\\alpha - 2\\beta - \\dfrac{r}{2}$, then $m$ is equal to:',
    options: ['$-135$', '$-567$', '$135$', '$567$'],
    correctIndex: 3,
    explanation:
      'From the first two equations:\n- $\\alpha + \\beta = 3$ and $\\alpha\\beta = r$\n- $\\dfrac{\\alpha}{2} + 2\\beta = -3 \\implies \\alpha + 4\\beta = -6$\n\nSubtracting gives $3\\beta = -9 \\implies \\beta = -3$, $\\alpha = 6$, and $r = \\alpha\\beta = -18$.\n\nRoots of $x^2 + 6x - m = 0$:\n- $R_1 = 2(6) + (-3) + 2(-18) = -27$\n- $R_2 = 6 - 2(-3) - (-9) = 21$\n\nProduct of roots: $-m = (-27)(21) = -567 \\implies m = 567$.',
  },
  {
    ...base(52, 'Complex Numbers', 'Maximum and Minimum Distance Between Two Nested Circles in the Argand Plane', 'Easy'),
    prompt:
      'Let the circles $C_1 : |z| = r$ and $C_2 : |z - 3 - 4i| = 5$, $z \\in \\mathbb{C}$, be such that $C_2$ lies within $C_1$. If $z_1$ moves on $C_1$, $z_2$ moves on $C_2$ and $\\min|z_1 - z_2| = 2$, then $\\max|z_1 - z_2|$ is equal to:',
    options: ['$12$', '$17$', '$22$', '$24$'],
    correctIndex: 2,
    explanation:
      'Circle $C_1$ has centre $O_1(0, 0)$ and radius $r$; circle $C_2$ has centre $O_2(3, 4)$ and radius $r_2 = 5$. Distance between centres is $d = \\sqrt{3^2 + 4^2} = 5$.\n\nSince $C_2$ lies inside $C_1$:\n$$\\min|z_1 - z_2| = r - (d + r_2) = r - 10 = 2 \\implies r = 12$$\n\nTherefore:\n$$\\max|z_1 - z_2| = r + d + r_2 = 12 + 5 + 5 = 22$$',
  },
  {
    ...base(53, 'Permutations and Combinations', 'Sum of Distinct Prime Divisors from Polygon Triangle Count Equation', 'Easy'),
    prompt:
      'Let $p_n$ denote the total number of triangles formed by joining the vertices of an $n$-side regular polygon. If $p_{n+1} - p_n = 66$, then the sum of all distinct prime divisors of $n$ is:',
    options: ['$7$', '$8$', '$5$', '$6$'],
    correctIndex: 2,
    explanation:
      'Here $p_n = {}^{n}C_3$, so:\n$$p_{n+1} - p_n = {}^{n+1}C_3 - {}^{n}C_3 = {}^{n}C_2 = \\frac{n(n - 1)}{2} = 66$$\n$$n(n - 1) = 132 = 12 \\times 11 \\implies n = 12$$\n\nThe distinct prime divisors of $12 = 2^2 \\cdot 3$ are $2$ and $3$, whose sum is $2 + 3 = 5$.',
  },
  {
    ...base(54, 'Sequences and Series', 'Sum of Series of Ratios of Sum of Cubes to Sum of Odd Numbers', 'Easy'),
    prompt:
      'The sum $\\dfrac{1^3}{1} + \\dfrac{1^3 + 2^3}{1 + 3} + \\dfrac{1^3 + 2^3 + 3^3}{1 + 3 + 5} + \\dots$ up to $8$ terms, is:',
    options: ['$70$', '$71$', '$72$', '$73$'],
    correctIndex: 1,
    explanation:
      'The $n^{\\text{th}}$ term is:\n$$T_n = \\frac{\\left(\\frac{n(n+1)}{2}\\right)^2}{n^2} = \\frac{(n + 1)^2}{4}$$\n\nSumming for $n = 1$ to $8$:\n$$S_8 = \\frac{1}{4}(2^2 + 3^2 + \\dots + 9^2) = \\frac{1}{4}\\left(\\frac{9 \\times 10 \\times 19}{6} - 1\\right) = \\frac{284}{4} = 71$$',
  },
  {
    ...base(55, 'Sequences and Series', 'Combining Terms of an Arithmetic Progression and an Increasing Geometric Progression', 'Easy'),
    prompt:
      'Let $a_1, a_2, a_3, \\dots$ be an A.P. and $g_1 = a_1, g_2, g_3, \\dots$ be an increasing G.P. If $a_1 = a_2 + g_2 = 1$ and $a_3 + g_3 = 4$, then $a_{10} + g_5$ is equal to:',
    options: ['$81$', '$76$', '$62$', '$55$'],
    correctIndex: 3,
    explanation:
      'Let common difference be $d$ and common ratio be $r$ ($r > 1$ since the G.P. is increasing with $g_1 = a_1 = 1$):\n- $a_2 + g_2 = (1 + d) + r = 1 \\implies d = -r$.\n- $a_3 + g_3 = (1 + 2d) + r^2 = 4 \\implies 1 - 2r + r^2 = 4 \\implies r^2 - 2r - 3 = 0 \\implies r = 3$ (since $r > 1$).\n\nThus $d = -3$, giving $a_{10} = 1 + 9(-3) = -26$ and $g_5 = 3^4 = 81$. Therefore:\n$$a_{10} + g_5 = -26 + 81 = 55$$',
  },
  {
    ...base(56, 'Binomial Theorem', 'Weighted Sum of Binomial Coefficients Using Pascal Identity', 'Easy'),
    prompt:
      'If for $3 \\le r \\le 30$, $\\dbinom{30}{30 - r} + 3\\dbinom{30}{31 - r} + 3\\dbinom{30}{32 - r} + \\dbinom{30}{33 - r} = \\dbinom{m}{r}$, then $m$ equals:',
    options: ['$31$', '$32$', '$33$', '$34$'],
    correctIndex: 2,
    explanation:
      'Using $\\binom{n}{k} = \\binom{n}{n - k}$, the left-hand side equals:\n$$\\binom{30}{r} + 3\\binom{30}{r - 1} + 3\\binom{30}{r - 2} + \\binom{30}{r - 3}$$\nwhich is the coefficient of $x^r$ in $(1 + x)^{30}(1 + x)^3 = (1 + x)^{33}$, namely $\\binom{33}{r}$. Hence $m = 33$.',
  },
  {
    ...base(57, 'Trigonometric Equations', 'Integer Solutions of an Eighth-Power Trigonometric Equation', 'Moderate'),
    prompt:
      'Let $P = \\{\\theta \\in [0, 4\\pi] : \\tan^2\\theta \\ne 1\\}$ and $S = \\{a \\in \\mathbb{Z} : 2(\\cos^8\\theta - \\sin^8\\theta)\\sec 2\\theta = a^2,\\; \\theta \\in P\\}$. Then $n(S)$ is:',
    options: ['$0$', '$1$', '$2$', '$3$'],
    correctIndex: 0,
    explanation:
      'Factor $\\cos^8\\theta - \\sin^8\\theta = (\\cos^2\\theta - \\sin^2\\theta)(\\cos^2\\theta + \\sin^2\\theta)(\\cos^4\\theta + \\sin^4\\theta) = \\cos 2\\theta\\left(1 - \\dfrac{1}{2}\\sin^2 2\\theta\\right)$.\n\nSince $\\tan^2\\theta \\ne 1$, $\\cos 2\\theta \\ne 0$ and $\\sin^2 2\\theta < 1$. Multiplying by $2\\sec 2\\theta$ gives:\n$$a^2 = 2 - \\sin^2 2\\theta \\in (1, 2]$$\n\nThere is no integer $a$ whose square lies in $(1, 2]$, so $S = \\emptyset$ and $n(S) = 0$.',
  },
  {
    ...base(58, 'Circles', 'Chord Length of a Circle Centred at Intersection of Perpendicular Lines', 'Moderate'),
    prompt:
      'Let a circle pass through the origin and its centre be the point of intersection of two mutually perpendicular lines $x + (k - 1)y + 3 = 0$ and $2x + k^2y - 4 = 0$. If the line $x - y + 2 = 0$ intersects the circle at the points $A$ and $B$, then $(AB)^2$ is equal to:',
    options: ['$10$', '$27$', '$18$', '$34$'],
    correctIndex: 2,
    explanation:
      'Perpendicularity of the two lines requires $1(2) + (k - 1)k^2 = 0 \\implies k^3 - k^2 + 2 = (k + 1)(k^2 - 2k + 2) = 0$, whose unique real root is $k = -1$.\n\nSubstituting $k = -1$ gives $x - 2y + 3 = 0$ and $2x + y - 4 = 0$, intersecting at centre $C(1, 2)$. Since the circle passes through $(0, 0)$, $R^2 = 1^2 + 2^2 = 5$.\n\nDistance from $C(1, 2)$ to $x - y + 2 = 0$ is $d = \\dfrac{|1 - 2 + 2|}{\\sqrt{2}} = \\dfrac{1}{\\sqrt{2}}$. Hence:\n$$(AB)^2 = 4(R^2 - d^2) = 4\\left(5 - \\frac{1}{2}\\right) = 18$$',
  },
  {
    ...base(59, 'Conic Sections', 'Minimising Distance from the Vertex of a Parabola to the x-Axis', 'Easy'),
    prompt:
      'Let the parabola $y = x^2 + px + q$ passing through the point $(1, -1)$ be such that the distance between its vertex and the $x$-axis is minimum. Then the value of $p^2 + q^2$ is:',
    options: ['$2$', '$4$', '$5$', '$8$'],
    correctIndex: 1,
    explanation:
      'Passing through $(1, -1)$ gives $1 + p + q = -1 \\implies q = -p - 2$.\n\nThe $y$-coordinate of the vertex is:\n$$y_v = q - \\frac{p^2}{4} = -\\frac{p^2}{4} - p - 2 = -\\frac{1}{4}\\big((p + 2)^2 + 4\\big)$$\n\nSo $|y_v| = \\dfrac{1}{4}(p + 2)^2 + 1$, which is minimised at $p = -2$, giving $q = -(-2) - 2 = 0$. Therefore $p^2 + q^2 = (-2)^2 + 0^2 = 4$.',
  },
  {
    ...base(60, 'Conic Sections', 'Area of Triangle Formed by Origin and a Chord of a Rectangular Hyperbola with Given Midpoint', 'Easy'),
    prompt:
      'Let $O$ be the origin, and $P$ and $Q$ be two points on the rectangular hyperbola $xy = 12$ such that the mid point of the line segment $PQ$ is $\\left(\\dfrac{1}{2}, -\\dfrac{1}{2}\\right)$. Then the area of the triangle $OPQ$ equals:',
    options: ['$\\dfrac{3}{2}$', '$\\dfrac{5}{2}$', '$\\dfrac{7}{2}$', '$\\dfrac{9}{2}$'],
    correctIndex: 2,
    explanation:
      'Using $T = S_1$ for the chord of $xy = 12$ with midpoint $\\left(\\dfrac{1}{2}, -\\dfrac{1}{2}\\right)$:\n$$x\\left(-\\frac{1}{2}\\right) + y\\left(\\frac{1}{2}\\right) = 2\\left(\\frac{1}{2}\\right)\\left(-\\frac{1}{2}\\right) \\implies y - x = -1 \\implies y = x - 1$$\n\nIntersecting with $xy = 12$: $x(x - 1) = 12 \\implies x = 4$ or $x = -3$, giving $P(4, 3)$ and $Q(-3, -4)$.\n\nArea of $\\triangle OPQ$:\n$$\\frac{1}{2}\\big|4(-4) - (-3)(3)\\big| = \\frac{1}{2}|-16 + 9| = \\frac{7}{2}$$',
  },
  {
    ...base(61, 'Statistics', 'Finding Number of Observations from Mean, Variance, and Partial Sums', 'Moderate'),
    prompt:
      'The mean and variance of $n$ observations are $8$ and $16$, respectively. If the sum of the first $(n - 1)$ observations is $48$ and the sum of squares of the first $(n - 1)$ observations is $496$, then the value of $n$ is:',
    options: ['$21$', '$16$', '$13$', '$7$'],
    correctIndex: 3,
    explanation:
      'Let the $n^{\\text{th}}$ observation be $x_n$.\n- From mean $\\bar{x} = 8$: $48 + x_n = 8n \\implies x_n = 8n - 48$.\n- From variance $\\sigma^2 = 16$: $\\dfrac{496 + x_n^2}{n} - 8^2 = 16 \\implies 496 + x_n^2 = 80n$.\n\nSubstituting $x_n = 8n - 48$:\n$$496 + (8n - 48)^2 = 80n \\implies 64n^2 - 848n + 2800 = 0 \\implies 4n^2 - 53n + 175 = 0$$\n$$(4n - 25)(n - 7) = 0$$\n\nSince $n$ is an integer, $n = 7$.',
  },
  {
    ...base(62, 'Matrices and Determinants', 'Infinitely Many Solutions of a 3x3 Linear System', 'Easy'),
    prompt:
      'If the system of equations\n$$x + 5y + 6z = 4$$\n$$2x + 3y + 4z = 7$$\n$$x + 6y + az = b$$\nhas infinitely many solutions, then the point $(a, b)$ lies on the line:',
    options: ['$y - x = 3$', '$x - y = 3$', '$x + y = 11$', '$x + y = 12$'],
    correctIndex: 1,
    explanation:
      'For infinitely many solutions, $\\Delta = 0$ and $\\Delta_z = 0$:\n- $\\Delta = \\begin{vmatrix} 1 & 5 & 6 \\\\ 2 & 3 & 4 \\\\ 1 & 6 & a \\end{vmatrix} = (3a - 24) - 5(2a - 4) + 6(12 - 3) = -7a + 50 = 0 \\implies a = \\dfrac{50}{7}$.\n- $\\Delta_z = \\begin{vmatrix} 1 & 5 & 4 \\\\ 2 & 3 & 7 \\\\ 1 & 6 & b \\end{vmatrix} = (3b - 42) - 5(2b - 7) + 4(12 - 3) = -7b + 29 = 0 \\implies b = \\dfrac{29}{7}$.\n\nCheck: $a - b = \\dfrac{50 - 29}{7} = 3$, so $(a, b)$ lies on $x - y = 3$.',
  },
  {
    ...base(63, 'Application of Derivatives', 'Determining a Degree-5 Polynomial from Limit and Extrema Conditions', 'Easy'),
    prompt:
      'Let $f(x)$ be a polynomial of degree $5$, and have extrema at $x = 1$ and $x = -1$. If $\\displaystyle\\lim_{x \\to 0} \\left(\\frac{f(x)}{x^3}\\right) = -5$, then $f(2) - f(-2)$ is equal to:',
    options: ['$0$', '$50$', '$92$', '$112$'],
    correctIndex: 3,
    explanation:
      'From $\\lim_{x \\to 0} \\dfrac{f(x)}{x^3} = -5$, the polynomial has the form $f(x) = ax^5 + bx^4 - 5x^3$, so $f\'(x) = 5ax^4 + 4bx^3 - 15x^2$.\n\nSince $f\'(1) = 0$ and $f\'(-1) = 0$:\n- $5a + 4b - 15 = 0$\n- $5a - 4b - 15 = 0$\n\nSolving yields $a = 3, b = 0$, so $f(x) = 3x^5 - 5x^3$ (an odd function). Thus:\n$$f(2) - f(-2) = 2f(2) = 2\\big(3(32) - 5(8)\\big) = 2(56) = 112$$',
  },
  {
    ...base(64, 'Indefinite Integrals', 'Partial Fraction Integration and Prime Power Decomposition of Logarithm', 'Easy'),
    prompt:
      'Let $f(x) = \\displaystyle\\int \\left(\\frac{16x + 24}{x^2 + 2x - 15}\\right)dx$. If $f(4) = 14\\log_e(3)$ and $f(7) = \\log_e(2^\\alpha \\cdot 3^\\beta)$, $\\alpha, \\beta \\in \\mathbb{N}$, then $\\alpha + \\beta$ is equal to:',
    options: ['$31$', '$37$', '$39$', '$41$'],
    correctIndex: 2,
    explanation:
      'Decomposing into partial fractions with $x^2 + 2x - 15 = (x + 5)(x - 3)$:\n$$\\frac{16x + 24}{(x + 5)(x - 3)} = \\frac{7}{x + 5} + \\frac{9}{x - 3}$$\n\nIntegrating gives $f(x) = 7\\ln|x + 5| + 9\\ln|x - 3| + C$. Using $f(4) = 7\\ln 9 + 9\\ln 1 + C = 14\\ln 3 + C = 14\\ln 3$ gives $C = 0$.\n\nAt $x = 7$:\n$$f(7) = 7\\ln 12 + 9\\ln 4 = 7\\ln(2^2 \\cdot 3) + 9\\ln(2^2) = 32\\ln 2 + 7\\ln 3 = \\ln(2^{32} \\cdot 3^7)$$\n\nHence $\\alpha = 32$, $\\beta = 7$, and $\\alpha + \\beta = 39$.',
  },
  {
    ...base(65, 'Definite Integrals', 'Definite Integral of Fourth Powers of Sine and Cosine Over Multiple Periods', 'Easy'),
    prompt:
      'The value of $\\displaystyle\\int_0^{20\\pi} (\\sin^4 x + \\cos^4 x)\\,dx$ is equal to:',
    options: ['$\\dfrac{15\\pi}{2}$', '$25\\pi$', '$15\\pi$', '$\\dfrac{25\\pi}{2}$'],
    correctIndex: 2,
    explanation:
      'Simplify the integrand:\n$$\\sin^4 x + \\cos^4 x = 1 - 2\\sin^2 x\\cos^2 x = 1 - \\frac{1}{2}\\sin^2 2x = 1 - \\frac{1 - \\cos 4x}{4} = \\frac{3}{4} + \\frac{1}{4}\\cos 4x$$\n\nIntegrating from $0$ to $20\\pi$ (where $\\int_0^{20\\pi} \\cos 4x\\,dx = 0$):\n$$I = \\frac{3}{4}(20\\pi) = 15\\pi$$',
  },
  {
    ...base(66, 'Differential Equations', 'Homogeneous First-Order Differential Equation in x(y)', 'Moderate'),
    prompt:
      'Let $x = x(y)$ be the solution of the differential equation $2y^2\\dfrac{dx}{dy} - 2xy + x^2 = 0$, $y > 1$, $x(e) = e$. Then $x(e^2)$ is equal to:',
    options: ['$\\dfrac{3}{2}e^2$', '$\\dfrac{2}{3}e^2$', '$e^2$', '$2e^2$'],
    correctIndex: 1,
    explanation:
      'Divide by $2y^2$ and set $x = vy$ ($\\dfrac{dx}{dy} = v + y\\dfrac{dv}{dy}$):\n$$v + y\\frac{dv}{dy} - v + \\frac{v^2}{2} = 0 \\implies -\\frac{dv}{v^2} = \\frac{dy}{2y}$$\n\nIntegrating gives $\\dfrac{1}{v} = \\dfrac{1}{2}\\ln y + C \\implies \\dfrac{y}{x} = \\dfrac{1}{2}\\ln y + C$. Using $x(e) = e$: $1 = \\dfrac{1}{2} + C \\implies C = \\dfrac{1}{2}$.\n\nThus $x(y) = \\dfrac{2y}{\\ln y + 1}$, and at $y = e^2$:\n$$x(e^2) = \\frac{2e^2}{2 + 1} = \\frac{2}{3}e^2$$',
  },
  {
    ...base(67, 'Vector Algebra', 'Rotating One Side of a Parallelogram to Make Adjacent Sides Perpendicular', 'Easy'),
    prompt:
      'Two adjacent sides of a parallelogram $PQRS$ are given by $\\overrightarrow{PQ} = \\hat{j} + \\hat{k}$ and $\\overrightarrow{PS} = \\hat{i} - \\hat{j}$. If the side $PS$ is rotated about the point $P$ by an acute angle $\\alpha$ in the plane of the parallelogram so that it becomes perpendicular to the side $PQ$, then $\\sin^2\\!\\left(\\dfrac{5\\alpha}{2}\\right) - \\sin^2\\!\\left(\\dfrac{\\alpha}{2}\\right)$ is equal to:',
    options: ['$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{3}}{2}$', '$\\dfrac{\\sqrt{3}}{4}$', '$\\dfrac{2\\sqrt{3}}{5}$'],
    correctIndex: 1,
    explanation:
      'The angle $\\theta$ between $\\overrightarrow{PQ}$ and $\\overrightarrow{PS}$ satisfies:\n$$\\cos\\theta = \\frac{\\overrightarrow{PQ} \\cdot \\overrightarrow{PS}}{|\\overrightarrow{PQ}||\\overrightarrow{PS}|} = \\frac{-1}{\\sqrt{2}\\sqrt{2}} = -\\frac{1}{2} \\implies \\theta = 120^\\circ$$\n\nTo become perpendicular ($90^\\circ$), $PS$ rotates by acute angle $\\alpha = 120^\\circ - 90^\\circ = 30^\\circ$. Using $\\sin^2 A - \\sin^2 B = \\sin(A + B)\\sin(A - B)$:\n$$\\sin^2\\left(\\frac{5\\alpha}{2}\\right) - \\sin^2\\left(\\frac{\\alpha}{2}\\right) = \\sin(3\\alpha)\\sin(2\\alpha) = \\sin 90^\\circ \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$$',
  },
  {
    ...base(68, 'Vector Algebra', 'Finding a Coplanar Vector from Two Dot-Product Conditions', 'Easy'),
    prompt:
      'Let the vectors $\\vec{a} = -\\hat{i} + \\hat{j} + 3\\hat{k}$ and $\\vec{b} = \\hat{i} + 3\\hat{j} + \\hat{k}$. For some $\\lambda, \\mu \\in \\mathbb{R}$, let $\\vec{c} = \\lambda\\vec{a} + \\mu\\vec{b}$. If $\\vec{c} \\cdot (3\\hat{i} - 6\\hat{j} + 2\\hat{k}) = 10$ and $\\vec{c} \\cdot (\\hat{i} + \\hat{j} + \\hat{k}) = -2$, then $|\\vec{c}|^2$ is equal to:',
    options: ['$8$', '$12$', '$14$', '$15$'],
    correctIndex: 1,
    explanation:
      'Write $\\vec{c} = (-\\lambda + \\mu)\\hat{i} + (\\lambda + 3\\mu)\\hat{j} + (3\\lambda + \\mu)\\hat{k}$.\n- $\\vec{c} \\cdot (3, -6, 2) = -3\\lambda - 13\\mu = 10$\n- $\\vec{c} \\cdot (1, 1, 1) = 3\\lambda + 5\\mu = -2$\n\nAdding gives $-8\\mu = 8 \\implies \\mu = -1$, and $3\\lambda = 3 \\implies \\lambda = 1$. Thus $\\vec{c} = -2\\hat{i} - 2\\hat{j} + 2\\hat{k}$, so $|\\vec{c}|^2 = 4 + 4 + 4 = 12$.',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Foot of Perpendicular and Midpoint Condition on a 3D Line', 'Moderate'),
    prompt:
      'Let the point $A$ be the foot of perpendicular drawn from the point $P(a, b, 0)$ on the line $\\dfrac{x - 1}{2} = \\dfrac{y - 2}{1} = \\dfrac{z - \\alpha}{3}$. If the midpoint of the line segment $PA$ is $\\left(0, \\dfrac{3}{4}, -\\dfrac{1}{4}\\right)$, then the value of $a^2 + b^2 + \\alpha^2$ is equal to:',
    options: ['$1$', '$2$', '$6$', '$9$'],
    correctIndex: 0,
    explanation:
      'From the midpoint $M\\!\\left(0, \\dfrac{3}{4}, -\\dfrac{1}{4}\\right)$, $A = 2M - P = \\left(-a, \\dfrac{3}{2} - b, -\\dfrac{1}{2}\\right)$.\nSince $A$ lies on the line with parameter $\\lambda$:\n$$a = -2\\lambda - 1, \\qquad b = -\\lambda - \\frac{1}{2}, \\qquad \\alpha = -3\\lambda - \\frac{1}{2}$$\n\nSince $\\overrightarrow{PA} = \\left(-2a, \\dfrac{3}{2} - 2b, -\\dfrac{1}{2}\\right) \\perp (2, 1, 3)$:\n$$2(-2a) + 1\\left(\\frac{3}{2} - 2b\\right) + 3\\left(-\\frac{1}{2}\\right) = 0 \\implies 2a + b = 0$$\n\nSubstituting $a$ and $b$: $2(-2\\lambda - 1) + \\left(-\\lambda - \\dfrac{1}{2}\\right) = 0 \\implies -5\\lambda = \\dfrac{5}{2} \\implies \\lambda = -\\dfrac{1}{2}$.\n\nThis gives $a = 0$, $b = 0$, $\\alpha = 1$, so $a^2 + b^2 + \\alpha^2 = 1$.',
  },
  {
    ...base(70, 'Probability', 'Probability of Reaching an Exact Score in Repeated Fair Coin Tosses', 'Moderate'),
    prompt:
      'A man throws a fair coin repeatedly. He gets $10$ points for each head he throws and $5$ points for each tail he throws. If the probability that he gets exactly $30$ points is $\\dfrac{m}{n}$, $\\gcd(m, n) = 1$, then $m + n$ is equal to:',
    options: ['$53$', '$55$', '$107$', '$105$'],
    correctIndex: 2,
    explanation:
      'Let $h$ heads and $t$ tails occur, so $10h + 5t = 30 \\implies 2h + t = 6$. The valid $(h, t)$ pairs are $(3, 0), (2, 2), (1, 4), (0, 6)$:\n$$P = \\binom{3}{3}\\left(\\frac{1}{2}\\right)^3 + \\binom{4}{2}\\left(\\frac{1}{2}\\right)^4 + \\binom{5}{1}\\left(\\frac{1}{2}\\right)^5 + \\binom{6}{0}\\left(\\frac{1}{2}\\right)^6$$\n$$P = \\frac{1}{8} + \\frac{6}{16} + \\frac{5}{32} + \\frac{1}{64} = \\frac{8 + 24 + 10 + 1}{64} = \\frac{43}{64}$$\n\nSince $\\gcd(43, 64) = 1$, $m + n = 43 + 64 = 107$.',
  },
  {
    ...base(71, 'Conic Sections', 'Eccentricity of Locus of Diameter Endpoint of Internally Tangent Circles', 'Moderate', 'numerical'),
    prompt:
      'Let $A$ be the point $(3, 0)$ and circles with variable diameter $AB$ touch the circle $x^2 + y^2 = 36$ internally. Let the curve $C$ be the locus of the point $B$. If the eccentricity of $C$ is $e$, then $72e^2$ is equal to ___.',
    numericalAnswer: '18',
    explanation:
      'Let $B = (h, k)$. The variable circle has centre $C_1\\!\\left(\\dfrac{h + 3}{2}, \\dfrac{k}{2}\\right)$ and radius $r_1 = \\dfrac{1}{2}\\sqrt{(h - 3)^2 + k^2}$.\n\nInternal tangency with $x^2 + y^2 = 36$ (centre $O(0, 0)$, radius $6$) gives $OC_1 = 6 - r_1$:\n$$\\frac{1}{2}\\sqrt{(h + 3)^2 + k^2} + \\frac{1}{2}\\sqrt{(h - 3)^2 + k^2} = 6 \\implies \\sqrt{(h + 3)^2 + k^2} + \\sqrt{(h - 3)^2 + k^2} = 12$$\n\nThis is an ellipse with foci $(\\pm 3, 0)$ ($2ae = 6$) and major axis $2a = 12$, so $e = \\dfrac{6}{12} = \\dfrac{1}{2}$, and:\n$$72e^2 = 72 \\times \\frac{1}{4} = 18$$',
  },
  {
    ...base(72, 'Relations and Functions', 'Counting Elements of a Product Relation Defined by Divisibility and Inequality', 'Easy', 'numerical'),
    prompt:
      'Let $A = \\{2, 3, 4, 5, 6\\}$. Let $R$ be a relation on the set $A \\times A$ given by $(x, y) R (z, w)$ if and only if $x$ divides $z$ and $y \\le w$. Then the number of elements in $R$ is ___.',
    numericalAnswer: '120',
    explanation:
      'The conditions on $(x, z)$ and $(y, w)$ are independent:\n- Pairs $(x, z) \\in A \\times A$ with $x \\mid z$: $(2,2),(2,4),(2,6), (3,3),(3,6), (4,4), (5,5), (6,6)$ $\\implies 8$ pairs.\n- Pairs $(y, w) \\in A \\times A$ with $y \\le w$: $5 + 4 + 3 + 2 + 1 = 15$ pairs.\n\nTotal elements in $R = 8 \\times 15 = 120$.',
  },
  {
    ...base(73, 'Matrices and Determinants', 'Trace of Sum of Matrix Products Using Cyclic Trace Property', 'Moderate', 'numerical'),
    prompt:
      'Consider the matrices $A = \\begin{bmatrix} 2 & -2 \\\\ 4 & -2 \\end{bmatrix}$ and $B = \\begin{bmatrix} 3 & 9 \\\\ 1 & 3 \\end{bmatrix}$. If matrices $P$ and $Q$ are such that $PA = B$ and $AQ = B$, then the absolute value of the sum of the diagonal elements of $2(P + Q)$ is ___.',
    numericalAnswer: '34',
    explanation:
      'Here $\\det(A) = -4 - (-8) = 4$, so $A^{-1} = \\dfrac{1}{4}\\begin{bmatrix} -2 & 2 \\\\ -4 & 2 \\end{bmatrix} = \\begin{bmatrix} -1/2 & 1/2 \\\\ -1 & 1/2 \\end{bmatrix}$.\n\nSince $P = BA^{-1}$ and $Q = A^{-1}B$, $\\operatorname{Tr}(P) = \\operatorname{Tr}(Q)$:\n$$P = \\begin{bmatrix} 3 & 9 \\\\ 1 & 3 \\end{bmatrix}\\begin{bmatrix} -1/2 & 1/2 \\\\ -1 & 1/2 \\end{bmatrix} \\implies P_{11} = -\\frac{21}{2},\\quad P_{22} = 2$$\n$$\\operatorname{Tr}(P) = \\operatorname{Tr}(Q) = -\\frac{21}{2} + 2 = -\\frac{17}{2}$$\n\nThus $\\big|\\operatorname{Tr}(2(P + Q))\\big| = \\big|2(-17)\\big| = 34$.',
  },
  {
    ...base(74, 'Limits, Continuity and Differentiability', 'Points of Discontinuity of Greatest Integer of a Quadratic Function', 'Easy', 'numerical'),
    prompt:
      'The number of points in the interval $[2, 4]$, at which the function $f(x) = \\left[x^2 - x - \\dfrac{1}{2}\\right]$, where $[\\cdot]$ denotes the greatest integer function, is discontinuous, is ___.',
    numericalAnswer: '10',
    explanation:
      'Let $g(x) = x^2 - x - \\dfrac{1}{2}$. Since $g\'(x) = 2x - 1 > 0$ on $[2, 4]$, $g$ is strictly increasing from $g(2) = 1.5$ to $g(4) = 11.5$.\n\nDiscontinuities occur at every point where $g(x)$ crosses an integer value in $(1.5, 11.5)$, namely $2, 3, 4, 5, 6, 7, 8, 9, 10, 11$ ($10$ values). Hence there are $10$ points of discontinuity.',
  },
  {
    ...base(75, 'Application of Integrals', 'Area of Bounded Region Enclosed Between a Hyperbola and a Line', 'Moderate', 'numerical'),
    prompt:
      'If the area of the region bounded by $16x^2 - 9y^2 = 144$ and $8x - 3y = 24$ is $A$, then $3(A + 6\\log_e(3))$ is equal to ___.',
    numericalAnswer: '24',
    explanation:
      'Solving $y = \\dfrac{8}{3}(x - 3)$ with $16x^2 - 9y^2 = 144$:\n$$16x^2 - 64(x - 3)^2 = 144 \\implies x^2 - 4(x^2 - 6x + 9) = 9 \\implies x^2 - 8x + 15 = 0 \\implies x = 3, 5$$\n\nFor $x \\in [3, 5]$, the upper branch of the hyperbola is $y = \\dfrac{4}{3}\\sqrt{x^2 - 9}$ and the line is $y = \\dfrac{8}{3}(x - 3)$:\n$$A = \\int_3^5 \\left(\\frac{4}{3}\\sqrt{x^2 - 9} - \\frac{8}{3}(x - 3)\\right)dx$$\n$$\\int_3^5 \\sqrt{x^2 - 9}\\,dx = \\left[\\frac{x}{2}\\sqrt{x^2 - 9} - \\frac{9}{2}\\ln\\left(x + \\sqrt{x^2 - 9}\\right)\\right]_3^5 = 10 - \\frac{9}{2}\\ln 9 + \\frac{9}{2}\\ln 3 = 10 - \\frac{9}{2}\\ln 3$$\n$$A = \\frac{4}{3}\\left(10 - \\frac{9}{2}\\ln 3\\right) - \\frac{8}{3}(2) = \\frac{40 - 16}{3} - 6\\ln 3 = 8 - 6\\ln 3$$\n\nTherefore $A + 6\\ln 3 = 8$, and $3(A + 6\\ln 3) = 24$.',
  },
];
