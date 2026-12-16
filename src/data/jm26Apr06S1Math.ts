import type { Question } from '../types/exam';
import { JEE_2026_06APR_S1_TEST_ID } from './jm26Apr06S1Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-06a1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_06APR_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (06 Apr Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_06APR_S1_MATH: Question[] = [
  {
    ...base(51, 'Quadratic Equations', 'Location of Roots for Eccentricities of Ellipse and Hyperbola', 'Moderate'),
    prompt:
      'Let $e_1$ and $e_2$ be two distinct roots of the equation $x^2 - ax + 2 = 0$. Let the sets $\\{a \\in \\mathbb{R} : e_1 \\text{ and } e_2 \\text{ are the eccentricities of hyperbolas}\\} = (\\alpha, \\beta)$, and $\\{a \\in \\mathbb{R} : e_1 \\text{ and } e_2 \\text{ are the eccentricities of an ellipse and a hyperbola, respectively}\\} = (\\gamma, \\infty)$. Then $\\alpha^2 + \\beta^2 + \\gamma^2$ is equal to:',
    options: ['$18$', '$22$', '$26$', '$34$'],
    correctIndex: 2,
    explanation:
      'For real distinct positive roots ($e_1 e_2 = 2 > 0$), we need $\\Delta = a^2 - 8 > 0$ and $a > 0 \\implies a > 2\\sqrt{2}$.\n- Both roots $> 1$ (two hyperbolas): $(e_1 - 1)(e_2 - 1) > 0 \\implies 2 - a + 1 > 0 \\implies a < 3$, so $a \\in (2\\sqrt{2}, 3) \\implies \\alpha = 2\\sqrt{2},\\ \\beta = 3$.\n- One root in $(0,1)$ and one in $(1, \\infty)$: $(e_1 - 1)(e_2 - 1) < 0 \\implies a > 3$, so $\\gamma = 3$.\nHence $\\alpha^2 + \\beta^2 + \\gamma^2 = 8 + 9 + 9 = 26$.',
  },
  {
    ...base(52, 'Quadratic Equations', 'Ratio of Roots and Latus Rectum of a Parabola', 'Easy'),
    prompt:
      'Let one root of the quadratic equation in $x$: $(k^2 - 15k + 27)x^2 + 9(k - 1)x + 18 = 0$ be twice the other. Then the length of the latus rectum of the parabola $y^2 = 6kx$ is equal to:',
    options: ['$4$', '$6$', '$8$', '$12$'],
    correctIndex: 3,
    explanation:
      'Let the roots be $\\alpha$ and $2\\alpha$. Then $3\\alpha = \\dfrac{-9(k-1)}{k^2 - 15k + 27} \\implies \\alpha = \\dfrac{-3(k-1)}{k^2 - 15k + 27}$, and $2\\alpha^2 = \\dfrac{18}{k^2 - 15k + 27} \\implies \\alpha^2 = \\dfrac{9}{k^2 - 15k + 27}$.\nEquating gives $(k - 1)^2 = k^2 - 15k + 27 \\implies 13k = 26 \\implies k = 2$.\nFor $y^2 = 6(2)x = 12x$, the length of the latus rectum is $12$.',
  },
  {
    ...base(53, 'Complex Numbers and Quadratic Equations', 'Existence of Solutions for a Complex Equation with Real Parameter', 'Moderate'),
    prompt:
      'Let the set of all values of $k \\in \\mathbb{R}$ such that the equation $z(\\bar{z} + 2 + i) + k(2 + 3i) = 0,\\ z \\in \\mathbb{C}$, has at least one solution, be the interval $[\\alpha, \\beta]$. Then $9(\\alpha + \\beta)$ is equal to:',
    options: ['$-10$', '$-8$', '$10\\sqrt{13}$', '$8\\sqrt{13}$'],
    correctIndex: 0,
    explanation:
      'Let $z = x + iy$. Expanding $z\\bar{z} + (2+i)z + k(2+3i) = 0$ and separating real and imaginary parts:\n- Real part: $x^2 + y^2 + 2x - y + 2k = 0$\n- Imaginary part: $x + 2y + 3k = 0 \\implies x = -2y - 3k$\nSubstituting $x$ into the real part gives $5y^2 + (12k - 5)y + 9k^2 - 4k = 0$.\nFor real $y$, $\\Delta = (12k - 5)^2 - 20(9k^2 - 4k) \\ge 0 \\implies 36k^2 + 40k - 25 \\le 0$.\nSum of roots $\\alpha + \\beta = -\\dfrac{40}{36} = -\\dfrac{10}{9}$, so $9(\\alpha + \\beta) = -10$.',
  },
  {
    ...base(54, 'Permutations and Combinations', '4-Letter Words with Two Vowels and Two Consonants', 'Easy'),
    prompt:
      'The number of $4$-letter words, with or without meaning, each consisting of two vowels and two consonants that can be formed from the letters of the word INCONSEQUENTIAL, without repeating any letter, is:',
    options: ['$2670$', '$2840$', '$2920$', '$3600$'],
    correctIndex: 3,
    explanation:
      'Distinct vowels in INCONSEQUENTIAL: $\\{\\text{I, O, E, U, A}\\}$ ($5$ vowels).\nDistinct consonants: $\\{\\text{N, C, S, Q, T, L}\\}$ ($6$ consonants).\nTotal $4$-letter words with $2$ vowels and $2$ consonants without repetition:\n$${}^5C_2 \\times {}^6C_2 \\times 4! = 10 \\times 15 \\times 24 = 3600$$',
  },
  {
    ...base(55, 'Sequences and Series', 'Coupled AP and GP Parameter Equations', 'Moderate'),
    prompt:
      'The sum of the first ten terms of an A.P. is $160$ and the sum of the first two terms of a G.P. is $8$. If the first term of the A.P. is equal to the common ratio of the G.P. and the first term of the G.P. is equal to the common difference of the A.P., then the sum of all possible values of the first term of the G.P. is:',
    options: ['$\\dfrac{34}{9}$', '$\\dfrac{34}{13}$', '$\\dfrac{32}{9}$', '$\\dfrac{32}{13}$'],
    correctIndex: 0,
    explanation:
      'Let A.P. have first term $a = R$ and common difference $d = A$, where $A$ and $R$ are the first term and common ratio of the G.P.\nFrom $S_{10} = 5(2R + 9A) = 160 \\implies 2R + 9A = 32 \\implies R = \\dfrac{32 - 9A}{2}$.\nFrom $A(1 + R) = 8 \\implies A\\left(1 + \\dfrac{32 - 9A}{2}\\right) = 8 \\implies 9A^2 - 34A + 16 = 0$.\nSince $\\Delta > 0$, both roots are real and their sum is $\\dfrac{34}{9}$.',
  },
  {
    ...base(56, 'Sequences and Series', 'Alternating Sum of Cubes of Natural Numbers', 'Easy'),
    prompt: 'The value of $1^3 - 2^3 + 3^3 - \\dots + 15^3$ is:',
    options: ['$1706$', '$1856$', '$1982$', '$2403$'],
    correctIndex: 1,
    explanation:
      'Rewrite the series as:\n$$S = \\sum_{k=1}^{15} k^3 - 2\\sum_{k=1}^{7} (2k)^3 = \\left(\\frac{15 \\times 16}{2}\\right)^2 - 16\\left(\\frac{7 \\times 8}{2}\\right)^2$$\n$$= 120^2 - 16(28^2) = 14400 - 12544 = 1856$$',
  },
  {
    ...base(57, 'Binomial Theorem', 'Equating Middle Term Coefficients of Two Binomial Expansions', 'Easy'),
    prompt:
      'If the coefficients of the middle terms in the binomial expansions of $(1 + \\alpha x)^{26}$ and $(1 - \\alpha x)^{28}$, $\\alpha \\neq 0$, are equal, then the value of $\\alpha$ is:',
    options: ['$1$', '$\\dfrac{14}{13}$', '$\\dfrac{27}{7}$', '$\\dfrac{7}{27}$'],
    correctIndex: 3,
    explanation:
      'Middle term coefficient of $(1 + \\alpha x)^{26}$ is ${}^{26}C_{13}\\alpha^{13}$, and of $(1 - \\alpha x)^{28}$ is ${}^{28}C_{14}(-\\alpha)^{14} = {}^{28}C_{14}\\alpha^{14}$.\nEquating them (with $\\alpha \\neq 0$):\n$$\\alpha = \\frac{{}^{26}C_{13}}{{}^{28}C_{14}} = \\frac{14 \\times 14}{28 \\times 27} = \\frac{7}{27}$$',
  },
  {
    ...base(58, 'Trigonometric Functions', 'Sum of Solutions of a Trigonometric Equation in an Interval', 'Easy'),
    prompt:
      'Let $S = \\{\\theta \\in (-2\\pi, 2\\pi) : \\cos\\theta + 1 = \\sqrt{3}\\sin\\theta\\}$. Then $\\sum_{\\theta \\in S} \\theta$ is equal to:',
    options: ['$-\\dfrac{2\\pi}{3}$', '$-\\dfrac{4\\pi}{3}$', '$\\dfrac{2\\pi}{3}$', '$\\dfrac{4\\pi}{3}$'],
    correctIndex: 1,
    explanation:
      'Rewrite as $2\\cos^2\\dfrac{\\theta}{2} = 2\\sqrt{3}\\sin\\dfrac{\\theta}{2}\\cos\\dfrac{\\theta}{2} \\implies 2\\cos\\dfrac{\\theta}{2}\\left(\\cos\\dfrac{\\theta}{2} - \\sqrt{3}\\sin\\dfrac{\\theta}{2}\\right) = 0$.\n- $\\cos\\dfrac{\\theta}{2} = 0 \\implies \\theta \\in \\{-\\pi, \\pi\\}$.\n- $\\tan\\dfrac{\\theta}{2} = \\dfrac{1}{\\sqrt{3}} \\implies \\theta = 2k\\pi + \\dfrac{\\pi}{3} \\implies \\theta \\in \\left\\{-\\dfrac{5\\pi}{3}, \\dfrac{\\pi}{3}\\right\\}$.\nSum $= -\\pi + \\pi + \\dfrac{\\pi}{3} - \\dfrac{5\\pi}{3} = -\\dfrac{4\\pi}{3}$.',
  },
  {
    ...base(59, 'Conic Sections', 'Angle Subtended by a Parabola Chord at Its Focus', 'Moderate'),
    prompt:
      'Let chord $PQ$ of length $3\\sqrt{13}$ of the parabola $y^2 = 12x$ be such that the ordinates of points $P$ and $Q$ are in the ratio $1 : 2$. If the chord $PQ$ subtends an angle $\\alpha$ at the focus of the parabola, then $\\sin\\alpha$ is equal to:',
    options: ['$\\dfrac{3}{5}$', '$\\dfrac{4}{5}$', '$\\dfrac{5}{13}$', '$\\dfrac{12}{13}$'],
    correctIndex: 0,
    explanation:
      'Let $P(x_1, y_1)$ and $Q(x_2, 2y_1)$ with $x_1 = y_1^2/12$ and $x_2 = y_1^2/3$.\n$PQ^2 = (x_2 - x_1)^2 + y_1^2 = \\dfrac{y_1^4}{16} + y_1^2 = 117 \\implies (y_1^2 + 52)(y_1^2 - 36) = 0 \\implies y_1 = 6$.\nThus $P = (3, 6)$, $Q = (12, 12)$, and focus $S = (3, 0)$.\nVectors $\\overrightarrow{SP} = (0, 6)$ and $\\overrightarrow{SQ} = (9, 12)$, so $\\cos\\alpha = \\dfrac{72}{6 \\times 15} = \\dfrac{4}{5} \\implies \\sin\\alpha = \\dfrac{3}{5}$.',
  },
  {
    ...base(60, 'Conic Sections', 'Latus Rectum of a Related Hyperbola from Eccentricity Equation', 'Moderate'),
    prompt:
      'If the eccentricity $e$ of the hyperbola $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$, passing through $(6, 4\\sqrt{3})$, satisfies $15(e^2 + 1) = 34e$, then the length of the latus rectum of the hyperbola $\\dfrac{x^2}{b^2} - \\dfrac{y^2}{2(a^2 + 1)} = 1$ is:',
    options: ['$10$', '$20$', '$25$', '$30$'],
    correctIndex: 0,
    explanation:
      'From $15e^2 - 34e + 15 = 0 \\implies (3e - 5)(5e - 3) = 0$. Since $e > 1$, $e = \\dfrac{5}{3}$, so $b^2 = a^2(e^2 - 1) = \\dfrac{16}{9}a^2$.\nPassing through $(6, 4\\sqrt{3})$: $\\dfrac{36}{a^2} - \\dfrac{48}{(16/9)a^2} = 1 \\implies \\dfrac{9}{a^2} = 1 \\implies a^2 = 9$ and $b^2 = 16$.\nSecond hyperbola: $\\dfrac{x^2}{16} - \\dfrac{y^2}{20} = 1$, so $A = 4,\\ B^2 = 20$ and latus rectum $= \\dfrac{2B^2}{A} = \\dfrac{40}{4} = 10$.',
  },
  {
    ...base(61, 'Limits and Derivatives', 'Trigonometric Limit Using Series Expansion', 'Easy'),
    prompt: 'The value of $\\lim_{x \\to 0} \\left(\\dfrac{x^2 \\sin^2 x}{x^2 - \\sin^2 x}\\right)$ is:',
    options: ['$2$', '$3$', '$4$', '$6$'],
    correctIndex: 1,
    explanation:
      'Divide numerator and denominator by $x^4$:\n$$L = \\lim_{x \\to 0} \\frac{\\left(\\frac{\\sin x}{x}\\right)^2}{\\left(\\frac{x - \\sin x}{x^3}\\right)\\left(\\frac{x + \\sin x}{x}\\right)} = \\frac{1^2}{\\frac{1}{6} \\times 2} = 3$$',
  },
  {
    ...base(62, 'Statistics', 'Ratio of Mean to Standard Deviation from Shifted Sums of Squares', 'Easy'),
    prompt:
      'A data consists of $20$ observations $x_1, x_2, \\dots, x_{20}$. If $\\sum_{i=1}^{20}(x_i + 5)^2 = 2500$ and $\\sum_{i=1}^{20}(x_i - 5)^2 = 100$, then the ratio of mean to standard deviation of this data is:',
    options: ['$2 : 1$', '$3 : 1$', '$3 : 2$', '$4 : 1$'],
    correctIndex: 1,
    explanation:
      'Subtracting the two sums: $20\\sum x_i = 2400 \\implies \\sum x_i = 120 \\implies \\mu = \\dfrac{120}{20} = 6$.\nAdding the two sums: $2\\sum x_i^2 + 1000 = 2600 \\implies \\sum x_i^2 = 800$.\nVariance $\\sigma^2 = \\dfrac{800}{20} - 6^2 = 40 - 36 = 4 \\implies \\sigma = 2$.\nRatio $\\mu : \\sigma = 6 : 2 = 3 : 1$.',
  },
  {
    ...base(63, 'Inverse Trigonometric Functions', 'Sum of Arctangents Equaling pi/4', 'Easy'),
    prompt:
      'Let $0 < \\alpha < 1$, $\\beta = \\dfrac{1}{3\\alpha}$ and $\\tan^{-1}(1 - \\alpha) + \\tan^{-1}(1 - \\beta) = \\dfrac{\\pi}{4}$. Then $6(\\alpha + \\beta)$ is equal to:',
    options: ['$6$', '$7$', '$8$', '$9$'],
    correctIndex: 1,
    explanation:
      'Using $\\tan(A + B) = 1$:\n$$\\frac{(1 - \\alpha) + (1 - \\beta)}{1 - (1 - \\alpha)(1 - \\beta)} = 1 \\implies 2 - \\alpha - \\beta = \\alpha + \\beta - \\alpha\\beta \\implies 2(\\alpha + \\beta) = 2 + \\alpha\\beta$$\nSince $\\alpha\\beta = \\dfrac{1}{3}$, $2(\\alpha + \\beta) = \\dfrac{7}{3} \\implies 6(\\alpha + \\beta) = 7$.',
  },
  {
    ...base(64, 'Relations and Functions', 'Domain of Inverse Sine Function Involving Greatest Integer Function', 'Moderate'),
    prompt:
      'Let $[\\cdot]$ denote the greatest integer function. If the domain of the function $f(x) = \\sin^{-1}\\left(\\dfrac{x + [x]}{3}\\right)$ is $[\\alpha, \\beta)$, then $\\alpha^2 + \\beta^2$ is equal to:',
    options: ['$2$', '$5$', '$10$', '$13$'],
    correctIndex: 1,
    explanation:
      'We need $-3 \\le x + [x] \\le 3$, i.e. $-3 \\le 2[x] + \\{x\\} \\le 3$.\nTesting integer values of $[x]$:\n- $[x] = -1$: $-2 \\le -2 + \\{x\\} < -1$ (valid, $x \\in [-1, 0)$)\n- $[x] = 0$: $0 \\le \\{x\\} < 1$ (valid, $x \\in [0, 1)$)\n- $[x] = 1$: $2 \\le 2 + \\{x\\} < 3$ (valid, $x \\in [1, 2)$)\n- $[x] \\le -2$ or $[x] \\ge 2$ violate the bounds.\nThus domain is $[-1, 2)$, giving $\\alpha = -1,\\ \\beta = 2$ and $\\alpha^2 + \\beta^2 = 5$.',
  },
  {
    ...base(65, 'Application of Integrals', 'Area Bounded by Monotone Bijective Composition Curve', 'Moderate'),
    prompt:
      'Let $e$ be the base of natural logarithm and let $f : \\{1, 2, 3, 4\\} \\to \\{1, e, e^2, e^3\\}$ and $g : \\{1, e, e^2, e^3\\} \\to \\left\\{1, \\dfrac{1}{2}, \\dfrac{1}{3}, \\dfrac{1}{4}\\right\\}$ be two bijective functions such that $f$ is strictly decreasing and $g$ is strictly increasing. If $\\phi(x) = \\left[f^{-1}\\left\\{g^{-1}\\left(\\dfrac{1}{2}\\right)\\right\\}\\right]^x$, then the area of the region $R = \\{(x, y) : x^2 \\le y \\le \\phi(x),\\ 0 \\le x \\le 1\\}$ is:',
    options: [
      '$\\dfrac{3 - \\log_e(2)}{3\\log_e(2)}$',
      '$\\dfrac{1}{3\\log_e(2)}$',
      '$3 + \\log_e(2)$',
      '$\\dfrac{3 + \\log_e(2)}{2 + \\log_e(3)}$',
    ],
    correctIndex: 0,
    explanation:
      'Since $f$ is strictly decreasing: $f(1)=e^3, f(2)=e^2, f(3)=e, f(4)=1$.\nSince $g$ is strictly increasing: $g(1)=\\frac{1}{4}, g(e)=\\frac{1}{3}, g(e^2)=\\frac{1}{2}, g(e^3)=1$.\nHence $g^{-1}(1/2) = e^2$ and $f^{-1}(e^2) = 2$, so $\\phi(x) = 2^x$.\n$$\\text{Area} = \\int_0^1 (2^x - x^2)\\,dx = \\left[\\frac{2^x}{\\ln 2} - \\frac{x^3}{3}\\right]_0^1 = \\frac{1}{\\ln 2} - \\frac{1}{3} = \\frac{3 - \\log_e(2)}{3\\log_e(2)}$$',
  },
  {
    ...base(66, 'Integrals', 'Symmetric Definite Integral with Exponential Sine Denominator', 'Easy'),
    prompt:
      'The value of the integral $\\displaystyle\\int_{-\\pi/4}^{\\pi/4} \\left(\\dfrac{32\\cos^4 x}{1 + e^{\\sin x}}\\right)dx$ is:',
    options: ['$4\\pi - 2$', '$3\\pi + 8$', '$3\\pi - 4$', '$4\\pi + 3$'],
    correctIndex: 1,
    explanation:
      'Using $\\int_{-a}^{a} f(x)\\,dx = \\int_0^a (f(x) + f(-x))\\,dx$:\n$$I = \\int_0^{\\pi/4} 32\\cos^4 x\\left(\\frac{1}{1+e^{\\sin x}} + \\frac{1}{1+e^{-\\sin x}}\\right)dx = \\int_0^{\\pi/4} 32\\cos^4 x\\,dx$$\nUsing $32\\cos^4 x = 8(1 + \\cos 2x)^2 = 12 + 16\\cos 2x + 4\\cos 4x$:\n$$I = [12x + 8\\sin 2x + \\sin 4x]_0^{\\pi/4} = 3\\pi + 8$$',
  },
  {
    ...base(67, 'Application of Integrals', 'Area Bounded by a Line and a Parabola in the First Quadrant', 'Easy'),
    prompt:
      'The area of the region $\\{(x, y) : 0 < y < 6 - x,\\ y^2 > 4x - 3,\\ x > 0\\}$ is:',
    options: ['$8$', '$9$', '$12$', '$15$'],
    correctIndex: 1,
    explanation:
      'For $y > 0$, $x$ ranges from $0$ to $\\min\\left(6 - y, \\dfrac{y^2 + 3}{4}\\right)$.\nIntersection: $6 - y = \\dfrac{y^2 + 3}{4} \\implies y^2 + 4y - 21 = 0 \\implies y = 3$ (for $y > 0$).\n$$\\text{Area} = \\int_0^3 \\frac{y^2 + 3}{4}\\,dy + \\int_3^6 (6 - y)\\,dy = \\frac{1}{4}\\left[\\frac{y^3}{3} + 3y\\right]_0^3 + \\left[6y - \\frac{y^2}{2}\\right]_3^6 = \\frac{9}{2} + \\frac{9}{2} = 9$$',
  },
  {
    ...base(68, 'Three Dimensional Geometry', 'Angle Between a Common Perpendicular Line and a Third Line', 'Moderate'),
    prompt:
      'Let a line $L$ be perpendicular to both the lines $L_1 : \\dfrac{x + 1}{3} = \\dfrac{y + 3}{5} = \\dfrac{z + 5}{7}$ and $L_2 : \\dfrac{x - 2}{1} = \\dfrac{y - 4}{4} = \\dfrac{z - 6}{7}$. If $\\theta$ is the acute angle between the lines $L$ and $L_3 : \\dfrac{x - \\frac{8}{7}}{2} = \\dfrac{y - \\frac{4}{7}}{1} = \\dfrac{z}{2}$, then $\\tan\\theta$ is equal to:',
    options: [
      '$\\dfrac{3}{2}\\sqrt{2}$',
      '$\\dfrac{5}{2}\\sqrt{2}$',
      '$\\dfrac{5}{3}\\sqrt{2}$',
      '$\\dfrac{4}{3}\\sqrt{2}$',
    ],
    correctIndex: 1,
    explanation:
      'Direction vector of $L$: $\\vec{d} = (3,5,7) \\times (1,4,7) = (7, -14, 7) \\parallel (1, -2, 1)$.\nDirection vector of $L_3$: $\\vec{d}_3 = (2, 1, 2)$.\n$$\\cos\\theta = \\frac{|(1)(2) + (-2)(1) + (1)(2)|}{\\sqrt{6}\\sqrt{9}} = \\frac{2}{3\\sqrt{6}} \\implies \\tan\\theta = \\frac{\\sqrt{54 - 4}}{2} = \\frac{5\\sqrt{2}}{2}$$',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Image of a Point in a 3D Line and Point at Given Distance', 'Challenging'),
    prompt:
      'Let the image of the point $P(1, 6, a)$ in the line $L : \\dfrac{x}{1} = \\dfrac{y - 1}{2} = \\dfrac{z - a + 1}{b},\\ b > 0$, be $\\left(\\dfrac{a}{3}, 0, a + c\\right)$. If $S(\\alpha, \\beta, \\gamma),\\ \\alpha > 0$, is the point on $L$ such that the distance of $S$ from the foot of perpendicular from the point $P$ on $L$ is $2\\sqrt{14}$, then $\\alpha + \\beta + \\gamma$ is equal to:',
    options: ['$19$', '$20$', '$21$', '$22$'],
    correctIndex: 2,
    explanation:
      'Midpoint $M$ of $P(1,6,a)$ and $P\'(a/3, 0, a+c)$ is $\\left(\\dfrac{a+3}{6}, 3, a + \\dfrac{c}{2}\\right)$, which lies on $L$:\n$$\\frac{a+3}{6} = \\frac{3-1}{2} = 1 \\implies a = 3, \\quad \\frac{c/2 + 1}{b} = 1 \\implies c = 2b - 2$$\nSince $\\overrightarrow{PP\'} = (0, -6, c) \\perp (1, 2, b)$, $-12 + bc = 0 \\implies 2b(b-1) = 12 \\implies b = 3$ (as $b>0$), $c = 4$.\nFoot $M = (1, 3, 5)$ and $L$ is $(t, 2t+1, 3t+2)$. Distance $SM^2 = 14(t-1)^2 = 56 \\implies t - 1 = \\pm 2$. For $\\alpha = t > 0$, $t = 3 \\implies S = (3, 7, 11)$, so $\\alpha + \\beta + \\gamma = 21$.',
  },
  {
    ...base(70, 'Probability', 'Total Probability with Fair Coins and a Two-Headed Coin', 'Easy'),
    prompt:
      "A bag contains $(N + 1)$ coins: $N$ fair coins, and one coin with 'Head' on both sides. A coin is selected at random and tossed. If the probability of getting 'Head' is $\\dfrac{9}{16}$, then $N$ is equal to:",
    options: ['$5$', '$7$', '$8$', '$9$'],
    correctIndex: 1,
    explanation:
      'By total probability:\n$$P(H) = \\frac{N}{N+1}\\cdot\\frac{1}{2} + \\frac{1}{N+1}\\cdot 1 = \\frac{N + 2}{2(N + 1)} = \\frac{9}{16}$$\n$$\\frac{N + 2}{N + 1} = \\frac{9}{8} \\implies 8N + 16 = 9N + 9 \\implies N = 7$$',
  },
  {
    ...base(71, 'Sequences and Series', 'Trigonometric Extrema Coupled with Geometric Progression Sum', 'Moderate', 'numerical'),
    prompt:
      'For the functions $f(\\theta) = \\alpha\\tan^2\\theta + \\beta\\cot^2\\theta$, and $g(\\theta) = \\alpha\\sin^2\\theta + \\beta\\cos^2\\theta,\\ \\alpha > \\beta > 0$, let $\\min_{0 < \\theta < \\pi/2} f(\\theta) = \\max_{0 < \\theta < \\pi} g(\\theta)$. If the first term of a G.P. is $\\left(\\dfrac{\\alpha}{2\\beta}\\right)$, its common ratio is $\\left(\\dfrac{2\\beta}{\\alpha}\\right)$ and the sum of its first $10$ terms is $\\dfrac{m}{n}$, $\\gcd(m, n) = 1$, then $m + n$ is equal to ___.',
    numericalAnswer: '1279',
    explanation:
      'By AM-GM, $\\min f(\\theta) = 2\\sqrt{\\alpha\\beta}$. Since $\\alpha > \\beta > 0$, $\\max g(\\theta) = \\alpha$.\nThus $2\\sqrt{\\alpha\\beta} = \\alpha \\implies \\alpha = 4\\beta$.\nThe G.P. has first term $a = \\dfrac{\\alpha}{2\\beta} = 2$ and common ratio $r = \\dfrac{2\\beta}{\\alpha} = \\dfrac{1}{2}$.\n$$S_{10} = 2\\cdot\\frac{1 - (1/2)^{10}}{1 - 1/2} = 4\\left(\\frac{1023}{1024}\\right) = \\frac{1023}{256}$$\nSince $\\gcd(1023, 256) = 1$, $m + n = 1023 + 256 = 1279$.',
  },
  {
    ...base(72, 'Circles', 'Chord Length of a Circle with Inscribed Equilateral Triangle', 'Moderate', 'numerical'),
    prompt:
      'Let the centre of the circle $x^2 + y^2 + 2gx + 2fy + 25 = 0$ be in the first quadrant and lie on the line $2x - y = 4$. Let the area of an equilateral triangle inscribed in the circle be $27\\sqrt{3}$. Then the square of the length of the chord of the circle on the line $x = 1$ is ___.',
    numericalAnswer: '80',
    explanation:
      'Area of inscribed equilateral triangle $= \\dfrac{3\\sqrt{3}}{4}R^2 = 27\\sqrt{3} \\implies R^2 = 36 \\implies R = 6$.\nCentre is $(-g, -f)$ in the first quadrant ($g < 0,\\ f < 0$) on $2x - y = 4 \\implies -2g + f = 4 \\implies f = 2g + 4$.\nAlso $g^2 + f^2 - 25 = 36 \\implies g^2 + (2g + 4)^2 = 61 \\implies 5g^2 + 16g - 45 = 0 \\implies (5g - 9)(g + 5) = 0$.\nSince $g < 0$, $g = -5,\\ f = -6$, so centre is $(5, 6)$.\nDistance from $(5, 6)$ to $x = 1$ is $d = 4$, so $L^2 = 4(R^2 - d^2) = 4(36 - 16) = 80$.',
  },
  {
    ...base(73, 'Matrices and Determinants', 'Matrix Identity Involving Iterated Adjoints', 'Moderate', 'numerical'),
    prompt:
      'Let $A = \\begin{bmatrix} -1 & 1 & -1 \\\\ 1 & 0 & 1 \\\\ 0 & 0 & 1 \\end{bmatrix}$ satisfy $A^2 + \\alpha(\\operatorname{adj}(\\operatorname{adj}(A))) + \\beta(\\operatorname{adj}(A)(\\operatorname{adj}(\\operatorname{adj}(A)))) = \\begin{bmatrix} 2 & -2 & 2 \\\\ -2 & 0 & -1 \\\\ 0 & 0 & -1 \\end{bmatrix}$ for some $\\alpha, \\beta \\in \\mathbb{R}$. Then $(\\alpha - \\beta)^2$ is equal to ___.',
    numericalAnswer: '4',
    explanation:
      '$|A| = -1(0) - 1(1) - 1(0) = -1$.\nFor a $3\\times 3$ matrix, $\\operatorname{adj}(\\operatorname{adj}(A)) = |A|^{3-2}A = -A$, and $\\operatorname{adj}(A)\\operatorname{adj}(\\operatorname{adj}(A)) = -\\operatorname{adj}(A)A = -|A|I = I$.\nSo the equation becomes $A^2 - \\alpha A + \\beta I = \\begin{bmatrix} 2 & -2 & 2 \\\\ -2 & 0 & -1 \\\\ 0 & 0 & -1 \\end{bmatrix}$, where $A^2 = \\begin{bmatrix} 2 & -1 & 1 \\\\ -1 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$.\nComparing $(1,2)$: $-1 - \\alpha = -2 \\implies \\alpha = 1$. Comparing $(2,2)$: $1 + \\beta = 0 \\implies \\beta = -1$.\nHence $(\\alpha - \\beta)^2 = (1 - (-1))^2 = 4$.',
  },
  {
    ...base(74, 'Differential Equations', 'Linear First-Order Differential Equation with Square Root', 'Challenging', 'numerical'),
    prompt:
      'Let $y = y(x)$ be the solution of the differential equation $(x^2 - x\\sqrt{x^2 - 1})\\,dy + (y(x - \\sqrt{x^2 - 1}) - x)\\,dx = 0,\\ x \\ge 1$. If $y(1) = 1$, then the greatest integer less than $y(\\sqrt{5})$ is ___.',
    numericalAnswer: '3',
    explanation:
      'Divide by $x(x - \\sqrt{x^2 - 1})\\,dx$: $\\dfrac{dy}{dx} + \\dfrac{1}{x}y = \\dfrac{1}{x - \\sqrt{x^2 - 1}} = x + \\sqrt{x^2 - 1}$.\nIntegrating factor is $x$: $\\dfrac{d}{dx}(xy) = x^2 + x\\sqrt{x^2 - 1}$.\nIntegrating: $xy = \\dfrac{x^3}{3} + \\dfrac{(x^2 - 1)^{3/2}}{3} + C$.\nUsing $y(1) = 1$: $1 = \\dfrac{1}{3} + 0 + C \\implies C = \\dfrac{2}{3}$.\nAt $x = \\sqrt{5}$: $\\sqrt{5}y(\\sqrt{5}) = \\dfrac{5\\sqrt{5}}{3} + \\dfrac{8}{3} + \\dfrac{2}{3} = \\dfrac{5\\sqrt{5} + 10}{3} \\implies y(\\sqrt{5}) = \\dfrac{5 + 2\\sqrt{5}}{3} \\approx 3.157$.\nGreatest integer less than $y(\\sqrt{5})$ is $3$.',
  },
  {
    ...base(75, 'Vector Algebra', 'Scalar Triple Product and Dot Product Identity', 'Easy', 'numerical'),
    prompt:
      'If $\\vec{a} = \\hat{i} + \\hat{j} + \\hat{k},\\ \\vec{b} = \\hat{j} - \\hat{k}$ and $\\vec{c}$ be three vectors such that $\\vec{a} \\times \\vec{c} = \\vec{b}$ and $\\vec{a} \\cdot \\vec{c} = 3$, then $\\vec{c} \\cdot (\\vec{a} - 2\\vec{b})$ is equal to ___.',
    numericalAnswer: '3',
    explanation:
      'Taking the dot product of $\\vec{a} \\times \\vec{c} = \\vec{b}$ with $\\vec{c}$ gives $(\\vec{a} \\times \\vec{c}) \\cdot \\vec{c} = \\vec{b} \\cdot \\vec{c} \\implies \\vec{b} \\cdot \\vec{c} = 0$.\nTherefore, $\\vec{c} \\cdot (\\vec{a} - 2\\vec{b}) = \\vec{c} \\cdot \\vec{a} - 2(\\vec{c} \\cdot \\vec{b}) = 3 - 0 = 3$.',
  },
];
