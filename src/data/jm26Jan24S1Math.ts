import type { Question } from '../types/exam';
import { JEE_2026_24JAN_S1_TEST_ID } from './jm26Jan24S1Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-24j1-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_24JAN_S1_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (24 Jan Shift 1)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_24JAN_S1_MATH: Question[] = [
  {
    ...base(51, 'Quadratic Equations', 'Equations Involving Absolute Values', 'Easy'),
    prompt:
      'Find the number of real solutions of $x|x + 3| + |x - 1| - 2 = 0$.',
    options: ['$2$', '$4$', '$3$', '$5$'],
    correctIndex: 2,
    explanation:
      'Splitting at $x = -3$ and $x = 1$: (i) $x < -3$: $-x^2 - 4x - 1 = 0 \\Rightarrow x = -2 \\pm \\sqrt{3}$; only $-2 - \\sqrt{3} \\approx -3.73 < -3$ works ($1$ root). (ii) $-3 \\le x < 1$: $x^2 + 2x - 1 = 0 \\Rightarrow x = -1 \\pm \\sqrt{2}$; both $-2.41$ and $0.41$ lie in $[-3, 1)$ ($2$ roots). (iii) $x \\ge 1$: $x^2 + 4x - 3 = 0 \\Rightarrow x = -2 \\pm \\sqrt{7}$; neither root is $\\ge 1$ ($0$ roots). Total $= 3$ real solutions.',
  },
  {
    ...base(52, 'Sequences and Series', 'Geometric Progression Product and Sum', 'Moderate'),
    prompt:
      'For the sequence $729, 81, 9, 1, \\dots$, let $P_n$ be the product of its first $n$ terms. If $2\\displaystyle\\sum_{n=1}^{40} (P_n)^{1/n} = \\dfrac{3^\\alpha - 1}{3^\\beta}$ with $\\gcd(\\alpha, \\beta) = 1$, find $\\alpha + \\beta$.',
    options: ['$74$', '$76$', '$73$', '$75$'],
    correctIndex: 2,
    explanation:
      'General term $a_k = 3^{8 - 2k}$. Product $P_n = 3^{\\sum_{k=1}^n (8 - 2k)} = 3^{n(7 - n)}$, so $(P_n)^{1/n} = 3^{7 - n}$. Then $2\\sum_{n=1}^{40} 3^{7 - n} = 2\\cdot 3^6 \\cdot \\dfrac{1 - 3^{-40}}{1 - 1/3} = 3^7(1 - 3^{-40}) = \\dfrac{3^{40} - 1}{3^{33}}$. Since $\\gcd(40, 33) = 1$, $\\alpha + \\beta = 40 + 33 = 73$.',
  },
  {
    ...base(53, 'Sequences and Series', 'Arithmetic Progression Sum', 'Easy'),
    prompt:
      'In an A.P. $a_1, a_2, \\dots, a_n$ ($a_1 > 0$), $a_2 - a_1 = -\\dfrac{3}{4}$, $a_n = \\dfrac{1}{4}a_1$, and $\\displaystyle\\sum_{i=1}^{n} a_i = \\dfrac{525}{2}$. Find $\\displaystyle\\sum_{i=1}^{17} a_i$.',
    options: ['$136$', '$476$', '$238$', '$952$'],
    correctIndex: 2,
    explanation:
      'With $d = -\\frac{3}{4}$, $a_n = a_1 - \\frac{3}{4}(n - 1) = \\frac{1}{4}a_1 \\Rightarrow a_1 = n - 1$. Also $S_n = \\frac{n}{2}(a_1 + \\frac{1}{4}a_1) = \\frac{5}{8}n a_1 = \\frac{525}{2} \\Rightarrow n(n - 1) = 420 \\Rightarrow n = 21$ and $a_1 = 20$. Then $\\sum_{i=1}^{17} a_i = \\frac{17}{2}\\left(40 + 16\\left(-\\frac{3}{4}\\right)\\right) = \\frac{17}{2}(28) = 238$.',
  },
  {
    ...base(54, 'Binomial Theorem', 'Factorial Denominator Series', 'Easy'),
    prompt:
      'Let $S = \\dfrac{1}{25!} + \\dfrac{1}{3!\\,23!} + \\dfrac{1}{5!\\,21!} + \\dots$ up to $13$ terms. If $13S = \\dfrac{2^k}{n!}$ ($k, n \\in \\mathbb{N}$), find $n + k$.',
    options: ['$50$', '$49$', '$52$', '$51$'],
    correctIndex: 1,
    explanation:
      'Rewrite $S = \\dfrac{1}{26!}\\left[\\binom{26}{1} + \\binom{26}{3} + \\dots + \\binom{26}{25}\\right] = \\dfrac{2^{25}}{26!}$. Therefore $13S = \\dfrac{13 \\cdot 2^{25}}{26 \\cdot 25!} = \\dfrac{2^{24}}{25!}$. Thus $k = 24, n = 25$, giving $n + k = 49$.',
  },
  {
    ...base(55, 'Trigonometric Functions', 'Trigonometric Product and Sum Identities', 'Moderate'),
    prompt:
      'Evaluate $\\dfrac{\\sqrt{3}\\,\\mathrm{cosec}\\,20^\\circ - \\sec 20^\\circ}{\\cos 20^\\circ \\cos 40^\\circ \\cos 60^\\circ \\cos 80^\\circ}$.',
    options: ['$16$', '$32$', '$64$', '$12$'],
    correctIndex: 2,
    explanation:
      'Numerator: $\\dfrac{\\sqrt{3}\\cos 20^\\circ - \\sin 20^\\circ}{\\sin 20^\\circ \\cos 20^\\circ} = \\dfrac{4\\sin(60^\\circ - 20^\\circ)}{\\sin 40^\\circ} = 4$. Denominator: $\\cos 60^\\circ (\\cos 20^\\circ \\cos 40^\\circ \\cos 80^\\circ) = \\frac{1}{2}\\cdot\\frac{\\cos 60^\\circ}{4} = \\frac{1}{16}$. Hence the ratio is $\\dfrac{4}{1/16} = 64$.',
  },
  {
    ...base(56, 'Trigonometric Functions', 'Half-Angle Identities in Third Quadrant', 'Easy'),
    prompt:
      'If $\\cot x = \\dfrac{5}{12}$ for $x \\in \\left(\\pi, \\dfrac{3\\pi}{2}\\right)$, find $\\sin 7x\\left(\\cos\\dfrac{13x}{2} + \\sin\\dfrac{13x}{2}\\right) + \\cos 7x\\left(\\cos\\dfrac{13x}{2} - \\sin\\dfrac{13x}{2}\\right)$.',
    options: [
      '$\\dfrac{4}{\\sqrt{26}}$',
      '$\\dfrac{6}{\\sqrt{26}}$',
      '$\\dfrac{5}{\\sqrt{13}}$',
      '$\\dfrac{1}{\\sqrt{13}}$',
    ],
    correctIndex: 3,
    explanation:
      'Grouping gives $\\left(\\sin 7x\\cos\\frac{13x}{2} - \\cos 7x\\sin\\frac{13x}{2}\\right) + \\left(\\cos 7x\\cos\\frac{13x}{2} + \\sin 7x\\sin\\frac{13x}{2}\\right) = \\sin\\dfrac{x}{2} + \\cos\\dfrac{x}{2}$. Since $x \\in (\\pi, \\frac{3\\pi}{2})$ and $\\cot x = \\frac{5}{12}$, $\\cos x = -\\frac{5}{13}$ and $\\frac{x}{2} \\in (\\frac{\\pi}{2}, \\frac{3\\pi}{4})$. Thus $\\sin\\frac{x}{2} = \\sqrt{\\frac{1 - \\cos x}{2}} = \\frac{3}{\\sqrt{13}}$ and $\\cos\\frac{x}{2} = -\\sqrt{\\frac{1 + \\cos x}{2}} = -\\frac{2}{\\sqrt{13}}$. Their sum is $\\dfrac{1}{\\sqrt{13}}$.',
  },
  {
    ...base(57, 'Straight Lines', 'Internal Angle Bisector of a Triangle', 'Moderate'),
    prompt:
      'Given vertices $A(1, 0)$, $B(2, -1)$, and $C\\left(\\dfrac{7}{3}, \\dfrac{4}{3}\\right)$, if the internal angle bisector of $\\angle ABC$ has equation $\\alpha x + \\beta y = 5$, find $\\alpha^2 + \\beta^2$.',
    options: ['$13$', '$10$', '$5$', '$8$'],
    correctIndex: 1,
    explanation:
      '$\\overrightarrow{BA} = (-1, 1)$ has unit vector $\\hat{u}_1 = \\left(-\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$. $\\overrightarrow{BC} = \\left(\\frac{1}{3}, \\frac{7}{3}\\right)$ has magnitude $\\frac{5\\sqrt{2}}{3}$ and unit vector $\\hat{u}_2 = \\left(\\frac{1}{5\\sqrt{2}}, \\frac{7}{5\\sqrt{2}}\\right)$. The bisector direction $\\hat{u}_1 + \\hat{u}_2 = \\frac{1}{5\\sqrt{2}}(-4, 12) \\parallel (-1, 3)$, so its normal is $(3, 1)$. Passing through $B(2, -1)$: $3(x - 2) + 1(y + 1) = 0 \\Rightarrow 3x + y = 5$. Thus $\\alpha = 3, \\beta = 1$, and $\\alpha^2 + \\beta^2 = 10$.',
  },
  {
    ...base(58, 'Circles', 'Locus of Centroid of Right Triangle', 'Easy'),
    prompt:
      'A circle of radius $4$ passes through the origin $O$ and points $A(-\\sqrt{3a}, 0)$ and $B(0, -\\sqrt{2b})$ where $a, b$ are real parameters ($ab \\ne 0$). The locus of the centroid of $\\triangle OAB$ is a circle of radius :',
    options: ['$\\dfrac{7}{3}$', '$\\dfrac{8}{3}$', '$\\dfrac{11}{3}$', '$\\dfrac{5}{3}$'],
    correctIndex: 1,
    explanation:
      'Since $\\angle AOB = 90^\\circ$, segment $AB$ is a diameter of the circle of radius $4$, so $AB = 8$. Hence $AB^2 = 3a + 2b = 64$. The centroid of $\\triangle OAB$ is $G(x, y) = \\left(-\\dfrac{\\sqrt{3a}}{3}, -\\dfrac{\\sqrt{2b}}{3}\\right)$, which satisfies $9x^2 + 9y^2 = 3a + 2b = 64 \\Rightarrow x^2 + y^2 = \\left(\\dfrac{8}{3}\\right)^2$. Radius $= \\dfrac{8}{3}$.',
  },
  {
    ...base(59, 'Complex Numbers', 'Intersection of Line and Circle in Complex Plane', 'Moderate'),
    prompt:
      'Let $S = \\left\\{z \\in \\mathbb{C} : \\left|\\dfrac{z - 6i}{z - 2i}\\right| = 1 \\text{ and } \\left|\\dfrac{z - 8 + 2i}{z + 2i}\\right| = \\dfrac{3}{5}\\right\\}$. Find $\\displaystyle\\sum_{z \\in S} |z|^2$.',
    options: ['$385$', '$398$', '$413$', '$423$'],
    correctIndex: 0,
    explanation:
      'Let $z = x + iy$. From $|z - 6i| = |z - 2i|$, $y = 4$. Substituting $z = x + 4i$ into $25|z - 8 + 2i|^2 = 9|z + 2i|^2$: $25[(x - 8)^2 + 36] = 9[x^2 + 36] \\Rightarrow 25x^2 - 400x + 2500 = 9x^2 + 324 \\Rightarrow 16x^2 - 400x + 2176 = 0 \\Rightarrow x^2 - 25x + 136 = 0 \\Rightarrow (x - 8)(x - 17) = 0$. Thus $z \\in \\{8 + 4i, 17 + 4i\}$, and $\\sum |z|^2 = (64 + 16) + (289 + 16) = 80 + 305 = 385$.',
  },
  {
    ...base(60, 'Conic Sections', 'Two Ellipses with Equal Eccentricity', 'Easy'),
    prompt:
      'Ellipses $E_1: \\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ ($a > b$) and $E_2: \\dfrac{x^2}{A^2} + \\dfrac{y^2}{B^2} = 1$ ($A < B$) both have eccentricity $\\dfrac{4}{5}$, with latus recta $l_1, l_2$ satisfying $2l_1^2 = 9l_2$. If the distance between the foci of $E_1$ is $8$, find the distance between the foci of $E_2$.',
    options: ['$\\dfrac{32}{5}$', '$\\dfrac{8}{5}$', '$\\dfrac{16}{5}$', '$\\dfrac{96}{5}$'],
    correctIndex: 0,
    explanation:
      'For $E_1$: $2ae = 8 \\Rightarrow a = 5$ and $b^2 = a^2(1 - e^2) = 9$, so $l_1 = \\frac{2b^2}{a} = \\frac{18}{5}$. For $E_2$ ($B > A$): $A^2 = B^2(1 - e^2) = \\frac{9}{25}B^2$, so $l_2 = \\frac{2A^2}{B} = \\frac{18}{25}B$. From $2\\left(\\frac{18}{5}\\right)^2 = 9\\left(\\frac{18}{25}B\\right)$, we get $B = 4$. Distance between foci of $E_2 = 2Be = 2(4)\\left(\\frac{4}{5}\\right) = \\dfrac{32}{5}$.',
  },
  {
    ...base(61, 'Statistics', 'Effect of Replacing One Observation on Mean and Variance', 'Easy'),
    prompt:
      'Ten observations have mean $10$ and variance $2$. When observation $\\alpha$ is replaced by $\\beta$, the mean becomes $10.1$ and the variance becomes $1.99$. Find $\\alpha + \\beta$.',
    options: ['$15$', '$5$', '$10$', '$20$'],
    correctIndex: 3,
    explanation:
      'Initially $\\sum x_i = 100$ and $\\sum x_i^2 = 10(2 + 100) = 1020$. After replacement: $\\sum x_i\' = 101 \\Rightarrow \\beta - \\alpha = 1$, and $\\sum x_i\'^2 = 10(1.99 + 10.1^2) = 1040 \\Rightarrow \\beta^2 - \\alpha^2 = 20$. Dividing gives $\\alpha + \\beta = \\dfrac{\\beta^2 - \\alpha^2}{\\beta - \\alpha} = 20$.',
  },
  {
    ...base(62, 'Sets, Relations and Functions', 'Counting Pairs in a Relation', 'Moderate'),
    prompt:
      'On the set $\\{1, 2, 3, 4\\} \\times \\{1, 2, 3, 4\\}$, define $R = \\{((a, b), (c, d)) : 2a + 3b = 3c + 4d\\}$. Find the number of elements in $R$.',
    options: ['$18$', '$6$', '$15$', '$12$'],
    correctIndex: 3,
    explanation:
      'Count $(a, b)$ and $(c, d)$ in $\\{1,2,3,4\\}^2$ giving each common sum $k = 2a + 3b = 3c + 4d$: $k=7$: $(2,1)\\leftrightarrow(1,1)$ [$1$]; $k=10$: $(2,2)\\leftrightarrow(2,1)$ [$1$]; $k=11$: $(1,3),(4,1)\\leftrightarrow(1,2)$ [$2$]; $k=13$: $(2,3)\\leftrightarrow(3,1)$ [$1$]; $k=14$: $(1,4),(4,2)\\leftrightarrow(2,2)$ [$2$]; $k=15$: $(3,3)\\leftrightarrow(1,3)$ [$1$]; $k=16$: $(2,4)\\leftrightarrow(4,1)$ [$1$]; $k=17$: $(4,3)\\leftrightarrow(3,2)$ [$1$]; $k=18$: $(3,4)\\leftrightarrow(2,3)$ [$1$]; $k=20$: $(4,4)\\leftrightarrow(4,2)$ [$1$]. Total $= 12$.',
  },
  {
    ...base(63, 'Sets, Relations and Functions', 'Domain of Logarithmic Function with Variable Base', 'Moderate'),
    prompt:
      'If the domain of $f(x) = \\log_{(10x^2 - 17x + 7)}(18x^2 - 11x + 1)$ is $(-\\infty, a) \\cup (b, c) \\cup (d, \\infty) - \\{e\\}$, find $90(a + b + c + d + e)$.',
    options: ['$170$', '$307$', '$316$', '$177$'],
    correctIndex: 2,
    explanation:
      'Base $> 0$: $(10x - 7)(x - 1) > 0 \\Rightarrow x < \\frac{7}{10}$ or $x > 1$. Argument $> 0$: $(2x - 1)(9x - 1) > 0 \\Rightarrow x < \\frac{1}{9}$ or $x > \\frac{1}{2}$. Intersecting gives $(-\\infty, \\frac{1}{9}) \\cup (\\frac{1}{2}, \\frac{7}{10}) \\cup (1, \\infty)$. Base $\\ne 1$: $10x^2 - 17x + 6 = (2x - 1)(5x - 6) \\ne 0 \\Rightarrow x \\ne \\frac{1}{2}, \\frac{6}{5}$, removing $e = \\frac{6}{5}$. Thus $90\\left(\\frac{1}{9} + \\frac{1}{2} + \\frac{7}{10} + 1 + \\frac{6}{5}\\right) = 10 + 45 + 63 + 90 + 108 = 316$.',
  },
  {
    ...base(64, 'Continuity and Differentiability', 'Differentiability of Piecewise Polynomial', 'Easy'),
    prompt:
      'Let $\\alpha, \\beta \\in \\mathbb{R}$ such that $f(x) = \\begin{cases} 2\\alpha(x^2 - 2) + 2\\beta x & ,\\; x < 1 \\\\ (\\alpha + 3)x + (\\alpha - \\beta) & ,\\; x \\ge 1 \\end{cases}$ is differentiable for all $x \\in \\mathbb{R}$. Find $34(\\alpha + \\beta)$.',
    options: ['$36$', '$24$', '$84$', '$48$'],
    correctIndex: 3,
    explanation:
      'Continuity at $x = 1$: $-2\\alpha + 2\\beta = 2\\alpha - \\beta + 3 \\Rightarrow 4\\alpha - 3\\beta + 3 = 0$. Differentiability at $x = 1$: $4\\alpha + 2\\beta = \\alpha + 3 \\Rightarrow 3\\alpha + 2\\beta = 3$. Solving yields $\\alpha = \\frac{3}{17}$ and $\\beta = \\frac{21}{17}$. Hence $34(\\alpha + \\beta) = 34 \\times \\dfrac{24}{17} = 48$.',
  },
  {
    ...base(65, 'Limits, Continuity and Differentiability', 'Indeterminate Form Limit at Zero', 'Moderate'),
    prompt:
      'If $f(x) = \\dfrac{e^x(e^{\\tan x - x} - 1) + \\log_e(\\sec x + \\tan x) - x}{\\tan x - x}$ is continuous at $x = 0$, find $f(0)$.',
    options: ['$\\dfrac{2}{3}$', '$2$', '$\\dfrac{3}{2}$', '$\\dfrac{1}{2}$'],
    correctIndex: 2,
    explanation:
      'As $x \\to 0$, $\\tan x - x = \\frac{x^3}{3} + O(x^5)$ and $\\ln(\\sec x + \\tan x) - x = \\int_0^x (\\sec t - 1)\\,dt = \\int_0^x (\\frac{t^2}{2} + \\dots)\\,dt = \\frac{x^3}{6} + O(x^5)$. Meanwhile $e^x(e^{\\tan x - x} - 1) \\sim 1\\cdot(\\tan x - x) = \\frac{x^3}{3}$. Therefore $f(0) = \\lim_{x\\to 0} \\dfrac{\\frac{x^3}{3} + \\frac{x^3}{6}}{\\frac{x^3}{3}} = 1 + \\dfrac{1}{2} = \\dfrac{3}{2}$.',
  },
  {
    ...base(66, 'Indefinite Integrals', 'Exponential Substitution Integral', 'Moderate'),
    prompt:
      'Let $f(t) = \\displaystyle\\int \\dfrac{1 - \\sin(\\log_e t)}{1 - \\cos(\\log_e t)}\\,dt$ for $t > 1$. If $f(e^{\\pi/2}) = -e^{\\pi/2}$ and $f(e^{\\pi/4}) = \\alpha e^{\\pi/4}$, find $\\alpha$.',
    options: ['$1 + \\sqrt{2}$', '$-1 - \\sqrt{2}$', '$-1 - 2\\sqrt{2}$', '$-1 + \\sqrt{2}$'],
    correctIndex: 1,
    explanation:
      'Substitute $u = \\log_e t$ ($dt = e^u\\,du$): $f = \\int e^u \\dfrac{1 - \\sin u}{1 - \\cos u}\\,du = \\int e^u\\left(\\frac{1}{2}\\csc^2\\frac{u}{2} - \\cot\\frac{u}{2}\\right)du$. Setting $g(u) = -\\cot(u/2)$ gives $g\'(u) = \\frac{1}{2}\\csc^2(u/2)$, so $f(t) = -e^u\\cot\\frac{u}{2} + C = -t\\cot\\left(\\frac{\\ln t}{2}\\right) + C$. From $f(e^{\\pi/2}) = -e^{\\pi/2}\\cot\\frac{\\pi}{4} + C = -e^{\\pi/2}$, we get $C = 0$. At $t = e^{\\pi/4}$, $f(e^{\\pi/4}) = -e^{\\pi/4}\\cot\\frac{\\pi}{8} = -(1 + \\sqrt{2})e^{\\pi/4}$, so $\\alpha = -1 - \\sqrt{2}$.',
  },
  {
    ...base(67, 'Application of Integrals', 'Difference of Bounded Areas in First Quadrant', 'Moderate'),
    prompt:
      'Let $A_1$ be the area bounded by $y = x^2 + 2$, $x + y = 8$, and the $y$-axis in the first quadrant, and $A_2$ be the area bounded by $y = x^2 + 2$, $y^2 = x$, $x = 2$, and the $y$-axis in the first quadrant. Find $A_1 - A_2$.',
    options: [
      '$\\dfrac{2}{3}(3\\sqrt{2} + 1)$',
      '$\\dfrac{2}{3}(2\\sqrt{2} + 1)$',
      '$\\dfrac{2}{3}(\\sqrt{2} + 1)$',
      '$\\dfrac{2}{3}(4\\sqrt{2} + 1)$',
    ],
    correctIndex: 1,
    explanation:
      'The parabola $y = x^2 + 2$ meets $y = 8 - x$ in the first quadrant at $x = 2$. Thus $A_1 = \\int_0^2 (8 - x - x^2 - 2)\\,dx = \\left[6x - \\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^2 = \\frac{22}{3}$. For $A_2$, between $y = x^2 + 2$ (upper) and $y = \\sqrt{x}$ (lower) on $[0, 2]$: $A_2 = \\int_0^2 (x^2 + 2 - \\sqrt{x})\\,dx = \\left[\\frac{x^3}{3} + 2x - \\frac{2}{3}x^{3/2}\\right]_0^2 = \\dfrac{20 - 4\\sqrt{2}}{3}$. Therefore $A_1 - A_2 = \\dfrac{2 + 4\\sqrt{2}}{3} = \\dfrac{2}{3}(2\\sqrt{2} + 1)$.',
  },
  {
    ...base(68, 'Vector Algebra', 'Dot and Cross Product Magnitude Conditions', 'Easy'),
    prompt:
      'Let $\\vec{a} = 2\\hat{i} + \\hat{j} - 2\\hat{k}$, $\\vec{b} = \\hat{i} + \\hat{j}$, and $\\vec{c} = \\vec{a} \\times \\vec{b}$. If vector $\\vec{d}$ satisfies $|\\vec{d} - \\vec{a}| = \\sqrt{11}$, $|\\vec{c} \\times \\vec{d}| = 3$, and the angle between $\\vec{c}$ and $\\vec{d}$ is $\\dfrac{\\pi}{4}$, find $\\vec{a} \\cdot \\vec{d}$.',
    options: ['$3$', '$11$', '$0$', '$1$'],
    correctIndex: 2,
    explanation:
      '$\\vec{c} = \\vec{a}\\times\\vec{b} = (2, -2, 1)$ has $|\\vec{c}| = 3$, and $|\\vec{a}| = 3$. From $|\\vec{c}||\\vec{d}|\\sin\\frac{\\pi}{4} = 3$, we get $3|\\vec{d}|\\frac{1}{\\sqrt{2}} = 3 \\Rightarrow |\\vec{d}| = \\sqrt{2}$. Expanding $|\\vec{d} - \\vec{a}|^2 = 11$: $2 + 9 - 2(\\vec{a}\\cdot\\vec{d}) = 11 \\Rightarrow \\vec{a}\\cdot\\vec{d} = 0$.',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Intersecting Lines and Segment Distances', 'Moderate'),
    prompt:
      'Lines $L_1: \\vec{r} = (\\hat{i} + 2\\hat{j} + 3\\hat{k}) + \\lambda(2\\hat{i} + 3\\hat{j} + 4\\hat{k})$ and $L_2: \\vec{r} = (4\\hat{i} + \\hat{j}) + \\mu(5\\hat{i} + 2\\hat{j} + \\hat{k})$ intersect at $R$. Points $P \\in L_1$ (in the first octant) and $Q \\in L_2$ satisfy $|\\overrightarrow{PR}| = \\sqrt{29}$ and $|\\overrightarrow{PQ}| = \\sqrt{\\dfrac{47}{3}}$. Find $27(QR)^2$.',
    options: ['$348$', '$340$', '$320$', '$360$'],
    correctIndex: 3,
    explanation:
      'Solving $L_1 = L_2$ yields $\\lambda = \\mu = -1$, so $R = (-1, -1, -1)$. Since $|(2,3,4)| = \\sqrt{29}$, $|\\overrightarrow{PR}| = \\sqrt{29} \\Rightarrow |\\lambda + 1| = 1$. For $P$ in the first octant, $\\lambda = 0 \\Rightarrow P = (1, 2, 3)$. For $Q = (4 + 5\\mu, 1 + 2\\mu, \\mu)$, $|\\overrightarrow{PQ}|^2 = (3 + 5\\mu)^2 + (2\\mu - 1)^2 + (\\mu - 3)^2 = 30\\mu^2 + 20\\mu + 19 = \\frac{47}{3} \\Rightarrow (3\\mu + 1)^2 = 0 \\Rightarrow \\mu = -\\frac{1}{3}$. Then $|\\overrightarrow{QR}|^2 = (\\mu + 1)^2 (5^2 + 2^2 + 1^2) = \\frac{4}{9}\\times 30 = \\frac{40}{3}$, so $27(QR)^2 = 360$.',
  },
  {
    ...base(70, 'Probability', 'Binomial Probability Distribution', 'Easy'),
    prompt:
      'From a batch of $10$ defective and $90$ non-defective bulbs, $8$ bulbs are drawn one by one with replacement. Find the probability of obtaining at least $7$ defective bulbs.',
    options: ['$\\dfrac{67}{10^8}$', '$\\dfrac{7}{10^7}$', '$\\dfrac{81}{10^8}$', '$\\dfrac{73}{10^8}$'],
    correctIndex: 3,
    explanation:
      'With $n = 8$ and $p = \\frac{1}{10}$, $P(X \\ge 7) = \\binom{8}{7}\\left(\\frac{1}{10}\\right)^7\\left(\\frac{9}{10}\\right) + \\binom{8}{8}\\left(\\frac{1}{10}\\right)^8 = \\dfrac{72 + 1}{10^8} = \\dfrac{73}{10^8}$.',
  },
  {
    ...base(71, 'Permutations and Combinations', 'Numbers Divisible by 3 with Digit Repetition', 'Moderate', 'numerical'),
    prompt:
      'How many integers strictly between $5000$ and $9000$ and divisible by $3$ can be formed using the digits $0, 1, 2, 5, 9$ when repetition of digits is allowed?',
    numericalAnswer: '42',
    explanation:
      'Since the number lies in $(5000, 9000)$, the thousands digit must be $5$ ($\\equiv 2 \\pmod 3$). We need three remaining digits from $\\{0, 1, 2, 5, 9\\}$ whose sum is $\\equiv 1 \\pmod 3$. Categorising the $5$ digits modulo $3$: $R_0 = \\{0, 9\\}$ ($2$ choices), $R_1 = \\{1\\}$ ($1$ choice), $R_2 = \\{2, 5\\}$ ($2$ choices). Valid residue triples summing to $1 \\pmod 3$ for the last 3 positions: $(0,0,1)$ gives $3\\times 2^2\\times 1 = 12$; $(0,2,2)$ gives $3\\times 2\\times 2^2 = 24$; $(1,1,2)$ gives $3\\times 1^2\\times 2 = 6$. Total $= 12 + 24 + 6 = 42$ (none of these equals $5000$).',
  },
  {
    ...base(72, 'Matrices and Determinants', 'Counting Matrices by Trace of A^T A', 'Moderate', 'numerical'),
    prompt:
      'How many $3 \\times 2$ matrices $A$ with entries from $\\{-2, -1, 0, 1, 2\\}$ satisfy $\\mathrm{tr}(A^T A) = 5$?',
    numericalAnswer: '312',
    explanation:
      '$\\mathrm{tr}(A^T A)$ equals the sum of squares of all $6$ entries of $A$, which must equal $5$. Two square partitions exist: (i) $4 + 1 + 0 + 0 + 0 + 0$: choose position of $\\pm 2$ ($6$ ways) and $\\pm 1$ ($5$ ways), times $2\\times 2 = 4$ sign choices $= 120$; (ii) $1 + 1 + 1 + 1 + 1 + 0$: choose position of $0$ ($6$ ways), times $2^5 = 32$ sign choices $= 192$. Total $= 120 + 192 = 312$.',
  },
  {
    ...base(73, 'Application of Derivatives', 'Monotonicity and Local Maximum', 'Moderate', 'numerical'),
    prompt:
      'Let $(2\\alpha, \\alpha)$ be the largest interval on which $f(t) = \\dfrac{|t + 1|}{t^2}$ ($t < 0$) is strictly decreasing. Find the local maximum value of $g(x) = 2\\log_e(x - 2) + \\alpha x^2 + 4x - \\alpha$ for $x > 2$.',
    numericalAnswer: '4',
    explanation:
      'For $t < -1$, $f(t) = -\\frac{t + 1}{t^2}$ has $f\'(t) = \\frac{t + 2}{t^3}$, which is negative on $(-2, -1)$ and positive on $(-\\infty, -2)$. For $-1 < t < 0$, $f(t) = \\frac{t + 1}{t^2}$ has $f\'(t) = -\\frac{t + 2}{t^3} > 0$. Thus the largest decreasing interval is $(-2, -1)$, giving $\\alpha = -1$. Then $g(x) = 2\\ln(x - 2) - x^2 + 4x + 1$, with $g\'(x) = \\frac{2}{x - 2} - 2(x - 2) = 0 \\Rightarrow (x - 2)^2 = 1 \\Rightarrow x = 3$ (for $x > 2$). Maximum value $g(3) = 2\\ln 1 - 9 + 12 + 1 = 4$.',
  },
  {
    ...base(74, 'Differential Equations', 'Integral Equation Defining a Parabola', 'Moderate', 'numerical'),
    prompt:
      'A differentiable function $f$ satisfies $\\displaystyle\\int_0^{36} f\\left(\\dfrac{tx}{36}\\right)dt = 4\\alpha f(x)$. If $y = f(x)$ is a standard parabola passing through $(2, 1)$ and $(-4, \\beta)$, find $\\beta^\\alpha$.',
    numericalAnswer: '64',
    explanation:
      'Putting $u = \\frac{tx}{36}$ ($dt = \\frac{36}{x}du$) transforms the equation to $\\int_0^x f(u)\\,du = \\dfrac{\\alpha}{9}x f(x)$. Differentiating gives $f(x) = \\dfrac{\\alpha}{9}(f(x) + x f\'(x)) \\Rightarrow \\dfrac{f\'(x)}{f(x)} = \\dfrac{9 - \\alpha}{\\alpha x}$, so $f(x) = K x^{(9 - \\alpha)/\\alpha}$. For $f$ to be a parabola $Kx^2$, $\\dfrac{9 - \\alpha}{\\alpha} = 2 \\Rightarrow \\alpha = 3$. Passing through $(2, 1)$ gives $f(x) = \\frac{x^2}{4}$, so at $x = -4$, $\\beta = 4$. Thus $\\beta^\\alpha = 4^3 = 64$.',
  },
  {
    ...base(75, 'Three Dimensional Geometry', 'Area of Parallelogram in 3D Space', 'Moderate', 'numerical'),
    prompt:
      'Line $L$ passes through $P(1, 1, 1)$ perpendicular to both $\\dfrac{x - 4}{4} = \\dfrac{y - 1}{1} = \\dfrac{z - 1}{1}$ and $\\dfrac{x - 17}{1} = \\dfrac{y - 71}{1} = \\dfrac{z}{0}$, meeting the $yz$-plane at $Q$. A parallel line through $S(1, 0, -1)$ meets the $yz$-plane at $R$. Find the square of the area of parallelogram $PQRS$.',
    numericalAnswer: '6',
    explanation:
      'Direction of $L$ is $(4, 1, 1)\\times(1, 1, 0) = (-1, 1, 3)$. Starting at $P(1, 1, 1)$, hitting $x = 0$ requires $t = 1$, so $\\overrightarrow{PQ} = (-1, 1, 3)$ and $Q = (0, 2, 4)$. Similarly $\\overrightarrow{SR} = (-1, 1, 3)$ and $\\overrightarrow{PS} = (0, -1, -2)$. Area squared $= |\\overrightarrow{PQ}\\times\\overrightarrow{PS}|^2 = |(1, -2, 1)|^2 = 1 + 4 + 1 = 6$.',
  },
];
