import type { Question } from '../types/exam';
import { JEE_2026_23JAN_S1_TEST_ID } from './jm26Jan23S1Physics';

const IMG = '/assets/jee-main-2026-23jan-s1';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-23j1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_23JAN_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (23 Jan Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_23JAN_S1_MATH: Question[] = [
  {
    ...base(51, 'Quadratic Equations', 'Modulus and Radical Equations', 'Moderate'),
    prompt:
      'If $\\alpha$ and $\\beta$ ($\\alpha < \\beta$) are the roots of the equation\n$$(-2 + \\sqrt{3})(|\\sqrt{x} - 3|) + (x - 6\\sqrt{x}) + (9 - 2\\sqrt{3}) = 0,\\; x \\geqslant 0,$$\nthen $\\sqrt{\\dfrac{\\beta}{\\alpha}} + \\sqrt{\\alpha\\beta}$ is equal to :',
    options: ['$8$', '$11$', '$9$', '$10$'],
    correctIndex: 3,
    explanation:
      'Let $t = \\sqrt{x} \\ge 0$ and $u = |t - 3| \\ge 0$. Since $t^2 - 6t + 9 = u^2$, the equation becomes $u^2 + (\\sqrt{3} - 2)u - 2\\sqrt{3} = 0 \\Rightarrow (u - 2)(u + \\sqrt{3}) = 0$. Since $u \\ge 0$, $u = 2 \\Rightarrow |\\sqrt{x} - 3| = 2 \\Rightarrow \\sqrt{x} = 1$ or $5$, giving $\\alpha = 1$ and $\\beta = 25$. Thus $\\sqrt{\\beta/\\alpha} + \\sqrt{\\alpha\\beta} = 5 + 5 = 10$.',
  },
  {
    ...base(52, 'Quadratic Equations', 'Work and Time Word Problem', 'Easy'),
    prompt:
      'A building construction work can be completed by two masons A and B together in $22.5$ days. Mason A alone can complete the construction work in $24$ days less than mason B alone. Then mason A alone will complete the construction work in :',
    options: ['$30$ days', '$36$ days', '$24$ days', '$42$ days'],
    correctIndex: 1,
    explanation:
      'Let mason A take $a$ days and mason B take $a + 24$ days. Then $\\dfrac{1}{a} + \\dfrac{1}{a+24} = \\dfrac{1}{22.5} = \\dfrac{2}{45} \\Rightarrow 45(2a+24) = 2a(a+24) \\Rightarrow a^2 - 21a - 540 = 0 \\Rightarrow (a - 36)(a + 15) = 0$. Hence $a = 36$ days.',
  },
  {
    ...base(53, 'Complex Numbers', 'Geometry of Complex Regions', 'Moderate'),
    prompt:
      'Let $S = \\{z : 3 \\leqslant |2z - 3(1 + i)| \\leqslant 7\\}$ be a set of complex numbers. Then $\\min_{z \\in S} \\left|\\left(z + \\dfrac{1}{2}(5 + 3i)\\right)\\right|$ is equal to :',
    options: ['$2$', '$\\dfrac{5}{2}$', '$\\dfrac{3}{2}$', '$\\dfrac{1}{2}$'],
    correctIndex: 2,
    explanation:
      'Dividing by $2$, $S$ is the annulus $\\frac{3}{2} \\le \\left|z - \\left(\\frac{3}{2} + \\frac{3}{2}i\\right)\\right| \\le \\frac{7}{2}$ centred at $C\\left(\\frac{3}{2}, \\frac{3}{2}\\right)$ with outer radius $\\frac{7}{2}$. We need the minimum distance from $P\\left(-\\frac{5}{2}, -\\frac{3}{2}\\right)$ to $S$. Since $PC = \\sqrt{\\left(\\frac{3}{2} + \\frac{5}{2}\\right)^2 + \\left(\\frac{3}{2} + \\frac{3}{2}\\right)^2} = \\sqrt{16 + 9} = 5 > \\frac{7}{2}$, the minimum distance is $PC - \\dfrac{7}{2} = 5 - \\dfrac{7}{2} = \\dfrac{3}{2}$.',
    explanationImageUrl: `${IMG}/q53-sol.png`,
  },
  {
    ...base(54, 'Binomial Theorem', 'Coefficients in Arithmetic Progression', 'Moderate'),
    prompt:
      'The sum of all possible values of $n \\in \\mathbb{N}$, so that the coefficients of $x, x^2$ and $x^3$ in the expansion of $(1 + x^2)^2 (1 + x)^n$, are in arithmetic progression is :',
    options: ['$12$', '$7$', '$3$', '$9$'],
    correctIndex: 3,
    explanation:
      'Since $(1+x^2)^2 = 1 + 2x^2 + x^4$, the coefficients of $x, x^2, x^3$ are $c_1 = n$, $c_2 = \\binom{n}{2} + 2$, and $c_3 = \\binom{n}{3} + 2n$. The AP condition $2c_2 = c_1 + c_3$ yields $n(n-1) + 4 = n + \\frac{n(n-1)(n-2)}{6} + 2n \\Rightarrow n^3 - 9n^2 + 26n - 24 = 0 \\Rightarrow (n-2)(n-3)(n-4) = 0$. Thus $n \\in \\{2, 3, 4\\}$, with sum $2 + 3 + 4 = 9$.',
  },
  {
    ...base(55, 'Binomial Theorem', 'Sum of Binomial Series', 'Easy'),
    prompt:
      'The value of $\\dfrac{^{100}\\mathrm{C}_{50}}{51} + \\dfrac{^{100}\\mathrm{C}_{51}}{52} + \\dots + \\dfrac{^{100}\\mathrm{C}_{100}}{101}$ is :',
    options: [
      '$\\dfrac{2^{101}}{100}$',
      '$\\dfrac{2^{100}}{100}$',
      '$\\dfrac{2^{101}}{101}$',
      '$\\dfrac{2^{100}}{101}$',
    ],
    correctIndex: 3,
    explanation:
      'Using $\\dfrac{\\binom{n}{r}}{r+1} = \\dfrac{1}{n+1}\\binom{n+1}{r+1}$, the sum equals $\\dfrac{1}{101}\\sum_{r=50}^{100}\\binom{101}{r+1} = \\dfrac{1}{101}\\sum_{k=51}^{101}\\binom{101}{k}$. By symmetry of Pascal\'s triangle for $n=101$, the upper half equals $\\dfrac{2^{101}}{2} = 2^{100}$. Thus the value is $\\dfrac{2^{100}}{101}$.',
  },
  {
    ...base(56, 'Trigonometric Functions', 'Maximum and Minimum Values', 'Easy'),
    prompt:
      'Let $\\alpha$ and $\\beta$ respectively be the maximum and the minimum values of the function\n$$f(\\theta) = 4\\left(\\sin^4\\left(\\dfrac{7\\pi}{2} - \\theta\\right) + \\sin^4(11\\pi + \\theta)\\right) - 2\\left(\\sin^6\\left(\\dfrac{3\\pi}{2} - \\theta\\right) + \\sin^6(9\\pi - \\theta)\\right),\\; \\theta \\in \\mathbb{R}.$$\nThen $\\alpha + 2\\beta$ is equal to :',
    options: ['$4$', '$6$', '$5$', '$3$'],
    correctIndex: 2,
    explanation:
      'Simplifying phase shifts, $f(\\theta) = 4(\\cos^4\\theta + \\sin^4\\theta) - 2(\\cos^6\\theta + \\sin^6\\theta) = 4(1 - 2\\sin^2\\theta\\cos^2\\theta) - 2(1 - 3\\sin^2\\theta\\cos^2\\theta) = 2 - 2\\sin^2\\theta\\cos^2\\theta = 2 - \\dfrac{\\sin^2 2\\theta}{2}$. Since $\\sin^2 2\\theta \\in [0, 1]$, $\\alpha = 2$ and $\\beta = \\frac{3}{2}$, so $\\alpha + 2\\beta = 2 + 3 = 5$.',
  },
  {
    ...base(57, 'Trigonometric Equations', 'Number of Solutions in an Interval', 'Moderate'),
    prompt:
      'Number of solutions of $\\sqrt{3}\\cos 2\\theta + 8\\cos\\theta + 3\\sqrt{3} = 0$, $\\theta \\in [-3\\pi, 2\\pi]$ is :',
    options: ['$0$', '$5$', '$3$', '$4$'],
    correctIndex: 1,
    explanation:
      'Substituting $\\cos 2\\theta = 2\\cos^2\\theta - 1$ gives $2\\sqrt{3}\\cos^2\\theta + 8\\cos\\theta + 2\\sqrt{3} = 0 \\Rightarrow \\sqrt{3}\\cos^2\\theta + 4\\cos\\theta + \\sqrt{3} = 0 \\Rightarrow (\\sqrt{3}\\cos\\theta + 1)(\\cos\\theta + \\sqrt{3}) = 0$. Thus $\\cos\\theta = -\\frac{1}{\\sqrt{3}}$. Let $\\alpha = \\cos^{-1}(-1/\\sqrt{3}) \\in (\\pi/2, \\pi)$. In $[-3\\pi, 2\\pi]$, the solutions are $\\alpha, -\\alpha, 2\\pi - \\alpha, -2\\pi + \\alpha, -2\\pi - \\alpha$, giving $5$ solutions.',
  },
  {
    ...base(58, 'Straight Lines', 'Distance from a Point to a Line', 'Easy'),
    prompt:
      'A rectangle is formed by the lines $x = 0, y = 0, x = 3$ and $y = 4$. Let the line $L$ be perpendicular to $3x + y + 6 = 0$ and divide the area of the rectangle into two equal parts. Then the distance of the point $\\left(\\dfrac{1}{2}, -5\\right)$ from the line $L$ is equal to :',
    options: ['$\\sqrt{10}$', '$2\\sqrt{5}$', '$2\\sqrt{10}$', '$3\\sqrt{10}$'],
    correctIndex: 2,
    explanation:
      'A line bisecting the area of a rectangle passes through its centre $\\left(\\frac{3}{2}, 2\\right)$. Being perpendicular to $3x + y + 6 = 0$ (slope $-3$), $L$ has slope $\\frac{1}{3}$: $y - 2 = \\frac{1}{3}\\left(x - \\frac{3}{2}\\right) \\Rightarrow 2x - 6y + 9 = 0$. Its distance from $\\left(\\frac{1}{2}, -5\\right)$ is $d = \\dfrac{|2(\\frac{1}{2}) - 6(-5) + 9|}{\\sqrt{4 + 36}} = \\dfrac{40}{2\\sqrt{10}} = 2\\sqrt{10}$.',
  },
  {
    ...base(59, 'Conic Sections', 'Ellipse and Chord Angle at Centre', 'Moderate'),
    prompt:
      'Let the line $y - x = 1$ intersect the ellipse $\\dfrac{x^2}{2} + \\dfrac{y^2}{1} = 1$ at the points $A$ and $B$. Then the angle made by the line segment $AB$ at the center of the ellipse is :',
    options: [
      '$\\dfrac{\\pi}{2} + \\tan^{-1}\\left(\\dfrac{1}{4}\\right)$',
      '$\\dfrac{\\pi}{2} + 2\\tan^{-1}\\left(\\dfrac{1}{4}\\right)$',
      '$\\dfrac{\\pi}{2} - \\tan^{-1}\\left(\\dfrac{1}{4}\\right)$',
      '$\\pi - \\tan^{-1}\\left(\\dfrac{1}{4}\\right)$',
    ],
    correctIndex: 0,
    explanation:
      'Substituting $y = x + 1$ into $\\dfrac{x^2}{2} + y^2 = 1$ gives $\\dfrac{3}{2}x^2 + 2x = 0 \\Rightarrow x = 0$ or $x = -\\dfrac{4}{3}$. Thus $A = (0, 1)$ and $B = \\left(-\\dfrac{4}{3}, -\\dfrac{1}{3}\\right)$. Ray $OA$ lies along the positive $y$-axis, while ray $OB$ in the third quadrant makes angle $\\theta = \\tan^{-1}\\left(\\dfrac{1}{4}\\right)$ below the negative $x$-axis. Therefore $\\angle AOB = \\dfrac{\\pi}{2} + \\tan^{-1}\\left(\\dfrac{1}{4}\\right)$.',
    explanationImageUrl: `${IMG}/q59-sol.png`,
  },
  {
    ...base(60, 'Conic Sections', 'Domain of Logarithmic Function and Hyperbola', 'Moderate'),
    prompt:
      'Let the domain of the function $f(x) = \\log_3 \\log_5 \\log_7 (9x - x^2 - 13)$ be the interval $(m, n)$. Let the hyperbola $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$ have eccentricity $\\dfrac{n}{3}$ and the length of the latus rectum $\\dfrac{8m}{3}$. Then $b^2 - a^2$ is equal to :',
    options: ['$7$', '$11$', '$5$', '$9$'],
    correctIndex: 0,
    explanation:
      'For $f(x)$ to be defined, $\\log_5\\log_7(9x - x^2 - 13) > 0 \\Rightarrow \\log_7(9x - x^2 - 13) > 1 \\Rightarrow 9x - x^2 - 13 > 7 \\Rightarrow x^2 - 9x + 20 < 0 \\Rightarrow x \\in (4, 5)$. Thus $m = 4, n = 5$. For the hyperbola, $e = \\frac{5}{3} \\Rightarrow \\frac{b^2}{a^2} = e^2 - 1 = \\frac{16}{9}$, and latus rectum $\\frac{2b^2}{a} = \\frac{32}{3} \\Rightarrow \\frac{32}{9}a = \\frac{32}{3} \\Rightarrow a = 3, b = 4$. Hence $b^2 - a^2 = 16 - 9 = 7$.',
  },
  {
    ...base(61, 'Statistics', 'Mean and Variance', 'Moderate'),
    prompt:
      'Let the mean and variance of $8$ numbers $-10, -7, -1, x, y, 9, 2, 16$ be $\\dfrac{7}{2}$ and $\\dfrac{293}{4}$, respectively. Then the mean of $4$ numbers $x, y, x + y + 1, |x - y|$ is :',
    options: ['$11$', '$12$', '$10$', '$9$'],
    correctIndex: 0,
    explanation:
      'From the mean, $-10 - 7 - 1 + x + y + 9 + 2 + 16 = 8 \\times \\frac{7}{2} = 28 \\Rightarrow x + y = 19$. From the variance, $\\frac{\\sum x_i^2}{8} - \\frac{49}{4} = \\frac{293}{4} \\Rightarrow \\sum x_i^2 = 684$. The six known squares sum to $100 + 49 + 1 + 81 + 4 + 256 = 491$, so $x^2 + y^2 = 193$. Then $2xy = (x+y)^2 - (x^2+y^2) = 361 - 193 = 168$, and $(x-y)^2 = 193 - 168 = 25 \\Rightarrow |x - y| = 5$. The mean of $x, y, x+y+1, |x-y|$ is $\\dfrac{19 + 20 + 5}{4} = 11$.',
  },
  {
    ...base(62, 'Sets, Relations and Functions', 'Reflexive and Symmetric Relations', 'Moderate'),
    prompt:
      'Let $A = \\{-2, -1, 0, 1, 2, 3, 4\\}$. Let $R$ be a relation on $A$ defined by $xRy$ if and only if $2x + y \\leqslant 2$. Let $l$ be the number of elements in $R$. Let $m$ and $n$ be the minimum number of elements required to be added in $R$ to make it reflexive and symmetric relations respectively. Then $l + m + n$ is equal to :',
    options: ['$35$', '$34$', '$33$', '$32$'],
    correctIndex: 2,
    explanation:
      'Counting pairs $(x, y) \\in A \\times A$ with $y \\le 2 - 2x$: $x=-2$ gives $7$ values, $x=-1$ gives $7$, $x=0$ gives $5$ ($y\\le 2$), $x=1$ gives $3$ ($y\\le 0$), $x=2$ gives $1$ ($y=-2$), $x=3,4$ give $0$. Thus $l = 23$. For reflexivity, $3x \\le 2$ holds for $x=-2,-1,0$, so $m = 4$ diagonal pairs ($x=1,2,3,4$) must be added. For symmetry, the pairs in $R$ whose reverse is not in $R$ are $(-2,3), (-2,4), (-1,2), (-1,3), (-1,4), (0,2)$, so $n = 6$. Therefore $l + m + n = 23 + 4 + 6 = 33$.',
  },
  {
    ...base(63, 'Matrices and Determinants', 'Evaluation of Determinants', 'Moderate'),
    prompt:
      'Among the statements :\n\n**I :** If $\\begin{vmatrix} 1 & \\cos\\alpha & \\cos\\beta \\\\ \\cos\\alpha & 1 & \\cos\\gamma \\\\ \\cos\\beta & \\cos\\gamma & 1 \\end{vmatrix} = \\begin{vmatrix} 0 & \\cos\\alpha & \\cos\\beta \\\\ \\cos\\alpha & 0 & \\cos\\gamma \\\\ \\cos\\beta & \\cos\\gamma & 0 \\end{vmatrix}$, then $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = \\dfrac{3}{2}$, and\n\n**II :** If $\\begin{vmatrix} x^2 + x & x + 1 & x - 2 \\\\ 2x^2 + 3x - 1 & 3x & 3x - 3 \\\\ x^2 + 2x + 3 & 2x - 1 & 2x - 1 \\end{vmatrix} = px + q$, then $p^2 = 196q^2$,',
    options: ['only II is true', 'both are false', 'both are true', 'only I is true'],
    correctIndex: 1,
    explanation:
      'In I, LHS $= 1 - \\cos^2\\alpha - \\cos^2\\beta - \\cos^2\\gamma + 2\\cos\\alpha\\cos\\beta\\cos\\gamma$ and RHS $= 2\\cos\\alpha\\cos\\beta\\cos\\gamma$. Equating gives $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1 \\ne \\frac{3}{2}$, so I is false. In II, substituting $x = 0$ gives $q = -12$ and $x = 1$ gives $p + q = 12 \\Rightarrow p = 24$. Then $p^2 = 576 \\ne 196(144)$, so II is also false. Both are false.',
  },
  {
    ...base(64, 'Continuity and Differentiability', 'Continuity and Composite Functions', 'Moderate'),
    prompt:
      'Let $f(x) = \\begin{cases} \\dfrac{ax^2 + 2ax + 3}{4x^2 + 4x - 3} & ,\\; x \\ne -\\dfrac{3}{2},\\; \\dfrac{1}{2} \\\\[8pt] b & ,\\; x = -\\dfrac{3}{2},\\; \\dfrac{1}{2} \\end{cases}$ be continuous at $x = -\\dfrac{3}{2}$. If $f \\circ f(x) = \\dfrac{7}{5}$, then $x$ is equal to :',
    options: ['$4$', '$0$', '$2$', '$1$'],
    correctIndex: 3,
    explanation:
      'Denominator $4x^2 + 4x - 3 = (2x + 3)(2x - 1)$ vanishes at $x = -\\frac{3}{2}$. For continuity there, the numerator must also vanish: $a\\left(\\frac{9}{4}\\right) - 3a + 3 = 0 \\Rightarrow a = 4$. Then $f(x) = \\dfrac{4x^2 + 8x + 3}{(2x+3)(2x-1)} = \\dfrac{(2x+3)(2x+1)}{(2x+3)(2x-1)} = \\dfrac{2x+1}{2x-1}$. Computing $f(f(x)) = \\dfrac{2\\frac{2x+1}{2x-1} + 1}{2\\frac{2x+1}{2x-1} - 1} = \\dfrac{6x+1}{2x+3} = \\dfrac{7}{5} \\Rightarrow 30x + 5 = 14x + 21 \\Rightarrow x = 1$.',
  },
  {
    ...base(65, 'Indefinite Integrals', 'Standard Exponential Integral Form', 'Moderate'),
    prompt:
      'Let $f(x) = \\displaystyle\\int \\dfrac{(2 - x^2)e^x}{\\sqrt{1 + x}(1 - x)^{3/2}}\\,dx$. If $f(0) = 0$, then $f\\left(\\dfrac{1}{2}\\right)$ is equal to :',
    options: ['$\\sqrt{3e} - 1$', '$\\sqrt{3e} + 1$', '$\\sqrt{2e} + 1$', '$\\sqrt{2e} - 1$'],
    correctIndex: 0,
    explanation:
      'Write $2 - x^2 = (1 - x^2) + 1 = (1-x)(1+x) + 1$, so the integrand is $e^x\\left(\\sqrt{\\dfrac{1+x}{1-x}} + \\dfrac{1}{\\sqrt{1+x}(1-x)^{3/2}}\\right)$. Setting $g(x) = \\sqrt{\\dfrac{1+x}{1-x}}$, we find $g\'(x) = \\dfrac{1}{\\sqrt{1+x}(1-x)^{3/2}}$. Thus $f(x) = e^x\\sqrt{\\dfrac{1+x}{1-x}} + C$. Since $f(0) = 1 + C = 0 \\Rightarrow C = -1$, we get $f\\left(\\frac{1}{2}\\right) = e^{1/2}\\sqrt{3} - 1 = \\sqrt{3e} - 1$.',
  },
  {
    ...base(66, 'Definite Integrals', "King's Property", 'Easy'),
    prompt:
      'The value of the integral $\\displaystyle\\int_{\\pi/24}^{5\\pi/24} \\dfrac{dx}{1 + \\sqrt[3]{\\tan 2x}}$ is :',
    options: ['$\\dfrac{\\pi}{3}$', '$\\dfrac{\\pi}{12}$', '$\\dfrac{\\pi}{18}$', '$\\dfrac{\\pi}{6}$'],
    correctIndex: 1,
    explanation:
      "Using King's property $x \\mapsto \\frac{\\pi}{24} + \\frac{5\\pi}{24} - x = \\frac{\\pi}{4} - x$, we have $\\tan 2\\left(\\frac{\\pi}{4} - x\\right) = \\cot 2x = \\frac{1}{\\tan 2x}$. Thus $I = \\int_{\\pi/24}^{5\\pi/24} \\frac{\\sqrt[3]{\\tan 2x}}{1 + \\sqrt[3]{\\tan 2x}}\\,dx$. Adding both expressions gives $2I = \\int_{\\pi/24}^{5\\pi/24} dx = \\frac{4\\pi}{24} = \\frac{\\pi}{6} \\Rightarrow I = \\dfrac{\\pi}{12}$.",
  },
  {
    ...base(67, 'Differential Equations', 'Exact Differential Equation', 'Moderate'),
    prompt:
      'Let $y = y(x)$ be the solution of the differential equation\n$$x^4\\,dy + (4x^3 y + 2\\sin x)\\,dx = 0,\\; x > 0,\\; y\\left(\\dfrac{\\pi}{2}\\right) = 0.$$\nThen $\\pi^4 y\\left(\\dfrac{\\pi}{3}\\right)$ is equal to :',
    options: ['$72$', '$92$', '$64$', '$81$'],
    correctIndex: 3,
    explanation:
      'Notice $x^4\\,dy + 4x^3 y\\,dx = d(x^4 y)$, so $d(x^4 y) + 2\\sin x\\,dx = 0$. Integrating yields $x^4 y - 2\\cos x = C$. Using $y(\\pi/2) = 0$ gives $C = 0$, so $x^4 y = 2\\cos x$. At $x = \\pi/3$, $(\\pi/3)^4 y(\\pi/3) = 2\\cos(\\pi/3) = 1 \\Rightarrow \\pi^4 y(\\pi/3) = 3^4 = 81$.',
  },
  {
    ...base(68, 'Vector Algebra', 'Cross and Dot Products', 'Easy'),
    prompt:
      'Let $\\vec{a} = -\\hat{i} + \\hat{j} + 2\\hat{k}$, $\\vec{b} = \\hat{i} - \\hat{j} - 3\\hat{k}$, $\\vec{c} = \\vec{a} \\times \\vec{b}$ and $\\vec{d} = \\vec{c} \\times \\vec{a}$. Then $(\\vec{a} - \\vec{b}) \\cdot \\vec{d}$ is equal to :',
    options: ['$-4$', '$4$', '$2$', '$-2$'],
    correctIndex: 3,
    explanation:
      'Compute $\\vec{c} = \\vec{a}\\times\\vec{b} = (-1, 1, 2)\\times(1, -1, -3) = (-1, -1, 0)$. Next $\\vec{d} = \\vec{c}\\times\\vec{a} = (-1, -1, 0)\\times(-1, 1, 2) = (-2, 2, -2)$. Also $\\vec{a} - \\vec{b} = (-2, 2, 5)$. Therefore $(\\vec{a} - \\vec{b})\\cdot\\vec{d} = (-2)(-2) + (2)(2) + (5)(-2) = 4 + 4 - 10 = -2$.',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Distance of Point from Line and Area of Triangle', 'Moderate'),
    prompt:
      'The vertices $B$ and $C$ of a triangle $ABC$ lie on the line $\\dfrac{x}{1} = \\dfrac{1 - y}{-2} = \\dfrac{z - 2}{3}$. The coordinates of $A$ and $B$ are $(1, 6, 3)$ and $(4, 9, \\alpha)$ respectively and $C$ is at a distance of $10$ units from $B$. The area (in sq. units) of $\\triangle ABC$ is :',
    options: ['$20\\sqrt{13}$', '$5\\sqrt{13}$', '$15\\sqrt{13}$', '$10\\sqrt{13}$'],
    correctIndex: 1,
    explanation:
      'The line in standard parametric form is $\\frac{x}{1} = \\frac{y-1}{2} = \\frac{z-2}{3} = \\lambda$, giving general point $D(\\lambda, 2\\lambda+1, 3\\lambda+2)$. Let $D$ be the foot of the perpendicular from $A(1, 6, 3)$ to the line: $\\overrightarrow{AD}\\cdot(1, 2, 3) = (\\lambda-1) + 2(2\\lambda-5) + 3(3\\lambda-1) = 14\\lambda - 14 = 0 \\Rightarrow \\lambda = 1$, so $D = (1, 3, 5)$. Altitude $AD = \\sqrt{0^2 + 3^2 + 2^2} = \\sqrt{13}$. With base $BC = 10$, $\\text{Area}(\\triangle ABC) = \\frac{1}{2} \\times 10 \\times \\sqrt{13} = 5\\sqrt{13}$.',
    explanationImageUrl: `${IMG}/q69-sol.png`,
  },
  {
    ...base(70, 'Three Dimensional Geometry', 'Angle Between Lines Using Direction Cosines', 'Moderate'),
    prompt:
      'Let the direction cosines of two lines satisfy the equations : $4l + m - n = 0$ and $2mn + 10nl + 3lm = 0$. Then the cosine of the acute angle between these lines is :',
    options: [
      '$\\dfrac{20}{3\\sqrt{38}}$',
      '$\\dfrac{10}{3\\sqrt{38}}$',
      '$\\dfrac{10}{7\\sqrt{38}}$',
      '$\\dfrac{10}{\\sqrt{38}}$',
    ],
    correctIndex: 1,
    explanation:
      'Substitute $n = 4l + m$ into $2mn + 10nl + 3lm = 0$: $2m(4l+m) + 10l(4l+m) + 3lm = 0 \\Rightarrow 40l^2 + 21lm + 2m^2 = 0 \\Rightarrow (8l + m)(5l + 2m) = 0$. Case 1: $m = -8l, n = -4l \\Rightarrow \\vec{d}_1 = (1, -8, -4)$ with $|\\vec{d}_1| = 9$. Case 2: $m = -\\frac{5}{2}l, n = \\frac{3}{2}l \\Rightarrow \\vec{d}_2 = (2, -5, 3)$ with $|\\vec{d}_2| = \\sqrt{38}$. Thus $\\cos\\theta = \\dfrac{|1(2) + (-8)(-5) + (-4)(3)|}{9\\sqrt{38}} = \\dfrac{30}{9\\sqrt{38}} = \\dfrac{10}{3\\sqrt{38}}$.',
  },
  {
    ...base(71, 'Permutations and Combinations', 'Word Formation with Repeated Letters', 'Moderate', 'numerical'),
    prompt:
      'The number of $4$-letter words, with or without meaning, which can be formed using the letters $\\text{PQRPQRSTUVP}$, is ____.',
    numericalAnswer: '1422',
    explanation:
      'Letter frequencies in $\\text{PQRPQRSTUVP}$: $\\mathrm{P}(3), \\mathrm{Q}(2), \\mathrm{R}(2), \\mathrm{S}(1), \\mathrm{T}(1), \\mathrm{U}(1), \\mathrm{V}(1)$ ($7$ distinct letters). Counting $4$-letter words by pattern: (i) 4 distinct: $\\binom{7}{4}\\cdot 4! = 840$; (ii) 2 alike + 2 distinct: $3 \\times \\binom{6}{2} \\times \\frac{4!}{2!} = 540$; (iii) 2 alike + 2 alike: $\\binom{3}{2} \\times \\frac{4!}{2!2!} = 18$; (iv) 3 alike + 1 distinct: $1 \\times 6 \\times \\frac{4!}{3!} = 24$. Total $= 840 + 540 + 18 + 24 = 1422$.',
  },
  {
    ...base(72, 'Matrices and Determinants', 'Determinant of Nested Adjoints', 'Moderate', 'numerical'),
    prompt:
      'Let $|A| = 6$, where $A$ is a $3 \\times 3$ matrix. If $|\\mathrm{adj}(3\\,\\mathrm{adj}(A^2\\cdot \\mathrm{adj}(2A)))| = 2^m \\cdot 3^n$, $m, n \\in \\mathbb{N}$, then $m + n$ is equal to ____.',
    numericalAnswer: '62',
    explanation:
      'For a $3\\times 3$ matrix, $|kM| = k^3|M|$ and $|\\mathrm{adj}(M)| = |M|^2$. We have $|2A| = 2^3 \\cdot 6 = 2^4 \\cdot 3$, so $|\\mathrm{adj}(2A)| = 2^8 \\cdot 3^2$. Next $|B| = |A^2\\cdot\\mathrm{adj}(2A)| = (2^2 \\cdot 3^2)(2^8 \\cdot 3^2) = 2^{10} \\cdot 3^4$. Then $|\\mathrm{adj}(B)| = |B|^2 = 2^{20} \\cdot 3^8$, $|3\\,\\mathrm{adj}(B)| = 3^3 \\cdot 2^{20} \\cdot 3^8 = 2^{20} \\cdot 3^{11}$, and $|\\mathrm{adj}(3\\,\\mathrm{adj}(B))| = (2^{20} \\cdot 3^{11})^2 = 2^{40} \\cdot 3^{22}$. Thus $m = 40, n = 22$, and $m + n = 62$.',
  },
  {
    ...base(73, 'Application of Integrals', 'Area Bounded by max{sin x, cos x}', 'Moderate', 'numerical'),
    prompt:
      'Let the area of the region bounded by the curve $y = \\max\\{\\sin x, \\cos x\\}$, lines $x = 0$, $x = \\dfrac{3\\pi}{2}$, and the $x$-axis be $A$. Then, $A + A^2$ is equal to ____.',
    numericalAnswer: '12',
    explanation:
      'On $[0, \\pi/4]$, $y = \\cos x \\ge 0$; on $[\\pi/4, \\pi]$, $y = \\sin x \\ge 0$; on $[\\pi, 5\\pi/4]$, $y = \\sin x \\le 0$; on $[5\\pi/4, 3\\pi/2]$, $y = \\cos x \\le 0$. Thus $A = \\int_0^{\\pi/4} \\cos x\\,dx + \\int_{\\pi/4}^{\\pi} \\sin x\\,dx + \\int_{\\pi}^{5\\pi/4} (-\\sin x)\\,dx + \\int_{5\\pi/4}^{3\\pi/2} (-\\cos x)\\,dx = \\frac{1}{\\sqrt{2}} + \\left(1 + \\frac{1}{\\sqrt{2}}\\right) + \\left(1 - \\frac{1}{\\sqrt{2}}\\right) + \\left(1 - \\frac{1}{\\sqrt{2}}\\right) = 3$. Hence $A + A^2 = 3 + 9 = 12$.',
    explanationImageUrl: `${IMG}/q73-sol.png`,
  },
  {
    ...base(74, 'Differential Equations', 'Integral Equation to Differential Equation', 'Moderate', 'numerical'),
    prompt:
      'Let $f$ be a twice differentiable non-negative function such that\n$$(f(x))^2 = 25 + \\int_0^x \\left((f(t))^2 + (f\'(t))^2\\right)dt.$$\nThen the mean of $f(\\log_e(1)), f(\\log_e(2)), \\dots, f(\\log_e(625))$ is equal to ____.',
    numericalAnswer: '1565',
    explanation:
      'Differentiating both sides gives $2f(x)f\'(x) = (f(x))^2 + (f\'(x))^2 \\Rightarrow (f(x) - f\'(x))^2 = 0 \\Rightarrow f\'(x) = f(x)$, so $f(x) = Ce^x$. At $x = 0$, $(f(0))^2 = 25$ and $f \\ge 0$ gives $f(0) = 5$, hence $f(x) = 5e^x$. Then $f(\\log_e k) = 5k$ for $k = 1, 2, \\dots, 625$. The mean is $\\dfrac{5(1 + 2 + \\dots + 625)}{625} = \\dfrac{5 \\times 626}{2} = 1565$.',
  },
  {
    ...base(75, 'Probability', 'Selection Without Replacement', 'Easy', 'numerical'),
    prompt:
      'From the first $100$ natural numbers, two numbers first $a$ and then $b$ are selected randomly without replacement. If the probability that $a - b \\geqslant 10$ is $\\dfrac{m}{n}$, $\\gcd(m, n) = 1$, then $m + n$ is equal to ____.',
    numericalAnswer: '311',
    explanation:
      'Total ordered pairs $(a, b)$ without replacement $= 100 \\times 99 = 9900$. For $a - b \\ge 10$, for each $b \\in \\{1, 2, \\dots, 90\\}$, $a$ can be any integer from $b + 10$ to $100$ ($91 - b$ choices). Favourable outcomes $= \\sum_{b=1}^{90}(91 - b) = \\frac{90 \\times 91}{2} = 4095$. Probability $= \\dfrac{4095}{9900} = \\dfrac{91}{220}$ (since $\\gcd(91, 220) = 1$). Hence $m + n = 91 + 220 = 311$.',
  },
];
