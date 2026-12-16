import type { Question } from '../types/exam';
import { JEE_2026_05APR_S2_TEST_ID } from './jm26Apr05S2Physics';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-05a2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_05APR_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (05 Apr Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_05APR_S2_MATH: Question[] = [
  {
    ...base(51, 'Sequences and Series', 'Quadratic Roots Forming a Geometric Progression with Integer Coefficients', 'Easy'),
    prompt:
      'Let $\\alpha, \\beta$ be the roots of the equation $x^2 - x + p = 0$ and $\\gamma, \\delta$ be the roots of the equation $x^2 - 4x + q = 0$; $p, q \\in \\mathbb{Z}$. If $\\alpha, \\beta, \\gamma, \\delta$ are in G.P., then $|p + q|$ equals:',
    options: ['$16$', '$32$', '$34$', '$38$'],
    correctIndex: 2,
    explanation:
      'Let $\\alpha = a,\\ \\beta = ar,\\ \\gamma = ar^2,\\ \\delta = ar^3$.\nThen $a(1 + r) = 1$ and $ar^2(1 + r) = 4 \\implies r^2 = 4 \\implies r = \\pm 2$.\n- If $r = 2$: $a = 1/3$, giving $p = a^2 r = 2/9 \\notin \\mathbb{Z}$ (rejected).\n- If $r = -2$: $a = -1$, giving $p = a^2 r = -2$ and $q = a^2 r^5 = -32$ (both integers).\n\nHence $|p + q| = |-2 - 32| = 34$.',
  },
  {
    ...base(52, 'Complex Numbers', 'Sum of Squared Moduli of Roots of a Complex Quadratic Equation', 'Easy'),
    prompt:
      'Let $z_1, z_2 \\in \\mathbb{C}$ be the distinct solutions of the equation $z^2 + 4z - (1 + 12i) = 0$. Then $|z_1|^2 + |z_2|^2$ is equal to:',
    options: ['$18$', '$22$', '$29$', '$34$'],
    correctIndex: 3,
    explanation:
      'From Vieta\'s formulas, $z_1 + z_2 = -4$ and $z_1 z_2 = -(1 + 12i)$.\nThen $(z_1 - z_2)^2 = (z_1 + z_2)^2 - 4 z_1 z_2 = 16 + 4 + 48i = 20 + 48i$, so $|z_1 - z_2|^2 = \\sqrt{20^2 + 48^2} = 52$.\n\nBy the parallelogram law:\n$$2(|z_1|^2 + |z_2|^2) = |z_1 + z_2|^2 + |z_1 - z_2|^2 = 16 + 52 = 68 \\implies |z_1|^2 + |z_2|^2 = 34$$',
  },
  {
    ...base(53, 'Permutations and Combinations', 'Selecting Balls with Minimum Count of Each Colour', 'Easy'),
    prompt:
      'A box contains $5$ blue, $6$ yellow and $4$ red balls. The number of ways, of drawing $8$ balls containing at least two balls of each colour, is:',
    options: ['$4100$', '$4140$', '$4230$', '$4290$'],
    correctIndex: 0,
    explanation:
      'With $B + Y + R = 8$ and $B, Y, R \\ge 2$, the six valid distributions $(B, Y, R)$ are:\n- $(2, 2, 4)$: $\\binom{5}{2}\\binom{6}{2}\\binom{4}{4} = 150$\n- $(2, 3, 3)$: $\\binom{5}{2}\\binom{6}{3}\\binom{4}{3} = 800$\n- $(2, 4, 2)$: $\\binom{5}{2}\\binom{6}{4}\\binom{4}{2} = 900$\n- $(3, 2, 3)$: $\\binom{5}{3}\\binom{6}{2}\\binom{4}{3} = 600$\n- $(3, 3, 2)$: $\\binom{5}{3}\\binom{6}{3}\\binom{4}{2} = 1200$\n- $(4, 2, 2)$: $\\binom{5}{4}\\binom{6}{2}\\binom{4}{2} = 450$\n\nTotal ways $= 150 + 800 + 900 + 600 + 1200 + 450 = 4100$.',
  },
  {
    ...base(54, 'Sequences and Series', 'Mean of Selected Arithmetic Means Inserted Between Two Numbers', 'Easy'),
    prompt:
      'Let $A_1, A_2, A_3, \\dots, A_{39}$ be $39$ arithmetic means between the numbers $59$ and $159$. Then the mean of $A_{25}, A_{28}, A_{31}$ and $A_{36}$ is equal to:',
    options: ['$129$', '$136$', '$131.50$', '$134$'],
    correctIndex: 3,
    explanation:
      'Common difference $d = \\dfrac{159 - 59}{39 + 1} = \\dfrac{100}{40} = 2.5$, and $A_k = 59 + kd$.\nThe mean of $A_{25}, A_{28}, A_{31}, A_{36}$ is:\n$$59 + \\frac{25 + 28 + 31 + 36}{4}d = 59 + 30(2.5) = 59 + 75 = 134$$',
  },
  {
    ...base(55, 'Sequences and Series', 'Telescoping Sum via Sophie Germain Factorisation of 1 + 4r^4', 'Moderate'),
    prompt:
      'If the sum of the first $10$ terms of the series\n$$\\frac{1}{1 + 1^4 \\times 4} + \\frac{2}{1 + 2^4 \\times 4} + \\frac{3}{1 + 3^4 \\times 4} + \\frac{4}{1 + 4^4 \\times 4} + \\dots$$\nis $\\dfrac{m}{n}$, $\\gcd(m, n) = 1$, then $m + n$ is equal to:',
    options: ['$256$', '$264$', '$276$', '$284$'],
    correctIndex: 2,
    explanation:
      'Using $1 + 4r^4 = (2r^2 - 2r + 1)(2r^2 + 2r + 1)$, the $r$-th term decomposes as:\n$$T_r = \\frac{r}{1 + 4r^4} = \\frac{1}{4}\\left(\\frac{1}{2r^2 - 2r + 1} - \\frac{1}{2r^2 + 2r + 1}\\right)$$\n\nSince $2(r+1)^2 - 2(r+1) + 1 = 2r^2 + 2r + 1$, the sum telescopes:\n$$S_{10} = \\frac{1}{4}\\left(1 - \\frac{1}{2(10)^2 + 2(10) + 1}\\right) = \\frac{1}{4}\\left(1 - \\frac{1}{221}\\right) = \\frac{55}{221}$$\n\nAs $\\gcd(55, 221) = 1$, $m + n = 55 + 221 = 276$.',
  },
  {
    ...base(56, 'Binomial Theorem', 'Coefficient of x^2 in a Binomial Expansion', 'Easy'),
    prompt:
      'The coefficient of $x^2$ in the expansion of $\\left(2x^2 + \\dfrac{1}{x}\\right)^{10}$, $x \\neq 0$, is:',
    options: ['$3240$', '$3360$', '$3480$', '$3600$'],
    correctIndex: 1,
    explanation:
      'The general term is $T_{r+1} = \\binom{10}{r} 2^{10-r} x^{20 - 3r}$. Setting $20 - 3r = 2$ gives $r = 6$.\nTherefore the coefficient is:\n$$\\binom{10}{6} 2^4 = 210 \\times 16 = 3360$$',
  },
  {
    ...base(57, 'Conic Sections', 'Area of Triangle Formed by Directrix Intercept and a Focal Chord of a Parabola', 'Moderate'),
    prompt:
      'Let the directrix of the parabola $P : y^2 = 8x$, cut $x$-axis at the point $A$. Let $B(\\alpha, \\beta)$, $\\alpha > 1$, be a point on $P$ such that the slope of $AB$ is $3/5$. If $BC$ is a focal chord of $P$, then six times the area of $\\triangle ABC$ is:',
    options: ['$80$', '$160$', '$174$', '$192$'],
    correctIndex: 1,
    explanation:
      'Here $a = 2$, so the directrix $x = -2$ cuts the $x$-axis at $A(-2, 0)$. Parameterising $B(2t_1^2, 4t_1)$:\n$$\\frac{4t_1}{2t_1^2 + 2} = \\frac{3}{5} \\implies 3t_1^2 - 10t_1 + 3 = 0 \\implies t_1 = 3 \\text{ or } \\frac{1}{3}$$\n\nSince $\\alpha = 2t_1^2 > 1$, we take $t_1 = 3$, giving $B(18, 12)$. For the focal chord $BC$, $t_2 = -1/t_1 = -1/3$, so $C(2/9, -4/3)$.\nThe area of $\\triangle ABC$ is:\n$$\\Delta = \\frac{1}{2}\\left|-2\\left(12 + \\frac{4}{3}\\right) + 18\\left(-\\frac{4}{3}\\right) + \\frac{2}{9}(-12)\\right| = \\frac{1}{2}\\left|-\\frac{80}{3} - 24 - \\frac{8}{3}\\right| = \\frac{80}{3}$$\n\nHence $6\\Delta = 6 \\times \\dfrac{80}{3} = 160$.',
  },
  {
    ...base(58, 'Conic Sections', 'Maximum Sum of Distances from Parabola Vertex to Secant Intersections with a Circle', 'Easy'),
    prompt:
      'Let the point $P$ be the vertex of the parabola $y = x^2 - 6x + 12$. If a line passing through the point $P$ intersects the circle $x^2 + y^2 - 2x - 4y + 3 = 0$ at the points $R$ and $S$, then the maximum value of $(PR + PS)^2$ is:',
    options: ['$10$', '$20$', '$25$', '$5$'],
    correctIndex: 1,
    explanation:
      'The parabola $y - 3 = (x - 3)^2$ has vertex $P(3, 3)$, and the circle $(x - 1)^2 + (y - 2)^2 = 2$ has centre $C(1, 2)$ and radius $r = \\sqrt{2}$.\nNotice $PC = \\sqrt{(3-1)^2 + (3-2)^2} = \\sqrt{5} > r$, so $P$ lies outside the circle.\n\nIf $M$ is the midpoint of chord $RS$, then $PR + PS = 2PM = 2\\sqrt{PC^2 - CM^2}$, which is maximised when $CM = 0$ (line passes through $C$):\n$$\\max(PR + PS)^2 = (2\\sqrt{5})^2 = 20$$',
  },
  {
    ...base(59, 'Conic Sections', 'Length of Latus Rectum of a Hyperbola from Eccentricity Equation and Foci', 'Easy'),
    prompt:
      'Let the eccentricity $e$ of a hyperbola satisfy the equation $6e^2 - 11e + 3 = 0$. If the foci of the hyperbola are $(3, 5)$ and $(3, -4)$, then the length of its latus rectum is:',
    options: ['$\\dfrac{11}{3}$', '$\\dfrac{17}{3}$', '$\\dfrac{15}{2}$', '$\\dfrac{17}{2}$'],
    correctIndex: 2,
    explanation:
      'Factoring $(3e - 1)(2e - 3) = 0$ and using $e > 1$ for a hyperbola gives $e = 3/2$.\nDistance between foci $2ae = |5 - (-4)| = 9 \\implies a = 3$, and $b^2 = a^2(e^2 - 1) = 9(5/4) = \\dfrac{45}{4}$.\nLength of latus rectum:\n$$\\frac{2b^2}{a} = \\frac{2(45/4)}{3} = \\frac{15}{2}$$',
  },
  {
    ...base(60, 'Application of Derivatives', 'Number of Real Solutions of a Limit-Defined Cubic Equation with sin x', 'Moderate'),
    prompt:
      'Let $f(x) = \\displaystyle\\lim_{y \\to 0} \\frac{(1 - \\cos(xy))\\tan(xy)}{y^3}$. Then the number of solutions of the equation $f(x) = \\sin x$, $x \\in \\mathbb{R}$ is:',
    options: ['$0$', '$2$', '$3$', '$1$'],
    correctIndex: 2,
    explanation:
      'Evaluating the limit using standard small-angle limits:\n$$f(x) = \\lim_{y \\to 0} \\frac{1 - \\cos(xy)}{(xy)^2} \\cdot \\frac{\\tan(xy)}{xy} \\cdot x^3 = \\frac{x^3}{2}$$\n\nConsider the odd function $g(x) = \\dfrac{x^3}{2} - \\sin x$. Clearly $g(0) = 0$. For $x > 0$, $g\'(x) = \\dfrac{3x^2}{2} - \\cos x$ is strictly increasing since $g\'\'(x) = 3x + \\sin x > 0$, with $g\'(0) = -1 < 0$ and $g\'(\\pi/2) > 0$. Thus $g$ decreases to a negative minimum and then grows to $+\\infty$, giving exactly $1$ positive root and (by oddness) $1$ negative root.\n\nIncluding $x = 0$, there are $3$ real solutions.',
  },
  {
    ...base(61, 'Statistics', 'Median of a Binomial-Frequency Distribution Given Its Mean', 'Moderate'),
    prompt:
      'A variable $X$ takes values $0, 0, 2, 6, 12, 20, \\dots, n(n - 1)$ with frequencies ${}^nC_0, {}^nC_1, {}^nC_2, {}^nC_3, {}^nC_4, {}^nC_5, \\dots, {}^nC_n$, respectively. If the mean of this data is $60$, then its median is:',
    options: ['$56$', '$42$', '$72$', '$90$'],
    correctIndex: 0,
    explanation:
      'Here $x_r = r(r - 1)$ with frequency $f_r = \\binom{n}{r}$, and total frequency $N = 2^n$.\nUsing $r(r - 1)\\binom{n}{r} = n(n - 1)\\binom{n-2}{r-2}$:\n$$\\bar{X} = \\frac{\\sum_{r=2}^n n(n-1)\\binom{n-2}{r-2}}{2^n} = \\frac{n(n - 1) 2^{n-2}}{2^n} = \\frac{n(n - 1)}{4} = 60$$\n\nThus $n(n - 1) = 240 \\implies n = 16$, and $N = 2^{16}$.\nBy symmetry of $\\binom{16}{r}$, the cumulative frequency up to $r = 7$ is $2^{15} - \\frac{1}{2}\\binom{16}{8} < 2^{15}$, while up to $r = 8$ it is $2^{15} + \\frac{1}{2}\\binom{16}{8} > 2^{15}$. Hence both middle observations fall at $r = 8$, giving median $x_8 = 8(7) = 56$.',
  },
  {
    ...base(62, 'Matrices and Determinants', 'Solving a 3x3 Linear System Given Matrix Action on Standard Basis Vectors', 'Easy'),
    prompt:
      'Let $M$ be a $3 \\times 3$ matrix such that $M\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix} = \\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}$, $M\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix} = \\begin{pmatrix}0\\\\1\\\\2\\end{pmatrix}$ and $M\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix} = \\begin{pmatrix}-1\\\\1\\\\1\\end{pmatrix}$. If $M\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix} = \\begin{pmatrix}1\\\\7\\\\11\\end{pmatrix}$, then $x + y + z$ equals:',
    options: ['$4$', '$5$', '$7$', '$11$'],
    correctIndex: 1,
    explanation:
      'The columns of $M$ are the images of the standard basis vectors, yielding the linear system:\n$$x - z = 1, \\qquad 2x + y + z = 7, \\qquad 3x + 2y + z = 11$$\n\nSubtracting the second from the third gives $x + y = 4$, and adding the first and second gives $3x + y = 8$. Hence $2x = 4 \\implies x = 2$, $y = 2$, and $z = 1$. Therefore $x + y + z = 5$.',
  },
  {
    ...base(63, 'Matrices and Determinants', 'Summation of a Determinant Function Over Natural Numbers', 'Moderate'),
    prompt:
      'If $f : \\mathbb{N} \\to \\mathbb{Z}$ is defined by\n$$f(n) = \\begin{vmatrix}n & -1 & -5\\\\-2n^2 & 3(2k+1) & 2k+1\\\\-3n^3 & 3k(2k+1) & 3k(k+2)+1\\end{vmatrix},\\ k \\in \\mathbb{N},$$\nand $\\displaystyle\\sum_{n=1}^k f(n) = 98$, then $k$ is equal to:',
    options: ['$3$', '$4$', '$5$', '$6$'],
    correctIndex: 0,
    explanation:
      'Summing only the $n$-dependent first column:\n$$S = \\begin{vmatrix}\\frac{k(k+1)}{2} & -1 & -5\\\\-\\frac{k(k+1)(2k+1)}{3} & 3(2k+1) & 2k+1\\\\-\\frac{3k^2(k+1)^2}{4} & 3k(2k+1) & 3k^2+6k+1\\end{vmatrix} = \\frac{k(k+1)}{12}\\begin{vmatrix}6 & -1 & -5\\\\-4(2k+1) & 3(2k+1) & 2k+1\\\\-9k(k+1) & 3k(2k+1) & 3k^2+6k+1\\end{vmatrix}$$\n\nApplying $C_1 \\to C_1 + C_2 + C_3$ reduces the first column to $[0,\\ 0,\\ 1]^T$. Expanding along $C_1$:\n$$S = \\frac{k(k+1)}{12}\\bigl(-(2k+1) + 15(2k+1)\\bigr) = 7 \\cdot \\frac{k(k+1)(2k+1)}{6} = 98$$\n\nThus $\\dfrac{k(k+1)(2k+1)}{6} = 14$, which is satisfied by $k = 3$ ($1^2 + 2^2 + 3^2 = 14$).',
  },
  {
    ...base(64, 'Differential Equations', 'Difference of Two Functions with Identical Second Derivatives', 'Easy'),
    prompt:
      'Let $f(x)$ and $g(x)$ be twice differentiable functions satisfying $f\'\'(x) = g\'\'(x)$ for all $x \\in \\mathbb{R}$, $f\'(1) = 2g\'(1) = 4$ and $g(2) = 3f(2) = 9$. Then $f(25) - g(25)$ is equal to:',
    options: ['$20$', '$40$', '$-20$', '$-40$'],
    correctIndex: 1,
    explanation:
      'Let $h(x) = f(x) - g(x)$. Since $h\'\'(x) = 0$, $h\'(x)$ is constant and equals $h\'(1) = f\'(1) - g\'(1) = 4 - 2 = 2$.\nThus $h(x) = 2x + c$. Using $f(2) = 3$ and $g(2) = 9$, $h(2) = -6 \\implies 4 + c = -6 \\implies c = -10$.\n\nHence $h(x) = 2x - 10$, giving $f(25) - g(25) = 2(25) - 10 = 40$.',
  },
  {
    ...base(65, 'Differential Equations', 'Solving an Integral Equation via First-Order Linear ODE', 'Moderate'),
    prompt:
      'Let $f : [1, \\infty) \\to \\mathbb{R}$ be a differentiable function defined as\n$$f(x) = \\int_1^x f(t)\\,dt + (1 - x)(\\log_e x - 1) + e.$$\nThen the value of $f(f(1))$ is:',
    options: ['$(1 + e^e)$', '$(1 + e)$', '$(1 + e + e^e)$', '$(1 + 2e)$'],
    correctIndex: 0,
    explanation:
      'Setting $x = 1$ gives $f(1) = e$. Differentiating both sides using the Leibniz rule:\n$$f\'(x) = f(x) - (\\log_e x - 1) + \\frac{1 - x}{x} = f(x) + \\frac{1}{x} - \\log_e x$$\n\nMultiplying by the integrating factor $e^{-x}$:\n$$\\frac{d}{dx}\\bigl(e^{-x} f(x)\\bigr) = e^{-x}\\left(\\frac{1}{x} - \\log_e x\\right) = \\frac{d}{dx}\\bigl(e^{-x}\\log_e x\\bigr)$$\n\nIntegrating gives $f(x) = \\log_e x + C e^x$. From $f(1) = e$, we get $C = 1$, so $f(x) = \\log_e x + e^x$.\nTherefore $f(f(1)) = f(e) = \\log_e e + e^e = 1 + e^e$.',
  },
  {
    ...base(66, 'Definite Integration', 'AM-GM Minimum Parameter Combined with an Exponential Definite Integral', 'Moderate'),
    prompt:
      'Let $(2^{1 - a} + 2^{1 + a}),\\ f(a),\\ (3^a + 3^{-a})$ be in A.P. and $\\alpha$ be the minimum value of $f(a)$. Then the value of the integral $\\displaystyle\\int_{\\log_e(\\alpha - 1)}^{\\log_e(\\alpha)} \\frac{dx}{(e^{2x} - e^{-2x})}$ is:',
    options: [
      '$\\dfrac{1}{2}\\log_e\\left(\\dfrac{4}{3}\\right)$',
      '$\\dfrac{1}{4}\\log_e\\left(\\dfrac{4}{3}\\right)$',
      '$\\dfrac{1}{2}\\log_e\\left(\\dfrac{8}{5}\\right)$',
      '$\\dfrac{1}{4}\\log_e\\left(\\dfrac{8}{5}\\right)$',
    ],
    correctIndex: 1,
    explanation:
      'From the A.P. condition:\n$$f(a) = (2^a + 2^{-a}) + \\frac{1}{2}(3^a + 3^{-a}) \\ge 2 + \\frac{1}{2}(2) = 3$$\nwith equality at $a = 0$, so $\\alpha = 3$.\n\nNow evaluate $I = \\int_{\\log_e 2}^{\\log_e 3} \\dfrac{e^{2x}}{e^{4x} - 1}\\,dx$. Substituting $t = e^{2x}$ ($dt = 2e^{2x}\\,dx$, limits $t = 4$ to $9$):\n$$I = \\frac{1}{2}\\int_4^9 \\frac{dt}{t^2 - 1} = \\frac{1}{4}\\left[\\log_e\\frac{t - 1}{t + 1}\\right]_4^9 = \\frac{1}{4}\\left(\\log_e\\frac{8}{10} - \\log_e\\frac{3}{5}\\right) = \\frac{1}{4}\\log_e\\left(\\frac{4}{3}\\right)$$',
  },
  {
    ...base(67, 'Vector Algebra', 'Expressing Vector PM in Terms of Position Vectors a and b', 'Easy'),
    prompt:
      'Let $O$ be the origin, $\\overrightarrow{OP} = \\vec{a}$ and $\\overrightarrow{OQ} = \\vec{b}$. If $R$ is the point on $\\overrightarrow{OP}$ such that $\\overrightarrow{OP} = 5\\overrightarrow{OR}$, and $M$ is the point such that $\\overrightarrow{OQ} = 5\\overrightarrow{RM}$, then $\\overrightarrow{PM}$ is equal to:',
    options: [
      '$\\dfrac{1}{5}(\\vec{a} - 4\\vec{b})$',
      '$\\dfrac{1}{5}(\\vec{b} - 4\\vec{a})$',
      '$\\dfrac{1}{5}(-\\vec{a} + 4\\vec{b})$',
      '$\\dfrac{1}{5}(-\\vec{b} + 4\\vec{a})$',
    ],
    correctIndex: 1,
    explanation:
      'We have $\\overrightarrow{OR} = \\dfrac{\\vec{a}}{5}$ and $\\overrightarrow{RM} = \\dfrac{\\vec{b}}{5}$, so $\\overrightarrow{OM} = \\overrightarrow{OR} + \\overrightarrow{RM} = \\dfrac{\\vec{a} + \\vec{b}}{5}$.\nTherefore:\n$$\\overrightarrow{PM} = \\overrightarrow{OM} - \\overrightarrow{OP} = \\frac{\\vec{a} + \\vec{b}}{5} - \\vec{a} = \\frac{1}{5}(\\vec{b} - 4\\vec{a})$$',
  },
  {
    ...base(68, 'Three Dimensional Geometry', 'Distance from the Image of a Point in a 3D Line', 'Easy'),
    prompt:
      'If the distance of the point $(a, 2, 5)$ from the image of the point $(1, 2, 7)$ in the line $\\dfrac{x}{1} = \\dfrac{y - 1}{1} = \\dfrac{z - 2}{2}$ is $4$, then the sum of all possible values of $a$ is equal to:',
    options: ['$11$', '$9$', '$6$', '$4$'],
    correctIndex: 2,
    explanation:
      'Let $F(\\lambda, \\lambda + 1, 2\\lambda + 2)$ be the foot of perpendicular from $P(1, 2, 7)$ to the line. From $\\overrightarrow{PF} \\cdot (1, 1, 2) = 0$:\n$$(\\lambda - 1) + (\\lambda - 1) + 2(2\\lambda - 5) = 0 \\implies 6\\lambda = 12 \\implies \\lambda = 2$$\n\nThus $F = (2, 3, 6)$, and the image of $P$ is $P\' = 2F - P = (3, 4, 5)$.\nFrom $(a - 3)^2 + (2 - 4)^2 + (5 - 5)^2 = 16$, we get $(a - 3)^2 = 12 \\implies a^2 - 6a - 3 = 0$, whose sum of roots is $6$.',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Centroid of a Triangle Whose Two Vertices Lie on a Line at Fixed Distance from the Third', 'Easy'),
    prompt:
      'Let a triangle $PQR$ be such that $P$ and $Q$ lie on the line $\\dfrac{x + 3}{8} = \\dfrac{y - 4}{2} = \\dfrac{z + 1}{2}$ and are at a distance of $6$ units from $R(1, 2, 3)$. If $(\\alpha, \\beta, \\gamma)$ is the centroid of $\\triangle PQR$, then $\\alpha + \\beta + \\gamma$ is equal to:',
    options: ['$4$', '$5$', '$6$', '$8$'],
    correctIndex: 2,
    explanation:
      'Parameterising the line as $S(4\\lambda - 3,\\ \\lambda + 4,\\ \\lambda - 1)$ and setting $RS^2 = 36$:\n$$(4\\lambda - 4)^2 + (\\lambda + 2)^2 + (\\lambda - 4)^2 = 36 \\implies 18\\lambda^2 - 36\\lambda = 0 \\implies \\lambda = 0, 2$$\n\nThis gives $P(-3, 4, -1)$ and $Q(5, 6, 1)$. The centroid of $\\triangle PQR$ with $R(1, 2, 3)$ is:\n$$(\\alpha, \\beta, \\gamma) = \\left(\\frac{-3 + 5 + 1}{3},\\ \\frac{4 + 6 + 2}{3},\\ \\frac{-1 + 1 + 3}{3}\\right) = (1, 4, 1)$$\n\nHence $\\alpha + \\beta + \\gamma = 1 + 4 + 1 = 6$.',
  },
  {
    ...base(70, 'Probability', 'Law of Total Probability for Winning a Tournament Under Two Captaincy Choices', 'Easy'),
    prompt:
      'The probabilities that players $A$ and $B$ of a team are selected for the captaincy for a tournament are $0.6$ and $0.4$, respectively. If $A$ is selected the captain, the probability that the team wins the tournament is $0.8$ and if $B$ is selected the captain, the probability that the team wins the tournament is $0.7$. Then the probability, that the team wins the tournament, is:',
    options: ['$0.74$', '$0.76$', '$0.72$', '$0.78$'],
    correctIndex: 1,
    explanation:
      'By the law of total probability:\n$$P(\\text{Win}) = P(A)P(W \\mid A) + P(B)P(W \\mid B) = (0.6)(0.8) + (0.4)(0.7) = 0.48 + 0.28 = 0.76$$',
  },
  {
    ...base(71, 'Trigonometric Equations', 'Number of Solutions of a Cosine-Product Equation in [-pi, pi]', 'Moderate', 'numerical'),
    prompt:
      'If $S = \\left\\{\\theta \\in [-\\pi, \\pi] : \\cos\\theta\\cos\\dfrac{5\\theta}{2} = \\cos 7\\theta\\cos\\dfrac{7\\theta}{2}\\right\\}$, then $n(S)$ is equal to ___.',
    numericalAnswer: '19',
    explanation:
      'Applying $2\\cos A\\cos B = \\cos(A + B) + \\cos(A - B)$ to both sides:\n$$\\cos\\frac{7\\theta}{2} + \\cos\\frac{3\\theta}{2} = \\cos\\frac{21\\theta}{2} + \\cos\\frac{7\\theta}{2} \\implies \\cos\\frac{21\\theta}{2} - \\cos\\frac{3\\theta}{2} = 0$$\n$$-2\\sin(6\\theta)\\sin\\left(\\frac{9\\theta}{2}\\right) = 0$$\n\n- $\\sin(6\\theta) = 0 \\implies \\theta = \\dfrac{n\\pi}{6}$, $n \\in \\{-6, \\dots, 6\\}$ ($13$ solutions).\n- $\\sin(9\\theta/2) = 0 \\implies \\theta = \\dfrac{2m\\pi}{9}$, $m \\in \\{-4, \\dots, 4\\}$ ($9$ solutions).\n- Common solutions satisfy $3n = 4m$, giving $m \\in \\{-3, 0, 3\\}$ ($3$ common solutions).\n\nBy inclusion-exclusion, $n(S) = 13 + 9 - 3 = 19$.',
  },
  {
    ...base(72, 'Straight Lines', 'Reflection of Two Rays from a Mirror Line', 'Challenging', 'numerical'),
    prompt:
      'From the point $(-1, -1)$, two rays are sent making angles of $45^\\circ$ with the line $x + y = 0$. These rays get reflected from the mirror $x + 2y = 1$. If the equations of the reflected rays are $ax + by = 9$ and $cx + dy = 7$, $a, b, c, d \\in \\mathbb{Z}$, then the value of $ad + bc$ is ___.',
    numericalAnswer: '7',
    explanation:
      'Lines making $45^\\circ$ with $x + y = 0$ (slope $-1$) are horizontal ($m = 0$) and vertical ($m = \\infty$). Passing through $P(-1, -1)$, the two incident rays are $y = -1$ and $x = -1$, meeting the mirror $x + 2y = 1$ at $A(3, -1)$ and $B(-1, 1)$ respectively.\n\nThe image of $P(-1, -1)$ in the mirror $x + 2y - 1 = 0$ is:\n$$\\frac{x\' + 1}{1} = \\frac{y\' + 1}{2} = -2\\frac{-1 - 2 - 1}{5} = \\frac{8}{5} \\implies P\' = \\left(\\frac{3}{5},\\ \\frac{11}{5}\\right)$$\n\n- Reflected ray $P\'A$: slope $= -4/3 \\implies 4x + 3y = 9$ ($a = 4,\\ b = 3$).\n- Reflected ray $P\'B$: slope $= 3/4 \\implies -3x + 4y = 7$ ($c = -3,\\ d = 4$).\n\nTherefore $ad + bc = (4)(4) + (3)(-3) = 16 - 9 = 7$.',
  },
  {
    ...base(73, 'Sets, Relations and Functions', 'Counting Elements in a Divisibility Relation on Cartesian Product', 'Moderate', 'numerical'),
    prompt:
      'Let $A = \\{1, 4, 7\\}$ and $B = \\{2, 3, 8\\}$. Then the number of elements, in the relation\n$$R = \\bigl\\{((a_1, b_1), (a_2, b_2)) \\in (A \\times B) \\times (A \\times B) : a_1 + b_2 \\text{ divides } a_2 + b_1\\bigr\\}$$\nis ___.',
    numericalAnswer: '18',
    explanation:
      'Since $(a_1, b_2)$ and $(a_2, b_1)$ range independently over $A \\times B$, let $x = a_1 + b_2$ and $y = a_2 + b_1$. The $9$ sums in $A + B$ are $3, 4, 9, 6, 7, 12, 9, 10, 15$ (so $9$ occurs with multiplicity $2$, and each of $3, 4, 6, 7, 10, 12, 15$ occurs once).\n\nCounting ordered pairs with $x \\mid y$ (weighted by multiplicities):\n- $x = 3$ divides $3, 6, 9(\\times 2), 12, 15 \\to 1 \\times 6 = 6$\n- $x = 4$ divides $4, 12 \\to 1 \\times 2 = 2$\n- $x = 6$ divides $6, 12 \\to 1 \\times 2 = 2$\n- $x = 7$ divides $7 \\to 1$\n- $x = 9$ (mult. 2) divides $9$ (mult. 2) $\\to 2 \\times 2 = 4$\n- $x = 10, 12, 15$ divide only themselves $\\to 1 + 1 + 1 = 3$\n\nTotal elements in $R = 6 + 2 + 2 + 1 + 4 + 3 = 18$.',
  },
  {
    ...base(74, 'Application of Integrals', 'Functional Equation Maximum Linked to Area Between Parabola and Cubic', 'Moderate', 'numerical'),
    prompt:
      'Let $f : \\mathbb{R} \\to \\mathbb{R}$ be a function such that $f(x) + 3f\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin x$, $x \\in \\mathbb{R}$. Let the maximum value of $f$ on $\\mathbb{R}$ be $\\alpha$. If the area of the region bounded by the curves $g(x) = x^2$ and $h(x) = \\beta x^3$, $\\beta > 0$, is $\\alpha^2$, then $30\\beta^3$ is equal to ___.',
    numericalAnswer: '16',
    explanation:
      'Replacing $x$ by $\\dfrac{\\pi}{2} - x$ gives $f\\left(\\dfrac{\\pi}{2} - x\\right) + 3f(x) = \\cos x$. Eliminating $f\\left(\\dfrac{\\pi}{2} - x\\right)$:\n$$8f(x) = 3\\cos x - \\sin x \\implies f(x) = \\frac{3\\cos x - \\sin x}{8}$$\n\nIts maximum value is $\\alpha = \\dfrac{\\sqrt{3^2 + (-1)^2}}{8} = \\dfrac{\\sqrt{10}}{8}$, so $\\alpha^2 = \\dfrac{10}{64} = \\dfrac{5}{32}$.\n\nThe curves $y = x^2$ and $y = \\beta x^3$ intersect at $x = 0$ and $x = 1/\\beta$. The enclosed area is:\n$$\\int_0^{1/\\beta} (x^2 - \\beta x^3)\\,dx = \\frac{1}{3\\beta^3} - \\frac{1}{4\\beta^3} = \\frac{1}{12\\beta^3} = \\frac{5}{32}$$\n\nHence $\\beta^3 = \\dfrac{32}{60} = \\dfrac{8}{15}$, giving $30\\beta^3 = 16$.',
  },
  {
    ...base(75, 'Differential Equations', 'First-Order Linear Differential Equation with Tangent and Secant Terms', 'Challenging', 'numerical'),
    prompt:
      'Let $y = y(x)$ be the solution of the differential equation $(\\tan x)^{1/2}\\,dy = \\bigl(\\sec^3 x - (\\tan x)^{3/2} y\\bigr)\\,dx$, $0 < x < \\dfrac{\\pi}{2}$, $y\\left(\\dfrac{\\pi}{4}\\right) = \\dfrac{6\\sqrt{2}}{5}$. If $y\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{4}{5}\\alpha$, then $\\alpha^4$ equals ___.',
    numericalAnswer: '48',
    explanation:
      'Dividing by $(\\tan x)^{1/2}\\,dx$ gives the linear ODE:\n$$\\frac{dy}{dx} + (\\tan x)y = \\frac{\\sec^3 x}{(\\tan x)^{1/2}}$$\n\nWith integrating factor $e^{\\int \\tan x\\,dx} = \\sec x$, substituting $t = \\tan x$ ($dt = \\sec^2 x\\,dx$):\n$$y\\sec x = \\int \\frac{(1 + \\tan^2 x)\\sec^2 x}{(\\tan x)^{1/2}}\\,dx = \\int (t^{-1/2} + t^{3/2})\\,dt = 2(\\tan x)^{1/2} + \\frac{2}{5}(\\tan x)^{5/2} + C$$\n\nFrom $y(\\pi/4) = 6\\sqrt{2}/5$, we get $\\dfrac{12}{5} = 2 + \\dfrac{2}{5} + C \\implies C = 0$.\nAt $x = \\pi/3$ ($\\tan(\\pi/3) = \\sqrt{3},\\ \\sec(\\pi/3) = 2$):\n$$2y\\left(\\frac{\\pi}{3}\\right) = 2(3^{1/4}) + \\frac{2}{5}(3^{5/4}) = \\frac{16}{5}\\cdot 3^{1/4} \\implies y\\left(\\frac{\\pi}{3}\\right) = \\frac{8}{5}\\cdot 3^{1/4}$$\n\nEquating to $\\dfrac{4}{5}\\alpha$ yields $\\alpha = 2 \\cdot 3^{1/4} \\implies \\alpha^4 = 16 \\times 3 = 48$.',
  },
];
