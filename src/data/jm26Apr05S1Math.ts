import type { Question } from '../types/exam';
import { JEE_2026_05APR_S1_TEST_ID } from './jm26Apr05S1Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-05a1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_05APR_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (05 Apr Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_05APR_S1_MATH: Question[] = [
  {
    ...base(51, 'Trigonometric Functions', 'Half-Angle Sine Expression from Tangent Roots of a Quadratic', 'Moderate'),
    prompt:
      'Let $\\tan A,\\ \\tan B$, where $A, B \\in \\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$, be the roots of the quadratic equation $x^2 - 2x - 5 = 0$. Then $20\\sin^2\\left(\\dfrac{A + B}{2}\\right)$ is equal to:',
    options: ['$10 + \\sqrt{10}$', '$10 - 2\\sqrt{10}$', '$10 - 3\\sqrt{10}$', '$10 - \\sqrt{10}$'],
    correctIndex: 2,
    explanation:
      'From Vieta\'s formulas, $\\tan A + \\tan B = 2$ and $\\tan A \\tan B = -5$.\nThus:\n$$\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B} = \\frac{2}{1 - (-5)} = \\frac{1}{3}$$\n\nSince $\\tan A \\tan B = -5 < 0$, $A$ and $B$ have opposite signs, so $A + B \\in (-\\pi/2, \\pi/2)$. Combined with $\\tan(A + B) = 1/3 > 0$, we have $A + B \\in (0, \\pi/2)$, hence $\\cos(A + B) = \\dfrac{3}{\\sqrt{10}}$.\n\nTherefore:\n$$20\\sin^2\\left(\\frac{A + B}{2}\\right) = 10\\bigl(1 - \\cos(A + B)\\bigr) = 10\\left(1 - \\frac{3}{\\sqrt{10}}\\right) = 10 - 3\\sqrt{10}$$',
  },
  {
    ...base(52, 'Quadratic Equations', 'Difference of Cubes of Complex Roots', 'Easy'),
    prompt:
      'Let $a, b \\in \\mathbb{C}$. Let $\\alpha, \\beta$ be the roots of the equation $x^2 + ax + b = 0$. If $\\beta - \\alpha = \\sqrt{11}$ and $\\beta^2 - \\alpha^2 = 3i\\sqrt{11}$, then $(\\beta^3 - \\alpha^3)^2$ is equal to:',
    options: ['$160$', '$176$', '$194$', '$187$'],
    correctIndex: 1,
    explanation:
      'Dividing $\\beta^2 - \\alpha^2 = 3i\\sqrt{11}$ by $\\beta - \\alpha = \\sqrt{11}$ gives $\\beta + \\alpha = 3i$.\nFrom $(\\beta - \\alpha)^2 = (\\beta + \\alpha)^2 - 4\\alpha\\beta$:\n$$11 = -9 - 4\\alpha\\beta \\implies \\alpha\\beta = -5$$\n\nNow:\n$$\\beta^3 - \\alpha^3 = (\\beta - \\alpha)\\bigl((\\beta + \\alpha)^2 - \\alpha\\beta\\bigr) = \\sqrt{11}(-9 + 5) = -4\\sqrt{11}$$\n\nSquaring gives $(\\beta^3 - \\alpha^3)^2 = 16 \\times 11 = 176$.',
  },
  {
    ...base(53, 'Sequences and Series', 'Telescoping Sum of Reciprocals of Three Consecutive Integers', 'Easy'),
    prompt:
      '$\\displaystyle\\sum_{n=1}^{10}\\left(\\frac{528}{n(n+1)(n+2)}\\right)$ is equal to:',
    options: ['$65$', '$130$', '$220$', '$440$'],
    correctIndex: 1,
    explanation:
      'Splitting into partial fractions:\n$$\\frac{528}{n(n+1)(n+2)} = 264\\left(\\frac{1}{n(n+1)} - \\frac{1}{(n+1)(n+2)}\\right)$$\n\nThe sum telescopes:\n$$S_{10} = 264\\left(\\frac{1}{1 \\cdot 2} - \\frac{1}{11 \\cdot 12}\\right) = 264\\left(\\frac{66 - 1}{132}\\right) = 2 \\times 65 = 130$$',
  },
  {
    ...base(54, 'Sequences and Series', 'Sum of Squares of First Ten Terms of an Arithmetic Progression', 'Easy'),
    prompt:
      'Let the sum of the first $n$ terms of an A.P. be $3n^2 + 5n$. Then the sum of squares of the first $10$ terms of the A.P. is:',
    options: ['$10220$', '$12860$', '$15220$', '$19780$'],
    correctIndex: 2,
    explanation:
      'The $n$-th term is:\n$$T_n = S_n - S_{n-1} = (3n^2 + 5n) - \\bigl(3(n-1)^2 + 5(n-1)\\bigr) = 6n + 2$$\n\nSumming $T_n^2 = 36n^2 + 24n + 4$ from $n = 1$ to $10$:\n$$\\sum_{n=1}^{10} T_n^2 = 36\\left(\\frac{10 \\times 11 \\times 21}{6}\\right) + 24\\left(\\frac{10 \\times 11}{2}\\right) + 4(10) = 13860 + 1320 + 40 = 15220$$',
  },
  {
    ...base(55, 'Straight Lines', 'Orthocentre of an Equilateral Triangle Given One Vertex and Opposite Side', 'Moderate'),
    prompt:
      'In an equilateral triangle $PQR$, let the vertex $P$ be at $(3, 5)$ and the side $QR$ be along the line $x + y = 4$. If the orthocentre of the triangle $PQR$ is $(\\alpha, \\beta)$, then $9(\\alpha + \\beta)$ is equal to:',
    options: ['$16$', '$27$', '$36$', '$48$'],
    correctIndex: 3,
    explanation:
      'Let $M$ be the foot of the perpendicular from $P(3, 5)$ to $x + y - 4 = 0$:\n$$\\frac{x - 3}{1} = \\frac{y - 5}{1} = -\\frac{3 + 5 - 4}{1^2 + 1^2} = -2 \\implies M = (1, 3)$$\n\nIn an equilateral triangle, the orthocentre coincides with the centroid, which divides $PM$ in the ratio $2 : 1$:\n$$\\alpha = \\frac{2(1) + 1(3)}{3} = \\frac{5}{3}, \\qquad \\beta = \\frac{2(3) + 1(5)}{3} = \\frac{11}{3}$$\n\nHence $9(\\alpha + \\beta) = 9\\left(\\dfrac{16}{3}\\right) = 48$.',
  },
  {
    ...base(56, 'Conic Sections', 'Maximum Distance from a Point on a Circle to the Vertex of a Parabola', 'Easy'),
    prompt:
      'Let $P$ be a moving point on the circle $x^2 + y^2 - 6x - 8y + 21 = 0$. Then, the maximum distance of $P$ from the vertex of the parabola $x^2 + 6x + y + 13 = 0$ is equal to:',
    options: ['$8$', '$10$', '$12$', '$9$'],
    correctIndex: 2,
    explanation:
      'The circle $(x - 3)^2 + (y - 4)^2 = 4$ has centre $C(3, 4)$ and radius $r = 2$.\nThe parabola $(x + 3)^2 = -(y + 4)$ has vertex $V(-3, -4)$.\n\nDistance $CV = \\sqrt{(3 - (-3))^2 + (4 - (-4))^2} = \\sqrt{36 + 64} = 10$.\nTherefore, the maximum distance from $V$ to $P$ is $CV + r = 10 + 2 = 12$.',
  },
  {
    ...base(57, 'Conic Sections', 'Area of Triangle Formed by Origin, Focus and a Point on an Ellipse', 'Easy'),
    prompt:
      'Let a focus of the ellipse $E: \\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ be $S(4, 0)$ and its eccentricity be $\\dfrac{4}{5}$. If the point $P(3, \\alpha)$ lies on $E$ and $O$ is the origin, then the area of $\\triangle POS$ is equal to:',
    options: ['$12/5$', '$14/5$', '$24/5$', '$48/5$'],
    correctIndex: 2,
    explanation:
      'Since $ae = 4$ and $e = 4/5$, we get $a = 5$ and $b^2 = a^2(1 - e^2) = 25(9/25) = 9$.\nSubstituting $P(3, \\alpha)$ into $\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$:\n$$\\frac{9}{25} + \\frac{\\alpha^2}{9} = 1 \\implies \\alpha^2 = \\frac{144}{25} \\implies |\\alpha| = \\frac{12}{5}$$\n\nArea of $\\triangle POS = \\dfrac{1}{2} \\times OS \\times |\\alpha| = \\dfrac{1}{2} \\times 4 \\times \\dfrac{12}{5} = \\dfrac{24}{5}$.',
  },
  {
    ...base(58, 'Limits, Continuity and Differentiability', 'Product of Parameter Values Satisfying a Trigonometric Limit', 'Moderate'),
    prompt:
      'The product of all possible values of $\\alpha$, for which\n$$\\lim_{x \\to 0} \\left(\\frac{1 - \\cos(\\alpha x)\\cos((\\alpha + 1)x)\\cos((\\alpha + 2)x)}{\\sin^2((\\alpha + 1)x)}\\right) = 2,$$\nis:',
    options: ['$-2$', '$1$', '$-1$', '$\\dfrac{5}{4}$'],
    correctIndex: 2,
    explanation:
      'Using $\\cos(kx) = 1 - \\dfrac{k^2 x^2}{2} + O(x^4)$ and $\\sin(kx) \\sim kx$ as $x \\to 0$, the limit evaluates to:\n$$\\frac{\\alpha^2 + (\\alpha + 1)^2 + (\\alpha + 2)^2}{2(\\alpha + 1)^2} = 2$$\n\nLet $y = \\alpha + 1$. Then $(y - 1)^2 + y^2 + (y + 1)^2 = 4y^2 \\implies 3y^2 + 2 = 4y^2 \\implies y^2 = 2$.\nThus $(\\alpha + 1)^2 = 2 \\implies \\alpha^2 + 2\\alpha - 1 = 0$, whose product of roots is $-1$.',
  },
  {
    ...base(59, 'Statistics', 'Mean Deviation About the Mean of a Frequency Distribution', 'Easy'),
    prompt: 'The mean deviation about the mean for the data is equal to',
    dataTable: {
      headers: ['$x_i$', '$f_i$'],
      rows: [
        ['$5$', '$8$'],
        ['$7$', '$6$'],
        ['$9$', '$2$'],
        ['$10$', '$2$'],
        ['$12$', '$2$'],
        ['$15$', '$6$'],
      ],
    },
    options: ['$\\dfrac{40}{13}$', '$\\dfrac{42}{13}$', '$\\dfrac{44}{13}$', '$\\dfrac{46}{13}$'],
    correctIndex: 2,
    explanation:
      'Total frequency $N = 8 + 6 + 2 + 2 + 2 + 6 = 26$.\nSum $\\sum f_i x_i = 40 + 42 + 18 + 20 + 24 + 90 = 234$, so mean $\\bar{x} = \\dfrac{234}{26} = 9$.\n\nSum of absolute deviations:\n$$\\sum f_i |x_i - 9| = 8(4) + 6(2) + 2(0) + 2(1) + 2(3) + 6(6) = 32 + 12 + 0 + 2 + 6 + 36 = 88$$\n\nMean deviation about the mean $= \\dfrac{88}{26} = \\dfrac{44}{13}$.',
  },
  {
    ...base(60, 'Matrices and Determinants', 'Determinant of Adjoint of A^2 + A for a 3x3 Matrix', 'Moderate'),
    prompt:
      'Let $A$ be a $3 \\times 3$ matrix such that $A^T\\begin{bmatrix}1\\\\0\\\\1\\end{bmatrix} = \\begin{bmatrix}5\\\\2\\\\2\\end{bmatrix}$, $A^T\\begin{bmatrix}0\\\\0\\\\1\\end{bmatrix} = \\begin{bmatrix}3\\\\1\\\\1\\end{bmatrix}$, $A\\begin{bmatrix}1\\\\0\\\\1\\end{bmatrix} = \\begin{bmatrix}3\\\\4\\\\4\\end{bmatrix}$ and $A\\begin{bmatrix}0\\\\0\\\\1\\end{bmatrix} = \\begin{bmatrix}1\\\\3\\\\1\\end{bmatrix}$. If $\\det(A) = 1$, then $\\det(\\operatorname{adj}(A^2 + A))$ is equal to:',
    options: ['$16$', '$25$', '$49$', '$64$'],
    correctIndex: 3,
    explanation:
      'From the column products, $C_3 = \\begin{bmatrix}1\\\\3\\\\1\\end{bmatrix}$ and $C_1 = \\begin{bmatrix}3\\\\4\\\\4\\end{bmatrix} - \\begin{bmatrix}1\\\\3\\\\1\\end{bmatrix} = \\begin{bmatrix}2\\\\1\\\\3\\end{bmatrix}$.\nFrom the transpose products, $R_3 = \\begin{bmatrix}3 & 1 & 1\\end{bmatrix}$ and $R_1 = \\begin{bmatrix}5 & 2 & 2\\end{bmatrix} - \\begin{bmatrix}3 & 1 & 1\\end{bmatrix} = \\begin{bmatrix}2 & 1 & 1\\end{bmatrix}$.\n\nHence $A = \\begin{bmatrix}2 & 1 & 1\\\\1 & b & 3\\\\3 & 1 & 1\\end{bmatrix}$. Setting $\\det(A) = 2(b - 3) - (1 - 9) + (1 - 3b) = 3 - b = 1$ gives $b = 2$.\n\nNow $A + I = \\begin{bmatrix}3 & 1 & 1\\\\1 & 3 & 3\\\\3 & 1 & 2\\end{bmatrix}$, so $\\det(A + I) = 3(3) - 1(-7) + 1(-8) = 8$.\nThus $\\det(A^2 + A) = \\det(A)\\det(A + I) = 8$, and $\\det(\\operatorname{adj}(A^2 + A)) = 8^{3 - 1} = 64$.',
  },
  {
    ...base(61, 'Matrices and Determinants', 'Monotonicity of a Function Defined by a Homogeneous Linear System', 'Moderate'),
    prompt:
      'Consider the system of linear equations in $x, y, z$:\n$$x + 2y + tz = 0,$$\n$$6x + y + 5tz = 0,$$\n$$3x + t^2 y + f(t)z = 0,$$\nwhere $f : \\mathbb{R} \\to \\mathbb{R}$ is a differentiable function. If this system has infinitely many solutions for all $t \\in \\mathbb{R}$, then $f$',
    options: [
      'is a constant function',
      'is strictly increasing on $\\mathbb{R}$',
      'is strictly decreasing on $\\mathbb{R}$',
      'has two critical points',
    ],
    correctIndex: 1,
    explanation:
      'For infinitely many solutions for all $t \\in \\mathbb{R}$, the coefficient determinant must vanish identically:\n$$\\begin{vmatrix}1 & 2 & t\\\\6 & 1 & 5t\\\\3 & t^2 & f(t)\\end{vmatrix} = 0 \\implies (f(t) - 5t^3) - 2(6f(t) - 15t) + t(6t^2 - 3) = 0$$\n$$-11f(t) + t^3 + 27t = 0 \\implies f(t) = \\frac{t^3 + 27t}{11}$$\n\nIts derivative is $f\'(t) = \\dfrac{3t^2 + 27}{11} > 0$ for all $t \\in \\mathbb{R}$, so $f$ is strictly increasing on $\\mathbb{R}$.',
  },
  {
    ...base(62, 'Trigonometric Equations', 'Sum of Integral Values of a Parameter for Existence of Solutions', 'Easy'),
    prompt:
      'The sum of all the integral values of $p$ such that the equation $3\\sin^2 x + 12\\cos x - 3 = p$, $x \\in \\mathbb{R}$, has at least one solution, is:',
    options: ['$-54$', '$-60$', '$-75$', '$-84$'],
    correctIndex: 2,
    explanation:
      'Using $\\sin^2 x = 1 - \\cos^2 x$ and setting $t = \\cos x \\in [-1, 1]$:\n$$p = 3(1 - t^2) + 12t - 3 = -3t^2 + 12t$$\n\nSince $f\'(t) = -6t + 12 > 0$ on $[-1, 1]$, $f(t)$ increases from $f(-1) = -15$ to $f(1) = 9$.\nThe integral values of $p$ are $-15, -14, \\dots, 9$. Cancelling $-9$ through $+9$, the sum is:\n$$-15 - 14 - 13 - 12 - 11 - 10 = -75$$',
  },
  {
    ...base(63, 'Application of Derivatives', 'Minimum Value of a Function Derived from a Functional Equation', 'Moderate'),
    prompt:
      'Let $f : \\mathbb{R} \\to \\mathbb{R}$ be a differentiable function such that $f\\left(\\dfrac{x + y}{3}\\right) = \\dfrac{f(x) + f(y)}{3}$ for all $x, y \\in \\mathbb{R}$, and $f\'(0) = 3$. Then the minimum value of the function $g(x) = 3 + e^x f(x)$, is:',
    options: [
      '$3\\left(\\dfrac{e + 1}{e}\\right)$',
      '$3\\left(\\dfrac{e - 1}{e}\\right)$',
      '$\\dfrac{3 - e}{e}$',
      '$3e$',
    ],
    correctIndex: 1,
    explanation:
      'Setting $x = y = 0$ gives $f(0) = \\dfrac{2}{3}f(0) \\implies f(0) = 0$.\nDifferentiating partially with respect to $x$:\n$$\\frac{1}{3}f\'\\left(\\frac{x + y}{3}\\right) = \\frac{1}{3}f\'(x)$$\nSetting $x = 0$ gives $f\'(y/3) = f\'(0) = 3$ for all $y \\in \\mathbb{R}$, so $f(x) = 3x$.\n\nThus $g(x) = 3 + 3x e^x$, with $g\'(x) = 3 e^x(1 + x) = 0 \\implies x = -1$ (global minimum).\nTherefore $g(-1) = 3 - \\dfrac{3}{e} = 3\\left(\\dfrac{e - 1}{e}\\right)$.',
  },
  {
    ...base(64, 'Definite Integration', 'Definite Integral Involving sec^4 x and csc^2 x', 'Moderate'),
    prompt:
      'The value of the integral $\\displaystyle\\int_{\\pi/6}^{\\pi/3} \\left(\\frac{4 - \\csc^2 x}{\\cos^4 x}\\right) dx$ is:',
    options: [
      '$\\dfrac{11}{\\sqrt{3}}$',
      '$\\dfrac{16}{\\sqrt{3}}$',
      '$\\dfrac{32}{3\\sqrt{3}}$',
      '$\\dfrac{64}{3\\sqrt{3}}$',
    ],
    correctIndex: 2,
    explanation:
      'Writing $\\csc^2 x = 1 + \\cot^2 x = 1 + \\dfrac{1}{\\tan^2 x}$ and $\\sec^4 x = (1 + \\tan^2 x)\\sec^2 x$, substitute $t = \\tan x$ ($dt = \\sec^2 x\\,dx$):\n$$I = \\int_{1/\\sqrt{3}}^{\\sqrt{3}} \\left(3 - \\frac{1}{t^2}\\right)(1 + t^2)\\,dt = \\int_{1/\\sqrt{3}}^{\\sqrt{3}} \\left(3t^2 + 2 - t^{-2}\\right) dt = \\left[t^3 + 2t + \\frac{1}{t}\\right]_{1/\\sqrt{3}}^{\\sqrt{3}}$$\n\nEvaluating at the limits:\n$$I = \\left(3\\sqrt{3} + 2\\sqrt{3} + \\frac{1}{\\sqrt{3}}\\right) - \\left(\\frac{1}{3\\sqrt{3}} + \\frac{2}{\\sqrt{3}} + \\sqrt{3}\\right) = \\frac{48}{3\\sqrt{3}} - \\frac{16}{3\\sqrt{3}} = \\frac{32}{3\\sqrt{3}}$$',
  },
  {
    ...base(65, 'Definite Integration', 'Improper Integral of ln(x) / (x^2 + 4) via Tangent Substitution', 'Moderate'),
    prompt:
      'The value of the integral $\\displaystyle\\int_0^{\\infty} \\frac{\\log_e(x)}{x^2 + 4}\\,dx$ is:',
    options: [
      '$\\dfrac{\\pi \\log_e(2)}{2}$',
      '$\\dfrac{\\pi \\log_e(2)}{4}$',
      '$1 + \\pi \\log_e(2)$',
      '$2 + \\pi \\log_e(2)$',
    ],
    correctIndex: 1,
    explanation:
      'Substitute $x = 2\\tan\\theta$, $dx = 2\\sec^2\\theta\\,d\\theta$ ($\\theta$ from $0$ to $\\pi/2$):\n$$I = \\int_0^{\\pi/2} \\frac{\\log_e(2\\tan\\theta)}{4\\sec^2\\theta} (2\\sec^2\\theta)\\,d\\theta = \\frac{1}{2}\\int_0^{\\pi/2} \\log_e(2)\\,d\\theta + \\frac{1}{2}\\int_0^{\\pi/2} \\log_e(\\tan\\theta)\\,d\\theta$$\n\nBy the property $\\theta \\mapsto \\frac{\\pi}{2} - \\theta$, $\\int_0^{\\pi/2}\\log_e(\\tan\\theta)\\,d\\theta = 0$. Therefore:\n$$I = \\frac{1}{2}\\log_e(2) \\cdot \\frac{\\pi}{2} = \\frac{\\pi\\log_e(2)}{4}$$',
  },
  {
    ...base(66, 'Application of Integrals', 'Area Bounded by Hyperbola xy = 27, Parabola y = x^2 and y = 1', 'Easy'),
    prompt:
      'The area of the region $R = \\{(x, y) : xy \\le 27,\\ 1 \\le y \\le x^2\\}$ is equal to:',
    options: [
      '$78\\log_e 3 - \\dfrac{52}{3}$',
      '$54\\log_e 3 - \\dfrac{52}{3}$',
      '$54\\log_e 3 - \\dfrac{26}{3}$',
      '$54\\log_e 3 + \\dfrac{26}{3}$',
    ],
    correctIndex: 1,
    explanation:
      'The curves $y = x^2$ and $xy = 27$ intersect at $x^3 = 27 \\implies x = 3,\\ y = 9$. Integrating with respect to $y$ from $y = 1$ to $y = 9$ (with $x$ ranging from $\\sqrt{y}$ to $27/y$):\n$$A = \\int_1^9 \\left(\\frac{27}{y} - \\sqrt{y}\\right) dy = \\left[27\\log_e y - \\frac{2}{3}y^{3/2}\\right]_1^9 = (27\\log_e 9 - 18) - \\left(0 - \\frac{2}{3}\\right) = 54\\log_e 3 - \\frac{52}{3}$$',
  },
  {
    ...base(67, 'Vector Algebra', 'Magnitude of a Vector Satisfying Cross and Dot Product Conditions', 'Moderate'),
    prompt:
      'Let $\\vec{a} = \\sqrt{7}\\hat{i} + \\hat{j} - \\hat{k}$ and $\\vec{b} = \\hat{j} + 2\\hat{k}$. If $\\vec{r}$ is a vector such that $\\vec{r} \\times \\vec{a} + \\vec{a} \\times \\vec{b} = \\vec{0}$ and $\\vec{r} \\cdot \\vec{a} = 0$, then $|3\\vec{r}|^2$ is equal to:',
    options: ['$44$', '$54$', '$86$', '$132$'],
    correctIndex: 0,
    explanation:
      'From $(\\vec{r} - \\vec{b}) \\times \\vec{a} = \\vec{0}$, we get $\\vec{r} = \\vec{b} + \\lambda\\vec{a}$.\nTaking the dot product with $\\vec{a}$ and using $\\vec{r} \\cdot \\vec{a} = 0$:\n$$\\lambda = -\\frac{\\vec{b} \\cdot \\vec{a}}{|\\vec{a}|^2} = -\\frac{0 + 1 - 2}{7 + 1 + 1} = \\frac{1}{9}$$\n\nNow $|\\vec{r}|^2 = |\\vec{b}|^2 + \\lambda^2 |\\vec{a}|^2 + 2\\lambda(\\vec{b} \\cdot \\vec{a}) = 5 + \\dfrac{1}{81}(9) + \\dfrac{2}{9}(-1) = 5 - \\dfrac{1}{9} = \\dfrac{44}{9}$.\nHence $|3\\vec{r}|^2 = 9|\\vec{r}|^2 = 44$.',
  },
  {
    ...base(68, 'Three Dimensional Geometry', 'Distance of Point of Intersection of Two 3D Lines from the Origin', 'Easy'),
    prompt:
      'The square of the distance of the point of intersection of the lines $\\vec{r} = (\\hat{i} + \\hat{j} - \\hat{k}) + \\lambda(a\\hat{i} - \\hat{j})$, $a \\neq 0$ and $\\vec{r} = (4\\hat{i} - \\hat{k}) + \\mu(2\\hat{i} + a\\hat{k})$ from the origin is:',
    options: ['$5$', '$10$', '$17$', '$26$'],
    correctIndex: 2,
    explanation:
      'Equating $\\hat{i}, \\hat{j}, \\hat{k}$ components at the point of intersection:\n- $\\hat{j}$: $1 - \\lambda = 0 \\implies \\lambda = 1$\n- $\\hat{k}$: $-1 = -1 + a\\mu \\implies \\mu = 0$ (since $a \\neq 0$)\n- $\\hat{i}$: $1 + a(1) = 4 + 2(0) \\implies a = 3$\n\nSubstituting $\\mu = 0$ gives the point of intersection $(4, 0, -1)$. Its squared distance from the origin is $4^2 + 0^2 + (-1)^2 = 17$.',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Squared Perpendicular Distance from a Point to a Line in Space', 'Easy'),
    prompt:
      'The square of the distance of the point $P(5, 6, 7)$ from the line $\\dfrac{x - 2}{2} = \\dfrac{y - 5}{3} = \\dfrac{z - 2}{4}$ is equal to:',
    options: ['$3$', '$5$', '$6$', '$8$'],
    correctIndex: 2,
    explanation:
      'A general point on the line is $Q(2\\lambda + 2,\\ 3\\lambda + 5,\\ 4\\lambda + 2)$, so $\\overrightarrow{PQ} = (2\\lambda - 3,\\ 3\\lambda - 1,\\ 4\\lambda - 5)$.\nUsing $\\overrightarrow{PQ} \\perp (2, 3, 4)$:\n$$2(2\\lambda - 3) + 3(3\\lambda - 1) + 4(4\\lambda - 5) = 0 \\implies 29\\lambda - 29 = 0 \\implies \\lambda = 1$$\n\nThus $Q = (4, 8, 6)$, and $PQ^2 = (5 - 4)^2 + (6 - 8)^2 + (7 - 6)^2 = 1 + 4 + 1 = 6$.',
  },
  {
    ...base(70, 'Probability', 'Bayes\' Theorem for Consecutive Visible Letters on a Postmark', 'Moderate'),
    prompt:
      'A letter is known to have arrived by post either from KANPUR or from ANANTPUR. On the envelope just two consecutive letters AN are visible. The probability that the letter came from ANANTPUR, is:',
    options: ['$\\dfrac{7}{10}$', '$\\dfrac{10}{17}$', '$\\dfrac{12}{19}$', '$\\dfrac{7}{19}$'],
    correctIndex: 1,
    explanation:
      'Let $E_1$ = KANPUR, $E_2$ = ANANTPUR, with $P(E_1) = P(E_2) = 1/2$.\n- KANPUR has $5$ consecutive letter pairs (KA, AN, NP, PU, UR), of which $1$ is AN: $P(\\text{AN} \\mid E_1) = 1/5$.\n- ANANTPUR has $7$ consecutive letter pairs (AN, NA, AN, NT, TP, PU, UR), of which $2$ are AN: $P(\\text{AN} \\mid E_2) = 2/7$.\n\nBy Bayes\' theorem:\n$$P(E_2 \\mid \\text{AN}) = \\frac{2/7}{1/5 + 2/7} = \\frac{2/7}{17/35} = \\frac{10}{17}$$',
  },
  {
    ...base(71, 'Permutations and Combinations', 'Number of Ways to Win a First-to-5-Wins Series', 'Easy', 'numerical'),
    prompt:
      'Two players $A$ and $B$ play a series of games of badminton. The player, who wins $5$ games first, wins the series. Assuming that no game ends in a draw, the number of ways, in which player $A$ wins the series is ___.',
    numericalAnswer: '126',
    explanation:
      'If $A$ wins the series on the $n$-th game ($n \\in \\{5, 6, 7, 8, 9\\}$), then $A$ wins the $n$-th game and exactly $4$ of the first $n - 1$ games, which happens in $\\binom{n-1}{4}$ ways.\n\nTotal ways by the hockey-stick identity:\n$$\\binom{4}{4} + \\binom{5}{4} + \\binom{6}{4} + \\binom{7}{4} + \\binom{8}{4} = \\binom{9}{5} = 126$$',
  },
  {
    ...base(72, 'Binomial Theorem', 'Exponent n When Sum of Two Specific Binomial Coefficients Vanishes', 'Moderate', 'numerical'),
    prompt:
      'If the sum of the coefficients of $x^7$ and $x^{14}$ in the expansion of $\\left(\\dfrac{1}{x^3} - x^4\\right)^n$, $x \\neq 0$, is zero, then the value of $n$ is ___.',
    numericalAnswer: '21',
    explanation:
      'The general term is $T_{r+1} = (-1)^r \\binom{n}{r} x^{7r - 3n}$.\n- For $x^7$: $7r_1 - 3n = 7 \\implies r_1 = \\dfrac{3n + 7}{7}$.\n- For $x^{14}$: $7r_2 - 3n = 14 \\implies r_2 = r_1 + 1$.\n\nSince $(-1)^{r_1}\\binom{n}{r_1} + (-1)^{r_1+1}\\binom{n}{r_1+1} = 0$, we need $\\binom{n}{r_1} = \\binom{n}{r_1+1} \\implies r_1 + (r_1 + 1) = n$.\nSubstituting $r_1 = \\dfrac{3n + 7}{7}$:\n$$\\frac{6n + 14}{7} + 1 = n \\implies 6n + 21 = 7n \\implies n = 21$$',
  },
  {
    ...base(73, 'Inverse Trigonometric Functions', 'Telescoping Sum of Arctangent Series', 'Moderate', 'numerical'),
    prompt:
      'If $\\dfrac{\\pi}{4} + \\displaystyle\\sum_{p=1}^{11} \\tan^{-1}\\left(\\frac{2^{p-1}}{1 + 2^{2p-1}}\\right) = \\alpha$, then $\\tan \\alpha$ is equal to ___.',
    numericalAnswer: '2048',
    explanation:
      'Rewrite the $p$-th term using $2^p - 2^{p-1} = 2^{p-1}$ and $2^p \\cdot 2^{p-1} = 2^{2p-1}$:\n$$\\tan^{-1}\\left(\\frac{2^p - 2^{p-1}}{1 + 2^p \\cdot 2^{p-1}}\\right) = \\tan^{-1}(2^p) - \\tan^{-1}(2^{p-1})$$\n\nSumming from $p = 1$ to $11$ telescopes to $\\tan^{-1}(2^{11}) - \\tan^{-1}(1) = \\tan^{-1}(2^{11}) - \\dfrac{\\pi}{4}$.\nHence $\\alpha = \\dfrac{\\pi}{4} + \\tan^{-1}(2^{11}) - \\dfrac{\\pi}{4} = \\tan^{-1}(2^{11})$, giving $\\tan\\alpha = 2^{11} = 2048$.',
  },
  {
    ...base(74, 'Permutations and Combinations', 'Counting Constrained Bijections on a Six-Element Set', 'Moderate', 'numerical'),
    prompt:
      'Let $A = \\{1, 2, 3, 4, 5, 6\\}$. The number of one-one functions $f : A \\to A$ such that $f(1) \\ge 3$, $f(3) \\le 4$ and $f(2) + f(3) = 5$, is ___.',
    numericalAnswer: '72',
    explanation:
      'The valid ordered pairs $(f(2), f(3))$ with $f(2) + f(3) = 5$ (all automatically satisfying $f(3) \\le 4$) are $(1, 4), (2, 3), (3, 2), (4, 1)$ — $4$ pairs.\n\nIn every pair, exactly one of the two assigned values is in $\\{3, 4, 5, 6\\}$ (either $3$ or $4$), leaving exactly $3$ choices for $f(1) \\ge 3$.\nThe remaining $3$ elements of $A$ can be mapped bijectively in $3! = 6$ ways.\n\nTotal number of such one-one functions $= 4 \\times 3 \\times 6 = 72$.',
  },
  {
    ...base(75, 'Differential Equations', 'Homogeneous ODE Linked to Circle Radius Bounds (Officially Dropped)', 'Challenging', 'numerical'),
    prompt:
      'Let $y = y(x)$ be the solution of the differential equation $x\\sin\\left(\\dfrac{y}{x}\\right) dy = \\left(y\\sin\\left(\\dfrac{y}{x}\\right) - x\\right) dx$, $y(1) = \\dfrac{\\pi}{2}$ and let $\\alpha = \\cos\\left(\\dfrac{y(e^{12})}{e^{12}}\\right)$. Then the number of integral values of $p$, for which the equation $x^2 + y^2 - 2px + 2py + \\alpha + 2 = 0$ represents a circle of radius $r \\le 6$, is ___.',
    numericalAnswer: '6',
    isDropped: true,
    explanation:
      'Note: NTA officially dropped this question in its final answer key and awarded full marks to all candidates (because $\\cos(y/x) = \\ln|x|$ gives $\\ln(e^{12}) = 12 > 1$, which lies outside the range $[-1, 1]$ of cosine).\n\nFormally rearranging the ODE:\n$$\\sin\\left(\\frac{y}{x}\\right)\\frac{x\\,dy - y\\,dx}{x^2} = -\\frac{dx}{x} \\implies \\cos\\left(\\frac{y}{x}\\right) = \\ln|x| + C$$\nFrom $y(1) = \\pi/2$, $C = 0$, giving $\\alpha = \\ln(e^{12}) = 12$.\n\nThen the circle $x^2 + y^2 - 2px + 2py + 14 = 0$ has $r = \\sqrt{2p^2 - 14}$. For $0 < r \\le 6$, we need $7 < p^2 \\le 25$, giving $p \\in \\{-5, -4, -3, 3, 4, 5\\}$ ($6$ integral values).',
  },
];
