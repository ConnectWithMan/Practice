import type { Question } from '../types/exam';
import { JEE_2026_06APR_S2_TEST_ID } from './jm26Apr06S2Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-06a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_06APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (06 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_06APR_S2_MATH: Question[] = [
  {
    ...base(51, 'Sequences and Series', 'GP Sum from Extremal Sum and Product of Quadratic Roots', 'Easy'),
    prompt:
      'Consider the quadratic equation $(n^2 - 2n + 2)x^2 - 3x + (n^2 - 2n + 2)^2 = 0,\\ n \\in \\mathbb{R}$. Let $\\alpha$ be the minimum value of the product of its roots and $\\beta$ be the maximum value of the sum of its roots. Then the sum of the first six terms of the G.P., whose first term is $\\alpha$ and the common ratio is $\\dfrac{\\alpha}{\\beta}$, is :',
    options: ['$\\dfrac{61}{37}$', '$\\dfrac{121}{81}$', '$\\dfrac{364}{243}$', '$\\dfrac{1093}{729}$'],
    correctIndex: 2,
    explanation:
      'Let $k = n^2 - 2n + 2 = (n - 1)^2 + 1 \\ge 1$.\nProduct of roots $= k$, so $\\alpha = \\min(k) = 1$.\nSum of roots $= \\dfrac{3}{k}$, so $\\beta = \\max(3/k) = 3$.\nFor a G.P. with $a = 1$ and $r = \\dfrac{1}{3}$:\n$$S_6 = \\frac{1 - (1/3)^6}{1 - 1/3} = \\frac{728/729}{2/3} = \\frac{364}{243}$$',
  },
  {
    ...base(52, 'Complex Numbers and Quadratic Equations', 'Sum of Eighth Powers of Roots of a Complex Quadratic', 'Easy'),
    prompt:
      'Let $S = \\{z \\in \\mathbb{C} : z^2 + \\sqrt{6}iz - 3 = 0\\}$. Then $\\displaystyle\\sum_{z \\in S} z^8$ is equal to :',
    options: ['$162$', '$184$', '$262$', '$324$'],
    correctIndex: 0,
    explanation:
      'From $z^2 - 3 = -\\sqrt{6}iz$, squaring both sides gives $z^4 - 6z^2 + 9 = -6z^2 \\implies z^4 = -9 \\implies z^8 = 81$.\nSince the discriminant $\\Delta = -6 + 12 = 6 \\neq 0$, there are $2$ distinct roots in $S$, so $\\sum_{z \\in S} z^8 = 81 + 81 = 162$.',
  },
  {
    ...base(53, 'Permutations and Combinations', 'Grouping Persons Exiting a Lift on Restricted Floors', 'Easy'),
    prompt:
      'A building has ground floor and $10$ more floors. Nine persons enter in a lift at the ground floor. The lift goes up to the $10^{\\text{th}}$ floor. The number of ways, in which any $4$ persons exit at a floor and the remaining $5$ persons exit at a different floor, if the lift does not stop at the first and the second floors, is equal to :',
    options: ['$2184$', '$3064$', '$7056$', '$11340$'],
    correctIndex: 2,
    explanation:
      'Available floors are $3^{\\text{rd}}$ through $10^{\\text{th}}$ ($8$ floors).\nWays to choose $4$ persons for the first group: ${}^9C_4 = 126$.\nWays to assign $2$ distinct floors out of $8$ to the two groups: ${}^8P_2 = 8 \\times 7 = 56$.\nTotal ways $= 126 \\times 56 = 7056$.',
  },
  {
    ...base(54, 'Sequences and Series', 'Sum of First 10 Terms of Averaged Sums of Squares', 'Easy'),
    prompt:
      'The sum $1 + \\dfrac{1}{2}(1^2 + 2^2) + \\dfrac{1}{3}(1^2 + 2^2 + 3^2) + \\dots$, upto $10$ terms is equal to :',
    options: ['$130$', '$155$', '$\\dfrac{315}{2}$', '$\\dfrac{325}{2}$'],
    correctIndex: 2,
    explanation:
      'The $n$-th term is $T_n = \\dfrac{1}{n}\\cdot\\dfrac{n(n+1)(2n+1)}{6} = \\dfrac{2n^2 + 3n + 1}{6}$.\n$$S_{10} = \\frac{1}{6}\\left(2\\sum_{n=1}^{10} n^2 + 3\\sum_{n=1}^{10} n + 10\\right) = \\frac{1}{6}(2\\times 385 + 3\\times 55 + 10) = \\frac{945}{6} = \\frac{315}{2}$$',
  },
  {
    ...base(55, 'Circles', 'Length of Chord of Circle Touching x-Axis with Given y-Intercept', 'Easy'),
    prompt:
      'Let $C$ be a circle having centre in the first quadrant and touching the $x$-axis at a distance of $3$ units from the origin. If the circle $C$ has an intercept of length $6\\sqrt{3}$ on $y$-axis, then the length of the chord of the circle $C$ on the line $x - y = 3$ is :',
    options: ['$8$', '$6$', '$6\\sqrt{2}$', '$8\\sqrt{2}$'],
    correctIndex: 2,
    explanation:
      'Centre is $(3, r)$ with radius $r$. Intercept on $y$-axis $= 2\\sqrt{r^2 - 3^2} = 6\\sqrt{3} \\implies r^2 - 9 = 27 \\implies r = 6$.\nCentre is $(3, 6)$. Perpendicular distance to $x - y - 3 = 0$ is $p = \\dfrac{|3 - 6 - 3|}{\\sqrt{2}} = 3\\sqrt{2}$.\nChord length $= 2\\sqrt{r^2 - p^2} = 2\\sqrt{36 - 18} = 6\\sqrt{2}$.',
  },
  {
    ...base(56, 'Conic Sections', 'Locus of Midpoint of Focal Chord of an Ellipse', 'Moderate'),
    prompt:
      'Let $x = 9$ be a directrix of an ellipse $E$, whose centre is at the origin and eccentricity is $\\dfrac{1}{3}$. Let $P(\\alpha, 0),\\ \\alpha > 0$, be a focus of $E$ and $AB$ be a chord passing through $P$. Then the locus of the mid point of $AB$ is :',
    options: [
      '$9y^2 = 8x(1 - x)$',
      '$3y^2 = 4x(1 - x)$',
      '$9y^2 = 8x(x - 1)$',
      '$3y^2 = 4x(x - 1)$',
    ],
    correctIndex: 0,
    explanation:
      'From $a/e = 9$ and $e = 1/3$, we get $a = 3$, $b^2 = a^2(1 - e^2) = 8$, and focus $P = (ae, 0) = (1, 0)$.\nChord with midpoint $(h, k)$ has equation $\\dfrac{hx}{9} + \\dfrac{ky}{8} = \\dfrac{h^2}{9} + \\dfrac{k^2}{8}$.\nPassing through $(1, 0)$: $\\dfrac{h}{9} = \\dfrac{h^2}{9} + \\dfrac{k^2}{8} \\implies 9k^2 = 8h(1 - h)$.\nLocus: $9y^2 = 8x(1 - x)$.',
  },
  {
    ...base(57, 'Conic Sections', 'Distance Between Foci of a Hyperbola Linked to an Ellipse', 'Moderate'),
    prompt:
      'The eccentricity of an ellipse $E$ with centre at the origin $O$ is $\\dfrac{\\sqrt{3}}{2}$ and its directrices are $x = \\pm\\dfrac{4\\sqrt{6}}{3}$. Let $H : \\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$ be a hyperbola whose eccentricity is equal to the length of semi-major axis of $E$, and whose length of latus rectum is equal to the length of minor axis of $E$. Then the distance between the foci of $H$ is :',
    options: ['$\\dfrac{4\\sqrt{2}}{\\sqrt{7}}$', '$\\dfrac{4\\sqrt{2}}{7}$', '$\\dfrac{4}{\\sqrt{7}}$', '$\\dfrac{8}{7}$'],
    correctIndex: 3,
    explanation:
      'For $E$: $a_E = e_E \\cdot \\dfrac{4\\sqrt{6}}{3} = \\dfrac{\\sqrt{3}}{2}\\cdot\\dfrac{4\\sqrt{6}}{3} = 2\\sqrt{2}$, and $b_E = a_E\\sqrt{1 - 3/4} = \\sqrt{2}$.\nFor $H$: $e_H = a_E = 2\\sqrt{2}$, and $\\dfrac{2b^2}{a} = 2b_E = 2\\sqrt{2} \\implies b^2 = \\sqrt{2}a$.\nUsing $b^2 = a^2(e_H^2 - 1)$: $\\sqrt{2}a = 7a^2 \\implies a = \\dfrac{\\sqrt{2}}{7}$.\nDistance between foci $= 2ae_H = 2\\left(\\dfrac{\\sqrt{2}}{7}\\right)(2\\sqrt{2}) = \\dfrac{8}{7}$.',
  },
  {
    ...base(58, 'Limits and Derivatives', 'Limit Parameter Evaluation and Location of Quadratic Roots', 'Moderate'),
    prompt:
      'Let $\\displaystyle\\lim_{x \\to 2} \\dfrac{(\\tan(x - 2))(rx^2 + (p - 2)x - 2p)}{(x - 2)^2} = 5$ for some $r, p \\in \\mathbb{R}$. If the set of all possible values of $q$, such that the roots of the equation $rx^2 - px + q = 0$ lie in $(0, 2)$, be the interval $(\\alpha, \\beta]$, then $4(\\alpha + \\beta)$ equals :',
    options: ['$11$', '$13$', '$17$', '$21$'],
    correctIndex: 2,
    explanation:
      'Since $\\lim_{x\\to 2}\\dfrac{\\tan(x-2)}{x-2} = 1$, we need $rx^2 + (p-2)x - 2p = 0$ at $x = 2 \\implies 4r + 2p - 4 - 2p = 0 \\implies r = 1$.\nThen $\\lim_{x\\to 2}\\dfrac{(x-2)(x+p)}{x-2} = 2 + p = 5 \\implies p = 3$.\nFor both roots of $f(x) = x^2 - 3x + q = 0$ to lie in $(0, 2)$:\n- $D = 9 - 4q \\ge 0 \\implies q \\le \\dfrac{9}{4}$\n- $f(0) = q > 0$ and $f(2) = q - 2 > 0 \\implies q > 2$\n- Vertex $x = 1.5 \\in (0, 2)$.\nThus $q \\in \\left(2, \\dfrac{9}{4}\\right]$, giving $4(\\alpha + \\beta) = 4\\left(2 + \\dfrac{9}{4}\\right) = 17$.',
  },
  {
    ...base(59, 'Statistics', 'Finding Unknown Observations from Mean and Variance', 'Easy'),
    prompt:
      'Let the mean and the variance of seven observations $2, 4, \\alpha, 8, \\beta, 12, 14,\\ \\alpha < \\beta$, be $8$ and $16$ respectively. Then the quadratic equation whose roots are $3\\alpha + 2$ and $2\\beta + 1$ is :',
    options: [
      '$x^2 - 35x + 306 = 0$',
      '$x^2 - 41x + 420 = 0$',
      '$x^2 - 45x + 506 = 0$',
      '$x^2 - 37x + 342 = 0$',
    ],
    correctIndex: 1,
    explanation:
      'Mean $= 8 \\implies 40 + \\alpha + \\beta = 56 \\implies \\alpha + \\beta = 16$.\nVariance $= 16 \\implies \\dfrac{424 + \\alpha^2 + \\beta^2}{7} - 64 = 16 \\implies \\alpha^2 + \\beta^2 = 136 \\implies \\alpha\\beta = 60$.\nWith $\\alpha < \\beta$, we get $\\alpha = 6,\\ \\beta = 10$.\nRequired roots: $3(6) + 2 = 20$ and $2(10) + 1 = 21$.\nQuadratic equation: $x^2 - 41x + 420 = 0$.',
  },
  {
    ...base(60, 'Matrices and Determinants', 'High Power of a Lower Triangular Unipotent Matrix', 'Moderate'),
    prompt:
      'Let $A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 3 & 1 & 0 \\\\ 9 & 3 & 1 \\end{bmatrix}$ and $B = [b_{ij}],\\ 1 \\le i, j \\le 3$. If $B = A^{99} - I$, then the value of $\\dfrac{b_{31} - b_{21}}{b_{32}}$ is :',
    options: ['$99$', '$199$', '$149$', '$159$'],
    correctIndex: 2,
    explanation:
      'Write $A = I + C$ with $C = \\begin{bmatrix} 0 & 0 & 0 \\\\ 3 & 0 & 0 \\\\ 9 & 3 & 0 \\end{bmatrix}$. Then $C^2 = \\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 9 & 0 & 0 \\end{bmatrix}$ and $C^3 = 0$.\nThus $B = A^{99} - I = 99C + {}^{99}C_2 C^2$.\nExtracting entries: $b_{21} = 99(3) = 297$, $b_{32} = 99(3) = 297$, and $b_{31} = 99(9) + \\dfrac{99\\times 98}{2}(9) = 99 \\times 9 \\times 50 = 44550$.\n$$\\frac{b_{31} - b_{21}}{b_{32}} = \\frac{44550}{297} - 1 = 150 - 1 = 149$$',
  },
  {
    ...base(61, 'Matrices and Determinants', 'Non-Trivial Solutions of a Homogeneous Trigonometric Linear System', 'Moderate'),
    prompt:
      'The sum of all possible values of $\\theta \\in [0, 2\\pi]$, for which the system of equations :\n$$x\\cos 3\\theta - 8y - 12z = 0$$\n$$x\\cos 2\\theta + 3y + 3z = 0$$\n$$x + y + 3z = 0$$\nhas a non-trivial solution, is equal to :',
    options: ['$\\pi$', '$2\\pi$', '$3\\pi$', '$4\\pi$'],
    correctIndex: 3,
    explanation:
      'Setting the determinant to zero gives $6\\cos 3\\theta + 12\\cos 2\\theta + 12 = 0 \\implies \\cos 3\\theta + 2\\cos 2\\theta + 2 = 0$.\nExpanding: $(4\\cos^3\\theta - 3\\cos\\theta) + 2(2\\cos^2\\theta - 1) + 2 = 0 \\implies \\cos\\theta(4\\cos^2\\theta + 4\\cos\\theta - 3) = 0 \\implies \\cos\\theta(2\\cos\\theta - 1)(2\\cos\\theta + 3) = 0$.\nValid solutions in $[0, 2\\pi]$: $\\cos\\theta = 0 \\implies \\dfrac{\\pi}{2}, \\dfrac{3\\pi}{2}$ and $\\cos\\theta = \\dfrac{1}{2} \\implies \\dfrac{\\pi}{3}, \\dfrac{5\\pi}{3}$.\nSum $= 2\\pi + 2\\pi = 4\\pi$.',
  },
  {
    ...base(62, 'Inverse Trigonometric Functions', 'Solving an Inverse Trigonometric Equation Using Right Triangles', 'Easy'),
    prompt:
      'If $\\sin(\\tan^{-1}(x\\sqrt{2})) = \\cot(\\sin^{-1}\\sqrt{1 - x^2}),\\ x \\in (0, 1)$, then the value of $x$ is :',
    options: ['$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$', '$\\dfrac{2}{3}$', '$\\dfrac{5}{8}$'],
    correctIndex: 0,
    explanation:
      'For $x \\in (0, 1)$, $\\sin(\\tan^{-1}(x\\sqrt{2})) = \\dfrac{x\\sqrt{2}}{\\sqrt{1 + 2x^2}}$ and $\\cot(\\sin^{-1}\\sqrt{1 - x^2}) = \\dfrac{x}{\\sqrt{1 - x^2}}$.\nEquating and dividing by $x > 0$:\n$$\\frac{2}{1 + 2x^2} = \\frac{1}{1 - x^2} \\implies 2 - 2x^2 = 1 + 2x^2 \\implies 4x^2 = 1 \\implies x = \\frac{1}{2}$$',
  },
  {
    ...base(63, 'Relations and Functions', 'Injectivity and Surjectivity of a Rational Quadratic Function', 'Easy'),
    prompt:
      'Let $f : \\mathbb{R} \\to \\mathbb{R}$ be defined as $f(x) = \\dfrac{2x^2 - 3x + 2}{3x^2 + x + 3}$. Then $f$ is :',
    options: [
      'both one-one and onto',
      'one-one but not onto',
      'onto but not one-one',
      'neither one-one nor onto',
    ],
    correctIndex: 3,
    explanation:
      'Notice $f(1/x) = \\dfrac{2/x^2 - 3/x + 2}{3/x^2 + 1/x + 3} = f(x)$, so $f(2) = f(1/2)$ and $f$ is not one-one.\nAlso the denominator $3x^2 + x + 3 > 0$ for all $x \\in \\mathbb{R}$ and $\\lim_{x\\to\\pm\\infty} f(x) = 2/3$, so $f$ is bounded (specifically range is $[1/7, 7/5] \\neq \\mathbb{R}$) and not onto.',
  },
  {
    ...base(64, 'Integrals', 'Definite Integral Using Odd and Even Symmetry', 'Easy'),
    prompt:
      'The value of the integral $\\displaystyle\\int_{-1}^{1} \\left(\\dfrac{x^3 + |x| + 1}{x^2 + 2|x| + 1}\\right)dx$ is equal to :',
    options: ['$3\\log_e 2$', '$2\\log_e 2$', '$5\\log_e 3$', '$3\\log_e 3$'],
    correctIndex: 1,
    explanation:
      'Splitting into odd and even parts, the odd term $\\dfrac{x^3}{(|x|+1)^2}$ integrates to $0$ over $[-1, 1]$.\nThe even part gives:\n$$I = 2\\int_0^1 \\frac{x + 1}{(x + 1)^2}\\,dx = 2\\int_0^1 \\frac{1}{x + 1}\\,dx = 2[\\ln(x + 1)]_0^1 = 2\\log_e 2$$',
  },
  {
    ...base(65, 'Differential Equations', 'Integral Equation Reduced to Linear First-Order ODE', 'Moderate'),
    prompt:
      'Let $f : \\mathbb{R} \\to \\mathbb{R}$ be such that $f(xy) = f(x)f(y)$, for all $x, y \\in \\mathbb{R}$ and $f(0) \\neq 0$. Let $g : [1, \\infty) \\to \\mathbb{R}$ be a differentiable function such that\n$$x^2 g(x) = \\int_1^x (t^2 f(t) - tg(t))\\,dt.$$\nThen $g(2)$ is equal to :',
    options: ['$\\dfrac{13}{8}$', '$\\dfrac{11}{16}$', '$\\dfrac{15}{32}$', '$\\dfrac{17}{64}$'],
    correctIndex: 2,
    explanation:
      'Setting $y = 0$ in $f(xy) = f(x)f(y)$ gives $f(0) = f(x)f(0)$. Since $f(0) \\neq 0$, $f(x) = 1$ for all $x$.\nDifferentiating $x^2 g(x) = \\int_1^x (t^2 - tg(t))\\,dt$ gives $2xg(x) + x^2 g\'(x) = x^2 - xg(x) \\implies g\'(x) + \\dfrac{3}{x}g(x) = 1$.\nMultiplying by integrating factor $x^3$: $\\dfrac{d}{dx}(x^3 g(x)) = x^3 \\implies x^3 g(x) = \\dfrac{x^4}{4} + C$.\nSince $g(1) = 0$, $C = -\\dfrac{1}{4}$, so $g(x) = \\dfrac{x^4 - 1}{4x^3}$ and $g(2) = \\dfrac{15}{32}$.',
  },
  {
    ...base(66, 'Application of Derivatives', 'Extrema of Definite Integral Function Using Singular Matrix Parameter', 'Easy'),
    prompt:
      'Let $A = \\begin{bmatrix} 1 & 3 & -1 \\\\ 2 & 1 & \\alpha \\\\ 0 & 1 & -1 \\end{bmatrix}$ be a singular matrix. Let $f(x) = \\displaystyle\\int_0^x (t^2 + 2t + 3)\\,dt,\\ x \\in [1, \\alpha]$. If $M$ and $m$ are respectively the maximum and the minimum values of $f$ in $[1, \\alpha]$, then $3(M - m)$ is equal to :',
    options: ['$64$', '$68$', '$72$', '$76$'],
    correctIndex: 1,
    explanation:
      '$|A| = 1(-1 - \\alpha) - 3(-2) - 1(2) = 3 - \\alpha = 0 \\implies \\alpha = 3$.\nSince $f\'(x) = x^2 + 2x + 3 = (x+1)^2 + 2 > 0$, $f$ is strictly increasing on $[1, 3]$.\nThus $M - m = f(3) - f(1) = \\left[\\dfrac{t^3}{3} + t^2 + 3t\\right]_1^3 = 27 - \\dfrac{13}{3} = \\dfrac{68}{3}$, so $3(M - m) = 68$.',
  },
  {
    ...base(67, 'Application of Integrals', 'Area Bounded Between a Parabola and a Straight Line', 'Easy'),
    prompt:
      'The area of the region $\\{(x, y) : x^2 - 8x < y < -x\\}$ is :',
    options: ['$\\dfrac{343}{6}$', '$\\dfrac{637}{6}$', '$\\dfrac{437}{6}$', '$\\dfrac{523}{6}$'],
    correctIndex: 0,
    explanation:
      'Intersection of $y = x^2 - 8x$ and $y = -x$: $x^2 - 7x = 0 \\implies x = 0,\\ 7$.\n$$\\text{Area} = \\int_0^7 (7x - x^2)\\,dx = \\left[\\frac{7x^2}{2} - \\frac{x^3}{3}\\right]_0^7 = \\frac{343}{2} - \\frac{343}{3} = \\frac{343}{6}$$',
  },
  {
    ...base(68, 'Vector Algebra', 'Square of Area of Triangle Determined by Linear Combinations of Vectors', 'Easy'),
    prompt:
      'Let $\\vec{a} = 2\\hat{i} + 3\\hat{j} + 3\\hat{k}$ and $\\vec{b} = 6\\hat{i} + 3\\hat{j} + 3\\hat{k}$. Then the square of the area of the triangle with adjacent sides determined by the vectors $(2\\vec{a} + 3\\vec{b})$ and $(\\vec{a} - \\vec{b})$ is :',
    options: ['$450$', '$900$', '$1800$', '$2400$'],
    correctIndex: 2,
    explanation:
      '$(2\\vec{a} + 3\\vec{b}) \\times (\\vec{a} - \\vec{b}) = -2(\\vec{a}\\times\\vec{b}) + 3(\\vec{b}\\times\\vec{a}) = -5(\\vec{a}\\times\\vec{b})$.\nNow $\\vec{a} \\times \\vec{b} = (9-9)\\hat{i} - (6-18)\\hat{j} + (6-18)\\hat{k} = 12\\hat{j} - 12\\hat{k}$, so $|\\vec{a}\\times\\vec{b}|^2 = 288$.\n$$\\Delta^2 = \\left(\\frac{5}{2}\\right)^2 |\\vec{a}\\times\\vec{b}|^2 = \\frac{25}{4} \\times 288 = 1800$$',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Shortest Distance Between Two Skew Lines in 3D Space', 'Easy'),
    prompt:
      'The shortest distance between the lines $\\dfrac{x - 4}{1} = \\dfrac{y - 3}{2} = \\dfrac{z - 2}{-3}$ and $\\dfrac{x + 2}{2} = \\dfrac{y - 6}{4} = \\dfrac{z - 5}{-5}$ is :',
    options: ['$\\dfrac{5\\sqrt{6}}{6}$', '$2\\sqrt{5}$', '$3\\sqrt{5}$', '$4\\sqrt{5}$'],
    correctIndex: 2,
    explanation:
      '$\\vec{a}_2 - \\vec{a}_1 = (-6, 3, 3)$, $\\vec{b}_1 = (1, 2, -3)$, $\\vec{b}_2 = (2, 4, -5)$.\n$\\vec{b}_1 \\times \\vec{b}_2 = (2, -1, 0)$, so $|\\vec{b}_1 \\times \\vec{b}_2| = \\sqrt{5}$.\n$$d = \\frac{|(-6)(2) + (3)(-1) + (3)(0)|}{\\sqrt{5}} = \\frac{15}{\\sqrt{5}} = 3\\sqrt{5}$$',
  },
  {
    ...base(70, 'Probability', 'Drawing All Pairs as One Blue and One Green Without Replacement', 'Moderate'),
    prompt:
      'A bag contains $6$ blue and $6$ green balls. Pairs of balls are drawn without replacement until the bag is empty. The probability that each drawn pair consists of one blue and one green ball is :',
    options: ['$\\dfrac{63}{925}$', '$\\dfrac{17}{231}$', '$\\dfrac{16}{231}$', '$\\dfrac{64}{925}$'],
    correctIndex: 2,
    explanation:
      'Multiplying the conditional probabilities for all $6$ successive pairs:\n$$P = \\frac{6\\times 6}{{}^{12}C_2}\\cdot\\frac{5\\times 5}{{}^{10}C_2}\\cdot\\frac{4\\times 4}{{}^{8}C_2}\\cdot\\frac{3\\times 3}{{}^{6}C_2}\\cdot\\frac{2\\times 2}{{}^{4}C_2}\\cdot\\frac{1\\times 1}{{}^{2}C_2} = \\frac{6}{11}\\cdot\\frac{5}{9}\\cdot\\frac{4}{7}\\cdot\\frac{3}{5}\\cdot\\frac{2}{3}\\cdot 1 = \\frac{16}{231}$$',
  },
  {
    ...base(71, 'Binomial Theorem', 'Coefficient Ratio in Transformed Binomial Expansion', 'Moderate', 'numerical'),
    prompt:
      'If $(1 - x^3)^{10} = \\displaystyle\\sum_{r=0}^{10} a_r x^r (1 - x)^{20 - 2r}$, then $\\dfrac{9a_9}{a_{10}}$ is equal to ___.',
    numericalAnswer: '30',
    explanation:
      'Factor $1 - x^3 = (1 - x)(1 + x + x^2)$ and divide both sides by $(1 - x)^{20}$:\n$$\\left(\\frac{1 + x + x^2}{(1 - x)^2}\\right)^{10} = \\sum_{r=0}^{10} a_r \\left(\\frac{x}{(1 - x)^2}\\right)^r$$\nSince $\\dfrac{1 + x + x^2}{(1 - x)^2} = 1 + 3\\dfrac{x}{(1 - x)^2}$, setting $y = \\dfrac{x}{(1 - x)^2}$ gives $(1 + 3y)^{10} = \\sum_{r=0}^{10} a_r y^r \\implies a_r = {}^{10}C_r 3^r$.\nThus $\\dfrac{9a_9}{a_{10}} = \\dfrac{9 \\times 10 \\times 3^9}{3^{10}} = 30$.',
  },
  {
    ...base(72, 'Circles', 'Isosceles Triangle Inscribed in Circle on Perpendicular Bisector of Chord', 'Moderate', 'numerical'),
    prompt:
      'Let the line $x - y = 4$ intersect the circle $C : (x - 4)^2 + (y + 3)^2 = 9$ at the points $Q$ and $R$. If $P(\\alpha, \\beta)$ is a point on $C$ such that $PQ = PR$, then $(6\\alpha + 8\\beta)^2$ is equal to ___.',
    numericalAnswer: '18',
    explanation:
      '$P$ lies on the perpendicular bisector of chord $QR$, which passes through centre $(4, -3)$ with slope $-1$: $x + y = 1 \\implies \\beta = 1 - \\alpha$.\nSubstituting into $(x - 4)^2 + (y + 3)^2 = 9$: $2(\\alpha - 4)^2 = 9 \\implies \\alpha = 4 \\pm \\dfrac{3}{\\sqrt{2}}$.\nThen $6\\alpha + 8\\beta = 6\\alpha + 8(1 - \\alpha) = 8 - 2\\alpha = \\mp\\dfrac{6}{\\sqrt{2}} = \\mp 3\\sqrt{2}$, so $(6\\alpha + 8\\beta)^2 = 18$.',
  },
  {
    ...base(73, 'Relations and Functions', 'Minimum Elements Needed for Transitive Closure of a Relation on N', 'Moderate', 'numerical'),
    prompt:
      'Let $R = \\{(x, y) \\in \\mathbb{N} \\times \\mathbb{N} : \\log_e(x + y) \\le 2\\}$. Then the minimum number of elements, required to be added in $R$ to make it a transitive relation, is ___.',
    numericalAnswer: '15',
    explanation:
      'Since $e^2 \\approx 7.389$ and $x, y \\in \\mathbb{N}$, the condition is $x + y \\le 7$.\nThe pairs in $R$ span $A = \\{1, 2, 3, 4, 5, 6\\}$ with $|R| = 6 + 5 + 4 + 3 + 2 + 1 = 21$.\nSince $(x, 1) \\in R$ and $(1, z) \\in R$ for every $x, z \\in A$, transitivity forces $(x, z)$ for all $x, z \\in A$, i.e. all $6 \\times 6 = 36$ pairs of $A \\times A$.\nMinimum elements to add $= 36 - 21 = 15$.',
  },
  {
    ...base(74, 'Continuity and Differentiability', 'Number of Points of Discontinuity of a Composite Piecewise Function', 'Moderate', 'numerical'),
    prompt:
      'Let $f(x) = \\begin{cases} x^3 + 8, & x < 0 \\\\ x^2 - 4, & x \\ge 0 \\end{cases}$ and $g(x) = \\begin{cases} (x - 8)^{1/3}, & x < 0 \\\\ (x + 4)^{1/2}, & x \\ge 0 \\end{cases}$. Then the number of points, where the function $g \\circ f$ is discontinuous, is ___.',
    numericalAnswer: '3',
    explanation:
      'Candidate discontinuity points of $g(f(x))$ are where $f$ is discontinuous ($x = 0$) and where $f(x) = 0$ ($x = -2$ for $x < 0$, and $x = 2$ for $x \\ge 0$):\n- At $x = -2$: $f(-2^-) \\to 0^- \\implies g \\to -2$, while $f(-2^+) \\to 0^+ \\implies g \\to 2$ (discontinuous).\n- At $x = 0$: $f(0^-) = 8 \\implies g(8) = 2\\sqrt{3}$, while $f(0^+) = -4 \\implies g(-4) = (-12)^{1/3}$ (discontinuous).\n- At $x = 2$: $f(2^-) \\to 0^- \\implies g \\to -2$, while $f(2^+) \\to 0^+ \\implies g \\to 2$ (discontinuous).\nTotal points of discontinuity $= 3$.',
  },
  {
    ...base(75, 'Three Dimensional Geometry', 'Square of Area of Parallelogram Formed by Images of Two Points in Lines', 'Challenging', 'numerical'),
    prompt:
      'Let the image of the point $P(0, -5, 0)$ in the line $\\dfrac{x - 1}{2} = \\dfrac{y}{1} = \\dfrac{z + 1}{-2}$ be the point $R$ and the image of the point $Q\\left(0, \\dfrac{-1}{2}, 0\\right)$ in the line $\\dfrac{x - 1}{-1} = \\dfrac{y + 9}{4} = \\dfrac{z + 1}{1}$ be the point $S$. Then the square of the area of the parallelogram $PQRS$ is ___.',
    numericalAnswer: '162',
    explanation:
      'Foot of perpendicular from $P(0,-5,0)$ to $L_1$ is $M_1 = (-1, -1, 1)$ ($\\lambda = -1$). Foot of perpendicular from $Q(0,-1/2,0)$ to $L_2$ is $M_2 = (-1, -1, 1)$ ($\\mu = 2$). Since $M_1 = M_2$, the diagonals $PR$ and $QS$ bisect each other, confirming $PQRS$ is a parallelogram.\nDiagonals: $\\overrightarrow{PR} = 2\\overrightarrow{PM_1} = (-2, 8, 2)$ and $\\overrightarrow{QS} = 2\\overrightarrow{QM_2} = (-2, -1, 2)$.\n$\\overrightarrow{PR} \\times \\overrightarrow{QS} = (18, 0, 18)$, so $\\text{Area} = \\dfrac{1}{2}|\\overrightarrow{PR} \\times \\overrightarrow{QS}| = \\dfrac{18\\sqrt{2}}{2} = 9\\sqrt{2}$.\nSquare of area $= (9\\sqrt{2})^2 = 162$.',
  },
];
