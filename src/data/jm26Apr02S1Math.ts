import type { Question } from '../types/exam';
import { JEE_2026_02APR_S1_TEST_ID } from './jm26Apr02S1Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-02a1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_02APR_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (02 Apr Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_02APR_S1_MATH: Question[] = [
  {
    ...base(51, 'Complex Numbers', 'Linear System from Equating Real and Imaginary Parts', 'Easy'),
    prompt:
      'Let $x$ and $y$ be real numbers such that $50\\left(\\dfrac{2x}{1 + 3i} - \\dfrac{y}{1 - 2i}\\right) = 31 + 17i$, $i = \\sqrt{-1}$. Then the value of $10(x - 3y)$ is:',
    options: ['$20$', '$31$', '$35$', '$75$'],
    correctIndex: 3,
    explanation:
      'Rationalising the denominators:\n$$50\\left(\\frac{2x(1 - 3i)}{10} - \\frac{y(1 + 2i)}{5}\\right) = 10x(1 - 3i) - 10y(1 + 2i) = 31 + 17i$$\n\nEquating real and imaginary parts:\n- $10x - 10y = 31$\n- $-30x - 20y = 17$\n\nAdding $3(10x - 10y) = 93$ to $-30x - 20y = 17$ gives $-50y = 110 \\implies y = -\\dfrac{11}{5}$, and $10x = 31 + 10y = 9 \\implies x = \\dfrac{9}{10}$.\n\nTherefore:\n$$10(x - 3y) = 10x - 30y = 9 - 30\\left(-\\frac{11}{5}\\right) = 9 + 66 = 75$$',
  },
  {
    ...base(52, 'Permutations and Combinations', 'Counting Seven-Digit Numbers Using Five Given Digits Each at Least Once', 'Easy'),
    prompt:
      'The number of seven-digit numbers, that can be formed by using the digits $1, 2, 3, 5$ and $7$ such that each digit is used at least once, is:',
    options: ['$15400$', '$17800$', '$16800$', '$29400$'],
    correctIndex: 2,
    explanation:
      'Since all $5$ distinct digits must appear at least once in $7$ positions, the multiplicity patterns are:\n- **Case 1 ($3, 1, 1, 1, 1$):** Choose $1$ digit to appear $3$ times: ${}^{5}C_1 \\times \\dfrac{7!}{3!} = 5 \\times 840 = 4200$.\n- **Case 2 ($2, 2, 1, 1, 1$):** Choose $2$ digits to appear twice: ${}^{5}C_2 \\times \\dfrac{7!}{2!2!} = 10 \\times 1260 = 12600$.\n\nTotal $= 4200 + 12600 = 16800$.',
  },
  {
    ...base(53, 'Sequences and Series', 'Common Terms of Two Arithmetic Progressions Divisible by 3', 'Moderate'),
    prompt:
      'Let $A$ be the set of first $101$ terms of an A.P., whose first term is $1$ and the common difference is $5$ and let $B$ be the set of first $71$ terms of an A.P., whose first term is $9$ and the common difference is $7$. Then the number of elements in $A \\cap B$, which are divisible by $3$, is:',
    options: ['$4$', '$5$', '$6$', '$7$'],
    correctIndex: 1,
    explanation:
      '- $A = \\{1, 6, 11, 16, \\dots, 501\\}$ (common difference $5$)\n- $B = \\{9, 16, 23, 30, \\dots, 499\\}$ (common difference $7$)\n\nThe first common term is $16$, and the common difference of $A \\cap B$ is $\\operatorname{lcm}(5, 7) = 35$. So $A \\cap B$ consists of $16 + 35k \\le 499 \\implies 0 \\le k \\le 13$.\n\nFor divisibility by $3$: $16 + 35k \\equiv 1 - k \\equiv 0 \\pmod 3 \\implies k \\equiv 1 \\pmod 3$.\n\nValid values of $k$ in $\\{0, 1, \\dots, 13\\}$ are $k = 1, 4, 7, 10, 13$, giving **$5$ elements**.',
  },
  {
    ...base(54, 'Quadratic Equations', 'Sum of Quadratic Expressions with Consecutive-Even Integer Roots', 'Moderate'),
    prompt:
      'Let $\\alpha, \\alpha + 2,\\; \\alpha \\in \\mathbb{Z}$, be the roots of the quadratic equation\n$$x(x + 2) + (x + 1)(x + 3) + (x + 2)(x + 4) + \\dots + (x + n - 1)(x + n + 1) = 4n$$\nfor some $n \\in \\mathbb{N}$. Then $n + \\alpha$ is equal to:',
    options: ['$0$', '$1$', '$2$', '$3$'],
    correctIndex: 2,
    explanation:
      'Summing $\\sum_{k=0}^{n-1} (x + k)(x + k + 2) = 4n$:\n$$nx^2 + 2x\\sum_{k=0}^{n-1}(k + 1) + \\sum_{k=0}^{n-1}(k^2 + 2k) = 4n$$\n$$nx^2 + n(n + 1)x + \\frac{(n - 1)n(2n + 5)}{6} = 4n$$\n\nDividing by $n \\in \\mathbb{N}$:\n$$x^2 + (n + 1)x + \\frac{(n - 1)(2n + 5)}{6} - 4 = 0$$\n\nWith roots $\\alpha$ and $\\alpha + 2$:\n- Sum of roots: $2\\alpha + 2 = -(n + 1) \\implies n = -2\\alpha - 3$.\n- Product of roots: $\\alpha(\\alpha + 2) = \\dfrac{(-2\\alpha - 4)(-4\\alpha - 1)}{6} - 4 \\implies 6\\alpha^2 + 12\\alpha = 8\\alpha^2 + 18\\alpha - 20 \\implies \\alpha^2 + 3\\alpha - 10 = 0 \\implies \\alpha = -5$ or $2$.\n\nSince $n \\in \\mathbb{N}$, $\\alpha = -5$ gives $n = 7$ (valid), while $\\alpha = 2$ gives $n = -7$ (rejected). Hence $n + \\alpha = 7 + (-5) = 2$.',
  },
  {
    ...base(55, 'Binomial Theorem', 'Integer Solutions of a Binomial Coefficient Equation', 'Easy'),
    prompt:
      'The number of elements in the set $S = \\left\\{(r, k) : k \\in \\mathbb{Z} \\text{ and } {}^{36}C_{r+1} = \\dfrac{6\\left({}^{35}C_r\\right)}{k^2 - 3}\\right\\}$, is:',
    options: ['$2$', '$4$', '$8$', '$16$'],
    correctIndex: 1,
    explanation:
      'Using ${}^{36}C_{r+1} = \\dfrac{36}{r + 1}{}^{35}C_r$ (valid for $0 \\le r \\le 35$):\n$$\\frac{36}{r + 1} = \\frac{6}{k^2 - 3} \\implies k^2 = 3 + \\frac{r + 1}{6}$$\n\nSince $1 \\le r + 1 \\le 36$ and $r + 1$ must be divisible by $6$, write $r + 1 = 6m$ with $m \\in \\{1, 2, 3, 4, 5, 6\\}$, so $k^2 = 3 + m$.\n- $m = 1$: $k^2 = 4 \\implies k = \\pm 2,\\; r = 5$ ($2$ pairs).\n- $m = 6$: $k^2 = 9 \\implies k = \\pm 3,\\; r = 35$ ($2$ pairs).\n- $m = 2, 3, 4, 5$: $k^2 = 5, 6, 7, 8$ (not perfect squares).\n\nTotal pairs in $S$ is $4$.',
  },
  {
    ...base(56, 'Trigonometric Functions', 'Triple-Angle Sine Product Identity and Exact Sine Value', 'Easy'),
    prompt:
      'If $\\sin\\!\\left(\\dfrac{\\pi}{18}\\right)\\sin\\!\\left(\\dfrac{5\\pi}{18}\\right)\\sin\\!\\left(\\dfrac{7\\pi}{18}\\right) = K$, then the value of $\\sin\\!\\left(\\dfrac{10K\\pi}{3}\\right)$ is:',
    options: [
      '$\\dfrac{\\sqrt{3} + 1}{2\\sqrt{2}}$',
      '$\\dfrac{\\sqrt{3} - 1}{\\sqrt{2}}$',
      '$\\dfrac{\\sqrt{3}}{2}$',
      '$\\dfrac{1}{2}$',
    ],
    correctIndex: 0,
    explanation:
      'Using $\\sin\\theta\\sin\\left(\\dfrac{\\pi}{3} - \\theta\\right)\\sin\\left(\\dfrac{\\pi}{3} + \\theta\\right) = \\dfrac{1}{4}\\sin(3\\theta)$ with $\\theta = \\dfrac{\\pi}{18}$:\n$$K = \\frac{1}{4}\\sin\\left(\\frac{3\\pi}{18}\\right) = \\frac{1}{4}\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{8}$$\n\nTherefore:\n$$\\sin\\left(\\frac{10K\\pi}{3}\\right) = \\sin\\left(\\frac{10\\pi}{24}\\right) = \\sin\\left(\\frac{5\\pi}{12}\\right) = \\sin 75^\\circ = \\frac{\\sqrt{3} + 1}{2\\sqrt{2}}$$',
  },
  {
    ...base(57, 'Trigonometric Equations', 'Counting Solutions of a Trigonometric Equation for Integer Parameter', 'Moderate'),
    prompt:
      'Let $S = \\{x \\in [-\\pi, \\pi] : \\sin x(\\sin x + \\cos x) = a,\\; a \\in \\mathbb{Z}\\}$. Then $n(S)$ is equal to:',
    options: ['$3$', '$6$', '$7$', '$9$'],
    correctIndex: 3,
    explanation:
      'Rewrite $\\sin^2 x + \\sin x\\cos x = \\dfrac{1 - \\cos 2x}{2} + \\dfrac{\\sin 2x}{2} = a \\implies \\sin 2x - \\cos 2x = 2a - 1$.\n\nSince $|\\sin 2x - \\cos 2x| \\le \\sqrt{2}$, we need $-\\sqrt{2} \\le 2a - 1 \\le \\sqrt{2}$, so the only integer values of $a$ are $a = 0$ and $a = 1$.\n- **Case $a = 0$:** $\\sin x = 0 \\implies x \\in \\{-\\pi, 0, \\pi\\}$ ($3$ solutions), or $\\tan x = -1 \\implies x \\in \\left\\{-\\dfrac{\\pi}{4}, \\dfrac{3\\pi}{4}\\right\\}$ ($2$ solutions). Subtotal $= 5$.\n- **Case $a = 1$:** $\\sin x\\cos x = \\cos^2 x \\implies \\cos x(\\sin x - \\cos x) = 0$. $\\cos x = 0 \\implies x \\in \\left\\{-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right\\}$ ($2$ solutions), and $\\tan x = 1 \\implies x \\in \\left\\{-\\dfrac{3\\pi}{4}, \\dfrac{\\pi}{4}\\right\\}$ ($2$ solutions). Subtotal $= 4$.\n\nAll $9$ solutions are distinct, so $n(S) = 5 + 4 = 9$.',
  },
  {
    ...base(58, 'Straight Lines', 'Incentre of a Triangle from the Midpoints of Its Sides', 'Easy'),
    prompt:
      'Let the mid points of the sides of a triangle $ABC$ be $\\left(\\dfrac{5}{2}, 7\\right)$, $\\left(\\dfrac{5}{2}, 3\\right)$ and $(4, 5)$. If its incentre is $(h, k)$, then $3h + k$ is equal to:',
    options: ['$11$', '$12$', '$13$', '$14$'],
    correctIndex: 2,
    explanation:
      'From the midpoints $D\\!\\left(\\dfrac{5}{2}, 7\\right)$, $E\\!\\left(\\dfrac{5}{2}, 3\\right)$, $F(4, 5)$, the vertices are:\n- $A = E + F - D = (4, 1)$\n- $B = D + F - E = (4, 9)$\n- $C = D + E - F = (1, 5)$\n\nSide lengths: $a = BC = 5$, $b = CA = 5$, $c = AB = 8$.\n\nIncentre $(h, k)$:\n$$h = \\frac{5(4) + 5(4) + 8(1)}{5 + 5 + 8} = \\frac{48}{18} = \\frac{8}{3}, \\qquad k = \\frac{5(1) + 5(9) + 8(5)}{18} = \\frac{90}{18} = 5$$\n\nTherefore, $3h + k = 8 + 5 = 13$.',
  },
  {
    ...base(59, 'Conic Sections', 'Latus Rectum of a Vertical Ellipse Given a Point and Eccentricity', 'Easy'),
    prompt:
      'Let an ellipse $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$, $a < b$, pass through the point $(4, 3)$ and have eccentricity $\\dfrac{\\sqrt{5}}{3}$. Then the length of its latus rectum is:',
    options: ['$\\dfrac{4\\sqrt{5}}{3}$', '$2\\sqrt{5}$', '$\\dfrac{7\\sqrt{5}}{3}$', '$\\dfrac{8\\sqrt{5}}{3}$'],
    correctIndex: 3,
    explanation:
      'Since $a < b$, we have $a^2 = b^2(1 - e^2) = b^2\\left(1 - \\dfrac{5}{9}\\right) = \\dfrac{4}{9}b^2$.\n\nPassing through $(4, 3)$:\n$$\\frac{16}{(4/9)b^2} + \\frac{9}{b^2} = 1 \\implies \\frac{36 + 9}{b^2} = 1 \\implies b^2 = 45 \\implies b = 3\\sqrt{5},\\; a^2 = 20$$\n\nLength of latus rectum:\n$$L = \\frac{2a^2}{b} = \\frac{40}{3\\sqrt{5}} = \\frac{8\\sqrt{5}}{3}$$',
  },
  {
    ...base(60, 'Limits, Continuity and Differentiability', 'Finding Unknown Coefficients from a Finite Indeterminate Limit', 'Moderate'),
    prompt:
      'If $\\displaystyle\\lim_{x \\to 2} \\frac{\\sin(x^3 - 5x^2 + ax + b)}{(\\sqrt{x - 1} - 1)\\log_e(x - 1)} = m$, then $a + b + m$ is equal to:',
    options: ['$5$', '$6$', '$8$', '$10$'],
    correctIndex: 1,
    explanation:
      'Put $x - 2 = t$ ($t \\to 0$). Then the denominator behaves as:\n$$(\\sqrt{1 + t} - 1)\\ln(1 + t) \\sim \\left(\\frac{t}{2}\\right)(t) = \\frac{t^2}{2}$$\n\nExpand the cubic polynomial $P(t) = (t + 2)^3 - 5(t + 2)^2 + a(t + 2) + b$:\n$$P(t) = t^3 + t^2 + (a - 8)t + (2a + b - 12)$$\n\nFor the limit to be finite, both the constant and $t$-coefficients must vanish:\n- $a - 8 = 0 \\implies a = 8$\n- $2a + b - 12 = 0 \\implies b = -4$\n\nThen $P(t) = t^3 + t^2$, and:\n$$m = \\lim_{t \\to 0} \\frac{\\sin(t^2 + t^3)}{t^2 / 2} = 2$$\n\nHence $a + b + m = 8 - 4 + 2 = 6$.',
  },
  {
    ...base(61, 'Statistics', 'Finding Unknown Frequency from the Mean of Grouped Data', 'Easy'),
    prompt:
      'If the mean of the following grouped data is $21$, then $k$ is one of the roots of which equation?',
    dataTable: {
      headers: ['Class Interval', 'Frequency ($f_i$)'],
      rows: [
        ['$5 - 10$', '$2$'],
        ['$10 - 15$', '$k$'],
        ['$15 - 20$', '$28$'],
        ['$20 - 25$', '$54$'],
        ['$25 - 30$', '$k + 1$'],
        ['$30 - 35$', '$5$'],
      ],
    },
    options: [
      '$2x^2 - 23x - 10 = 0$',
      '$4x^2 - 35x + 24 = 0$',
      '$2x^2 - 19x - 10 = 0$',
      '$2x^2 - 35x + 98 = 0$',
    ],
    correctIndex: 2,
    explanation:
      'Class midpoints are $7.5, 12.5, 17.5, 22.5, 27.5, 32.5$.\n- $\\sum f_i = 2 + k + 28 + 54 + (k + 1) + 5 = 90 + 2k$\n- $\\sum f_i x_i = 15 + 12.5k + 490 + 1215 + 27.5(k + 1) + 162.5 = 1910 + 40k$\n\nUsing $\\bar{x} = 21$:\n$$\\frac{1910 + 40k}{90 + 2k} = 21 \\implies 1910 + 40k = 1890 + 42k \\implies 2k = 20 \\implies k = 10$$\n\nChecking Option (C): $2(10)^2 - 19(10) - 10 = 200 - 190 - 10 = 0$.',
  },
  {
    ...base(62, 'Matrices and Determinants', 'Cayley-Hamilton Theorem and Determinant of Adjoint Matrix', 'Moderate'),
    prompt:
      'Let $A = \\begin{bmatrix} 1 & 2 \\\\ 1 & \\alpha \\end{bmatrix}$ and $B = \\begin{bmatrix} 3 & 3 \\\\ \\beta & 2 \\end{bmatrix}$. If $A^2 - 4A + I = O$ and $B^2 - 5B - 6I = O$, then among the two statements:\n(S1): $((B - A)(B + A))^T = \\begin{bmatrix} 13 & 15 \\\\ 7 & 10 \\end{bmatrix}$\nand\n(S2): $\\det(\\operatorname{adj}(A + B)) = -5$,',
    options: [
      'only (S1) is correct',
      'only (S2) is correct',
      'both (S1) and (S2) are correct',
      'both (S1) and (S2) are wrong',
    ],
    correctIndex: 1,
    explanation:
      'By Cayley-Hamilton for $2 \\times 2$ matrices ($M^2 - \\operatorname{tr}(M)M + \\det(M)I = O$):\n- From $A^2 - 4A + I = O$: $\\operatorname{tr}(A) = 1 + \\alpha = 4 \\implies \\alpha = 3$ (and $\\det(A) = 3 - 2 = 1$).\n- From $B^2 - 5B - 6I = O$: $\\det(B) = 6 - 3\\beta = -6 \\implies \\beta = 4$.\n\nThus $B - A = \\begin{bmatrix} 2 & 1 \\\\ 3 & -1 \\end{bmatrix}$ and $A + B = \\begin{bmatrix} 4 & 5 \\\\ 5 & 5 \\end{bmatrix}$.\n- **Check (S1):** $(B - A)(B + A) = \\begin{bmatrix} 13 & 15 \\\\ 7 & 10 \\end{bmatrix}$, so its transpose is $\\begin{bmatrix} 13 & 7 \\\\ 15 & 10 \\end{bmatrix} \\ne \\begin{bmatrix} 13 & 15 \\\\ 7 & 10 \\end{bmatrix}$. (**Incorrect**)\n- **Check (S2):** For a $2 \\times 2$ matrix, $\\det(\\operatorname{adj}(A + B)) = \\det(A + B) = 4(5) - 5(5) = -5$. (**Correct**)',
  },
  {
    ...base(63, 'Matrices and Determinants', 'Inconsistency Condition for a System of Three Linear Equations', 'Easy'),
    prompt:
      'Let $\\alpha, \\beta \\in \\mathbb{R}$ be such that the system of linear equations\n$$x + 2y + z = 5$$\n$$2x + y + \\alpha z = 5$$\n$$8x + 4y + \\beta z = 18$$\nhas no solution. Then $\\dfrac{\\beta}{\\alpha}$ is equal to:',
    options: ['$-4$', '$4$', '$8$', '$-8$'],
    correctIndex: 1,
    explanation:
      'Comparing the second and third equations, the coefficients of $x$ and $y$ in the third equation are $4$ times those in the second equation ($8 = 4 \\times 2$, $4 = 4 \\times 1$), while $18 \\ne 4 \\times 5 = 20$.\n\nSetting $\\det = \\begin{vmatrix} 1 & 2 & 1 \\\\ 2 & 1 & \\alpha \\\\ 8 & 4 & \\beta \\end{vmatrix} = 12\\alpha - 3\\beta = 0$ gives $\\beta = 4\\alpha$, which yields the inconsistent pair $2x + y + \\alpha z = 5$ and $2x + y + \\alpha z = \\dfrac{9}{2}$. Thus $\\dfrac{\\beta}{\\alpha} = 4$.',
  },
  {
    ...base(64, 'Application of Derivatives', 'Counting Critical Points of |sin(x)/x| on an Open Interval', 'Moderate'),
    prompt:
      'The number of critical points of the function $f(x) = \\begin{cases} \\left|\\dfrac{\\sin x}{x}\\right|, & x \\ne 0 \\\\ 1, & x = 0 \\end{cases}$ in the interval $(-2\\pi, 2\\pi)$ is equal to:',
    options: ['$1$', '$3$', '$5$', '$7$'],
    correctIndex: 2,
    explanation:
      'Critical points are points in the domain where $f\'(x) = 0$ or $f\'(x)$ does not exist:\n1. At $x = 0$: $f(x) = \\dfrac{\\sin x}{x} = 1 - \\dfrac{x^2}{6} + \\dots$, so $f\'(0) = 0$ (**$1$ point**).\n2. At $x = \\pm\\pi$: $\\dfrac{\\sin x}{x}$ crosses zero with non-zero derivative, so $|\\sin x / x|$ has sharp corners where $f\'$ does not exist (**$2$ points**).\n3. Elsewhere, $f\'(x) = 0 \\iff x\\cos x - \\sin x = 0 \\iff \\tan x = x$. In $(0, 2\\pi)$, $\\tan x = x$ has no root in $(0, \\pi)$ and exactly $1$ root in $(\\pi, 3\\pi/2)$; by symmetry, $1$ root in $(-3\\pi/2, -\\pi)$ (**$2$ points**).\n\nTotal critical points in $(-2\\pi, 2\\pi)$ is $1 + 2 + 2 = 5$.',
  },
  {
    ...base(65, 'Definite Integrals', 'Definite Integral Involving Greatest Integer Factorial', 'Easy'),
    prompt:
      'Let $[\\cdot]$ denote the greatest integer function. Then the value of $\\displaystyle\\int_0^3 \\left(\\frac{e^x + e^{-x}}{[x]!}\\right)dx$ is:',
    options: [
      '$e^2 + e^3 - \\dfrac{1}{e^2} - \\dfrac{1}{e^3}$',
      '$\\dfrac{1}{2}\\left(e^2 + e^3 - \\dfrac{1}{e^2} - \\dfrac{1}{e^3}\\right)$',
      '$e^2 + e^3 - \\dfrac{1}{2e^2} - \\dfrac{1}{2e^3}$',
      '$\\dfrac{1}{2}(e^2 + e^3) - \\dfrac{1}{e^2} - \\dfrac{1}{e^3}$',
    ],
    correctIndex: 1,
    explanation:
      'Since $0! = 1$, $1! = 1$, and $2! = 2$:\n$$I = \\int_0^2 (e^x + e^{-x})\\,dx + \\frac{1}{2}\\int_2^3 (e^x + e^{-x})\\,dx$$\n$$I = \\big[e^x - e^{-x}\\big]_0^2 + \\frac{1}{2}\\big[e^x - e^{-x}\\big]_2^3 = (e^2 - e^{-2}) + \\frac{1}{2}(e^3 - e^{-3} - e^2 + e^{-2})$$\n$$I = \\frac{1}{2}\\left(e^2 + e^3 - \\frac{1}{e^2} - \\frac{1}{e^3}\\right)$$',
  },
  {
    ...base(66, 'Differential Equations', 'Exact First-Order Differential Equation with Trigonometric Coefficients', 'Easy'),
    prompt:
      'Let $y = y(x)$ be the solution curve of the differential equation $(1 + \\sin x)\\dfrac{dy}{dx} + (y + 1)\\cos x = 0$, $y(0) = 0$. If the curve $y = y(x)$ passes through the point $\\left(\\alpha, -\\dfrac{1}{2}\\right)$, then a value of $\\alpha$ is:',
    options: ['$\\dfrac{\\pi}{6}$', '$\\dfrac{\\pi}{4}$', '$\\dfrac{\\pi}{3}$', '$\\dfrac{\\pi}{2}$'],
    correctIndex: 3,
    explanation:
      'Notice the left-hand side is an exact derivative:\n$$\\frac{d}{dx}\\big((y + 1)(1 + \\sin x)\\big) = 0 \\implies (y + 1)(1 + \\sin x) = C$$\n\nUsing $y(0) = 0$: $(1)(1 + 0) = C \\implies C = 1$.\n\nAt $y = -\\dfrac{1}{2}$:\n$$\\frac{1}{2}(1 + \\sin\\alpha) = 1 \\implies \\sin\\alpha = 1 \\implies \\alpha = \\frac{\\pi}{2}$$',
  },
  {
    ...base(67, 'Differential Equations', 'Variable Separable Differential Equation Involving Logarithm', 'Easy'),
    prompt:
      'If the curve $y = f(x)$ passes through the point $(1, e)$ and satisfies the differential equation $dy = y(2 + \\log_e x)\\,dx$, $x > 0$, then $f(e)$ is equal to:',
    options: ['$e^e$', '$e^{e^2}$', '$e^{2e}$', '$e^{2e}$'],
    correctIndex: 2,
    acceptedIndices: [2, 3],
    explanation:
      'Separating variables and integrating:\n$$\\int \\frac{dy}{y} = \\int (2 + \\ln x)\\,dx \\implies \\ln y = 2x + (x\\ln x - x) + C = x + x\\ln x + C$$\n\nUsing $(1, e)$: $\\ln e = 1 + 0 + C \\implies C = 0$, so $\\ln y = x + x\\ln x$.\n\nAt $x = e$: $\\ln f(e) = e + e\\ln e = 2e \\implies f(e) = e^{2e}$. *(Both Options C and D were printed as $e^{2e}$ in the official paper and both were awarded credit.)*',
  },
  {
    ...base(68, 'Vector Algebra', 'Maximum Value of a Linear Combination of Vector Magnitudes', 'Moderate'),
    prompt:
      'If $\\vec{a}$ and $\\vec{b}$ are two vectors such that $|\\vec{a}| = 2$ and $|\\vec{b}| = 3$, then the maximum value of $3\\left|(3\\vec{a} + 2\\vec{b})\\right| + 4\\left|(3\\vec{a} - 2\\vec{b})\\right|$ is:',
    options: ['$30$', '$36$', '$60$', '$72$'],
    correctIndex: 2,
    explanation:
      'Notice $|3\\vec{a}| = 6$ and $|2\\vec{b}| = 6$. Letting $\\theta \\in [0, \\pi]$ be the angle between $\\vec{a}$ and $\\vec{b}$:\n- $|3\\vec{a} + 2\\vec{b}| = \\sqrt{36 + 36 + 72\\cos\\theta} = 12\\cos\\left(\\dfrac{\\theta}{2}\\right)$\n- $|3\\vec{a} - 2\\vec{b}| = \\sqrt{36 + 36 - 72\\cos\\theta} = 12\\sin\\left(\\dfrac{\\theta}{2}\\right)$\n\nThus the expression equals:\n$$36\\cos\\left(\\frac{\\theta}{2}\\right) + 48\\sin\\left(\\frac{\\theta}{2}\\right)$$\nwhose maximum value is $\\sqrt{36^2 + 48^2} = 60$ (attained at $\\tan(\\theta/2) = 4/3$, where $\\theta/2 \\in (0, \\pi/2)$).',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Foot of Perpendicular from the Origin to a Line in 3D Space', 'Moderate'),
    prompt:
      'Let a line $L$ passing through the point $(1, 1, 1)$ be perpendicular to both the vectors $2\\hat{i} + 2\\hat{j} + \\hat{k}$ and $\\hat{i} + 2\\hat{j} + 2\\hat{k}$. If $P(a, b, c)$ is the foot of perpendicular from the origin on the line $L$, then the value of $34(a + b + c)$ is:',
    options: ['$50$', '$80$', '$100$', '$120$'],
    correctIndex: 2,
    explanation:
      'Direction vector of $L$:\n$$\\vec{d} = (2\\hat{i} + 2\\hat{j} + \\hat{k}) \\times (\\hat{i} + 2\\hat{j} + 2\\hat{k}) = 2\\hat{i} - 3\\hat{j} + 2\\hat{k}$$\n\nA general point on $L$ is $P(1 + 2\\lambda, 1 - 3\\lambda, 1 + 2\\lambda)$. Since $\\overrightarrow{OP} \\perp \\vec{d}$:\n$$2(1 + 2\\lambda) - 3(1 - 3\\lambda) + 2(1 + 2\\lambda) = 0 \\implies 17\\lambda + 1 = 0 \\implies \\lambda = -\\frac{1}{17}$$\n\nThen $a + b + c = 3 + \\lambda = 3 - \\dfrac{1}{17} = \\dfrac{50}{17}$, so:\n$$34(a + b + c) = 34 \\times \\frac{50}{17} = 100$$',
  },
  {
    ...base(70, 'Three Dimensional Geometry', 'Intersection of Two 3D Lines Lying on the xy-Plane', 'Easy'),
    prompt:
      'If the point of intersection of the lines $\\dfrac{x + 1}{3} = \\dfrac{y + a}{5} = \\dfrac{z + b + 1}{7}$ and $\\dfrac{x - 2}{1} = \\dfrac{y - b}{4} = \\dfrac{z - 2a}{7}$ lies on $xy$-plane, then the value of $a + b$ is:',
    options: ['$2$', '$5$', '$7$', '$9$'],
    correctIndex: 2,
    explanation:
      'At the intersection point on the $xy$-plane, $z = 0$:\n- From the first line: $\\lambda = \\dfrac{b + 1}{7}$, giving $x = \\dfrac{3b + 3}{7} - 1 = \\dfrac{3b - 4}{7}$ and $y = \\dfrac{5b + 5}{7} - a$.\n- From the second line: $\\mu = \\dfrac{-2a}{7}$, giving $x = 2 - \\dfrac{2a}{7} = \\dfrac{14 - 2a}{7}$ and $y = b - \\dfrac{8a}{7}$.\n\nEquating $x$ and $y$:\n- $3b - 4 = 14 - 2a \\implies 2a + 3b = 18$\n- $5b + 5 - 7a = 7b - 8a \\implies a - 2b = -5$\n\nSolving gives $b = 4$ and $a = 3$, so $a + b = 7$.',
  },
  {
    ...base(71, 'Probability', 'Probability That a Random Quadratic Is Always Positive', 'Easy', 'numerical'),
    prompt:
      'Let $a, b, c \\in \\{1, 2, 3, 4\\}$. If the probability, that $ax^2 + 2\\sqrt{2}bx + c > 0$ for all $x \\in \\mathbb{R}$ is $\\dfrac{m}{n}$, $\\gcd(m, n) = 1$, then $m + n$ is equal to ___.',
    numericalAnswer: '81',
    explanation:
      'Since $a > 0$, the quadratic is positive for all $x \\in \\mathbb{R}$ iff $D < 0 \\iff 8b^2 - 4ac < 0 \\iff ac > 2b^2$.\nTotal triplets $= 4^3 = 64$. Counting favourable $(a, c)$ pairs for each $b$:\n- $b = 1$: $ac > 2$. Excluded pairs are $(1,1), (1,2), (2,1)$ ($3$ pairs) $\\implies 16 - 3 = 13$ pairs.\n- $b = 2$: $ac > 8$. Valid pairs are $(3,3), (3,4), (4,3), (4,4)$ $\\implies 4$ pairs.\n- $b = 3, 4$: $ac > 18, 32$ $\\implies 0$ pairs (since $ac \\le 16$).\n\nFavourable outcomes $= 17$, so $\\dfrac{m}{n} = \\dfrac{17}{64}$ and $m + n = 17 + 64 = 81$.',
  },
  {
    ...base(72, 'Sequences and Series', 'Sum of Squares of Successive Differences from a Cubic Sum Formula', 'Easy', 'numerical'),
    prompt:
      'If $\\displaystyle\\sum_{k=1}^n a_k = 6n^3$, then $\\displaystyle\\sum_{k=1}^6 \\left(\\frac{a_{k+1} - a_k}{36}\\right)^2$ is equal to ___.',
    numericalAnswer: '91',
    explanation:
      'Using $a_n = S_n - S_{n-1} = 6n^3 - 6(n - 1)^3 = 6(3n^2 - 3n + 1)$:\n$$a_{k+1} - a_k = 6\\big[(3(k+1)^2 - 3(k+1) + 1) - (3k^2 - 3k + 1)\\big] = 6(6k) = 36k$$\n\nTherefore:\n$$\\sum_{k=1}^6 \\left(\\frac{36k}{36}\\right)^2 = \\sum_{k=1}^6 k^2 = \\frac{6 \\times 7 \\times 13}{6} = 91$$',
  },
  {
    ...base(73, 'Circles', 'Radius of a Circle Cutting Equal Intercepts on Axes with Given Chord Length', 'Moderate', 'numerical'),
    prompt:
      'Let a circle $C$ have its centre in the first quadrant, intersect the coordinate axes at exactly three points and cut off equal intercepts from the coordinate axes. If the length of the chord of $C$ on the line $x + y = 1$ is $\\sqrt{14}$, then the square of the radius of $C$ is ___.',
    numericalAnswer: '8',
    explanation:
      'Since $C$ intersects the coordinate axes at exactly $3$ points, it passes through the origin $(0, 0)$. Because its centre lies in the first quadrant and the axes intercepts are equal, the centre is $(a, a)$ with $a > 0$ and radius $r = a\\sqrt{2}$ ($r^2 = 2a^2$).\n\nPerpendicular distance from $(a, a)$ to $x + y - 1 = 0$ is $d = \\dfrac{|2a - 1|}{\\sqrt{2}}$.\n\nGiven chord length $2\\sqrt{r^2 - d^2} = \\sqrt{14} \\implies r^2 - d^2 = \\dfrac{7}{2}$:\n$$2a^2 - \\frac{(2a - 1)^2}{2} = \\frac{7}{2} \\implies 4a^2 - (4a^2 - 4a + 1) = 7 \\implies 4a = 8 \\implies a = 2$$\n\nHence $r^2 = 2a^2 = 8$.',
  },
  {
    ...base(74, 'Relations and Functions', 'Domain of a Square-Root Logarithmic Rational Function', 'Challenging', 'numerical'),
    prompt:
      'If the domain of the function $f(x) = \\sqrt{\\log_{0.6}\\!\\left(\\left|\\dfrac{2x - 5}{x^2 - 4}\\right|\\right)}$ is $(-\\infty, a] \\cup \\{b\\} \\cup [c, d) \\cup (e, \\infty)$, then the value of $a + b + c + d + e$ is ___.',
    numericalAnswer: '4',
    explanation:
      'For $f(x)$ to be defined:\n1. $x \\ne \\pm 2$ and $2x - 5 \\ne 0 \\implies x \\ne \\dfrac{5}{2}$.\n2. $\\log_{0.6}\\left|\\dfrac{2x - 5}{x^2 - 4}\\right| \\ge 0 \\iff \\left|\\dfrac{2x - 5}{x^2 - 4}\\right| \\le 1$ (since base $0.6 < 1$).\n\nSquaring: $(x^2 - 4)^2 - (2x - 5)^2 \\ge 0 \\iff (x^2 - 2x + 1)(x^2 + 2x - 9) \\ge 0 \\iff (x - 1)^2(x^2 + 2x - 9) \\ge 0$.\n\nThis holds for $x = 1$ or $x \\in (-\\infty, -1 - \\sqrt{10}] \\cup [-1 + \\sqrt{10}, \\infty)$. Excluding $x = \\dfrac{5}{2} \\in (-1 + \\sqrt{10}, \\infty)$ (while $\\pm 2$ are already excluded):\n$$\\text{Domain} = (-\\infty, -1 - \\sqrt{10}] \\cup \\{1\\} \\cup \\left[-1 + \\sqrt{10}, \\frac{5}{2}\\right) \\cup \\left(\\frac{5}{2}, \\infty\\right)$$\n\nComparing gives $a = -1 - \\sqrt{10}$, $b = 1$, $c = -1 + \\sqrt{10}$, $d = \\dfrac{5}{2}$, $e = \\dfrac{5}{2}$. Hence:\n$$a + b + c + d + e = (-1 - \\sqrt{10}) + 1 + (-1 + \\sqrt{10}) + \\frac{5}{2} + \\frac{5}{2} = 4$$',
  },
  {
    ...base(75, 'Definite Integrals', 'Sum of Definite Integrals of a Function and Its Inverse', 'Moderate', 'numerical'),
    prompt:
      'If $\\alpha = \\displaystyle\\int_0^{2\\sqrt{3}} \\log_2(x^2 + 4)\\,dx + \\int_2^4 \\sqrt{2^x - 4}\\,dx$, then $\\alpha^2$ is equal to ___.',
    numericalAnswer: '192',
    explanation:
      'Let $f(x) = \\log_2(x^2 + 4)$ for $x \\ge 0$. Its inverse is $f^{-1}(y) = \\sqrt{2^y - 4}$.\nNotice $f(0) = \\log_2 4 = 2$ and $f(2\\sqrt{3}) = \\log_2 16 = 4$.\n\nUsing the inverse-function integral identity $\\displaystyle\\int_a^b f(x)\\,dx + \\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy = b f(b) - a f(a)$:\n$$\\alpha = (2\\sqrt{3})(4) - 0(2) = 8\\sqrt{3} \\implies \\alpha^2 = (8\\sqrt{3})^2 = 192$$',
  },
];
