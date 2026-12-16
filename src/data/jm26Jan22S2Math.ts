import type { Question } from '../types/exam';
import { JEE_2026_22JAN_S2_TEST_ID } from './jm26Jan22S2Physics';

const IMG = '/assets/jee-main-2026-22jan-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-22j2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_22JAN_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (22 Jan Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_22JAN_S2_MATH: Question[] = [
  {
    ...base(51, 'Quadratic Equations', 'Difference of Roots', 'Easy'),
    prompt:
      'Let $\\alpha, \\beta$ be the roots of the quadratic equation $12x^2 - 20x + 3\\lambda = 0$, $\\lambda \\in \\mathbb{Z}$. If $\\dfrac{1}{2} \\le |\\beta - \\alpha| \\le \\dfrac{3}{2}$, then the sum of all possible values of $\\lambda$ is:',
    options: ['$1$', '$6$', '$3$', '$4$'],
    correctIndex: 2,
    explanation:
      'Here $|\\beta - \\alpha| = \\dfrac{\\sqrt{20^2 - 4(12)(3\\lambda)}}{12} = \\dfrac{\\sqrt{25 - 9\\lambda}}{3}$. Squaring the inequality $\\frac{1}{2} \\le \\frac{\\sqrt{25-9\\lambda}}{3} \\le \\frac{3}{2}$ gives $\\frac{9}{4} \\le 25 - 9\\lambda \\le \\frac{81}{4}$, so $\\frac{19}{36} \\le \\lambda \\le \\frac{91}{36}$. The integer values are $\\lambda \\in \\{1, 2\\}$, whose sum is $3$.',
  },
  {
    ...base(52, 'Complex Numbers', 'Solving Complex Equations', 'Moderate'),
    prompt:
      'Let $S = \\{z \\in \\mathbb{C} : 4z^2 + \\bar{z} = 0\\}$. Then $\\displaystyle\\sum_{z \\in S} |z|^2$ is equal to:',
    options: [
      '$\\dfrac{5}{64}$',
      '$\\dfrac{1}{16}$',
      '$\\dfrac{3}{16}$',
      '$\\dfrac{7}{64}$',
    ],
    correctIndex: 2,
    explanation:
      'Taking moduli gives $4|z|^2 = |\\bar{z}| = |z|$, so either $|z| = 0$ (one solution, $z = 0$) or $|z| = \\frac{1}{4}$. For $|z| = \\frac{1}{4}$, multiplying $4z^2 + \\bar{z} = 0$ by $z$ gives $4z^3 = -|z|^2 = -\\frac{1}{16} \\Rightarrow z^3 = -\\frac{1}{64}$, which has $3$ distinct complex roots each with $|z|^2 = \\frac{1}{16}$. Hence $\\sum_{z\\in S}|z|^2 = 0 + 3\\cdot\\frac{1}{16} = \\frac{3}{16}$.',
  },
  {
    ...base(53, 'Binomial Theorem', 'Binomial Coefficient Series', 'Moderate'),
    prompt:
      'Let $C_r$ denote the coefficient of $x^r$ in the binomial expansion of $(1 + x)^n$, $n \\in \\mathbb{N}$, $0 \\le r \\le n$. If $P_n = C_0 - C_1 + \\dfrac{2^2}{3}C_2 - \\dfrac{2^3}{4}C_3 + \\dots + \\dfrac{(-2)^n}{n+1}C_n$, then the value of $\\displaystyle\\sum_{n=1}^{25} \\dfrac{1}{P_{2n}}$ equals:',
    options: ['$650$', '$675$', '$525$', '$580$'],
    correctIndex: 1,
    explanation:
      'Integrating $(1 + x)^n$ from $0$ to $-2$ gives $\\int_0^{-2}(1+x)^n\\,dx = \\sum_{r=0}^{n} \\dfrac{(-2)^{r+1}}{r+1}C_r = -2 P_n$. On the other hand, the integral equals $\\dfrac{(-1)^{n+1} - 1}{n+1}$, so $P_n = \\dfrac{1 - (-1)^{n+1}}{2(n+1)}$. For even index $2n$, $P_{2n} = \\dfrac{1}{2n+1}$, whence $\\sum_{n=1}^{25}\\dfrac{1}{P_{2n}} = \\sum_{n=1}^{25}(2n+1) = 25(26) + 25 = 675$.',
  },
  {
    ...base(54, 'Straight Lines', 'Orthocentre and Family of Lines', 'Easy'),
    prompt:
      'Among the statements:\n\n**(S1):** If $A(5, -1)$ and $B(-2, 3)$ are two vertices of a triangle, whose orthocentre is $(0, 0)$, then its third vertex is $(-4, -7)$.\n\n**(S2):** If positive numbers $2a, b, c$ are three consecutive terms of an A.P., then the lines $ax + by + c = 0$ are concurrent at $(2, -2)$.\n\nChoose the correct option:',
    options: [
      'both are incorrect',
      'only (S2) is correct',
      'only (S1) is correct',
      'both are correct',
    ],
    correctIndex: 3,
    explanation:
      'For (S1), with orthocentre $O(0,0)$ and third vertex $C(h,k)$, $\\vec{OA}\\perp\\vec{BC} \\Rightarrow 5(h+2) - (k-3) = 0 \\Rightarrow 5h - k = -13$, and $\\vec{OC}\\perp\\vec{AB} \\Rightarrow -7h + 4k = 0$. Solving gives $(h,k) = (-4,-7)$, so (S1) is true. For (S2), $2b = 2a + c \\Rightarrow 2a - 2b + c = 0$, showing every line $ax + by + c = 0$ passes through $(2, -2)$, so (S2) is also true.',
    explanationImageUrl: `${IMG}/q54-sol.png`,
  },
  {
    ...base(55, 'Conic Sections', 'Parabola and Locus', 'Easy'),
    prompt:
      'Let the locus of the mid-point of the chord through the origin $O$ of the parabola $y^2 = 4x$ be the curve $S$. Let $P$ be any point on $S$. Then the locus of the point, which internally divides $OP$ in the ratio $3 : 1$, is:',
    options: [
      '$2x^2 = 3y$',
      '$3y^2 = 2x$',
      '$2y^2 = 3x$',
      '$3x^2 = 2y$',
    ],
    correctIndex: 2,
    explanation:
      'A point on $y^2 = 4x$ is $(t^2, 2t)$, so the midpoint of the chord from $O(0,0)$ is $P = \\left(\\frac{t^2}{2}, t\\right)$, giving $S: y^2 = 2x$. The point dividing $OP$ internally in ratio $3:1$ is $(h, k) = \\frac{3}{4}P = \\left(\\frac{3t^2}{8}, \\frac{3t}{4}\\right)$. Eliminating $t = \\frac{4k}{3}$ gives $h = \\frac{3}{8}\\cdot\\frac{16k^2}{9} = \\frac{2k^2}{3}$, i.e., $2y^2 = 3x$.',
    explanationImageUrl: `${IMG}/q55-sol.png`,
  },
  {
    ...base(56, 'Conic Sections', 'Focal Distances of an Ellipse', 'Moderate'),
    prompt:
      'Let $S$ and $S\'$ be the foci of the ellipse $\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$ and $P(\\alpha, \\beta)$ be a point on the ellipse in the first quadrant. If $(SP)^2 + (S\'P)^2 - SP\\cdot S\'P = 37$, then $\\alpha^2 + \\beta^2$ is equal to:',
    options: ['$15$', '$11$', '$17$', '$13$'],
    correctIndex: 3,
    explanation:
      'For $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$, $a = 5, b = 3, e = \\frac{4}{5}$, so the focal distances are $r_1 = 5 - \\frac{4}{5}\\alpha$ and $r_2 = 5 + \\frac{4}{5}\\alpha$ with $r_1 + r_2 = 10$. The given relation $(r_1 + r_2)^2 - 3r_1 r_2 = 37$ gives $r_1 r_2 = 21$, so $25 - \\frac{16}{25}\\alpha^2 = 21 \\Rightarrow \\alpha^2 = \\frac{25}{4}$. From the ellipse equation, $\\beta^2 = 9\\left(1 - \\frac{1}{4}\\right) = \\frac{27}{4}$, yielding $\\alpha^2 + \\beta^2 = \\frac{52}{4} = 13$.',
  },
  {
    ...base(57, 'Conic Sections', 'Hyperbola and Area of Focal Triangle', 'Moderate'),
    prompt:
      'Let $P(10, 2\\sqrt{15})$ be a point on the hyperbola $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$, whose foci are $S$ and $S\'$. If the length of its latus rectum is $8$, then the square of the area of $\\triangle PSS\'$ is equal to:',
    options: ['$900$', '$4200$', '$1462$', '$2700$'],
    correctIndex: 3,
    explanation:
      'From $\\dfrac{2b^2}{a} = 8$, we have $b^2 = 4a$. Substituting $P(10, 2\\sqrt{15})$ into the hyperbola gives $\\dfrac{100}{a^2} - \\dfrac{60}{4a} = 1 \\Rightarrow a^2 + 15a - 100 = 0 \\Rightarrow a = 5$ (since $a > 0$) and $b^2 = 20$. Then $c = \\sqrt{a^2 + b^2} = 3\\sqrt{5}$, so $\\text{Area}(\\triangle PSS\') = \\frac{1}{2}(2c)(2\\sqrt{15}) = 6\\sqrt{75} = 30\\sqrt{3}$, whose square is $2700$.',
  },
  {
    ...base(58, 'Limits, Continuity and Differentiability', 'Limits via Series Expansion', 'Moderate'),
    prompt:
      'If $\\displaystyle\\lim_{x \\to 0} \\dfrac{e^{(a-1)x} + 2\\cos bx + (c-2)e^{-x}}{x\\cos x - \\log_e(1+x)} = 2$, then $a^2 + b^2 + c^2$ is equal to:',
    options: ['$5$', '$9$', '$3$', '$7$'],
    correctIndex: 3,
    explanation:
      'Expanding up to $x^2$, the denominator is $x(1 - \\frac{x^2}{2}) - (x - \\frac{x^2}{2} + \\frac{x^3}{3}) = \\frac{x^2}{2} + O(x^3)$. The numerator is $(1 + 2 + c - 2) + [(a-1) - (c-2)]x + \\left[\\frac{(a-1)^2}{2} - b^2 + \\frac{c-2}{2}\\right]x^2 + O(x^3)$. For a finite limit of $2$, the constant and linear terms vanish: $c + 1 = 0 \\Rightarrow c = -1$ and $a - c + 1 = 0 \\Rightarrow a = -2$. Equating the $x^2$ ratio to $2$ gives $\\frac{9}{2} - b^2 - \\frac{3}{2} = 1 \\Rightarrow b^2 = 2$. Thus $a^2 + b^2 + c^2 = 4 + 2 + 1 = 7$.',
  },
  {
    ...base(59, 'Statistics', 'Mean Deviation about Median', 'Easy'),
    prompt:
      'If the mean deviation about the median of the numbers $k, 2k, 3k, \\dots, 1000k$ is $500$, then $k^2$ is equal to:',
    options: ['$9$', '$1$', '$4$', '$16$'],
    correctIndex: 2,
    explanation:
      'For the $1000$ numbers $ik$ ($i = 1, \\dots, 1000$), the median is $500.5k$. The absolute deviations from the median come in symmetric pairs $\\frac{1}{2}|k|, \\frac{3}{2}|k|, \\dots, \\frac{999}{2}|k|$, whose sum is $2\\cdot\\frac{|k|}{2}\\sum_{j=1}^{500}(2j-1) = |k|\\cdot 500^2$. Dividing by $1000$ gives $\\mathrm{MD} = 250|k| = 500 \\Rightarrow |k| = 2 \\Rightarrow k^2 = 4$.',
  },
  {
    ...base(60, 'Sets, Relations and Functions', 'Counting Elements in a Relation', 'Easy'),
    prompt:
      'The number of elements in the relation $R = \\{(x, y) : 4x^2 + y^2 < 52,\\; x, y \\in \\mathbb{Z}\\}$ is:',
    options: ['$77$', '$67$', '$86$', '$89$'],
    correctIndex: 0,
    explanation:
      'Since $4x^2 < 52 \\Rightarrow x^2 \\le 12$, the possible integer values of $x$ are $0, \\pm 1, \\pm 2, \\pm 3$. Counting valid integer $y$ for each: $x = 0$ ($y^2 < 52 \\Rightarrow |y| \\le 7$, $15$ values); $x = \\pm 1$ ($y^2 < 48 \\Rightarrow |y| \\le 6$, $2 \\times 13 = 26$); $x = \\pm 2$ ($y^2 < 36 \\Rightarrow |y| \\le 5$, $2 \\times 11 = 22$); $x = \\pm 3$ ($y^2 < 16 \\Rightarrow |y| \\le 3$, $2 \\times 7 = 14$). Total $= 15 + 26 + 22 + 14 = 77$.',
  },
  {
    ...base(61, 'Matrices and Determinants', 'Adjoint and System of Linear Equations', 'Moderate'),
    prompt:
      'If $X = \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix}$ is a solution of the system of equations $AX = B$, where $\\operatorname{adj} A = \\begin{bmatrix} 4 & 2 & 2 \\\\ -5 & 0 & 5 \\\\ 1 & -2 & 3 \\end{bmatrix}$ and $B = \\begin{bmatrix} 4 \\\\ 0 \\\\ 2 \\end{bmatrix}$, then $|x + y + z|$ is equal to:',
    options: ['$2$', '$\\dfrac{3}{2}$', '$1$', '$3$'],
    correctIndex: 0,
    explanation:
      'Computing $|\\operatorname{adj} A| = 4(10) - 2(-20) + 2(10) = 100$ gives $|A|^2 = 100 \\Rightarrow |A| = \\pm 10$. Next, $(\\operatorname{adj} A)B = \\begin{bmatrix} 20 \\\\ -10 \\\\ 10 \\end{bmatrix}$. Since $X = \\dfrac{1}{|A|}(\\operatorname{adj} A)B$, we obtain $x + y + z = \\dfrac{20 - 10 + 10}{\\pm 10} = \\pm 2$, so $|x + y + z| = 2$.',
  },
  {
    ...base(62, 'Probability', 'System of Equations and Die Probability', 'Moderate'),
    prompt:
      'Let $n$ be the number obtained on rolling a fair die. If the probability that the system\n\n$x - ny + z = 6$\n$x + (n-2)y + (n+1)z = 8$\n$(n-1)y + z = 1$\n\nhas a unique solution is $\\dfrac{k}{6}$, then the sum of $k$ and all possible values of $n$ is:',
    options: ['$20$', '$24$', '$21$', '$22$'],
    correctIndex: 3,
    explanation:
      'Subtracting row $1$ from row $2$ simplifies the coefficient determinant to $\\Delta = \\begin{vmatrix} 1 & -n & 1 \\\\ 0 & 2n-2 & n \\\\ 0 & n-1 & 1 \\end{vmatrix} = (n-1)(2 - n)$. A unique solution exists iff $\\Delta \\ne 0$, i.e., $n \\notin \\{1, 2\\}$. For a fair die, $n \\in \\{3, 4, 5, 6\\}$ ($4$ favorable outcomes), so $k = 4$. The required sum is $4 + (3 + 4 + 5 + 6) = 22$.',
  },
  {
    ...base(63, 'Sets, Relations and Functions', 'Functional Equations', 'Easy'),
    prompt:
      'Let $f$ and $g$ be functions satisfying $f(x + y) = f(x)f(y)$, $f(1) = 7$ and $g(x + y) = g(xy)$, $g(1) = 1$, for all $x, y \\in \\mathbb{N}$. If $\\displaystyle\\sum_{x=1}^{n} \\left(\\dfrac{f(x)}{g(x)}\\right) = 19607$, then $n$ is equal to:',
    options: ['$7$', '$6$', '$4$', '$5$'],
    correctIndex: 3,
    explanation:
      'From $f(x+y) = f(x)f(y)$ and $f(1) = 7$, induction gives $f(x) = 7^x$. Setting $y = 1$ in $g(x+y) = g(xy)$ gives $g(x+1) = g(x)$, so $g(x) = g(1) = 1$ for all $x \\in \\mathbb{N}$. Hence $\\sum_{x=1}^n 7^x = \\dfrac{7(7^n - 1)}{6} = 19607 \\Rightarrow 7^n = 16807 = 7^5 \\Rightarrow n = 5$.',
  },
  {
    ...base(64, 'Sets, Relations and Functions', 'Domain of Composite Functions', 'Moderate'),
    prompt:
      'Let the domain of the function $f(x) = \\log_3 \\log_5 \\bigl(7 - \\log_2(x^2 - 10x + 85)\\bigr) + \\sin^{-1}\\left(\\left|\\dfrac{3x - 7}{17 - x}\\right|\\right)$ be $(\\alpha, \\beta]$. Then $\\alpha + \\beta$ is equal to:',
    options: ['$9$', '$10$', '$12$', '$8$'],
    correctIndex: 0,
    explanation:
      'For the logarithmic term, $\\log_5(7 - \\log_2(x^2 - 10x + 85)) > 0 \\iff 7 - \\log_2(x^2 - 10x + 85) > 1 \\iff x^2 - 10x + 85 < 64 \\iff (x-3)(x-7) < 0 \\iff x \\in (3, 7)$ (note $x^2 - 10x + 85 = (x-5)^2 + 60 > 0$ always). For the $\\sin^{-1}$ term, $|3x - 7| \\le |17 - x|$ with $x \\ne 17$, giving $(2x + 10)(4x - 24) \\le 0 \\iff x \\in [-5, 6]$. Intersecting both domains yields $(3, 6]$, so $\\alpha + \\beta = 3 + 6 = 9$.',
  },
  {
    ...base(65, 'Limits, Continuity and Differentiability', 'Points of Discontinuity', 'Moderate'),
    prompt:
      'Let $[\\cdot]$ denote the greatest integer function, and let $f(x) = \\min\\{\\sqrt{2}\\,x, x^2\\}$. Let $S = \\{x \\in (-2, 2) : \\text{the function } g(x) = |x|[x^2] \\text{ is discontinuous at } x\\}$. Then $\\displaystyle\\sum_{x \\in S} f(x)$ equals:',
    options: [
      '$\\sqrt{6} - 2\\sqrt{2}$',
      '$1 - \\sqrt{2}$',
      '$2 - \\sqrt{2}$',
      '$2\\sqrt{6} - 3\\sqrt{2}$',
    ],
    correctIndex: 1,
    explanation:
      'On $(-2, 2)$, $[x^2]$ jumps whenever $x^2 \\in \\{1, 2, 3\\}$, while $g(x) = |x|[x^2] = 0$ identically on $(-1, 1)$ so $g$ is continuous at $x = 0$. Thus $S = \\{\\pm 1, \\pm\\sqrt{2}, \\pm\\sqrt{3}\\}$. Evaluating $f(x) = \\min\\{\\sqrt{2}x, x^2\\}$: $f(-1) = -\\sqrt{2}$, $f(1) = 1$, $f(-\\sqrt{2}) = -2$, $f(\\sqrt{2}) = 2$, $f(-\\sqrt{3}) = -\\sqrt{6}$, $f(\\sqrt{3}) = \\sqrt{6}$. Their sum is $1 - \\sqrt{2}$.',
  },
  {
    ...base(66, 'Sets, Relations and Functions', 'Greatest Integer Function Inequalities', 'Moderate'),
    prompt:
      'Let $f(x) = [x]^2 - [x + 3] - 3$, $x \\in \\mathbb{R}$, where $[\\cdot]$ is the greatest integer function. Then:',
    options: [
      '$\\displaystyle\\int_0^2 f(x)\\,dx = -6$',
      '$f(x) < 0$ only for $x \\in [-1, 3)$',
      '$f(x) > 0$ only for $x \\in [4, \\infty)$',
      '$f(x) = 0$ for finitely many values of $x$',
    ],
    correctIndex: 1,
    explanation:
      'Writing $n = [x] \\in \\mathbb{Z}$ gives $[x + 3] = n + 3$, so $f(x) = n^2 - (n + 3) - 3 = (n - 3)(n + 2)$. Thus $f(x) < 0 \\iff -2 < n < 3 \\iff n \\in \\{-1, 0, 1, 2\\}$, which holds precisely for $x \\in [-1, 3)$. (Note also that $f(x) > 0$ for $x < -2$ too, $f(x) = 0$ on $[-2,-1)\\cup[3,4)$, and $\\int_0^2 f(x)\\,dx = -12$.)',
  },
  {
    ...base(67, 'Application of Integrals', 'Area Bounded by Ellipse and Parabola', 'Moderate'),
    prompt:
      'The area of the region $A = \\{(x, y) : 4x^2 + y^2 \\le 8 \\text{ and } y^2 \\le 4x\\}$ is:',
    options: [
      '$\\pi + 4$',
      '$\\pi + \\dfrac{2}{3}$',
      '$\\dfrac{\\pi}{2} + 2$',
      '$\\dfrac{\\pi}{2} + \\dfrac{1}{3}$',
    ],
    correctIndex: 1,
    explanation:
      'The parabola $y^2 = 4x$ and ellipse $4x^2 + y^2 = 8$ intersect where $4x^2 + 4x - 8 = 0 \\Rightarrow x = 1$ (since $x \\ge 0$) and $y = \\pm 2$. By symmetry about the $x$-axis, the area is $2\\int_0^1 2\\sqrt{x}\\,dx + 2\\int_1^{\\sqrt{2}} 2\\sqrt{2 - x^2}\\,dx = \\dfrac{8}{3} + 4\\left[\\dfrac{x}{2}\\sqrt{2-x^2} + \\sin^{-1}\\dfrac{x}{\\sqrt{2}}\\right]_1^{\\sqrt{2}} = \\dfrac{8}{3} + 4\\left(\\dfrac{\\pi}{2} - \\dfrac{1}{2} - \\dfrac{\\pi}{4}\\right) = \\pi + \\dfrac{2}{3}$.',
    explanationImageUrl: `${IMG}/q67-sol.png`,
  },
  {
    ...base(68, 'Differential Equations', 'Variable Separable Differential Equations', 'Moderate'),
    prompt:
      'If $y = y(x)$ satisfies the differential equation $16\\sqrt{x}\\sqrt{9 + \\sqrt{x}}(4 + \\sqrt{9 + \\sqrt{x}})\\cos y\\,dy = (1 + 2\\sin y)\\,dx$, $x > 0$ and $y(256) = \\dfrac{\\pi}{2}$, $y(49) = \\alpha$, then $2\\sin\\alpha$ is equal to:',
    options: [
      '$2(\\sqrt{2} - 1)$',
      '$3(\\sqrt{2} - 1)$',
      '$2\\sqrt{2} - 1$',
      '$\\sqrt{2} - 1$',
    ],
    correctIndex: 2,
    explanation:
      'Separating variables and letting $t = 4 + \\sqrt{9 + \\sqrt{x}}$ (so $dt = \\dfrac{dx}{4\\sqrt{x}\\sqrt{9 + \\sqrt{x}}}$) gives $\\int\\dfrac{\\cos y}{1 + 2\\sin y}\\,dy = \\int\\dfrac{dt}{4t}$, hence $\\frac{1}{2}\\ln|1 + 2\\sin y| = \\frac{1}{4}\\ln t + C$. At $(256, \\pi/2)$, $t = 4 + \\sqrt{25} = 9$, giving $\\frac{1}{2}\\ln 3 = \\frac{1}{4}\\ln 9 + C \\Rightarrow C = 0$. At $x = 49$, $t = 4 + \\sqrt{16} = 8$, so $1 + 2\\sin\\alpha = \\sqrt{8} = 2\\sqrt{2} \\Rightarrow 2\\sin\\alpha = 2\\sqrt{2} - 1$.',
  },
  {
    ...base(69, 'Vector Algebra', 'Cross Product and Cauchy-Schwarz Inequality', 'Moderate'),
    prompt:
      'Let $\\vec{a} = 2\\hat{i} - \\hat{j} + \\hat{k}$ and $\\vec{b} = \\lambda\\hat{j} + 2\\hat{k}$, $\\lambda \\in \\mathbb{Z}$ be two vectors. Let $\\vec{c} = \\vec{a} \\times \\vec{b}$ and $\\vec{d}$ be a vector of magnitude $2$ in $yz$-plane. If $|\\vec{c}| = \\sqrt{53}$, then the maximum possible value of $(\\vec{c}\\cdot\\vec{d})^2$ is equal to:',
    options: ['$26$', '$52$', '$208$', '$104$'],
    correctIndex: 2,
    explanation:
      'We have $\\vec{c} = \\vec{a}\\times\\vec{b} = (-2 - \\lambda)\\hat{i} - 4\\hat{j} + 2\\lambda\\hat{k}$. Setting $|\\vec{c}|^2 = 53$ yields $5\\lambda^2 + 4\\lambda - 33 = 0 \\Rightarrow (5\\lambda - 11)(\\lambda + 3) = 0$. Since $\\lambda \\in \\mathbb{Z}$, $\\lambda = -3$ and $\\vec{c} = \\hat{i} - 4\\hat{j} - 6\\hat{k}$. For $\\vec{d} = y\\hat{j} + z\\hat{k}$ with $y^2 + z^2 = 4$, Cauchy–Schwarz gives $(\\vec{c}\\cdot\\vec{d})^2 = (-4y - 6z)^2 \\le ((-4)^2 + (-6)^2)(y^2 + z^2) = 52 \\times 4 = 208$.',
  },
  {
    ...base(70, 'Three Dimensional Geometry', 'Intersection of Lines and Distance along a Line', 'Moderate'),
    prompt:
      'Let $L$ be the line $\\dfrac{x+1}{2} = \\dfrac{y+1}{3} = \\dfrac{z+3}{6}$ and $S$ be the set of all points $(a, b, c)$ on $L$, whose distance from the line $\\dfrac{x+1}{2} = \\dfrac{y+1}{3} = \\dfrac{z-9}{0}$ along the line $L$ is $7$. Then $\\displaystyle\\sum_{(a,b,c) \\in S} (a + b + c)$ is equal to:',
    options: ['$6$', '$34$', '$40$', '$28$'],
    correctIndex: 1,
    explanation:
      'Parametrizing $L$ as $(2t - 1, 3t - 1, 6t - 3)$, it intersects the second line (where $z = 9$) at $6t - 3 = 9 \\Rightarrow t = 2$, giving $M(3, 5, 9)$. Since the direction vector $(2, 3, 6)$ has length $\\sqrt{4 + 9 + 36} = 7$, moving distance $7$ along $L$ from $M$ changes $t$ by $\\pm 1$, yielding $t = 1 \\to (1, 2, 3)$ and $t = 3 \\to (5, 8, 15)$. The sum of all coordinates is $(1+2+3) + (5+8+15) = 34$.',
  },
  {
    ...base(71, 'Sequences and Series', 'A.P. and G.P. Relations', 'Moderate', 'numerical'),
    prompt:
      'Suppose $a, b, c$ are in A.P. and $a^2, 2b^2, c^2$ are in G.P. If $a < b < c$ and $a + b + c = 1$, then $9(a^2 + b^2 + c^2)$ is equal to ______.',
    numericalAnswer: '9',
    explanation:
      'Since $a, b, c$ are in A.P. with sum $1$, $3b = 1 \\Rightarrow b = \\frac{1}{3}$ and $a + c = \\frac{2}{3}$. From the G.P. condition, $(2b^2)^2 = a^2 c^2 \\Rightarrow ac = \\pm 2b^2 = \\pm\\frac{2}{9}$. For $a < b < c$ to be distinct real numbers, $(a+c)^2 - 4ac > 0 \\Rightarrow ac < \\frac{1}{9}$, forcing $ac = -\\frac{2}{9}$. Thus $a^2 + c^2 = (a+c)^2 - 2ac = \\frac{4}{9} + \\frac{4}{9} = \\frac{8}{9}$, giving $9(a^2 + b^2 + c^2) = 9\\left(\\frac{8}{9} + \\frac{1}{9}\\right) = 9$.',
  },
  {
    ...base(72, 'Trigonometric Functions', 'Compound Angle Identities', 'Moderate', 'numerical'),
    prompt:
      'Let $\\cos(\\alpha + \\beta) = -\\dfrac{1}{10}$ and $\\sin(\\alpha - \\beta) = \\dfrac{3}{8}$, where $0 < \\alpha < \\dfrac{\\pi}{3}$ and $0 < \\beta < \\dfrac{\\pi}{4}$. If $\\tan 2\\alpha = \\dfrac{3(1 - r\\sqrt{5})}{\\sqrt{11}(s + \\sqrt{5})}$, $r, s \\in \\mathbb{N}$, then $r + s$ is equal to ______.',
    numericalAnswer: '20',
    explanation:
      'Since $\\alpha + \\beta \\in \\left(\\frac{\\pi}{2}, \\frac{7\\pi}{12}\\right)$, $\\tan(\\alpha + \\beta) = -\\sqrt{99} = -3\\sqrt{11}$; since $\\alpha - \\beta \\in \\left(0, \\frac{\\pi}{3}\\right)$, $\\tan(\\alpha - \\beta) = \\dfrac{3}{\\sqrt{55}}$. Expanding $\\tan 2\\alpha = \\tan\\bigl((\\alpha+\\beta)+(\\alpha-\\beta)\\bigr) = \\dfrac{-3\\sqrt{11} + \\frac{3}{\\sqrt{55}}}{1 + \\frac{9\\sqrt{11}}{\\sqrt{55}}} = \\dfrac{3(1 - 11\\sqrt{5})}{\\sqrt{11}(9 + \\sqrt{5})}$ gives $r = 11$ and $s = 9$, so $r + s = 20$.',
  },
  {
    ...base(73, 'Permutations and Combinations', 'Subset Counting', 'Easy', 'numerical'),
    prompt:
      'Let $S$ be the set of the first $11$ natural numbers. Then the number of elements in $A = \\{B \\subseteq S : n(B) \\ge 2 \\text{ and the product of all elements of } B \\text{ is even}\\}$ is ______.',
    numericalAnswer: '1979',
    explanation:
      'Total subsets of $S = \\{1, 2, \\dots, 11\\}$ with at least $2$ elements is $2^{11} - \\binom{11}{0} - \\binom{11}{1} = 2048 - 12 = 2036$. The product of elements is odd iff $B$ consists solely of elements from the $6$ odd numbers $\\{1, 3, 5, 7, 9, 11\\}$; the number of such subsets with $n(B) \\ge 2$ is $2^6 - 1 - 6 = 57$. Hence $|A| = 2036 - 57 = 1979$.',
  },
  {
    ...base(74, 'Definite Integration', 'Greatest Integer and Trigonometric Integrals', 'Challenging', 'numerical'),
    prompt:
      'Let $[\\cdot]$ be the greatest integer function. If $\\alpha = \\displaystyle\\int_0^{64} \\left(x^{1/3} - [x^{1/3}]\\right)\\,dx$, then $\\dfrac{1}{\\pi}\\displaystyle\\int_0^{\\alpha\\pi} \\left(\\dfrac{\\sin^2\\theta}{\\sin^6\\theta + \\cos^6\\theta}\\right)\\,d\\theta$ is equal to ______.',
    numericalAnswer: '36',
    explanation:
      'First, $\\int_0^{64} x^{1/3}\\,dx = \\frac{3}{4}\\cdot 64^{4/3} = 192$, while $\\int_0^{64} [x^{1/3}]\\,dx = 0(1-0) + 1(8-1) + 2(27-8) + 3(64-27) = 7 + 38 + 111 = 156$, so $\\alpha = 192 - 156 = 36$. By periodicity and symmetry, the required integral is $\\dfrac{72}{\\pi}\\,J$ where $J = \\int_0^{\\pi/2}\\dfrac{\\sin^2\\theta}{\\sin^6\\theta + \\cos^6\\theta}\\,d\\theta$. Adding $J$ with its $\\theta \\mapsto \\frac{\\pi}{2}-\\theta$ form gives $2J = \\int_0^{\\pi/2}\\dfrac{d\\theta}{\\sin^6\\theta + \\cos^6\\theta} = \\int_0^\\infty \\dfrac{1+t^2}{t^4 - t^2 + 1}\\,dt = \\pi$ (via $t = \\tan\\theta$), so $J = \\frac{\\pi}{2}$ and the answer is $\\dfrac{72}{\\pi}\\cdot\\dfrac{\\pi}{2} = 36$.',
  },
  {
    ...base(75, 'Vector Algebra', 'Angles Between Vectors', 'Moderate', 'numerical'),
    prompt:
      'Let a vector $\\vec{a} = \\sqrt{2}\\hat{i} - \\hat{j} + \\lambda\\hat{k}$, $\\lambda > 0$, make an obtuse angle with the vector $\\vec{b} = -\\lambda^2\\hat{i} + 4\\sqrt{2}\\hat{j} + 4\\sqrt{2}\\hat{k}$ and an angle $\\theta$, $\\dfrac{\\pi}{6} < \\theta < \\dfrac{\\pi}{2}$, with the positive $z$-axis. If the set of all possible values of $\\lambda$ is $(\\alpha, \\beta) - \\{\\gamma\\}$, then $\\alpha + \\beta + \\gamma$ is equal to ______.',
    numericalAnswer: '5',
    explanation:
      'The obtuse-angle condition $\\vec{a}\\cdot\\vec{b} < 0$ gives $-\\sqrt{2}\\lambda^2 - 4\\sqrt{2} + 4\\sqrt{2}\\lambda < 0 \\iff (\\lambda - 2)^2 > 0 \\iff \\lambda \\ne 2$. The $z$-axis angle condition $0 < \\cos\\theta < \\dfrac{\\sqrt{3}}{2}$ gives $0 < \\dfrac{\\lambda}{\\sqrt{\\lambda^2 + 3}} < \\dfrac{\\sqrt{3}}{2} \\iff 0 < \\lambda < 3$. Combining both yields $\\lambda \\in (0, 3) - \\{2\\}$, so $\\alpha + \\beta + \\gamma = 0 + 3 + 2 = 5$.',
  },
];
