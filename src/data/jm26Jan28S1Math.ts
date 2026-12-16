import type { Question } from '../types/exam';
import { JEE_2026_28JAN_S1_TEST_ID } from './jm26Jan28S1Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-28j1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_28JAN_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (28 Jan Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_28JAN_S1_MATH: Question[] = [
  {
    ...base(51, 'Quadratic Equations', 'Difference of Reciprocals of Roots', 'Easy'),
    prompt:
      'If $\\alpha, \\beta$, where $\\alpha < \\beta$, are the roots of the equation $\\lambda x^2 - (\\lambda + 3)x + 3 = 0$ such that $\\dfrac{1}{\\alpha} - \\dfrac{1}{\\beta} = \\dfrac{1}{3}$, then the sum of all possible values of $\\lambda$ is:',
    options: ['$8$', '$6$', '$2$', '$4$'],
    correctIndex: 1,
    explanation:
      'Here $\\alpha + \\beta = \\dfrac{\\lambda + 3}{\\lambda}$ and $\\alpha\\beta = \\dfrac{3}{\\lambda}$.\n\nFrom $\\dfrac{1}{\\alpha} - \\dfrac{1}{\\beta} = \\dfrac{\\beta - \\alpha}{\\alpha\\beta} = \\dfrac{1}{3}$, we get $\\beta - \\alpha = \\dfrac{\\alpha\\beta}{3} = \\dfrac{1}{\\lambda}$.\n\nUsing $(\\beta - \\alpha)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta$:\n$$\\frac{1}{\\lambda^2} = \\frac{(\\lambda + 3)^2}{\\lambda^2} - \\frac{12}{\\lambda} \\implies 1 = (\\lambda + 3)^2 - 12\\lambda = \\lambda^2 - 6\\lambda + 9$$\n$$\\lambda^2 - 6\\lambda + 8 = 0 \\implies \\lambda = 2 \\text{ or } \\lambda = 4$$\n\nBoth values yield distinct real roots with $\\alpha < \\beta$. Sum $= 2 + 4 = 6$.',
  },
  {
    ...base(52, 'Quadratic Equations', 'Divisibility of Cubic Polynomials', 'Easy'),
    prompt:
      'Let $S = \\{x^3 + ax^2 + bx + c : a, b, c \\in \\mathbb{N} \\text{ and } a, b, c \\le 20\\}$ be a set of polynomials. Then the number of polynomials in $S$, which are divisible by $x^2 + 2$, is:',
    options: ['$10$', '$20$', '$6$', '$120$'],
    correctIndex: 0,
    explanation:
      'If $x^2 + 2$ divides $x^3 + ax^2 + bx + c$, then:\n$$x^3 + ax^2 + bx + c = (x^2 + 2)(x + k) = x^3 + kx^2 + 2x + 2k$$\n\nComparing coefficients gives $a = k$, $b = 2$, and $c = 2a$. Since $a, c \\in \\mathbb{N}$ and $c = 2a \\le 20$, we need $1 \\le a \\le 10$. Hence there are $10$ such polynomials.',
  },
  {
    ...base(53, 'Complex Numbers', 'Intersection of Two Circles in the Argand Plane', 'Moderate'),
    prompt:
      'Let $z$ be a complex number such that $|z - 6| = 5$ and $|z + 2 - 6i| = 5$. Then the value of $z^3 + 3z^2 - 15z + 141$ is equal to:',
    options: ['$50$', '$61$', '$37$', '$42$'],
    correctIndex: 0,
    explanation:
      'The centres of the two circles are $C_1 = (6, 0)$ and $C_2 = (-2, 6)$. The distance between them is:\n$$C_1 C_2 = \\sqrt{(6 - (-2))^2 + (0 - 6)^2} = \\sqrt{64 + 36} = 10 = r_1 + r_2$$\n\nThus the two circles touch externally at their midpoint:\n$$z = \\frac{6 + (-2 + 6i)}{2} = 2 + 3i$$\n\nSince $z - 2 = 3i$, squaring gives $z^2 - 4z + 13 = 0$. Dividing the polynomial:\n$$z^3 + 3z^2 - 15z + 141 = (z + 7)(z^2 - 4z + 13) + 50 = 50$$',
  },
  {
    ...base(54, 'Permutations and Combinations', 'Counting 9-Digit Numbers with Repeated Digits', 'Moderate'),
    prompt:
      'Let $S = \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$. Let $x$ be the number of $9$-digit numbers formed using the digits of the set $S$ such that only one digit is repeated and it is repeated exactly twice. Let $y$ be the number of $9$-digit numbers formed using the digits of the set $S$ such that only two digits are repeated and each of these is repeated exactly twice. Then:',
    options: ['$56x = 9y$', '$29x = 5y$', '$45x = 7y$', '$21x = 4y$'],
    correctIndex: 3,
    explanation:
      '- For $x$: $1$ digit appears twice, $7$ digits appear once, and $1$ digit is omitted:\n$$x = \\binom{9}{1}\\binom{8}{1}\\frac{9!}{2!} = 72 \\cdot \\frac{9!}{2} = 36 \\cdot 9!$$\n\n- For $y$: $2$ digits appear twice each, $5$ digits appear once, and $2$ digits are omitted:\n$$y = \\binom{9}{2}\\binom{7}{2}\\frac{9!}{2!\\,2!} = 36 \\cdot 21 \\cdot \\frac{9!}{4} = 189 \\cdot 9!$$\n\nTaking the ratio:\n$$\\frac{x}{y} = \\frac{36}{189} = \\frac{4}{21} \\implies 21x = 4y$$',
  },
  {
    ...base(55, 'Sequences and Series', 'Alternating Exponential Infinite Series', 'Easy'),
    prompt:
      'The value of $\\displaystyle\\sum_{k=1}^{\\infty} (-1)^{k+1}\\left(\\frac{k(k+1)}{k!}\\right)$ is:',
    options: ['$2/e$', '$1/e$', '$e/2$', '$\\sqrt{e}$'],
    correctIndex: 1,
    explanation:
      'Simplify the general term:\n$$\\frac{k(k+1)}{k!} = \\frac{k+1}{(k-1)!} = \\frac{(k-1) + 2}{(k-1)!}$$\n\nSum over $k = 1$ to $\\infty$:\n$$S = \\sum_{k=2}^{\\infty} \\frac{(-1)^{k+1}}{(k-2)!} + 2\\sum_{k=1}^{\\infty} \\frac{(-1)^{k+1}}{(k-1)!} = -e^{-1} + 2e^{-1} = \\frac{1}{e}$$',
  },
  {
    ...base(56, 'Sequences and Series', 'Two Arithmetic Progressions with Related Common Differences', 'Easy'),
    prompt:
      'The common difference of the A.P.: $a_1, a_2, \\dots, a_m$ is $13$ more than the common difference of the A.P.: $b_1, b_2, \\dots, b_n$. If $b_{31} = -277$, $b_{43} = -385$ and $a_{78} = 327$, then $a_1$ is equal to:',
    options: ['$16$', '$21$', '$19$', '$24$'],
    correctIndex: 2,
    explanation:
      'Let the common differences be $d_a$ and $d_b$, with $d_a = d_b + 13$.\n\nFrom the second A.P.:\n$$b_{43} - b_{31} = 12d_b = -385 - (-277) = -108 \\implies d_b = -9$$\n\nTherefore $d_a = -9 + 13 = 4$. Now using $a_{78} = a_1 + 77d_a$:\n$$327 = a_1 + 77(4) = a_1 + 308 \\implies a_1 = 19$$',
  },
  {
    ...base(57, 'Trigonometric Functions', 'Trigonometric Identity Leading to Geometric Progression', 'Moderate'),
    prompt:
      'If $\\dfrac{\\tan(A - B)}{\\tan A} + \\dfrac{\\sin^2 C}{\\sin^2 A} = 1$, $A, B, C \\in \\left(0, \\dfrac{\\pi}{2}\\right)$, then:',
    options: [
      '$\\tan A,\\; \\tan C,\\; \\tan B$ are in A.P.',
      '$\\tan A,\\; \\tan B,\\; \\tan C$ are in G.P.',
      '$\\tan A,\\; \\tan C,\\; \\tan B$ are in G.P.',
      '$\\tan A,\\; \\tan B,\\; \\tan C$ are in A.P.',
    ],
    correctIndex: 2,
    explanation:
      'Rewrite the given relation:\n$$\\frac{\\sin^2 C}{\\sin^2 A} = 1 - \\frac{\\tan(A - B)}{\\tan A} = \\frac{\\sin B}{\\sin A\\cos(A - B)}$$\n\nMultiply both sides by $\\sin^2 A$:\n$$\\sin^2 C = \\frac{\\sin A\\sin B}{\\cos(A - B)} = \\frac{\\tan A\\tan B}{1 + \\tan A\\tan B}$$\n\nSince $\\sin^2 C = \\dfrac{\\tan^2 C}{1 + \\tan^2 C}$, equating gives $\\tan^2 C = \\tan A\\tan B$. Hence $\\tan A,\\; \\tan C,\\; \\tan B$ are in G.P.',
  },
  {
    ...base(58, 'Straight Lines', 'Equilateral Triangle with Orthocenter at Origin', 'Moderate'),
    prompt:
      'Let $ABC$ be an equilateral triangle with orthocenter at the origin and the side $BC$ on the line $x + 2\\sqrt{2}y = 4$. If the co-ordinates of the vertex $A$ are $(\\alpha, \\beta)$, then the greatest integer less than or equal to $|\\alpha + \\sqrt{2}\\beta|$ is:',
    options: ['$2$', '$5$', '$3$', '$4$'],
    correctIndex: 3,
    explanation:
      'In an equilateral triangle, the orthocenter $O(0,0)$ coincides with the centroid. The perpendicular from $O$ to side $BC$ ($x + 2\\sqrt{2}y - 4 = 0$) has unit normal $\\hat{n} = \\left(\\dfrac{1}{3}, \\dfrac{2\\sqrt{2}}{3}\\right)$ and length:\n$$OD = \\frac{|-4|}{\\sqrt{1 + 8}} = \\frac{4}{3}$$\n\nSince $O$ divides median $AD$ in ratio $AO : OD = 2 : 1$, vertex $A$ lies on the opposite side of $O$ from $BC$ at distance $AO = \\dfrac{8}{3}$:\n$$(\\alpha, \\beta) = -\\frac{8}{3}\\left(\\frac{1}{3}, \\frac{2\\sqrt{2}}{3}\\right) = \\left(-\\frac{8}{9}, -\\frac{16\\sqrt{2}}{9}\\right)$$\n\nTherefore $|\\alpha + \\sqrt{2}\\beta| = \\left|-\\dfrac{8}{9} - \\dfrac{32}{9}\\right| = \\dfrac{40}{9}$, and $\\lfloor 40/9 \\rfloor = 4$.',
  },
  {
    ...base(59, 'Circles', 'Chord Farthest from the Center of a Circle', 'Moderate'),
    prompt:
      'Let $y = x$ be the equation of a chord of the circle $C_1$ (in the closed half-plane $x \\ge 0$) of diameter $10$ passing through the origin. Let $C_2$ be another circle described on the given chord as its diameter. If the equation of the chord of the circle $C_2$, which passes through the point $(2, 3)$ and is farthest from the center of $C_2$, is $x + ay + b = 0$, then $a - b$ is equal to:',
    options: ['$-2$', '$10$', '$-6$', '$6$'],
    correctIndex: 0,
    explanation:
      'Circle $C_1$ of radius $5$ lies in $x \\ge 0$ and passes through $(0,0)$, so its centre is $(5, 0)$ and equation is $x^2 + y^2 - 10x = 0$.\n\nThe chord $y = x$ intersects $C_1$ at $(0,0)$ and $(5,5)$, so circle $C_2$ has centre $O_2 = \\left(\\dfrac{5}{2}, \\dfrac{5}{2}\\right)$.\n\nThe chord of $C_2$ through $P(2,3)$ farthest from $O_2$ is perpendicular to $\\overrightarrow{O_2 P} = \\left(-\\dfrac{1}{2}, \\dfrac{1}{2}\\right) \\parallel (1, -1)$:\n$$1(x - 2) - 1(y - 3) = 0 \\implies x - y + 1 = 0$$\n\nComparing with $x + ay + b = 0$ gives $a = -1, b = 1$, so $a - b = -2$.',
  },
  {
    ...base(60, 'Limits, Continuity and Differentiability', 'Limit Involving Logarithm of Product of Secants', 'Moderate'),
    prompt:
      'The value of $\\displaystyle\\lim_{x \\to 0} \\frac{\\log_e\\big(\\sec(ex)\\cdot \\sec(e^2 x) \\cdots \\sec(e^{10} x)\\big)}{e^2 - e^{2\\cos x}}$ is equal to:',
    options: [
      '$\\dfrac{(e^{20} - 1)}{2(e^2 - 1)}$',
      '$\\dfrac{(e^{10} - 1)}{2(e^2 - 1)}$',
      '$\\dfrac{(e^{20} - 1)}{2e^2(e^2 - 1)}$',
      '$\\dfrac{(e^{20} - 1)}{2e^2(e^3 - 1)}$',
    ],
    correctIndex: 0,
    explanation:
      'For small $u$, $\\ln(\\sec u) \\approx \\dfrac{u^2}{2}$.\n\nNumerator:\n$$\\sum_{k=1}^{10} \\ln(\\sec(e^k x)) \\sim \\frac{x^2}{2}\\sum_{k=1}^{10} e^{2k} = \\frac{x^2}{2} \\cdot \\frac{e^2(e^{20} - 1)}{e^2 - 1}$$\n\nDenominator:\n$$e^2 - e^{2\\cos x} = e^2\\left(1 - e^{2(\\cos x - 1)}\\right) \\sim e^2 \\cdot 2(1 - \\cos x) \\sim e^2 x^2$$\n\nTaking the limit as $x \\to 0$ gives $\\dfrac{e^{20} - 1}{2(e^2 - 1)}$.',
  },
  {
    ...base(61, 'Statistics', 'Mean Deviation About Median with Two Missing Observations', 'Moderate'),
    prompt:
      'The mean and variance of $10$ observations are $9$ and $34.2$, respectively. If $8$ of these observations are $2, 3, 5, 10, 11, 13, 15, 21$, then the mean deviation about the median of all the $10$ observations is:',
    options: ['$4$', '$7$', '$5$', '$6$'],
    correctIndex: 2,
    explanation:
      'Let the two unknown observations be $x$ and $y$.\n- Sum of all $10$ observations $= 90$, sum of $8$ given $= 80 \\implies x + y = 10$.\n- Sum of squares of all $10 = 10(34.2 + 81) = 1152$, sum of squares of $8$ given $= 1094 \\implies x^2 + y^2 = 58$.\n\nHence $xy = 21 \\implies \\{x, y\\} = \\{3, 7\\}$.\n\nSorted data: $2, 3, 3, 5, 7, 10, 11, 13, 15, 21$, with median $M = \\dfrac{7 + 10}{2} = 8.5$.\n$$\\text{MD}(M) = \\frac{6.5 + 5.5 + 5.5 + 3.5 + 1.5 + 1.5 + 2.5 + 4.5 + 6.5 + 12.5}{10} = \\frac{50}{10} = 5$$',
  },
  {
    ...base(62, 'Matrices and Determinants', 'Matrix Identities Involving Inverse Matrices', 'Moderate'),
    prompt:
      'Let $A, B$ and $C$ be three $2 \\times 2$ matrices with real entries such that $B = (I + A)^{-1}$ and $A + C = I$. If $BC = \\begin{bmatrix} 1 & -5 \\\\ -1 & 2 \\end{bmatrix}$ and $CB\\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} = \\begin{bmatrix} 12 \\\\ -6 \\end{bmatrix}$, then $x_1 + x_2$ is:',
    options: ['$2$', '$-2$', '$0$', '$4$'],
    correctIndex: 2,
    explanation:
      'Since $B = (I + A)^{-1}$ and $C = I - A = 2I - (I + A)$:\n$$BC = B(2I - (I + A)) = 2B - I = (2I - (I + A))B = CB$$\n\nHence $CB = \\begin{bmatrix} 1 & -5 \\\\ -1 & 2 \\end{bmatrix}$, so $x_1 - 5x_2 = 12$ and $-x_1 + 2x_2 = -6$. Adding gives $-3x_2 = 6 \\implies x_2 = -2$ and $x_1 = 2$, so $x_1 + x_2 = 0$.',
  },
  {
    ...base(63, 'Relations and Functions', 'Composition of Linear and Quadratic Functions', 'Easy'),
    prompt:
      'If $g(x) = 3x^2 + 2x - 3$, $f(0) = -3$ and $4g(f(x)) = 3x^2 - 32x + 72$, then $f(g(2))$ is equal to:',
    options: ['$-\\dfrac{7}{2}$', '$-\\dfrac{25}{6}$', '$\\dfrac{7}{2}$', '$\\dfrac{25}{6}$'],
    correctIndex: 2,
    explanation:
      'Let $f(x) = ax - 3$ (since $f(0) = -3$). Expanding $4g(ax - 3)$:\n$$4\\big(3(ax - 3)^2 + 2(ax - 3) - 3\\big) = 12a^2 x^2 - 64ax + 72$$\n\nComparing with $3x^2 - 32x + 72$ gives $a = \\dfrac{1}{2}$, so $f(x) = \\dfrac{x}{2} - 3$.\n\nNow $g(2) = 12 + 4 - 3 = 13$, and $f(13) = \\dfrac{13}{2} - 3 = \\dfrac{7}{2}$.',
  },
  {
    ...base(64, 'Indefinite Integrals', 'Integration by Parts Using Trigonometric Substitution', 'Moderate'),
    prompt:
      'If $\\displaystyle\\int\\left(\\frac{1 - 5\\cos^2 x}{\\sin^5 x\\cos^2 x}\\right)dx = f(x) + C$, where $C$ is the constant of integration, then $f\\!\\left(\\dfrac{\\pi}{6}\\right) - f\\!\\left(\\dfrac{\\pi}{4}\\right)$ is equal to:',
    options: [
      '$\\dfrac{1}{\\sqrt{3}}(26 + \\sqrt{3})$',
      '$\\dfrac{1}{\\sqrt{3}}(26 - \\sqrt{3})$',
      '$\\dfrac{4}{\\sqrt{3}}(8 - \\sqrt{6})$',
      '$\\dfrac{2}{\\sqrt{3}}(4 + \\sqrt{6})$',
    ],
    correctIndex: 2,
    explanation:
      'Split the integrand:\n$$\\int \\frac{1 - 5\\cos^2 x}{\\sin^5 x\\cos^2 x}\\,dx = \\int \\frac{\\sec^2 x}{\\sin^5 x}\\,dx - 5\\int \\frac{dx}{\\sin^5 x}$$\n\nIntegrating the first term by parts with $u = \\sin^{-5} x$ and $dv = \\sec^2 x\\,dx$:\n$$\\int \\frac{\\sec^2 x}{\\sin^5 x}\\,dx = \\frac{\\tan x}{\\sin^5 x} + 5\\int \\frac{\\cos x}{\\sin^6 x}\\tan x\\,dx = \\frac{\\tan x}{\\sin^5 x} + 5\\int \\frac{dx}{\\sin^5 x}$$\n\nThe remaining integrals cancel, leaving $f(x) = \\dfrac{\\tan x}{\\sin^5 x}$. Evaluating:\n$$f\\!\\left(\\frac{\\pi}{6}\\right) - f\\!\\left(\\frac{\\pi}{4}\\right) = \\frac{1/\\sqrt{3}}{(1/2)^5} - \\frac{1}{(1/\\sqrt{2})^5} = \\frac{32}{\\sqrt{3}} - 4\\sqrt{2} = \\frac{4}{\\sqrt{3}}(8 - \\sqrt{6})$$',
  },
  {
    ...base(65, 'Definite Integrals', 'Determining a Polynomial Function and Definite Integration', 'Easy'),
    prompt:
      'Let $f$ be a polynomial function such that $f(x^2 + 1) = x^4 + 5x^2 + 2$, for all $x \\in \\mathbb{R}$. Then $\\displaystyle\\int_0^3 f(x)\\,dx$ is equal to:',
    options: ['$\\dfrac{5}{3}$', '$\\dfrac{41}{3}$', '$\\dfrac{27}{2}$', '$\\dfrac{33}{2}$'],
    correctIndex: 3,
    explanation:
      'Put $u = x^2 + 1$, so $x^2 = u - 1$:\n$$f(u) = (u - 1)^2 + 5(u - 1) + 2 = u^2 + 3u - 2$$\n\nHence $f(x) = x^2 + 3x - 2$, and:\n$$\\int_0^3 (x^2 + 3x - 2)\\,dx = \\left[\\frac{x^3}{3} + \\frac{3x^2}{2} - 2x\\right]_0^3 = 9 + \\frac{27}{2} - 6 = \\frac{33}{2}$$',
  },
  {
    ...base(66, 'Application of Integrals', 'Area Bounded by a Parabola and Rectangular Hyperbola', 'Moderate'),
    prompt:
      'The area of the region $R = \\{(x, y) : xy \\le 8,\\; 1 \\le y \\le x^2,\\; x \\ge 0\\}$ is:',
    options: [
      '$\\dfrac{2}{3}(24\\log_e 2 - 7)$',
      '$\\dfrac{1}{3}(40\\log_e 2 + 27)$',
      '$\\dfrac{2}{3}(20\\log_e 2 + 9)$',
      '$\\dfrac{1}{3}(49\\log_e 2 - 15)$',
    ],
    correctIndex: 0,
    explanation:
      'Intersections in the first quadrant: $y = 1$ & $y = x^2 \\implies x = 1$; $y = x^2$ & $xy = 8 \\implies x = 2$; $xy = 8$ & $y = 1 \\implies x = 8$.\n\nIntegrating:\n$$A = \\int_1^2 (x^2 - 1)\\,dx + \\int_2^8 \\left(\\frac{8}{x} - 1\\right)dx = \\left[\\frac{x^3}{3} - x\\right]_1^2 + \\big[8\\ln x - x\\big]_2^8 = \\frac{4}{3} + 16\\ln 2 - 6 = \\frac{2}{3}(24\\log_e 2 - 7)$$',
  },
  {
    ...base(67, 'Differential Equations', 'Linear Differential Equation via tan y Substitution', 'Moderate'),
    prompt:
      'Let $y = y(x)$ be the solution of the differential equation $x\\dfrac{dy}{dx} - \\sin 2y = x^3(2 - x^3)\\cos^2 y$, $x \\ne 0$. If $y(2) = 0$, then $\\tan(y(1))$ is equal to:',
    options: ['$-\\dfrac{3}{4}$', '$\\dfrac{3}{4}$', '$-\\dfrac{7}{4}$', '$\\dfrac{7}{4}$'],
    correctIndex: 3,
    explanation:
      'Divide by $x\\cos^2 y$ and set $v = \\tan y$:\n$$\\frac{dv}{dx} - \\frac{2}{x}v = 2x^2 - x^5$$\n\nWith $\\mathrm{IF} = \\dfrac{1}{x^2}$:\n$$\\frac{\\tan y}{x^2} = 2x - \\frac{x^4}{4} + C$$\n\nUsing $y(2) = 0$ gives $C = 0$, so $\\tan y = 2x^3 - \\dfrac{x^6}{4}$ and $\\tan(y(1)) = 2 - \\dfrac{1}{4} = \\dfrac{7}{4}$.',
  },
  {
    ...base(68, 'Vector Algebra', 'Unit Vectors Satisfying Squared Difference Sum', 'Moderate'),
    prompt:
      'For three unit vectors $\\vec{a}, \\vec{b}, \\vec{c}$ satisfying $|\\vec{a} - \\vec{b}|^2 + |\\vec{b} - \\vec{c}|^2 + |\\vec{c} - \\vec{a}|^2 = 9$ and $|2\\vec{a} + k\\vec{b} + k\\vec{c}| = 3$, the positive value of $k$ is:',
    options: ['$4$', '$3$', '$5$', '$6$'],
    correctIndex: 2,
    explanation:
      'Expanding $|\\vec{a} - \\vec{b}|^2 + |\\vec{b} - \\vec{c}|^2 + |\\vec{c} - \\vec{a}|^2 = 6 - 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 9$ gives $2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = -3$.\n\nHence $|\\vec{a} + \\vec{b} + \\vec{c}|^2 = 3 - 3 = 0 \\implies \\vec{b} + \\vec{c} = -\\vec{a}$. Substituting into the second equation:\n$$|(2 - k)\\vec{a}| = |2 - k| = 3 \\implies k = 5 \\text{ or } k = -1$$\n\nThe positive value is $k = 5$.',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Distance of a Point from a Line Along Two Given Lines', 'Challenging'),
    prompt:
      'If the distances of the point $(1, 2, a)$ from the line $\\dfrac{x - 1}{1} = \\dfrac{y}{2} = \\dfrac{z - 1}{1}$ along the lines $L_1 : \\dfrac{x - 1}{3} = \\dfrac{y - 2}{4} = \\dfrac{z - a}{b}$ and $L_2 : \\dfrac{x - 1}{1} = \\dfrac{y - 2}{4} = \\dfrac{z - a}{c}$ are equal, then $a + b + c$ is equal to:',
    options: ['$5$', '$7$', '$4$', '$6$'],
    correctIndex: 1,
    explanation:
      'Let $P = (1, 2, a)$ and $L : (1 + t, 2t, 1 + t)$.\n- Intersection $A$ of $L_1$ with $L$: $(1 + 3\\lambda, 2 + 4\\lambda, a + b\\lambda) = (1 + t, 2t, 1 + t) \\implies \\lambda = 1, t = 3, a + b = 4, A = (4, 6, 4)$.\n- Intersection $B$ of $L_2$ with $L$: $(1 + \\mu, 2 + 4\\mu, a + c\\mu) = (1 + s, 2s, 1 + s) \\implies \\mu = -1, s = -1, a - c = 0, B = (0, -2, 0)$.\n\nSetting $PA^2 = PB^2$:\n$$9 + 16 + (4 - a)^2 = 1 + 16 + a^2 \\implies 8a = 24 \\implies a = 3$$\n\nHence $c = 3$, $b = 1$, and $a + b + c = 7$.',
  },
  {
    ...base(70, 'Probability', "Bayes' Theorem with Uniformly Unknown Bag Composition", 'Moderate'),
    prompt:
      'A bag contains $10$ balls out of which $k$ are red and $(10 - k)$ are black, where $0 \\le k \\le 10$. If three balls are drawn at random without replacement and all of them are found to be black, then the probability that the bag contains $1$ red and $9$ black balls is:',
    options: ['$\\dfrac{14}{55}$', '$\\dfrac{7}{55}$', '$\\dfrac{7}{110}$', '$\\dfrac{7}{11}$'],
    correctIndex: 0,
    explanation:
      'Each $k \\in \\{0, 1, \\dots, 10\\}$ has equal prior probability $\\dfrac{1}{11}$. With $m = 10 - k$ black balls, $P(\\text{3 black} \\mid k) = \\dfrac{\\binom{m}{3}}{\\binom{10}{3}}$.\n\nSince $\\displaystyle\\sum_{m=3}^{10} \\binom{m}{3} = \\binom{11}{4} = 330$, Bayes\' theorem gives:\n$$P(k = 1 \\mid \\text{3 black}) = \\frac{\\binom{9}{3}}{330} = \\frac{84}{330} = \\frac{14}{55}$$',
  },
  {
    ...base(71, 'Sequences and Series', 'Range of Sum of Three Terms of a G.P. with Fixed Product', 'Easy', 'numerical'),
    prompt:
      'In a G.P., if the product of the first three terms is $27$ and the set of all possible values for the sum of its first three terms is $\\mathbb{R} - (a, b)$, then $a^2 + b^2$ is equal to ___.',
    numericalAnswer: '90',
    explanation:
      'Let the terms be $\\dfrac{A}{r}, A, Ar$. Then $A^3 = 27 \\implies A = 3$ and $S = 3\\left(1 + r + \\dfrac{1}{r}\\right)$.\n- For $r > 0$, $S \\ge 9$; for $r < 0$, $S \\le -3$.\n\nThus $S \\in \\mathbb{R} - (-3, 9)$, giving $a = -3, b = 9$, and $a^2 + b^2 = 9 + 81 = 90$.',
  },
  {
    ...base(72, 'Conic Sections', 'Eccentricities and Latus Rectum of Hyperbola and Ellipse', 'Moderate', 'numerical'),
    prompt:
      'For some $\\theta \\in \\left(0, \\dfrac{\\pi}{2}\\right)$, let the eccentricity and the length of the latus rectum of the hyperbola $x^2 - y^2\\sec^2\\theta = 8$ be $e_1$ and $l_1$, respectively, and let the eccentricity and the length of the latus rectum of the ellipse $x^2\\sec^2\\theta + y^2 = 6$ be $e_2$ and $l_2$, respectively. If $e_1^2 = e_2^2(\\sec^2\\theta + 1)$, then $\\left(\\dfrac{l_1 l_2}{e_1 e_2}\\right)\\tan^2\\theta$ is equal to ___.',
    numericalAnswer: '8',
    explanation:
      '- Hyperbola: $e_1^2 = 1 + \\cos^2\\theta$, $l_1 = 4\\sqrt{2}\\cos^2\\theta$.\n- Ellipse: $e_2^2 = 1 - \\cos^2\\theta = \\sin^2\\theta$, $l_2 = 2\\sqrt{6}\\cos^2\\theta$.\n\nFrom $1 + \\cos^2\\theta = \\sin^2\\theta\\left(\\dfrac{1 + \\cos^2\\theta}{\\cos^2\\theta}\\right)$ we get $\\tan^2\\theta = 1 \\implies \\theta = \\dfrac{\\pi}{4}$.\n\nThen $e_1 = \\sqrt{\\dfrac{3}{2}},\\; e_2 = \\dfrac{1}{\\sqrt{2}},\\; l_1 = 2\\sqrt{2},\\; l_2 = \\sqrt{6}$, giving:\n$$\\left(\\frac{l_1 l_2}{e_1 e_2}\\right)\\tan^2\\theta = \\frac{2\\sqrt{2} \\cdot \\sqrt{6}}{\\sqrt{3}/2} \\cdot 1 = 8$$',
  },
  {
    ...base(73, 'Inverse Trigonometric Functions', 'Number of Solutions of an Inverse Sine Equation', 'Moderate', 'numerical'),
    prompt:
      'If $k = \\tan\\!\\left(\\dfrac{\\pi}{4} + \\dfrac{1}{2}\\cos^{-1}\\!\\left(\\dfrac{2}{3}\\right)\\right) + \\tan\\!\\left(\\dfrac{1}{2}\\sin^{-1}\\!\\left(\\dfrac{2}{3}\\right)\\right)$, then the number of solutions of the equation $\\sin^{-1}(kx - 1) = \\sin^{-1} x - \\cos^{-1} x$ is ___.',
    numericalAnswer: '1',
    explanation:
      'Let $\\alpha = \\dfrac{1}{2}\\sin^{-1}\\!\\left(\\dfrac{2}{3}\\right)$ so $\\sin 2\\alpha = \\dfrac{2}{3}$. Since $\\dfrac{\\pi}{4} + \\dfrac{1}{2}\\cos^{-1}\\!\\left(\\dfrac{2}{3}\\right) = \\dfrac{\\pi}{2} - \\alpha$:\n$$k = \\cot\\alpha + \\tan\\alpha = \\frac{2}{\\sin 2\\alpha} = 3$$\n\nThe equation becomes $\\sin^{-1}(3x - 1) = 2\\sin^{-1} x - \\dfrac{\\pi}{2}$, which implies:\n$$3x - 1 = -\\cos(2\\sin^{-1} x) = 2x^2 - 1 \\implies 2x^2 - 3x = 0 \\implies x = 0 \\text{ or } x = \\frac{3}{2}$$\n\nSince $x \\in [-1, 1]$, only $x = 0$ is valid (and satisfies both sides $= -\\dfrac{\\pi}{2}$). Hence there is $1$ solution.',
  },
  {
    ...base(74, 'Definite Integrals', 'Summation Involving Integral of x |sin(pi x)|', 'Moderate', 'numerical'),
    prompt:
      'The value of $\\displaystyle\\sum_{r=1}^{20} \\left(\\left|\\sqrt{\\pi\\left(\\int_0^r x|\\sin\\pi x|\\,dx\\right)}\\right|\\right)$ is ___.',
    numericalAnswer: '210',
    explanation:
      'Let $I_r = \\displaystyle\\int_0^r x|\\sin\\pi x|\\,dx$. By the King property ($x \\mapsto r - x$):\n$$2I_r = r\\int_0^r |\\sin\\pi x|\\,dx = r^2\\int_0^1 \\sin(\\pi x)\\,dx = \\frac{2r^2}{\\pi} \\implies I_r = \\frac{r^2}{\\pi}$$\n\nHence $\\sqrt{\\pi I_r} = r$, and $\\displaystyle\\sum_{r=1}^{20} r = \\frac{20 \\times 21}{2} = 210$.',
  },
  {
    ...base(75, 'Vector Algebra', 'Angle Bisector Vector in a Triangle (Dropped)', 'Challenging', 'numerical'),
    prompt:
      'Let $PQR$ be a triangle such that $\\overrightarrow{PQ} = -2\\hat{i} - \\hat{j} + 2\\hat{k}$ and $\\overrightarrow{PR} = a\\hat{i} + b\\hat{j} - 4\\hat{k}$, $a, b \\in \\mathbb{Z}$. Let $S$ be the point on $QR$ which is equidistant from the lines $PQ$ and $PR$. If $|\\overrightarrow{PR}| = 9$ and $\\overrightarrow{PS} = \\hat{i} - 7\\hat{j} + 2\\hat{k}$, then the value of $3a - 4b$ is ___.',
    numericalAnswer: '37',
    isDropped: true,
    explanation:
      'Note: This question was officially dropped in the final NTA answer key and full marks were awarded to all candidates because the given point $S$ does not lie on segment $QR$ (no valid triangle exists with the specified vector $\\overrightarrow{PS}$).\n\nUnder the provisional angle-bisector calculation: $|\\overrightarrow{PQ}| = 3$, $|\\overrightarrow{PR}| = 9$ ($\\implies a^2 + b^2 = 65$), and $|\\overrightarrow{PS}| = 3\\sqrt{6}$. Equating cosines of angles $\\angle QPS$ and $\\angle RPS$ yields $a - 7b = 35$, which with $a^2 + b^2 = 65$ gives $a = 7, b = -4$, and $3a - 4b = 37$.',
  },
];
