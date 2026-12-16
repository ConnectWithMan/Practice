import type { Question } from '../types/exam';
import { JEE_2026_24JAN_S2_TEST_ID } from './jm26Jan24S2Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-24j2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_24JAN_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (24 Jan Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_24JAN_S2_MATH: Question[] = [
  {
    ...base(51, 'Quadratic Equations', 'Nature of Roots of a Biquadratic Equation', 'Easy'),
    prompt:
      'The smallest positive integral value of $a$, for which all the roots of $x^4 - ax^2 + 9 = 0$ are real and distinct, is equal to:',
    options: ['$4$', '$9$', '$3$', '$7$'],
    correctIndex: 3,
    explanation:
      'Substitute $t = x^2$ to obtain the quadratic $t^2 - at + 9 = 0$. For $x^4 - ax^2 + 9 = 0$ to have four distinct real roots, both roots $t_1, t_2$ must be real, distinct, and strictly positive:\n1. Discriminant $> 0$: $a^2 - 36 > 0 \\implies |a| > 6$\n2. Sum of roots $> 0$: $a > 0$\n3. Product of roots $> 0$: $9 > 0$ (always holds)\n\nCombining these gives $a > 6$, so the smallest positive integer is $a = 7$.',
  },
  {
    ...base(52, 'Permutations and Combinations', 'Dictionary Rank of a Word with Repeated Letters', 'Easy'),
    prompt:
      'The letters of the word "UDAYPUR" are written in all possible ways with or without meaning and these words are arranged as in a dictionary. The rank of the word "UDAYPUR" is:',
    options: ['$1579$', '$1581$', '$1578$', '$1580$'],
    correctIndex: 3,
    explanation:
      'Alphabetical order of the letters in UDAYPUR: A, D, P, R, U, U, Y (seven letters with U repeated twice).\n\n- Words starting with A, D, P, or R (each leaves $6$ letters with two U’s): $4 \\times \\dfrac{6!}{2!} = 4 \\times 360 = 1440$\n- Fix U; remaining letters A, D, P, R, U, Y are all distinct.\n  - Starting with UA: $5! = 120$\n  - Starting with UD: next letter A is the earliest remaining, so fix UDA.\n  - Starting with UDAP, UDAR, UDAU (3 choices before Y): $3 \\times 3! = 18$\n  - Fix UDAY; next letter P is the earliest remaining, so fix UDAYP.\n  - Starting with UDAYPR (before U): $1! = 1$\n  - Next word is UDAYPUR itself: $+1$\n\nTotal rank $= 1440 + 120 + 18 + 1 + 1 = 1580$.',
  },
  {
    ...base(53, 'Permutations and Combinations', 'Exponent of a Prime in n! (Legendre’s Formula)', 'Easy'),
    prompt: 'The largest value of $n$, for which $40^n$ divides $60!$, is:',
    options: ['$11$', '$12$', '$14$', '$13$'],
    correctIndex: 2,
    explanation:
      'Factorise $40^n = 2^{3n} \\cdot 5^n$. By Legendre’s formula:\n- Exponent of $5$ in $60!$: $\\lfloor 60/5 \\rfloor + \\lfloor 60/25 \\rfloor = 12 + 2 = 14$\n- Exponent of $2$ in $60!$: $\\lfloor 60/2 \\rfloor + \\lfloor 60/4 \\rfloor + \\lfloor 60/8 \\rfloor + \\lfloor 60/16 \\rfloor + \\lfloor 60/32 \\rfloor = 30 + 15 + 7 + 3 + 1 = 56$\n\nWe require $n \\le 14$ and $3n \\le 56$ (i.e., $n \\le 18$). Hence the largest possible integer is $n = 14$.',
  },
  {
    ...base(54, 'Sequences and Series', 'Sum of Infinite Geometric Progression Series', 'Moderate'),
    prompt:
      '$\\left(\\dfrac{1}{3} + \\dfrac{4}{7}\\right) + \\left(\\dfrac{1}{3^2} + \\dfrac{1}{3} \\times \\dfrac{4}{7} + \\dfrac{4^2}{7^2}\\right) + \\left(\\dfrac{1}{3^3} + \\dfrac{1}{3^2} \\times \\dfrac{4}{7} + \\dfrac{1}{3} \\times \\dfrac{4^2}{7^2} + \\dfrac{4^3}{7^3}\\right) + \\dots$ upto infinite terms, is equal to:',
    options: ['$\\dfrac{4}{3}$', '$\\dfrac{6}{5}$', '$\\dfrac{5}{2}$', '$\\dfrac{7}{4}$'],
    correctIndex: 2,
    explanation:
      'Let $a = \\dfrac{4}{7}$ and $b = \\dfrac{1}{3}$, so $a - b = \\dfrac{5}{21}$. The $n$-th bracket ($n \\ge 1$) is:\n$$T_n = \\sum_{k=0}^{n} a^k b^{n-k} = \\frac{a^{n+1} - b^{n+1}}{a - b} = \\frac{21}{5}\\left[\\left(\\frac{4}{7}\\right)^{n+1} - \\left(\\frac{1}{3}\\right)^{n+1}\\right]$$\n\nSumming from $n = 1$ to $\\infty$:\n$$S = \\frac{21}{5}\\left[\\frac{(4/7)^2}{1 - 4/7} - \\frac{(1/3)^2}{1 - 1/3}\\right] = \\frac{21}{5}\\left[\\frac{16/49}{3/7} - \\frac{1/9}{2/3}\\right] = \\frac{21}{5}\\left(\\frac{16}{21} - \\frac{1}{6}\\right) = \\frac{16}{5} - \\frac{7}{10} = \\frac{25}{10} = \\frac{5}{2}$$',
  },
  {
    ...base(55, 'Sequences and Series', 'Four Terms in Arithmetic Progression', 'Moderate'),
    prompt:
      'Let $a_1, a_2, a_3, a_4$ be an A.P. of four terms such that each term of the A.P. and its common difference $l$ are integers. If $a_1 + a_2 + a_3 + a_4 = 48$ and $a_1 a_2 a_3 a_4 + l^4 = 361$, then the largest term of the A.P. is equal to:',
    options: ['$23$', '$21$', '$27$', '$24$'],
    correctIndex: 2,
    explanation:
      'Write the four terms symmetrically as $12 - 3k,\\; 12 - k,\\; 12 + k,\\; 12 + 3k$ (with common difference $l = 2k$, so $a_1 + a_2 + a_3 + a_4 = 48$ automatically holds).\n\nSubstituting into $a_1 a_2 a_3 a_4 + l^4 = 361$:\n$$(144 - 9k^2)(144 - k^2) + 16k^4 = 361$$\n$$25k^4 - 1440k^2 + 20736 - 361 = 0 \\implies 25k^4 - 1440k^2 + 20375 = 0$$\n\nDividing by $5$: $5(k^2)^2 - 288k^2 + 4075 = 0 \\implies (k^2 - 25)(5k^2 - 163) = 0$.\n\nSince the terms and common difference are integers, $k^2 = 25 \\implies k = 5$ (and $l = 10$). The four terms are $-3, 7, 17, 27$, so the largest term is $27$.',
  },
  {
    ...base(56, 'Straight Lines', 'Parametric Form of a Line', 'Easy'),
    prompt:
      'Let the angles made with the positive $x$-axis by two straight lines drawn from the point $P(2, 3)$ and meeting the line $x + y = 6$ at a distance $\\sqrt{\\dfrac{2}{3}}$ from the point $P$ be $\\theta_1$ and $\\theta_2$. Then the value of $(\\theta_1 + \\theta_2)$ is:',
    options: ['$\\dfrac{\\pi}{3}$', '$\\dfrac{\\pi}{6}$', '$\\dfrac{\\pi}{2}$', '$\\dfrac{\\pi}{12}$'],
    correctIndex: 2,
    explanation:
      'A point at distance $r = \\sqrt{\\dfrac{2}{3}}$ from $P(2, 3)$ along inclination $\\theta$ has coordinates $(2 + r\\cos\\theta,\\; 3 + r\\sin\\theta)$. Substituting into $x + y = 6$:\n$$(2 + r\\cos\\theta) + (3 + r\\sin\\theta) = 6 \\implies \\cos\\theta + \\sin\\theta = \\frac{1}{r} = \\sqrt{\\frac{3}{2}}$$\n\nDividing by $\\sqrt{2}$:\n$$\\sin\\left(\\theta + \\frac{\\pi}{4}\\right) = \\frac{\\sqrt{3}}{2}$$\n\nThus $\\theta + \\dfrac{\\pi}{4} = \\dfrac{\\pi}{3}$ or $\\dfrac{2\\pi}{3}$, giving $\\theta_1 = \\dfrac{\\pi}{12}$ and $\\theta_2 = \\dfrac{5\\pi}{12}$. Therefore $\\theta_1 + \\theta_2 = \\dfrac{6\\pi}{12} = \\dfrac{\\pi}{2}$.',
  },
  {
    ...base(57, 'Conic Sections', 'Reflection of a Parabola in a Line', 'Easy'),
    prompt:
      'Let the image of parabola $x^2 = 4y$ in the line $x - y = 1$ be $(y + a)^2 = b(x - c)$, where $a, b, c \\in \\mathbb{N}$. Then $a + b + c$ is equal to:',
    options: ['$8$', '$6$', '$12$', '$4$'],
    correctIndex: 1,
    explanation:
      'Let $(X, Y)$ be the reflection of a point $(h, k)$ in the line $x - y - 1 = 0$:\n$$\\frac{X - h}{1} = \\frac{Y - k}{-1} = \\frac{-2(h - k - 1)}{1^2 + (-1)^2} = -(h - k - 1)$$\n\nSolving gives $X = k + 1$ and $Y = h - 1$, so $h = Y + 1$ and $k = X - 1$.\n\nSubstituting into $h^2 = 4k$ gives the image parabola:\n$$(Y + 1)^2 = 4(X - 1)$$\n\nComparing with $(y + a)^2 = b(x - c)$ yields $a = 1,\\; b = 4,\\; c = 1$, so $a + b + c = 6$.',
  },
  {
    ...base(58, 'Conic Sections', 'Latus Rectum and Eccentricity of an Ellipse', 'Easy'),
    prompt:
      'Let the length of the latus rectum of an ellipse $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ ($a > b$) be $30$. If its eccentricity is the maximum value of the function $f(t) = -\\dfrac{3}{4} + 2t - t^2$, then $(a^2 + b^2)$ is equal to:',
    options: ['$276$', '$256$', '$516$', '$496$'],
    correctIndex: 3,
    explanation:
      'Completing the square for $f(t)$:\n$$f(t) = -(t^2 - 2t + 1) + \\frac{1}{4} = \\frac{1}{4} - (t - 1)^2$$\n\nIts maximum value is $\\dfrac{1}{4}$, so $e = \\dfrac{1}{4}$. Then:\n$$b^2 = a^2(1 - e^2) = a^2\\left(1 - \\frac{1}{16}\\right) = \\frac{15}{16}a^2$$\n\nUsing the latus rectum formula:\n$$\\frac{2b^2}{a} = 30 \\implies \\frac{2}{a}\\left(\\frac{15}{16}a^2\\right) = 30 \\implies \\frac{15}{8}a = 30 \\implies a = 16$$\n\nHence $a^2 = 256$ and $b^2 = \\dfrac{15}{16}(256) = 240$, giving $a^2 + b^2 = 496$.',
  },
  {
    ...base(59, 'Statistics', 'Effect of Linear Transformation on Mean and Variance', 'Easy'),
    prompt:
      'Let $X = \\{x \\in \\mathbb{N} : 1 \\le x \\le 19\\}$ and for some $a, b \\in \\mathbb{R}$, $Y = \\{ax + b : x \\in X\\}$. If the mean and variance of the elements of $Y$ are $30$ and $750$, respectively, then the sum of all possible values of $b$ is:',
    options: ['$60$', '$100$', '$80$', '$20$'],
    correctIndex: 0,
    explanation:
      'For the first $n = 19$ natural numbers:\n$$\\bar{X} = \\frac{19 + 1}{2} = 10, \\qquad \\operatorname{Var}(X) = \\frac{19^2 - 1}{12} = \\frac{360}{12} = 30$$\n\nUnder $Y = aX + b$:\n$$\\operatorname{Var}(Y) = a^2 \\operatorname{Var}(X) \\implies 30a^2 = 750 \\implies a^2 = 25 \\implies a = \\pm 5$$\n$$\\bar{Y} = a\\bar{X} + b \\implies 10a + b = 30 \\implies b = 30 - 10a$$\n\nFor $a = 5$, $b = -20$; for $a = -5$, $b = 80$. The sum of all possible values of $b$ is $-20 + 80 = 60$.',
  },
  {
    ...base(60, 'Matrices and Determinants', 'Determinant of Adjoint of Adjoint', 'Moderate'),
    prompt:
      'Let $P = [p_{ij}]$ and $Q = [q_{ij}]$ be two square matrices of order $3$ such that $q_{ij} = 2^{(i+j-1)} p_{ij}$ and $\\det(Q) = 2^{10}$. Then the value of $\\det(\\operatorname{adj}(\\operatorname{adj} P))$ is:',
    options: ['$81$', '$16$', '$124$', '$32$'],
    correctIndex: 1,
    explanation:
      'Write $q_{ij} = 2^i \\cdot 2^{j-1} p_{ij}$. Factoring $2^i$ out of row $i$ ($i = 1, 2, 3$) and $2^{j-1}$ out of column $j$ ($j = 1, 2, 3$) from $\\det(Q)$:\n$$\\det(Q) = 2^{1+2+3} \\cdot 2^{0+1+2} \\det(P) = 2^6 \\cdot 2^3 \\det(P) = 2^9 \\det(P)$$\n\nGiven $\\det(Q) = 2^{10}$, we obtain $\\det(P) = 2$.\n\nFor a matrix of order $n = 3$, $\\det(\\operatorname{adj}(\\operatorname{adj} P)) = (\\det P)^{(n-1)^2} = 2^4 = 16$.',
  },
  {
    ...base(61, 'Indefinite Integrals', 'Substitution Integral and Adjoint Determinant', 'Moderate'),
    prompt:
      'Let $f(x) = \\displaystyle\\int \\dfrac{7x^{10} + 9x^8}{(1 + x^2 + 2x^9)^2}\\,dx$, $x > 0$, $\\displaystyle\\lim_{x \\to 0} f(x) = 0$ and $f(1) = \\dfrac{1}{4}$. If $A = \\begin{bmatrix} 0 & 0 & 1 \\\\ \\frac{1}{4} & f\'(1) & 1 \\\\ \\alpha^2 & 4 & 1 \\end{bmatrix}$ and $B = \\operatorname{adj}(\\operatorname{adj} A)$ be such that $|B| = 81$, then $\\alpha^2$ is equal to:',
    options: ['$2$', '$1$', '$3$', '$4$'],
    correctIndex: 3,
    explanation:
      'Divide numerator and denominator of the integrand by $x^{18}$:\n$$f(x) = \\int \\frac{7x^{-8} + 9x^{-10}}{(x^{-9} + x^{-7} + 2)^2}\\,dx$$\n\nLet $t = x^{-9} + x^{-7} + 2$, so $dt = -(9x^{-10} + 7x^{-8})\\,dx$:\n$$f(x) = \\int \\frac{-dt}{t^2} = \\frac{1}{t} + C = \\frac{x^9}{1 + x^2 + 2x^9} + C$$\n\nUsing $\\lim_{x \\to 0} f(x) = 0$ gives $C = 0$ (which matches $f(1) = 1/4$). Differentiating:\n$$f\'(x) = \\frac{7x^{10} + 9x^8}{(1 + x^2 + 2x^9)^2} \\implies f\'(1) = \\frac{7 + 9}{(1 + 1 + 2)^2} = \\frac{16}{16} = 1$$\n\nExpanding $|A|$ along the first row:\n$$|A| = 1\\left(\\frac{1}{4} \\cdot 4 - \\alpha^2 \\cdot 1\\right) = 1 - \\alpha^2$$\n\nSince $|B| = |A|^{(3-1)^2} = (1 - \\alpha^2)^4 = 81 = 3^4$, we have $|1 - \\alpha^2| = 3$. As $\\alpha^2 \\ge 0$, $1 - \\alpha^2 = -3 \\implies \\alpha^2 = 4$.',
  },
  {
    ...base(62, 'Relations and Functions', 'Domain of Inverse Trigonometric Function', 'Easy'),
    prompt:
      'If the domain of the function $f(x) = \\sin^{-1}\\left(\\dfrac{1}{x^2 - 2x - 2}\\right)$ is $(-\\infty, \\alpha] \\cup [\\beta, \\gamma] \\cup [\\delta, \\infty)$, then $\\alpha + \\beta + \\gamma + \\delta$ is equal to:',
    options: ['$2$', '$3$', '$4$', '$5$'],
    correctIndex: 2,
    explanation:
      'For $\\sin^{-1}\\left(\\dfrac{1}{x^2 - 2x - 2}\\right)$ to be real, we require $\\left|\\dfrac{1}{x^2 - 2x - 2}\\right| \\le 1$, i.e., $|x^2 - 2x - 2| \\ge 1$.\n\n- **Case 1:** $x^2 - 2x - 2 \\ge 1 \\implies x^2 - 2x - 3 \\ge 0 \\implies (x - 3)(x + 1) \\ge 0 \\implies x \\in (-\\infty, -1] \\cup [3, \\infty)$.\n- **Case 2:** $x^2 - 2x - 2 \\le -1 \\implies x^2 - 2x - 1 \\le 0 \\implies (x - 1)^2 \\le 2 \\implies x \\in [1 - \\sqrt{2},\\; 1 + \\sqrt{2}]$.\n\nHence $\\alpha = -1$, $\\beta = 1 - \\sqrt{2}$, $\\gamma = 1 + \\sqrt{2}$, and $\\delta = 3$, giving:\n$$\\alpha + \\beta + \\gamma + \\delta = -1 + (1 - \\sqrt{2}) + (1 + \\sqrt{2}) + 3 = 4$$',
  },
  {
    ...base(63, 'Relations and Functions', 'Functional Equation by Reciprocal Substitution', 'Easy'),
    prompt:
      'Let $f$ be a function such that $3f(x) + 2f\\left(\\dfrac{m}{19x}\\right) = 5x$, $x \\ne 0$, where $m = \\displaystyle\\sum_{i=1}^{9} i^2$. Then $f(5) - f(2)$ is equal to:',
    options: ['$18$', '$36$', '$9$', '$-9$'],
    correctIndex: 0,
    explanation:
      'Compute $m = \\sum_{i=1}^{9} i^2 = \\dfrac{9 \\cdot 10 \\cdot 19}{6} = 285$, so $\\dfrac{m}{19} = 15$. The equation becomes:\n$$3f(x) + 2f\\left(\\frac{15}{x}\\right) = 5x \\qquad (1)$$\n\nReplacing $x$ by $\\dfrac{15}{x}$:\n$$3f\\left(\\frac{15}{x}\\right) + 2f(x) = \\frac{75}{x} \\qquad (2)$$\n\nEvaluating $3\\times(1) - 2\\times(2)$ eliminates $f(15/x)$:\n$$5f(x) = 15x - \\frac{150}{x} \\implies f(x) = 3x - \\frac{30}{x}$$\n\nThus $f(5) = 15 - 6 = 9$ and $f(2) = 6 - 15 = -9$, so $f(5) - f(2) = 9 - (-9) = 18$.',
  },
  {
    ...base(64, 'Continuity and Differentiability', 'Continuity Involving Greatest Integer and Trigonometric Limit', 'Moderate'),
    prompt:
      'Let $[t]$ denote the greatest integer less than or equal to $t$. If the function\n$$f(x) = \\begin{cases} b^2 \\sin\\left(\\dfrac{\\pi}{2}\\left[\\dfrac{\\pi}{2}(\\cos x + \\sin x)\\cos x\\right]\\right), & x < 0 \\\\[8pt] \\dfrac{\\sin x - \\frac{1}{2}\\sin 2x}{x^3}, & x > 0 \\\\[8pt] a, & x = 0 \\end{cases}$$\nis continuous at $x = 0$, then $a^2 + b^2$ is equal to:',
    options: ['$\\dfrac{5}{8}$', '$\\dfrac{1}{2}$', '$\\dfrac{9}{16}$', '$\\dfrac{3}{4}$'],
    correctIndex: 3,
    explanation:
      '**Right-hand limit ($x \\to 0^+$):**\n$$\\lim_{x \\to 0^+} \\frac{\\sin x - \\sin x\\cos x}{x^3} = \\lim_{x \\to 0^+} \\left(\\frac{\\sin x}{x}\\right)\\left(\\frac{1 - \\cos x}{x^2}\\right) = 1 \\cdot \\frac{1}{2} = \\frac{1}{2}$$\nSo continuity requires $a = \\dfrac{1}{2}$.\n\n**Left-hand limit ($x \\to 0^-$):**\nFor small $x < 0$, $\\cos x + \\sin x < 1$ and $\\cos x < 1$, so $\\dfrac{\\pi}{2}(\\cos x + \\sin x)\\cos x$ approaches $\\dfrac{\\pi}{2} \\approx 1.57$ from below. Therefore its greatest integer equals $1$, and:\n$$\\lim_{x \\to 0^-} f(x) = b^2 \\sin\\left(\\frac{\\pi}{2} \\cdot 1\\right) = b^2$$\n\nEquating limits gives $b^2 = a = \\dfrac{1}{2}$, hence $a^2 + b^2 = \\dfrac{1}{4} + \\dfrac{1}{2} = \\dfrac{3}{4}$.',
  },
  {
    ...base(65, 'Applications of Derivatives', 'Differentiability and Monotonicity of Absolute Value Function', 'Moderate'),
    prompt:
      'Consider the following three statements for the function $f : (0, \\infty) \\to \\mathbb{R}$ defined by $f(x) = |\\log_e x| - |x - 1|$:\n\n(I) $f$ is differentiable at all $x > 0$.\n(II) $f$ is increasing in $(0, 1)$.\n(III) $f$ is decreasing in $(1, \\infty)$.\n\nThen:',
    options: [
      'All (I), (II) and (III) are TRUE.',
      'Only (II) and (III) are TRUE.',
      'Only (I) is TRUE.',
      'Only (I) and (III) are TRUE.',
    ],
    correctIndex: 3,
    explanation:
      'Split $f(x)$ piecewise around $x = 1$:\n- For $0 < x < 1$: $\\ln x < 0$ and $x - 1 < 0$, so $f(x) = -\\ln x + (x - 1)$, giving $f\'(x) = 1 - \\dfrac{1}{x} < 0$. Thus $f$ is **decreasing** on $(0, 1)$.\n- For $x > 1$: $\\ln x > 0$ and $x - 1 > 0$, so $f(x) = \\ln x - (x - 1)$, giving $f\'(x) = \\dfrac{1}{x} - 1 < 0$. Thus $f$ is **decreasing** on $(1, \\infty)$.\n- At $x = 1$: $f$ is continuous with $f(1) = 0$, $\\text{LHD} = \\lim_{x \\to 1^-}(1 - 1/x) = 0$, and $\\text{RHD} = \\lim_{x \\to 1^+}(1/x - 1) = 0$. Hence $f$ is differentiable at $x = 1$ (and therefore for all $x > 0$).\n\nThus **(I)** and **(III)** are TRUE, while **(II)** is FALSE.',
  },
  {
    ...base(66, 'Applications of Integrals', 'Area Bounded by Piecewise Curves', 'Easy'),
    prompt:
      'Let $f(\\alpha)$ denote the area of the region in the first quadrant bounded by $x = 0$, $x = 1$, $y^2 = x$ and $y = |\\alpha x - 5| - |1 - \\alpha x| + \\alpha x^2$. Then $(f(0) + f(1))$ is equal to:',
    options: ['$12$', '$14$', '$7$', '$9$'],
    correctIndex: 2,
    explanation:
      'In the first quadrant, $y^2 = x$ corresponds to $y = \\sqrt{x}$.\n\n- **For $\\alpha = 0$:** The upper curve is $y = |-5| - |1| + 0 = 4$ (above $\\sqrt{x}$ on $[0, 1]$):\n$$f(0) = \\int_0^1 (4 - \\sqrt{x})\\,dx = \\left[4x - \\frac{2}{3}x^{3/2}\\right]_0^1 = 4 - \\frac{2}{3} = \\frac{10}{3}$$\n\n- **For $\\alpha = 1$:** On $[0, 1]$, $|x - 5| = 5 - x$ and $|1 - x| = 1 - x$, so the upper curve simplifies to $y = (5 - x) - (1 - x) + x^2 = 4 + x^2$:\n$$f(1) = \\int_0^1 (4 + x^2 - \\sqrt{x})\\,dx = 4 + \\frac{1}{3} - \\frac{2}{3} = \\frac{11}{3}$$\n\nTherefore $f(0) + f(1) = \\dfrac{10}{3} + \\dfrac{11}{3} = 7$.',
  },
  {
    ...base(67, 'Differential Equations', 'Limit Definition Leading to a Linear Differential Equation', 'Moderate'),
    prompt:
      'Let $y = y(x)$ be a differentiable function in the interval $(0, \\infty)$ such that $y(1) = 2$, and $\\displaystyle\\lim_{t \\to x} \\left(\\dfrac{t^2 y(x) - x^2 y(t)}{x - t}\\right) = 3$ for each $x > 0$. Then $2y(2)$ is equal to:',
    options: ['$23$', '$27$', '$12$', '$18$'],
    correctIndex: 0,
    explanation:
      'The limit is of the $\\frac{0}{0}$ form as $t \\to x$. Applying L’Hôpital’s rule with respect to $t$ (holding $x$ fixed):\n$$\\lim_{t \\to x} \\frac{2t y(x) - x^2 y\'(t)}{-1} = 3 \\implies x^2 y\'(x) - 2x y(x) = 3$$\n\nDividing both sides by $x^4$:\n$$\\frac{x^2 y\'(x) - 2x y(x)}{x^4} = \\frac{3}{x^4} \\implies \\frac{d}{dx}\\left(\\frac{y(x)}{x^2}\\right) = 3x^{-4}$$\n\nIntegrating with respect to $x$:\n$$\\frac{y(x)}{x^2} = -\\frac{1}{x^3} + C \\implies y(x) = C x^2 - \\frac{1}{x}$$\n\nUsing $y(1) = 2$: $2 = C - 1 \\implies C = 3$, so $y(x) = 3x^2 - \\dfrac{1}{x}$.\n\nHence $y(2) = 12 - \\dfrac{1}{2} = \\dfrac{23}{2}$ and $2y(2) = 23$.',
  },
  {
    ...base(68, 'Vector Algebra', 'Coplanar Vector and Projection Length', 'Moderate'),
    prompt:
      'Let $\\vec{a} = 2\\hat{i} - \\hat{j} - \\hat{k}$, $\\vec{b} = \\hat{i} + 3\\hat{j} - \\hat{k}$ and $\\vec{c} = 2\\hat{i} + \\hat{j} + 3\\hat{k}$. Let $\\vec{v}$ be the vector in the plane of the vectors $\\vec{a}$ and $\\vec{b}$ such that the length of its projection on the vector $\\vec{c}$ is $\\dfrac{1}{\\sqrt{14}}$. Then $|\\vec{v}|$ is equal to:',
    options: ['$13$', '$\\dfrac{\\sqrt{35}}{2}$', '$\\dfrac{\\sqrt{21}}{2}$', '$7$'],
    correctIndex: 1,
    explanation:
      'Observe the pairwise dot products and squared norms:\n$$\\vec{a} \\cdot \\vec{b} = 2 - 3 + 1 = 0, \\quad \\vec{a} \\cdot \\vec{c} = 4 - 1 - 3 = 0, \\quad \\vec{b} \\cdot \\vec{c} = 2 + 3 - 3 = 2$$\n$$|\\vec{a}|^2 = 6, \\quad |\\vec{b}|^2 = 11, \\quad |\\vec{c}| = \\sqrt{4 + 1 + 9} = \\sqrt{14}$$\n\nWriting $\\vec{v} = \\vec{a} + \\mu\\vec{b}$ in the plane of $\\vec{a}$ and $\\vec{b}$, the projection length on $\\vec{c}$ is:\n$$\\frac{|\\vec{v} \\cdot \\vec{c}|}{|\\vec{c}|} = \\frac{|0 + 2\\mu|}{\\sqrt{14}} = \\frac{1}{\\sqrt{14}} \\implies |\\mu| = \\frac{1}{2}$$\n\nSince $\\vec{a} \\perp \\vec{b}$:\n$$|\\vec{v}|^2 = |\\vec{a}|^2 + \\mu^2 |\\vec{b}|^2 = 6 + \\frac{11}{4} = \\frac{35}{4} \\implies |\\vec{v}| = \\frac{\\sqrt{35}}{2}$$',
  },
  {
    ...base(69, 'Vector Algebra', 'Vector Cross Product and Dot Product Conditions', 'Easy'),
    prompt:
      'Let $\\vec{a} = 2\\hat{i} - 5\\hat{j} + 5\\hat{k}$ and $\\vec{b} = \\hat{i} - \\hat{j} + 3\\hat{k}$. If $\\vec{c}$ is a vector such that $2(\\vec{a} \\times \\vec{c}) + 3(\\vec{b} \\times \\vec{c}) = \\vec{0}$ and $(\\vec{a} - \\vec{b}) \\cdot \\vec{c} = -97$, then $|\\vec{c} \\times \\hat{k}|^2$ is equal to:',
    options: ['$233$', '$218$', '$193$', '$205$'],
    correctIndex: 1,
    explanation:
      'Factoring out $\\vec{c}$ gives $(2\\vec{a} + 3\\vec{b}) \\times \\vec{c} = \\vec{0}$, so $\\vec{c} = t(2\\vec{a} + 3\\vec{b})$ for some scalar $t$:\n$$2\\vec{a} + 3\\vec{b} = (4 + 3)\\hat{i} + (-10 - 3)\\hat{j} + (10 + 9)\\hat{k} = 7\\hat{i} - 13\\hat{j} + 19\\hat{k}$$\n\nNow $\\vec{a} - \\vec{b} = \\hat{i} - 4\\hat{j} + 2\\hat{k}$. Using $(\\vec{a} - \\vec{b}) \\cdot \\vec{c} = -97$:\n$$t(1 \\cdot 7 + (-4)(-13) + 2 \\cdot 19) = t(7 + 52 + 38) = 97t = -97 \\implies t = -1$$\n\nThus $\\vec{c} = -7\\hat{i} + 13\\hat{j} - 19\\hat{k}$. Then $\\vec{c} \\times \\hat{k} = 13\\hat{i} + 7\\hat{j}$, so:\n$$|\\vec{c} \\times \\hat{k}|^2 = 13^2 + 7^2 = 169 + 49 = 218$$',
  },
  {
    ...base(70, 'Three Dimensional Geometry', 'Shortest Distance Between Skew Lines', 'Moderate'),
    prompt:
      'The sum of all values of $\\alpha$, for which the shortest distance between the lines $\\dfrac{x + 1}{\\alpha} = \\dfrac{y - 2}{-1} = \\dfrac{z - 4}{-\\alpha}$ and $\\dfrac{x}{\\alpha} = \\dfrac{y - 1}{2} = \\dfrac{z - 1}{2\\alpha}$ is $\\sqrt{2}$, is:',
    options: ['$6$', '$8$', '$-8$', '$-6$'],
    correctIndex: 3,
    explanation:
      'Points on the two lines are $\\vec{a}_1 = (-1, 2, 4)$ and $\\vec{a}_2 = (0, 1, 1)$, so $\\vec{a}_2 - \\vec{a}_1 = (1, -1, -3)$. Direction vectors are $\\vec{b}_1 = (\\alpha, -1, -\\alpha)$ and $\\vec{b}_2 = (\\alpha, 2, 2\\alpha)$ (with $\\alpha \\ne 0$).\n\nCross product:\n$$\\vec{b}_1 \\times \\vec{b}_2 = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ \\alpha & -1 & -\\alpha \\\\ \\alpha & 2 & 2\\alpha \\end{vmatrix} = (0,\\; -3\\alpha^2,\\; 3\\alpha)$$\n$$|\\vec{b}_1 \\times \\vec{b}_2| = 3|\\alpha|\\sqrt{\\alpha^2 + 1}$$\n$$(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2) = 0 + 3\\alpha^2 - 9\\alpha = 3\\alpha(\\alpha - 3)$$\n\nSetting the shortest distance equal to $\\sqrt{2}$:\n$$\\frac{|3\\alpha(\\alpha - 3)|}{3|\\alpha|\\sqrt{\\alpha^2 + 1}} = \\sqrt{2} \\implies (\\alpha - 3)^2 = 2(\\alpha^2 + 1) \\implies \\alpha^2 + 6\\alpha - 7 = 0$$\n\nThe roots are $\\alpha = 1$ and $\\alpha = -7$ (both nonzero), whose sum is $1 + (-7) = -6$.',
  },
  {
    ...base(71, 'Complex Numbers', 'Modulus of a Product of Complex Numbers', 'Easy', 'numerical'),
    prompt:
      'Let $z = (1 + i)(1 + 2i)(1 + 3i) \\dots (1 + ni)$, where $i = \\sqrt{-1}$. If $|z|^2 = 44200$, then $n$ is equal to ___.',
    numericalAnswer: '5',
    explanation:
      'Taking the squared modulus of the product:\n$$|z|^2 = \\prod_{k=1}^{n} |1 + ki|^2 = \\prod_{k=1}^{n} (1 + k^2)$$\n\nEvaluating successive products:\n- $k = 1$: $2$\n- $k = 2$: $2 \\times 5 = 10$\n- $k = 3$: $10 \\times 10 = 100$\n- $k = 4$: $100 \\times 17 = 1700$\n- $k = 5$: $1700 \\times 26 = 44200$\n\nTherefore $n = 5$.',
  },
  {
    ...base(72, 'Trigonometric Functions', 'Number of Solutions of a Trigonometric Equation', 'Challenging', 'numerical'),
    prompt:
      'The number of elements in the set $\\{x \\in [0, 180^\\circ] : \\tan(x + 100^\\circ) = \\tan(x + 50^\\circ)\\tan x\\tan(x - 50^\\circ)\\}$ is ___.',
    numericalAnswer: '4',
    explanation:
      'Rewrite the equation as:\n$$\\frac{\\sin(x + 100^\\circ)\\cos x}{\\cos(x + 100^\\circ)\\sin x} = \\frac{\\sin(x + 50^\\circ)\\sin(x - 50^\\circ)}{\\cos(x + 50^\\circ)\\cos(x - 50^\\circ)}$$\n\nApplying componendo and dividendo ($\\frac{N+D}{N-D}$ on both sides):\n$$\\frac{\\sin(2x + 100^\\circ)}{\\sin 100^\\circ} = \\frac{\\cos 100^\\circ}{-\\cos 2x}$$\n$$-2\\sin(2x + 100^\\circ)\\cos 2x = 2\\sin 100^\\circ\\cos 100^\\circ = \\sin 200^\\circ$$\n$$\\sin(4x + 100^\\circ) + \\sin 100^\\circ + \\sin 200^\\circ = 0$$\n\nUsing $\\sin 100^\\circ + \\sin 200^\\circ = 2\\sin 150^\\circ\\cos 50^\\circ = \\cos 50^\\circ = \\sin 40^\\circ$:\n$$\\sin(4x + 100^\\circ) = -\\sin 40^\\circ$$\n\nFor $x \\in [0^\\circ, 180^\\circ]$, $4x + 100^\\circ \\in [100^\\circ, 820^\\circ]$. The solutions for $4x + 100^\\circ$ are $220^\\circ, 320^\\circ, 580^\\circ,$ and $680^\\circ$, yielding:\n$$x \\in \\{30^\\circ,\\; 55^\\circ,\\; 120^\\circ,\\; 145^\\circ\\}$$\n\nAll four values keep every tangent term finite, so there are $4$ elements.',
  },
  {
    ...base(73, 'Conic Sections', 'Locus Transformation from Circle to Ellipse', 'Easy', 'numerical'),
    prompt:
      'Let $(h, k)$ lie on the circle $C : x^2 + y^2 = 4$ and the point $(2h + 1, 3k + 2)$ lie on an ellipse with eccentricity $e$. Then the value of $\\dfrac{5}{e^2}$ is equal to ___.',
    numericalAnswer: '9',
    explanation:
      'Let $x = 2h + 1$ and $y = 3k + 2$, so $h = \\dfrac{x - 1}{2}$ and $k = \\dfrac{y - 2}{3}$. Substituting into $h^2 + k^2 = 4$:\n$$\\frac{(x - 1)^2}{4} + \\frac{(y - 2)^2}{9} = 4 \\implies \\frac{(x - 1)^2}{16} + \\frac{(y - 2)^2}{36} = 1$$\n\nThis is an ellipse with $a^2 = 36$ and $b^2 = 16$, so:\n$$e^2 = 1 - \\frac{b^2}{a^2} = 1 - \\frac{16}{36} = \\frac{5}{9} \\implies \\frac{5}{e^2} = 9$$',
  },
  {
    ...base(74, 'Definite Integrals', 'Fredholm Integral Equation', 'Moderate', 'numerical'),
    prompt:
      'If $f(x)$ satisfies the relation $f(x) = e^x + \\displaystyle\\int_0^1 (y + x e^x) f(y)\\,dy$, then $e + f(0)$ is equal to ___.',
    numericalAnswer: '2',
    explanation:
      'Separate the integral into constants $A = \\displaystyle\\int_0^1 y f(y)\\,dy$ and $B = \\displaystyle\\int_0^1 f(y)\\,dy$:\n$$f(x) = e^x + A + B x e^x$$\n\nIntegrating $f(y)$ from $0$ to $1$ to express $B$:\n$$B = \\int_0^1 (e^y + A + B y e^y)\\,dy = (e - 1) + A + B\\left[y e^y - e^y\\right]_0^1 = (e - 1) + A + B(1)$$\n\nCancelling $B$ from both sides gives $A = 1 - e$.\n\nEvaluating at $x = 0$: $f(0) = e^0 + A = 1 + (1 - e) = 2 - e$, so:\n$$e + f(0) = e + (2 - e) = 2$$',
  },
  {
    ...base(75, 'Probability', 'Disjoint Subset Pairs from a Power Set', 'Easy', 'numerical'),
    prompt:
      'Let $S$ be a set of $5$ elements and $P(S)$ denote the power set of $S$. Let $E$ be an event of choosing an ordered pair $(A, B)$ from the set $P(S) \\times P(S)$ such that $A \\cap B = \\emptyset$. If the probability of the event $E$ is $\\dfrac{3^p}{2^q}$, where $p, q \\in \\mathbb{N}$, then $p + q$ is equal to ___.',
    numericalAnswer: '15',
    explanation:
      'Since $|S| = 5$, the power set has $|P(S)| = 2^5 = 32$ subsets, so the total number of ordered pairs $(A, B)$ is $32^2 = 2^{10}$.\n\nFor $A \\cap B = \\emptyset$, each of the $5$ elements independently has $3$ valid placements: in $A$ only, in $B$ only, or in neither. Thus the number of favourable ordered pairs is $3^5$.\n\n$$P(E) = \\frac{3^5}{2^{10}}$$\n\nComparing with $\\dfrac{3^p}{2^q}$ gives $p = 5$ and $q = 10$, hence $p + q = 15$.',
  },
];
