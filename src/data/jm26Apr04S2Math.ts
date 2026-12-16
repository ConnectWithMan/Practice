import type { Question } from '../types/exam';
import { JEE_2026_04APR_S2_TEST_ID } from './jm26Apr04S2Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-04a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_04APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (04 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_04APR_S2_MATH: Question[] = [
  {
    ...base(51, 'Quadratic Equations', 'Integral Parameter Values Giving Two Positive Real Roots', 'Easy'),
    prompt:
      'If the quadratic equation $(\\lambda + 2)x^2 - 3\\lambda x + 4\\lambda = 0,\\; \\lambda \\ne -2$, has two positive roots, then the number of possible integral values of $\\lambda$ is:',
    options: ['$1$', '$2$', '$3$', '$4$'],
    correctIndex: 1,
    explanation:
      'For two positive real roots:\n1. Discriminant $D = 9\\lambda^2 - 16\\lambda(\\lambda + 2) = -\\lambda(7\\lambda + 32) \\ge 0 \\implies \\lambda \\in \\left[-\\dfrac{32}{7}, 0\\right]$.\n2. Sum of roots $= \\dfrac{3\\lambda}{\\lambda + 2} > 0 \\implies \\lambda \\in (-\\infty, -2) \\cup (0, \\infty)$.\n3. Product of roots $= \\dfrac{4\\lambda}{\\lambda + 2} > 0 \\implies \\lambda \\in (-\\infty, -2) \\cup (0, \\infty)$.\n\nIntersection gives $\\lambda \\in \\left[-\\dfrac{32}{7}, -2\\right)$, whose integer values are $-4$ and $-3$ (**$2$ values**).',
  },
  {
    ...base(52, 'Definite Integration', 'Definite Integral of a Real Cubic Polynomial Reconstructed from Complex Roots', 'Easy'),
    prompt:
      'If $\\alpha = 1$ and $\\beta = 1 + i\\sqrt{2}$, where $i = \\sqrt{-1}$ are two roots of the equation $x^3 + ax^2 + bx + c = 0,\\; a, b, c \\in \\mathbb{R}$, then $\\int_{-1}^{1} (x^3 + ax^2 + bx + c)\\,dx$ is equal to:',
    options: ['$-2$', '$-4$', '$-8$', '$-10$'],
    correctIndex: 2,
    explanation:
      'Since coefficients are real, the third root is $\\bar{\\beta} = 1 - i\\sqrt{2}$. Thus:\n$$x^3 + ax^2 + bx + c = (x - 1)\\left((x - 1)^2 + 2\\right) = (x - 1)(x^2 - 2x + 3) = x^3 - 3x^2 + 5x - 3$$\n\nOdd powers vanish over $[-1, 1]$:\n$$\\int_{-1}^{1} (x^3 - 3x^2 + 5x - 3)\\,dx = 2\\int_{0}^{1} (-3x^2 - 3)\\,dx = 2\\left[-x^3 - 3x\\right]_0^1 = 2(-4) = -8$$',
  },
  {
    ...base(53, 'Complex Numbers', 'Sum of Squared Distances from Roots of a Quadratic to -i*sqrt(3)', 'Easy'),
    prompt:
      'Let $S = \\{z \\in \\mathbb{C} : z^2 + 4z + 16 = 0\\}$. Then $\\sum_{z \\in S} |z + \\sqrt{3}i|^2$ is equal to:',
    options: ['$42$', '$23$', '$27$', '$38$'],
    correctIndex: 3,
    explanation:
      'Solving $z^2 + 4z + 16 = 0$ gives $z_1 = -2 + 2\\sqrt{3}i$ and $z_2 = -2 - 2\\sqrt{3}i$.\n- $|z_1 + \\sqrt{3}i|^2 = |-2 + 3\\sqrt{3}i|^2 = 4 + 27 = 31$.\n- $|z_2 + \\sqrt{3}i|^2 = |-2 - \\sqrt{3}i|^2 = 4 + 3 = 7$.\n\nSum $= 31 + 7 = 38$.',
  },
  {
    ...base(54, 'Permutations and Combinations', 'Counting Non-Negative Integer Solutions to a + b + 2c = 22', 'Easy'),
    prompt:
      'Let $A = \\{(a, b, c) : a, b, c \\text{ are non-negative integers and } a + b + 2c = 22\\}$. Then $n(A)$ is equal to:',
    options: ['$121$', '$124$', '$144$', '$169$'],
    correctIndex: 2,
    explanation:
      'For each integer $c \\in \\{0, 1, \\dots, 11\\}$, $a + b = 22 - 2c$ has $(22 - 2c) + 1 = 23 - 2c$ non-negative integer solutions.\n\nSumming over $c = 0, \\dots, 11$:\n$$n(A) = 23 + 21 + 19 + \\dots + 1 = 12^2 = 144$$',
  },
  {
    ...base(55, 'Sequences and Series', 'Evaluating Exponential-Logarithmic Expressions from Infinite Geometric Series', 'Easy'),
    prompt:
      'Let $\\alpha = \\dfrac{1}{4} + \\dfrac{1}{8} + \\dfrac{1}{16} + \\dots \\infty$ and $\\beta = \\dfrac{1}{3} + \\dfrac{1}{9} + \\dfrac{1}{27} + \\dots \\infty$. Then the value of $(0.2)^{\\log_{\\sqrt{5}}(\\alpha)} + (0.04)^{\\log_5(\\beta)}$ is equal to:',
    options: ['$4$', '$5$', '$8$', '$25$'],
    correctIndex: 2,
    explanation:
      'Summing the infinite geometric progressions:\n$$\\alpha = \\frac{1/4}{1 - 1/2} = \\frac{1}{2}, \\qquad \\beta = \\frac{1/3}{1 - 1/3} = \\frac{1}{2}$$\n\nNow evaluate each term:\n- $(0.2)^{\\log_{\\sqrt{5}}(1/2)} = (5^{-1})^{2\\log_5(1/2)} = 5^{\\log_5(4)} = 4$\n- $(0.04)^{\\log_5(1/2)} = (5^{-2})^{\\log_5(1/2)} = 5^{\\log_5(4)} = 4$\n\nTotal $= 4 + 4 = 8$.',
  },
  {
    ...base(56, 'Binomial Theorem', 'Term Independent of x in a Binomial Expansion', 'Easy'),
    prompt:
      'In the expansion of $\\left(9x - \\dfrac{1}{3\\sqrt{x}}\\right)^{18},\\; x > 0$, if the term independent of $x$ is $(221)k$, then $k$ is equal to:',
    options: ['$84$', '$78$', '$168$', '$198$'],
    correctIndex: 0,
    explanation:
      'General term: $T_{r+1} = {}^{18}C_r (9x)^{18-r} \\left(-\\dfrac{1}{3\\sqrt{x}}\\right)^r = {}^{18}C_r \\cdot 3^{36-3r} (-1)^r x^{18 - 3r/2}$.\n\nSetting $18 - \\dfrac{3r}{2} = 0$ gives $r = 12$. Then:\n$$T_{13} = {}^{18}C_{12} \\cdot 3^0 (-1)^{12} = {}^{18}C_6 = 18564 = 221 \\times 84 \\implies k = 84$$',
  },
  {
    ...base(57, 'Circles', 'Sum of Ordinates of Points on a Line Determined by Centroid and Circle Constraints', 'Moderate'),
    prompt:
      'Let $P(3\\cos\\alpha, 2\\sin\\alpha),\\; \\alpha \\ne 0$, be a point on the ellipse $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$, $Q$ be a point on the circle $x^2 + y^2 - 14x - 14y + 82 = 0$ and $R$ be a point on the line $x + y = 5$ such that the centroid of the triangle $PQR$ is $\\left(2 + \\cos\\alpha,\\; 3 + \\dfrac{2}{3}\\sin\\alpha\\right)$. Then the sum of the ordinates of all possible points $R$ is:',
    options: ['$6$', '$2$', '$4$', '$8$'],
    correctIndex: 3,
    explanation:
      'From the centroid coordinates:\n$$x_Q + x_R = 6, \\qquad y_Q + y_R = 9$$\n\nSince $R$ lies on $x + y = 5$, $x_R = 5 - y_R$, giving $x_Q = y_R + 1$ and $y_Q = 9 - y_R$. Substituting into the circle $(x - 7)^2 + (y - 7)^2 = 16$:\n$$(y_R - 6)^2 + (2 - y_R)^2 = 16 \\implies 2y_R^2 - 16y_R + 24 = 0 \\implies y_R^2 - 8y_R + 12 = 0$$\n\nThe roots are $y_R = 2$ and $y_R = 6$, whose sum is $8$.',
  },
  {
    ...base(58, 'Conic Sections', 'Finding Vertical Chord Position on a Hyperbola from Triangle Area', 'Moderate'),
    prompt:
      'Let $H : \\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$ be a hyperbola such that the distance between its foci is $6$ and the distance between its directrices is $\\dfrac{8}{3}$. If the line $x = \\alpha$ intersects the hyperbola $H$ at the points $A$ and $B$ such that the area of the triangle $AOB$ is $4\\sqrt{15}$, where $O$ is the origin, then $\\alpha^2$ equals',
    options: ['$12$', '$16$', '$24$', '$25$'],
    correctIndex: 1,
    explanation:
      'From $2ae = 6 \\implies ae = 3$ and $\\dfrac{2a}{e} = \\dfrac{8}{3} \\implies \\dfrac{a}{e} = \\dfrac{4}{3}$, multiplying gives $a^2 = 4$ and $e^2 = \\dfrac{9}{4}$, so $b^2 = a^2(e^2 - 1) = 5$.\n\nThe line $x = \\alpha$ meets $\\dfrac{x^2}{4} - \\dfrac{y^2}{5} = 1$ at $y = \\pm\\dfrac{\\sqrt{5(\\alpha^2 - 4)}}{2}$, so:\n$$\\text{Area}(\\triangle AOB) = \\frac{1}{2}|\\alpha| \\cdot \\sqrt{5(\\alpha^2 - 4)} = 4\\sqrt{15} \\implies \\alpha^2(\\alpha^2 - 4) = 192$$\n$$(\\alpha^2 - 16)(\\alpha^2 + 12) = 0 \\implies \\alpha^2 = 16$$',
  },
  {
    ...base(59, 'Statistics', 'Standard Deviation of Ten Observations from Shifted Sum-of-Squares Data', 'Easy'),
    prompt:
      'For $10$ observations $x_1, x_2, \\dots, x_{10}$, if $\\sum_{i=1}^{10}(x_i + 2)^2 = 180$ and $\\sum_{i=1}^{10}(x_i - 1)^2 = 90$, then their standard deviation is:',
    options: ['$2$', '$\\sqrt{3}$', '$2\\sqrt{2}$', '$3$'],
    correctIndex: 3,
    explanation:
      'Expanding both sums ($n = 10$):\n- $\\sum x_i^2 + 4\\sum x_i + 40 = 180 \\implies \\sum x_i^2 + 4\\sum x_i = 140$\n- $\\sum x_i^2 - 2\\sum x_i + 10 = 90 \\implies \\sum x_i^2 - 2\\sum x_i = 80$\n\nSubtracting gives $6\\sum x_i = 60 \\implies \\sum x_i = 10$, and $\\sum x_i^2 = 100$. Thus:\n$$\\sigma = \\sqrt{\\frac{100}{10} - \\left(\\frac{10}{10}\\right)^2} = \\sqrt{10 - 1} = 3$$',
  },
  {
    ...base(60, 'Matrices and Determinants', 'Largest Eigenvalue of a 3x3 Matrix and Circle Intersections with Coordinate Axes', 'Moderate'),
    prompt:
      'Let $A = \\begin{bmatrix} 1 & 2 & 7 \\\\ 4 & -2 & 8 \\\\ 3 & 8 & -7 \\end{bmatrix}$ and $\\det(A - \\alpha I) = 0$, where $\\alpha$ is a real number. If the largest possible value of $\\alpha$ is $p$, then the circle $(x - p)^2 + (y - 2p)^2 = 320$, intersects the co-ordinate axes at',
    options: ['$1$ point', '$2$ points', '$3$ points', '$4$ points'],
    correctIndex: 2,
    explanation:
      'Expanding $\\det(A - \\alpha I) = 0$ yields:\n$$\\alpha^3 + 8\\alpha^2 - 88\\alpha - 320 = (\\alpha - 8)(\\alpha^2 + 16\\alpha + 40) = 0$$\n\nThe eigenvalues are $8$ and $-8 \\pm 2\\sqrt{6}$, so the largest is $p = 8$.\n\nThe circle $(x - 8)^2 + (y - 16)^2 = 320$ passes through the origin ($64 + 256 = 320$) and meets the axes at $(0, 0)$, $(16, 0)$, and $(0, 32)$ — **$3$ distinct points**.',
  },
  {
    ...base(61, 'Matrices and Determinants', 'Parameters for Infinitely Many Solutions of a 3x3 Linear System', 'Easy'),
    prompt:
      'If the system of equations:\n$x + y + z = 5$\n$x + 2y + 3z = 9$\n$x + 3y + \\lambda z = \\mu$\nhas infinitely many solutions, then the value of $\\lambda + \\mu$ is:',
    options: ['$16$', '$18$', '$19$', '$21$'],
    correctIndex: 1,
    explanation:
      'For infinitely many solutions, $\\Delta = 0$ and $\\Delta_x = \\Delta_y = \\Delta_z = 0$:\n$$\\Delta = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 3 & \\lambda \\end{vmatrix} = \\lambda - 5 = 0 \\implies \\lambda = 5$$\n$$\\Delta_z = \\begin{vmatrix} 1 & 1 & 5 \\\\ 1 & 2 & 9 \\\\ 1 & 3 & \\mu \\end{vmatrix} = \\mu - 13 = 0 \\implies \\mu = 13$$\n\nHence $\\lambda + \\mu = 5 + 13 = 18$.',
  },
  {
    ...base(62, 'Relations and Functions', 'Solving a Quadratic Functional Equation and Evaluating a Finite Sum', 'Easy'),
    prompt:
      'Let for some $\\alpha \\in \\mathbb{R}$, $f : \\mathbb{R} \\to \\mathbb{R}$ be a function satisfying $f(x + y) = f(x) + 2y^2 + y + \\alpha xy$ for all $x, y \\in \\mathbb{R}$. If $f(0) = -1$ and $f(1) = 2$, then the value of $\\sum_{n=1}^{5}(\\alpha + f(n))$ is:',
    options: ['$110$', '$140$', '$150$', '$170$'],
    correctIndex: 1,
    explanation:
      'Setting $x = 0$ gives $f(y) = f(0) + 2y^2 + y = 2y^2 + y - 1$ (which satisfies $f(1) = 2$). Substituting $f(x) = 2x^2 + x - 1$ into $f(x + y)$:\n$$2(x + y)^2 + (x + y) - 1 = (2x^2 + x - 1) + 2y^2 + y + 4xy \\implies \\alpha = 4$$\n\nTherefore:\n$$\\sum_{n=1}^{5}(4 + 2n^2 + n - 1) = \\sum_{n=1}^{5}(2n^2 + n + 3) = 2(55) + 15 + 15 = 140$$',
  },
  {
    ...base(63, 'Relations and Functions', 'Solving Equations Involving a Strictly Increasing Function and Its Inverse', 'Moderate'),
    prompt:
      'For the function $f : [1, \\infty) \\to [1, \\infty)$ defined by $f(x) = (x - 1)^4 + 1$, among the two statements:\n(I) The set $S = \\{x \\in [1, \\infty) : f(x) = f^{-1}(x)\\}$ contains exactly two elements, and\n(II) The set $S = \\{x \\in [1, \\infty) : f(x) = f^{-1}(x + 1)\\}$ is an empty set,',
    options: ['only (I) is TRUE', 'only (II) is TRUE', 'both (I) and (II) are TRUE', 'neither (I) nor (II) is TRUE'],
    correctIndex: 0,
    explanation:
      'Here $f(x) = (x - 1)^4 + 1$ is strictly increasing on $[1, \\infty)$, with inverse $f^{-1}(x) = (x - 1)^{1/4} + 1$.\n- **(I) is TRUE:** For a strictly increasing function, $f(x) = f^{-1}(x) \\iff f(x) = x \\iff (x - 1)^4 = x - 1 \\implies x = 1, 2$ (exactly two elements).\n- **(II) is FALSE:** $f(x) = f^{-1}(x + 1)$ reduces to $g(x) = (x - 1)^4 - x^{1/4} = 0$. Since $g(2) = 1 - 2^{1/4} < 0$ and $g(3) = 16 - 3^{1/4} > 0$, by IVT there is a root in $(2, 3)$, so the set is non-empty.',
  },
  {
    ...base(64, 'Applications of Derivatives', 'Maximum Value of 16 sin(x/2) cos^3(x/2) on [0, pi]', 'Easy'),
    prompt: '$\\max\\; 16\\sin\\left(\\dfrac{x}{2}\\right)\\cos^3\\left(\\dfrac{x}{2}\\right)$ for $0 \\le x \\le \\pi$, is equal to:',
    options: ['$\\dfrac{3\\sqrt{3}}{2}$', '$3\\sqrt{3}$', '$4\\sqrt{3}$', '$6\\sqrt{3}$'],
    correctIndex: 1,
    explanation:
      'Let $\\theta = \\dfrac{x}{2} \\in \\left[0, \\dfrac{\\pi}{2}\\right]$ and $f(\\theta) = 16\\sin\\theta\\cos^3\\theta$. Differentiating:\n$$f\'(\\theta) = 16\\cos^2\\theta(\\cos^2\\theta - 3\\sin^2\\theta) = 0 \\implies \\tan\\theta = \\frac{1}{\\sqrt{3}} \\implies \\theta = \\frac{\\pi}{6}$$\n\nMaximum value:\n$$f\\left(\\frac{\\pi}{6}\\right) = 16\\left(\\frac{1}{2}\\right)\\left(\\frac{\\sqrt{3}}{2}\\right)^3 = 8 \\cdot \\frac{3\\sqrt{3}}{8} = 3\\sqrt{3}$$',
  },
  {
    ...base(65, 'Definite Integration', 'Definite Integral of arccot(1 + x + x^2) via Telescoping arctan Identity', 'Moderate'),
    prompt: 'The integral $\\int_{0}^{1} \\cot^{-1}(1 + x + x^2)\\,dx$ is equal to:',
    options: [
      '$2\\tan^{-1} 2 + \\dfrac{1}{2}\\log_e\\left(\\dfrac{5}{4}\\right) + \\dfrac{\\pi}{2}$',
      '$2\\tan^{-1} 2 + \\dfrac{1}{2}\\log_e\\left(\\dfrac{5}{4}\\right) - \\dfrac{\\pi}{2}$',
      '$2\\tan^{-1} 2 - \\dfrac{1}{2}\\log_e\\left(\\dfrac{5}{4}\\right) + \\dfrac{\\pi}{2}$',
      '$2\\tan^{-1} 2 - \\dfrac{1}{2}\\log_e\\left(\\dfrac{5}{4}\\right) - \\dfrac{\\pi}{2}$',
    ],
    correctIndex: 3,
    explanation:
      'Rewrite $\\cot^{-1}(1 + x + x^2) = \\tan^{-1}\\left(\\dfrac{(x + 1) - x}{1 + (x + 1)x}\\right) = \\tan^{-1}(x + 1) - \\tan^{-1} x$:\n$$I = \\int_1^2 \\tan^{-1} x\\,dx - \\int_0^1 \\tan^{-1} x\\,dx$$\n\nUsing $\\int \\tan^{-1} x\\,dx = x\\tan^{-1} x - \\dfrac{1}{2}\\log_e(1 + x^2)$:\n$$I = \\left(2\\tan^{-1} 2 - \\frac{1}{2}\\log_e 5 - \\frac{\\pi}{4} + \\frac{1}{2}\\log_e 2\\right) - \\left(\\frac{\\pi}{4} - \\frac{1}{2}\\log_e 2\\right) = 2\\tan^{-1} 2 - \\frac{1}{2}\\log_e\\left(\\frac{5}{4}\\right) - \\frac{\\pi}{2}$$',
  },
  {
    ...base(66, 'Area Under Curves', 'Area Bounded Between Two Horizontal Parabolas', 'Easy'),
    prompt: 'The area of the region bounded by the curves $x + 3y^2 = 0$ and $x + 4y^2 = 1$ is equal to:',
    options: ['$\\dfrac{1}{3}$', '$\\dfrac{2}{3}$', '$\\dfrac{4}{3}$', '$\\dfrac{5}{3}$'],
    correctIndex: 2,
    explanation:
      'The curves $x = -3y^2$ and $x = 1 - 4y^2$ intersect where $-3y^2 = 1 - 4y^2 \\implies y = \\pm 1$.\n\nIntegrating with respect to $y$:\n$$A = \\int_{-1}^{1} \\left[(1 - 4y^2) - (-3y^2)\\right]\\,dy = 2\\int_0^1 (1 - y^2)\\,dy = 2\\left(1 - \\frac{1}{3}\\right) = \\frac{4}{3}$$',
  },
  {
    ...base(67, 'Differential Equations', 'First-Order Linear Differential Equation with Rational-Exponential Integrating Factor', 'Moderate'),
    prompt:
      'Let $y = y(x)$ be the solution of the differential equation:\n$$\\frac{dy}{dx} + \\left(\\frac{6x^2 + (3x^2 + 2x^3 + 4)e^{-2x}}{(x^3 + 2)(2 + e^{-2x})}\\right)y = 2 + e^{-2x},\\; x \\in (-1, 2),$$\nsatisfying $y(0) = \\dfrac{3}{2}$. If $y(1) = \\alpha(2 + e^{-2})$, then $\\alpha$ is equal to:',
    options: ['$\\dfrac{13}{8}$', '$\\dfrac{6}{13}$', '$\\dfrac{12}{13}$', '$\\dfrac{13}{12}$'],
    correctIndex: 3,
    explanation:
      'Split the coefficient of $y$:\n$$P(x) = \\frac{3x^2(2 + e^{-2x}) + 2e^{-2x}(x^3 + 2)}{(x^3 + 2)(2 + e^{-2x})} = \\frac{3x^2}{x^3 + 2} + \\frac{2e^{-2x}}{2 + e^{-2x}}$$\n\nIntegrating factor:\n$$\\text{IF} = e^{\\ln(x^3 + 2) - \\ln(2 + e^{-2x})} = \\frac{x^3 + 2}{2 + e^{-2x}}$$\n\nMultiplying and integrating: $y\\left(\\dfrac{x^3 + 2}{2 + e^{-2x}}\\right) = \\int (x^3 + 2)\\,dx = \\dfrac{x^4}{4} + 2x + C$. From $y(0) = \\dfrac{3}{2}$, $C = 1$. At $x = 1$, $y(1)\\dfrac{3}{2 + e^{-2}} = \\dfrac{13}{4} \\implies y(1) = \\dfrac{13}{12}(2 + e^{-2})$, so $\\alpha = \\dfrac{13}{12}$.',
  },
  {
    ...base(68, 'Vector Algebra', 'Solving for a Scalar Coefficient Using Dot Products with Non-Orthogonal Unit Vectors', 'Easy'),
    prompt:
      'Let $\\hat{u}$ and $\\hat{v}$ be unit vectors inclined at an acute angle such that $|\\hat{u} \\times \\hat{v}| = \\dfrac{\\sqrt{3}}{2}$. If $\\vec{A} = \\lambda\\hat{u} + \\hat{v} + (\\hat{u} \\times \\hat{v})$, then $\\lambda$ is equal to:',
    options: [
      '$\\dfrac{4}{3}(\\vec{A} \\cdot \\hat{u}) - \\dfrac{2}{3}(\\vec{A} \\cdot \\hat{v})$',
      '$\\dfrac{2}{3}(\\vec{A} \\cdot \\hat{u}) - \\dfrac{1}{3}(\\vec{A} \\cdot \\hat{v})$',
      '$\\dfrac{4}{3}(\\vec{A} \\cdot \\hat{u}) + \\dfrac{2}{3}(\\vec{A} \\cdot \\hat{v})$',
      '$(\\vec{A} \\cdot \\hat{u}) - \\dfrac{1}{2}(\\vec{A} \\cdot \\hat{v})$',
    ],
    correctIndex: 0,
    explanation:
      'Since $|\\hat{u} \\times \\hat{v}| = \\sin\\theta = \\dfrac{\\sqrt{3}}{2}$ and $\\theta$ is acute, $\\theta = \\dfrac{\\pi}{3}$ and $\\hat{u} \\cdot \\hat{v} = \\dfrac{1}{2}$.\n\nTaking dot products of $\\vec{A} = \\lambda\\hat{u} + \\hat{v} + (\\hat{u} \\times \\hat{v})$ with $\\hat{u}$ and $\\hat{v}$:\n- $\\vec{A} \\cdot \\hat{u} = \\lambda + \\dfrac{1}{2}$\n- $\\vec{A} \\cdot \\hat{v} = \\dfrac{\\lambda}{2} + 1$\n\nEliminating the constant via $2(\\vec{A} \\cdot \\hat{u}) - (\\vec{A} \\cdot \\hat{v}) = \\dfrac{3\\lambda}{2}$ gives:\n$$\\lambda = \\frac{4}{3}(\\vec{A} \\cdot \\hat{u}) - \\frac{2}{3}(\\vec{A} \\cdot \\hat{v})$$',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Finding Parameter for the Reflection Image of a Point Across a 3D Line', 'Moderate'),
    prompt:
      'If $\\left(2\\alpha + 1,\\; \\alpha^2 - 3\\alpha,\\; \\dfrac{\\alpha - 1}{2}\\right)$ is the image of $(\\alpha, 2\\alpha, 1)$ in the line $\\dfrac{x - 2}{3} = \\dfrac{y - 1}{2} = \\dfrac{z}{1}$, then the possible value(s) of $\\alpha$ is (are)',
    options: ['Only $3$', 'Only $3$ and $-1$', 'Only $3$, $\\dfrac{1}{4}$ and $-1$', 'Only $3$ and $\\dfrac{1}{4}$'],
    correctIndex: 0,
    explanation:
      'The midpoint $M = \\left(\\dfrac{3\\alpha + 1}{2},\\; \\dfrac{\\alpha^2 - \\alpha}{2},\\; \\dfrac{\\alpha + 1}{4}\\right)$ must lie on $\\dfrac{x - 2}{3} = \\dfrac{y - 1}{2} = \\dfrac{z}{1}$:\n$$\\frac{\\alpha - 1}{2} = \\frac{\\alpha^2 - \\alpha - 2}{4} = \\frac{\\alpha + 1}{4}$$\n\nEquating the first and third fractions gives $2(\\alpha - 1) = \\alpha + 1 \\implies \\alpha = 3$ (which also satisfies the middle fraction $= 1$ and the perpendicularity condition $\\overrightarrow{PP\'} \\cdot (3, 2, 1) = 0$). Hence **Only $3$**.',
  },
  {
    ...base(70, 'Three Dimensional Geometry', 'Shortest Distance Between Two Skew Lines in Vector Form', 'Easy'),
    prompt:
      'The shortest distance between the lines $\\vec{r} = \\left(\\dfrac{1}{3}\\hat{i} + 2\\hat{j} + \\dfrac{8}{3}\\hat{k}\\right) + \\lambda(2\\hat{i} - 5\\hat{j} + 6\\hat{k})$ and $\\vec{r} = \\left(-\\dfrac{2}{3}\\hat{i} - \\dfrac{1}{3}\\hat{k}\\right) + \\mu(\\hat{j} - \\hat{k}),\\; \\lambda, \\mu \\in \\mathbb{R}$, is:',
    options: ['$\\sqrt{5}$', '$3$', '$2\\sqrt{3}$', '$\\sqrt{15}$'],
    correctIndex: 1,
    explanation:
      'Here $\\vec{a}_2 - \\vec{a}_1 = -\\hat{i} - 2\\hat{j} - 3\\hat{k}$, and:\n$$\\vec{b}_1 \\times \\vec{b}_2 = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 2 & -5 & 6 \\\\ 0 & 1 & -1 \\end{vmatrix} = -\\hat{i} + 2\\hat{j} + 2\\hat{k}, \\qquad |\\vec{b}_1 \\times \\vec{b}_2| = 3$$\n\nShortest distance:\n$$d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|} = \\frac{|1 - 4 - 6|}{3} = \\frac{9}{3} = 3$$',
  },
  {
    ...base(71, 'Straight Lines', 'Circumradius of an Equilateral Triangle Formed on Two Symmetric Half-Lines', 'Easy', 'numerical'),
    prompt:
      'Let $A, B$ be points on the two half-lines $x - \\sqrt{3}|y| = \\alpha,\\; \\alpha > 0$ at a distance of $\\alpha$ from their point of intersection $P$. The line segment $AB$ meets the angle bisector of the given half-lines at the point $Q$. If $PQ = \\dfrac{9}{2}$ and $R$ is the radius of the circumcircle of $\\triangle PAB$, then $\\dfrac{\\alpha^2}{R}$ is equal to ___.',
    numericalAnswer: '9',
    explanation:
      'The half-lines meet at $P(\\alpha, 0)$ with slopes $\\pm\\dfrac{1}{\\sqrt{3}}$ (angles $\\pm 30^\\circ$ with the $x$-axis), so $\\angle APB = 60^\\circ$. Since $PA = PB = \\alpha$, $\\triangle PAB$ is equilateral of side $\\alpha$.\n\nIts altitude along the angle bisector is $PQ = \\dfrac{\\alpha\\sqrt{3}}{2} = \\dfrac{9}{2} \\implies \\alpha\\sqrt{3} = 9$.\nWith circumradius $R = \\dfrac{\\alpha}{\\sqrt{3}}$:\n$$\\frac{\\alpha^2}{R} = \\alpha\\sqrt{3} = 9$$',
  },
  {
    ...base(72, 'Conic Sections', 'Latus Rectum of the Locus of Centroid of Right Triangles Inscribed in a Parabola', 'Moderate', 'numerical'),
    prompt:
      'Let $A, B$ and $C$ be the vertices of a variable right angled triangle inscribed in the parabola $y^2 = 16x$. Let the vertex $B$ containing the right angle be $(4, 8)$ and the locus of the centroid of $\\triangle ABC$ be a conic $C_o$. Then three times the length of latus rectum of $C_o$ is ___.',
    numericalAnswer: '16',
    explanation:
      'For $y^2 = 16x$ ($a = 4$), $B(4, 8)$ has parameter $t = 1$; let $A(4t_1^2, 8t_1)$ and $C(4t_2^2, 8t_2)$. Since $AB \\perp BC$:\n$$\\frac{2}{t_1 + 1} \\cdot \\frac{2}{t_2 + 1} = -1 \\implies t_1 t_2 + t_1 + t_2 + 5 = 0$$\n\nFor centroid $(h, k)$, $t_1 + t_2 = \\dfrac{3k}{8} - 1$ and $t_1^2 + t_2^2 = \\dfrac{3h}{4} - 1$. Substituting $t_1 t_2 = -4 - \\dfrac{3k}{8}$ into $t_1^2 + t_2^2 = (t_1 + t_2)^2 - 2t_1 t_2$:\n$$\\frac{3h}{4} - 1 = \\left(\\frac{3k}{8} - 1\\right)^2 + 8 + \\frac{3k}{4} = \\frac{9k^2}{64} + 9 \\implies k^2 = \\frac{16}{3}\\left(h - \\frac{40}{3}\\right)$$\n\nThe latus rectum of $C_o$ is $\\dfrac{16}{3}$, so three times its length is $16$.',
  },
  {
    ...base(73, 'Continuity and Differentiability', 'Points of Discontinuity and Non-Differentiability of f(|x|) + |f(x)|', 'Moderate', 'numerical'),
    prompt:
      'Let $f(x) = \\begin{cases} e^{x-1}, & x < 0 \\\\ x^2 - 5x + 6, & x \\ge 0 \\end{cases}$ and $g(x) = f(|x|) + |f(x)|$. If the number of points where $g$ is not continuous and is not differentiable are $\\alpha$ and $\\beta$ respectively, then $\\alpha + \\beta$ is equal to ___.',
    numericalAnswer: '4',
    explanation:
      '- For $x < 0$: $g(x) = x^2 + 5x + 6 + e^{x-1}$ (smooth everywhere on $(-\\infty, 0)$, with $\\lim_{x \\to 0^-} g(x) = 6 + e^{-1}$).\n- For $x \\ge 0$: $g(x) = (x^2 - 5x + 6) + |x^2 - 5x + 6|$, which equals $2(x^2 - 5x + 6)$ on $[0, 2] \\cup [3, \\infty)$ and $0$ on $(2, 3)$, with $g(0) = 12$.\n\nThus $g$ is discontinuous only at $x = 0$ ($\\alpha = 1$), and non-differentiable at $x = 0, 2, 3$ ($\\beta = 3$). Hence $\\alpha + \\beta = 1 + 3 = 4$.',
  },
  {
    ...base(74, 'Differential Equations', 'Solving a Volterra Integral Equation via Leibniz Differentiation', 'Moderate', 'numerical'),
    prompt:
      'Let $f$ be a twice differentiable function such that $f(x) = \\int_0^x \\tan(t - x)\\,dt - \\int_0^x f(t)\\tan t\\,dt,\\; x \\in \\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$. Then $f\'\'\\left(\\dfrac{\\pi}{6}\\right) + 12f\'\\left(-\\dfrac{\\pi}{6}\\right) + f\\left(\\dfrac{\\pi}{6}\\right)$ is equal to ___.',
    numericalAnswer: '5',
    explanation:
      'Evaluating the first integral via $u = x - t$ gives $\\int_0^x \\tan(t - x)\\,dt = -\\int_0^x \\tan u\\,du = \\ln(\\cos x)$. Thus:\n$$f(x) = \\ln(\\cos x) - \\int_0^x f(t)\\tan t\\,dt, \\qquad f(0) = 0$$\n\nDifferentiating: $f\'(x) + f(x)\\tan x = -\\tan x$. Multiplying by $\\text{IF} = \\sec x$:\n$$\\frac{d}{dx}(f(x)\\sec x) = -\\sec x\\tan x \\implies f(x)\\sec x = -\\sec x + C$$\n\nUsing $f(0) = 0$ gives $C = 1$, so $f(x) = \\cos x - 1$, $f\'(x) = -\\sin x$, $f\'\'(x) = -\\cos x$. Therefore:\n$$f\'\'\\left(\\frac{\\pi}{6}\\right) + 12f\'\\left(-\\frac{\\pi}{6}\\right) + f\\left(\\frac{\\pi}{6}\\right) = -\\frac{\\sqrt{3}}{2} + 12\\left(\\frac{1}{2}\\right) + \\left(\\frac{\\sqrt{3}}{2} - 1\\right) = 5$$',
  },
  {
    ...base(75, 'Probability', 'Probability That Three Random Dates in a 31-Day Month Form an Arithmetic Progression', 'Easy', 'numerical'),
    prompt:
      'From a month of $31$ days, $3$ different dates are selected at random. If the probability that these dates are in an increasing A.P. is equal to $\\dfrac{a}{b}$, where $a, b \\in \\mathbb{N}$ and $\\gcd(a, b) = 1$, then $a + b$ is equal to ___.',
    numericalAnswer: '944',
    explanation:
      'Total ways to select $3$ dates $= {}^{31}C_3 = 4495$. Three dates $x < y < z$ form an A.P. iff $x + z = 2y$, which requires $x$ and $z$ to have the same parity (uniquely determining $y$).\n\nAmong $1, \\dots, 31$, there are $16$ odd dates and $15$ even dates, giving:\n$${}^{16}C_2 + {}^{15}C_2 = 120 + 105 = 225$$\n\nThus $P = \\dfrac{225}{4495} = \\dfrac{45}{899}$ (coprime since $45 = 3^2 \\cdot 5$ and $899 = 29 \\cdot 31$), so $a + b = 45 + 899 = 944$.',
  },
];
