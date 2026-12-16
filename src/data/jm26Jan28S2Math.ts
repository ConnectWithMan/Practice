import type { Question } from '../types/exam';
import { JEE_2026_28JAN_S2_TEST_ID } from './jm26Jan28S2Physics';

const IMG = '/assets/jee-main-2026-28jan-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-28j2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_28JAN_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Mathematics',
  section: 'Mathematics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (28 Jan Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_28JAN_S2_MATH: Question[] = [
  {
    ...base(51, 'Complex Numbers', 'Maximum Distance Between a Disc and an Ellipse in the Argand Plane', 'Moderate'),
    prompt:
      'Let $A = \\{z \\in \\mathbb{C} : |z - 2| \\le 4\\}$ and $B = \\{z \\in \\mathbb{C} : |z - 2| + |z + 2| = 5\\}$. Then $\\max\\{|z_1 - z_2| : z_1 \\in A \\text{ and } z_2 \\in B\\}$ is:',
    options: ['$\\dfrac{17}{2}$', '$8$', '$9$', '$\\dfrac{15}{2}$'],
    correctIndex: 0,
    explanation:
      '- Region $A$ is the closed disc centred at $(2, 0)$ of radius $4$, extending rightmost to $z_1 = 6$ on the real axis.\n- Curve $B$ is the ellipse with foci $(\\pm 2, 0)$ and major axis $2a = 5$, so $a = \\dfrac{5}{2}$ and $b = \\sqrt{\\frac{25}{4} - 4} = \\dfrac{3}{2}$, extending leftmost to $z_2 = -\\dfrac{5}{2}$ on the real axis.\n\nSince every point $z_1 \\in A$ satisfies $|z_1 - 2| \\le 4$, the maximum of $|z_1 - z_2|$ occurs when $z_2$ is farthest from $(2, 0)$ (which on the ellipse is $z_2 = -\\dfrac{5}{2}$ at distance $2 + \\dfrac{5}{2} = \\dfrac{9}{2}$) and $z_1 = 6$ lies directly opposite:\n$$\\max |z_1 - z_2| = 6 - \\left(-\\frac{5}{2}\\right) = \\frac{17}{2}$$',
    explanationImageUrl: `${IMG}/q51-sol.png`,
  },
  {
    ...base(52, 'Sequences and Series', 'Geometric Progression Sum with Powers of 2 and 3', 'Easy'),
    prompt:
      '$\\dfrac{6}{3^{26}} + \\dfrac{10 \\cdot 1}{3^{25}} + \\dfrac{10 \\cdot 2}{3^{24}} + \\dfrac{10 \\cdot 2^2}{3^{23}} + \\dots + \\dfrac{10 \\cdot 2^{24}}{3}$ is equal to:',
    options: ['$2^{26}$', '$3^{25}$', '$3^{26}$', '$2^{25}$'],
    correctIndex: 0,
    explanation:
      'Factor out $\\dfrac{10}{3^{25}}$ from the geometric progression terms (ratio $r = 2 \\times 3 = 6$, $25$ terms):\n$$S = \\frac{6}{3^{26}} + \\frac{10}{3^{25}}\\sum_{k=0}^{24} 6^k = \\frac{2}{3^{25}} + \\frac{10}{3^{25}}\\cdot\\frac{6^{25} - 1}{6 - 1}$$\n$$S = \\frac{2 + 2(6^{25} - 1)}{3^{25}} = \\frac{2 \\cdot 6^{25}}{3^{25}} = 2 \\cdot 2^{25} = 2^{26}$$',
  },
  {
    ...base(53, 'Quadratic Equations', 'Roots of a Quadratic Equation with AP and Harmonic Mean Condition', 'Moderate'),
    prompt:
      'Let the arithmetic mean of $\\dfrac{1}{a}$ and $\\dfrac{1}{b}$ be $\\dfrac{5}{16}$, $a > 2$. If $\\alpha$ is such that $a, 4, \\alpha, b$ are in A.P., then the equation $\\alpha x^2 - ax + 2(\\alpha - 2b) = 0$ has:',
    options: [
      'one root in $(0, 2)$ and another in $(-4, -2)$',
      'one root in $(1, 4)$ and another in $(-2, 0)$',
      'both roots in the interval $(-2, 0)$',
      'complex roots of magnitude less than $2$',
    ],
    correctIndex: 1,
    explanation:
      'Since $a, 4, \\alpha, b$ are in A.P., we have $\\alpha = 8 - a$ and $b = 12 - 2a$.\n\nGiven $\\dfrac{1}{2}\\left(\\dfrac{1}{a} + \\dfrac{1}{b}\\right) = \\dfrac{5}{16} \\implies \\dfrac{a + b}{ab} = \\dfrac{5}{8}$:\n$$\\frac{12 - a}{a(12 - 2a)} = \\frac{5}{8} \\implies 96 - 8a = 60a - 10a^2 \\implies 5a^2 - 34a + 48 = 0$$\n$$(5a - 24)(a - 2) = 0$$\n\nSince $a > 2$, we get $a = \\dfrac{24}{5}$, $\\alpha = 8 - \\dfrac{24}{5} = \\dfrac{16}{5}$, and $b = 12 - \\dfrac{48}{5} = \\dfrac{12}{5}$. Substituting into $\\alpha x^2 - ax + 2(\\alpha - 2b) = 0$:\n$$\\frac{16}{5}x^2 - \\frac{24}{5}x + 2\\left(\\frac{16}{5} - \\frac{24}{5}\\right) = 0 \\implies 2x^2 - 3x - 2 = 0 \\implies (2x + 1)(x - 2) = 0$$\n\nThe roots are $x = 2 \\in (1, 4)$ and $x = -\\dfrac{1}{2} \\in (-2, 0)$.',
  },
  {
    ...base(54, 'Binomial Theorem', 'Sum of Coefficients in a Geometric Series of Binomials', 'Easy'),
    prompt:
      'The sum of the coefficients of $x^{499}$ and $x^{500}$ in $(1 + x)^{1000} + x(1 + x)^{999} + x^2(1 + x)^{998} + \\dots + x^{1000}$ is:',
    options: ['${}^{1002}C_{500}$', '${}^{1002}C_{501}$', '${}^{1001}C_{501}$', '${}^{1000}C_{501}$'],
    correctIndex: 0,
    explanation:
      'Summing the finite G.P. of $1001$ terms with first term $(1 + x)^{1000}$ and ratio $\\dfrac{x}{1 + x}$:\n$$S = (1 + x)^{1000}\\frac{1 - \\left(\\frac{x}{1 + x}\\right)^{1001}}{1 - \\frac{x}{1 + x}} = (1 + x)^{1001} - x^{1001}$$\n\nSum of coefficients of $x^{499}$ and $x^{500}$:\n$${}^{1001}C_{499} + {}^{1001}C_{500} = {}^{1002}C_{500}$$',
  },
  {
    ...base(55, 'Binomial Theorem', 'Divisibility by 7 and Parity of Integral Part of Binomial Power', 'Moderate'),
    prompt:
      'Given below are two statements:\nStatement I: $25^{13} + 20^{13} + 8^{13} + 3^{13}$ is divisible by $7$.\nStatement II: The integral part of $(7 + 4\\sqrt{3})^{25}$ is an odd number.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
    ],
    correctIndex: 1,
    explanation:
      '**Statement I:** Since $13$ is odd, $a^{13} + b^{13}$ is divisible by $a + b$. Grouping $(25^{13} + 3^{13}) + (20^{13} + 8^{13})$, both $25 + 3 = 28$ and $20 + 8 = 28$ are divisible by $7$. Hence **Statement I is true**.\n\n**Statement II:** Let $I + f = (7 + 4\\sqrt{3})^{25}$ and $f\' = (7 - 4\\sqrt{3})^{25} \\in (0, 1)$. Adding gives:\n$$I + f + f\' = 2\\sum_{r=0}^{12} \\binom{25}{2r} 7^{25 - 2r} (4\\sqrt{3})^{2r} = \\text{even integer}$$\nSince $0 < f + f\' < 2$ and $f + f\'$ must be an integer, $f + f\' = 1$, so $I = (\\text{even}) - 1$ is **odd**. Hence **Statement II is true**.',
  },
  {
    ...base(56, 'Circles', 'Locus of Intersection of Chords on a Circle', 'Moderate'),
    prompt:
      'Let the circle $x^2 + y^2 = 4$ intersect the $x$-axis at the points $A(a, 0),\\; a > 0$ and $B(b, 0)$. Let $P(2\\cos\\alpha, 2\\sin\\alpha),\\; 0 < \\alpha < \\dfrac{\\pi}{2}$ and $Q(2\\cos\\beta, 2\\sin\\beta)$ be two points such that $(\\alpha - \\beta) = \\dfrac{\\pi}{2}$. Then the point of intersection of $AQ$ and $BP$ lies on:',
    options: [
      '$x^2 + y^2 - 4y - 4 = 0$',
      '$x^2 + y^2 - 4x - 4y = 0$',
      '$x^2 + y^2 - 4x - 4 = 0$',
      '$x^2 + y^2 - 4x - 4y - 4 = 0$',
    ],
    correctIndex: 0,
    explanation:
      'Here $A = (2, 0)$ and $B = (-2, 0)$. Let $R(h, k)$ be the intersection of $AQ$ and $BP$.\n\nSlope of $BP$:\n$$m_{BP} = \\frac{k}{h + 2} = \\frac{2\\sin\\alpha}{2\\cos\\alpha + 2} = \\tan\\frac{\\alpha}{2}$$\n\nSlope of $AQ$:\n$$m_{AQ} = \\frac{k}{h - 2} = \\frac{2\\sin\\beta}{2\\cos\\beta - 2} = -\\cot\\frac{\\beta}{2} \\implies \\tan\\frac{\\beta}{2} = \\frac{2 - h}{k}$$\n\nSince $\\dfrac{\\alpha - \\beta}{2} = \\dfrac{\\pi}{4}$, taking tangent:\n$$\\tan\\left(\\frac{\\alpha}{2} - \\frac{\\beta}{2}\\right) = 1 \\implies \\frac{\\frac{k}{h+2} - \\frac{2-h}{k}}{1 + \\frac{k}{h+2}\\cdot\\frac{2-h}{k}} = 1$$\n$$\\frac{k^2 + h^2 - 4}{k(h + 2) + k(2 - h)} = 1 \\implies \\frac{h^2 + k^2 - 4}{4k} = 1 \\implies h^2 + k^2 - 4k - 4 = 0$$\n\nHence $R$ lies on $x^2 + y^2 - 4y - 4 = 0$.',
  },
  {
    ...base(57, 'Conic Sections', 'Centroid and Chord Length of a Triangle Inscribed in a Parabola', 'Moderate'),
    prompt:
      'Let $A$ be the focus of the parabola $y^2 = 8x$. Let the line $y = mx + c$ intersect the parabola at two distinct points $B$ and $C$. If the centroid of the triangle $ABC$ is $\\left(\\dfrac{7}{3}, \\dfrac{4}{3}\\right)$, then $(BC)^2$ is equal to:',
    options: ['$80$', '$41$', '$89$', '$32$'],
    correctIndex: 0,
    explanation:
      'The focus of $y^2 = 8x$ ($a = 2$) is $A(2, 0)$. Let $B(2t_1^2, 4t_1)$ and $C(2t_2^2, 4t_2)$.\n\nFrom the centroid coordinates $\\left(\\dfrac{7}{3}, \\dfrac{4}{3}\\right)$:\n$$\\frac{2 + 2t_1^2 + 2t_2^2}{3} = \\frac{7}{3} \\implies t_1^2 + t_2^2 = \\frac{5}{2}$$\n$$\\frac{0 + 4t_1 + 4t_2}{3} = \\frac{4}{3} \\implies t_1 + t_2 = 1$$\n\nThen $2t_1 t_2 = (t_1 + t_2)^2 - (t_1^2 + t_2^2) = 1 - \\dfrac{5}{2} = -\\dfrac{3}{2}$, and:\n$$(t_1 - t_2)^2 = (t_1^2 + t_2^2) - 2t_1 t_2 = \\frac{5}{2} + \\frac{3}{2} = 4$$\n\nTherefore:\n$$(BC)^2 = 4(t_1^2 - t_2^2)^2 + 16(t_1 - t_2)^2 = 4(t_1 + t_2)^2(t_1 - t_2)^2 + 16(t_1 - t_2)^2 = 4(1)(4) + 16(4) = 80$$',
    explanationImageUrl: `${IMG}/q57-sol.png`,
  },
  {
    ...base(58, 'Conic Sections', 'Confocal Ellipse and Hyperbola', 'Easy'),
    prompt:
      'Let the ellipse $E : \\dfrac{x^2}{144} + \\dfrac{y^2}{169} = 1$ and the hyperbola $H : \\dfrac{x^2}{16} - \\dfrac{y^2}{\\lambda^2} = -1$ have the same foci. If $e$ and $L$ respectively denote the eccentricity and the length of the latus rectum of $H$, then the value of $24(e + L)$ is:',
    options: ['$148$', '$126$', '$67$', '$296$'],
    correctIndex: 3,
    explanation:
      'For ellipse $E$, the major axis lies along the $y$-axis with $c = \\sqrt{169 - 144} = 5$, so foci are $(0, \\pm 5)$.\n\nFor conjugate hyperbola $H : \\dfrac{y^2}{\\lambda^2} - \\dfrac{x^2}{16} = 1$, foci are $(0, \\pm\\sqrt{\\lambda^2 + 16}) = (0, \\pm 5) \\implies \\lambda^2 = 9 \\implies \\lambda = 3$.\n\nThus for $H$: $e = \\dfrac{5}{3}$ and $L = \\dfrac{2(16)}{3} = \\dfrac{32}{3}$. Therefore:\n$$24(e + L) = 24\\left(\\frac{5}{3} + \\frac{32}{3}\\right) = 8 \\times 37 = 296$$',
  },
  {
    ...base(59, 'Conic Sections', 'Latus Rectum of an Ellipse from Center, Focus, and Vertex', 'Easy'),
    prompt:
      'An ellipse has its center at $(1, -2)$, one focus at $(3, -2)$ and one vertex at $(5, -2)$. Then the length of its latus rectum is:',
    options: ['$6$', '$4\\sqrt{3}$', '$\\dfrac{16}{\\sqrt{3}}$', '$6\\sqrt{3}$'],
    correctIndex: 0,
    explanation:
      'Center $C(1, -2)$, focus $F(3, -2)$, and vertex $V(5, -2)$ all lie on the horizontal line $y = -2$.\n- $c = CF = 3 - 1 = 2$\n- $a = CV = 5 - 1 = 4$\n- $b^2 = a^2 - c^2 = 16 - 4 = 12$\n\nLength of latus rectum:\n$$L = \\frac{2b^2}{a} = \\frac{2(12)}{4} = 6$$',
  },
  {
    ...base(60, 'Inverse Trigonometric Functions', 'Evaluating Tangent of Difference of Double Inverse Trig Angles', 'Easy'),
    prompt:
      'Considering the principal values of inverse trigonometric functions, the value of the expression $\\tan\\!\\left(2\\sin^{-1}\\!\\left(\\dfrac{2}{\\sqrt{13}}\\right) - 2\\cos^{-1}\\!\\left(\\dfrac{3}{\\sqrt{10}}\\right)\\right)$ is equal to:',
    options: ['$\\dfrac{16}{63}$', '$-\\dfrac{33}{56}$', '$-\\dfrac{16}{63}$', '$\\dfrac{33}{56}$'],
    correctIndex: 3,
    explanation:
      'Let $\\alpha = \\sin^{-1}\\!\\left(\\dfrac{2}{\\sqrt{13}}\\right) \\implies \\tan\\alpha = \\dfrac{2}{3}$, so $\\tan 2\\alpha = \\dfrac{2(2/3)}{1 - 4/9} = \\dfrac{12}{5}$.\n\nLet $\\beta = \\cos^{-1}\\!\\left(\\dfrac{3}{\\sqrt{10}}\\right) \\implies \\tan\\beta = \\dfrac{1}{3}$, so $\\tan 2\\beta = \\dfrac{2(1/3)}{1 - 1/9} = \\dfrac{3}{4}$.\n\nTherefore:\n$$\\tan(2\\alpha - 2\\beta) = \\frac{\\frac{12}{5} - \\frac{3}{4}}{1 + \\frac{12}{5}\\cdot\\frac{3}{4}} = \\frac{48 - 15}{20 + 36} = \\frac{33}{56}$$',
  },
  {
    ...base(61, 'Relations and Functions', 'Range of a Sum of Signum Trigonometric Functions', 'Easy'),
    prompt:
      'The sum of all the elements in the range of $f(x) = \\operatorname{Sgn}(\\sin x) + \\operatorname{Sgn}(\\cos x) + \\operatorname{Sgn}(\\tan x) + \\operatorname{Sgn}(\\cot x)$, $x \\ne \\dfrac{n\\pi}{2},\\; n \\in \\mathbb{Z}$, where $\\operatorname{Sgn}(t) = \\begin{cases} 1, & \\text{if } t > 0 \\\\ -1, & \\text{if } t < 0 \\end{cases}$, is:',
    options: ['$2$', '$0$', '$4$', '$-2$'],
    correctIndex: 0,
    explanation:
      'Evaluate $f(x)$ in each of the four quadrants:\n- Quadrant I: $1 + 1 + 1 + 1 = 4$\n- Quadrant II: $1 - 1 - 1 - 1 = -2$\n- Quadrant III: $-1 - 1 + 1 + 1 = 0$\n- Quadrant IV: $-1 + 1 - 1 - 1 = -2$\n\nThe range is $\\{-2, 0, 4\\}$, whose sum of elements is $-2 + 0 + 4 = 2$.',
  },
  {
    ...base(62, 'Relations and Functions', 'Injectivity of Rational Functions Using Derivatives', 'Easy'),
    prompt:
      'Given below are two statements:\nStatement I: The function $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = \\dfrac{x}{1 + |x|}$ is one-one.\nStatement II: The function $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = \\dfrac{x^2 + 4x - 30}{x^2 - 8x + 18}$ is many-one.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
    ],
    correctIndex: 0,
    explanation:
      '- **Statement I:** For $x \\ge 0$, $f\'(x) = \\dfrac{1}{(1+x)^2} > 0$; for $x < 0$, $f\'(x) = \\dfrac{1}{(1-x)^2} > 0$. Being continuous and strictly increasing on $\\mathbb{R}$, $f$ is one-one. (**True**)\n- **Statement II:** The denominator $(x - 4)^2 + 2 > 0$ everywhere, and $f(x) \\to 1$ as $x \\to \\pm\\infty$ while $f(x)$ takes values other than $1$ (e.g. $f(0) = -5/3$, $f(10) = 110/38 > 1$), so by continuity $f$ is not monotonic and is many-one. (**True**)',
  },
  {
    ...base(63, 'Limits, Continuity and Differentiability', 'Continuity of a Function Defined as an Exponential Limit', 'Moderate'),
    prompt:
      'Let $f(x) = \\displaystyle\\lim_{\\theta \\to 0} \\frac{\\cos(\\pi x) - x^{(2/\\theta)}\\sin(x - 1)}{1 + x^{(2/\\theta)}(x - 1)},\\; x \\in \\mathbb{R}$. Consider the following two statements:\n(I) $f(x)$ is discontinuous at $x = 1$.\n(II) $f(x)$ is continuous at $x = -1$.\nThen:',
    options: ['Only (II) is True', 'Neither (I) nor (II) is True', 'Both (I) and (II) are True', 'Only (I) is True'],
    correctIndex: 1,
    explanation:
      'Note that $x^{2/\\theta} = (x^2)^{1/\\theta}$. As $\\theta \\to 0^+$ (interpreting the limit in standard JEE convention with $2/\\theta \\to +\\infty$):\n- For $|x| < 1$: $x^{2/\\theta} \\to 0 \\implies f(x) = \\cos(\\pi x)$.\n- For $|x| > 1$: $x^{2/\\theta} \\to \\infty \\implies f(x) = -\\dfrac{\\sin(x - 1)}{x - 1}$.\n- At $x = 1$: $f(1) = \\cos\\pi = -1$, $\\lim_{x \\to 1^-} f(x) = -1$, and $\\lim_{x \\to 1^+} f(x) = -\\lim_{x \\to 1^+} \\dfrac{\\sin(x-1)}{x-1} = -1$. So $f$ is **continuous at $x = 1$** (Statement I is false).\n- At $x = -1$: $\\lim_{x \\to -1^+} f(x) = \\cos(-\\pi) = -1$, while $\\lim_{x \\to -1^-} f(x) = -\\dfrac{\\sin(-2)}{-2} = -\\dfrac{\\sin 2}{2} \\ne -1$. So $f$ is **discontinuous at $x = -1$** (Statement II is false).\n\nHence **neither (I) nor (II) is true**.',
  },
  {
    ...base(64, 'Indefinite Integrals', 'Algebraic Substitution with Fractional Powers', 'Moderate'),
    prompt:
      'Let $f(x) = \\displaystyle\\int \\frac{dx}{x^{2/3} + 2x^{1/2}}$ be such that $f(0) = -26 + 24\\log_e(2)$. If $f(1) = a + b\\log_e(3)$, where $a, b \\in \\mathbb{Z}$, then $a + b$ is equal to:',
    options: ['$-26$', '$-11$', '$-5$', '$-18$'],
    correctIndex: 1,
    explanation:
      'Let $u = x^{1/6}$, so $x = u^6$ and $dx = 6u^5\\,du$. Then $x^{2/3} = u^4$ and $x^{1/2} = u^3$:\n$$f(x) = \\int \\frac{6u^5\\,du}{u^4 + 2u^3} = 6\\int \\frac{u^2\\,du}{u + 2} = 6\\int \\left(u - 2 + \\frac{4}{u + 2}\\right)du$$\n$$f(x) = 3u^2 - 12u + 24\\ln|u + 2| + C = 3x^{1/3} - 12x^{1/6} + 24\\ln(x^{1/6} + 2) + C$$\n\nFrom $f(0) = 24\\ln(2) + C = -26 + 24\\ln(2)$, we obtain $C = -26$.\n\nEvaluating at $x = 1$:\n$$f(1) = 3 - 12 + 24\\ln(3) - 26 = -35 + 24\\ln(3)$$\n\nThus $a = -35$ and $b = 24$, giving $a + b = -11$.',
  },
  {
    ...base(65, 'Definite Integrals', 'Definite Integral with Greatest Integer Function of Trigonometric Expressions', 'Moderate'),
    prompt:
      'Let $[\\cdot]$ denote the greatest integer function. Then $\\displaystyle\\int_{-\\pi/2}^{\\pi/2} \\left(\\frac{12(3 + [x])}{3 + [\\sin x] + [\\cos x]}\\right)dx$ is equal to:',
    options: ['$13\\pi + 1$', '$12\\pi + 5$', '$11\\pi + 2$', '$15\\pi + 4$'],
    correctIndex: 2,
    explanation:
      'On $\\left(-\\dfrac{\\pi}{2}, 0\\right)$, $\\sin x \\in (-1, 0) \\implies [\\sin x] = -1$ and $\\cos x \\in (0, 1) \\implies [\\cos x] = 0$, so denominator $= 3 - 1 + 0 = 2$.\nOn $\\left(0, \\dfrac{\\pi}{2}\\right)$, $[\\sin x] = 0$ and $[\\cos x] = 0$, so denominator $= 3$.\n\nSplitting at integers $-1, 0, 1$:\n$$I = \\int_{-\\pi/2}^{-1} \\frac{12(1)}{2}\\,dx + \\int_{-1}^{0} \\frac{12(2)}{2}\\,dx + \\int_{0}^{1} \\frac{12(3)}{3}\\,dx + \\int_{1}^{\\pi/2} \\frac{12(4)}{3}\\,dx$$\n$$I = 6\\left(\\frac{\\pi}{2} - 1\\right) + 12(1) + 12(1) + 16\\left(\\frac{\\pi}{2} - 1\\right) = 3\\pi - 6 + 12 + 12 + 8\\pi - 16 = 11\\pi + 2$$',
  },
  {
    ...base(66, 'Application of Integrals', 'Comparing Areas Bounded by Two Parabolas and a Line', 'Moderate'),
    prompt:
      'Let $P_1 : y = 4x^2$ and $P_2 : y = x^2 + 27$ be two parabolas. If the area of the bounded region enclosed between $P_1$ and $P_2$ is six times the area of the bounded region enclosed between the line $y = \\alpha x$, $\\alpha > 0$ and $P_1$, then $\\alpha$ is equal to:',
    options: ['$12$', '$6$', '$15$', '$8$'],
    correctIndex: 0,
    explanation:
      '1. Intersection of $P_1$ and $P_2$: $4x^2 = x^2 + 27 \\implies x = \\pm 3$. Area between them:\n$$A_1 = \\int_{-3}^{3} (27 - 3x^2)\\,dx = 2\\big[27x - x^3\\big]_0^3 = 2(81 - 27) = 108$$\n\n2. Intersection of $y = \\alpha x$ and $y = 4x^2$: $x = 0$ and $x = \\dfrac{\\alpha}{4}$. Area between them:\n$$A_2 = \\int_0^{\\alpha/4} (\\alpha x - 4x^2)\\,dx = \\frac{\\alpha^3}{32} - \\frac{\\alpha^3}{48} = \\frac{\\alpha^3}{96}$$\n\nGiven $A_1 = 6A_2$:\n$$108 = 6 \\cdot \\frac{\\alpha^3}{96} = \\frac{\\alpha^3}{16} \\implies \\alpha^3 = 1728 \\implies \\alpha = 12$$',
    explanationImageUrl: `${IMG}/q66-sol.png`,
  },
  {
    ...base(67, 'Differential Equations', 'First-Order Linear Differential Equation with Cotangent', 'Easy'),
    prompt:
      'Let $y = y(x)$ be the solution of the differential equation $x\\dfrac{dy}{dx} - y = x^2\\cot x$, $x \\in (0, \\pi)$. If $y\\!\\left(\\dfrac{\\pi}{2}\\right) = \\dfrac{\\pi}{2}$, then $6y\\!\\left(\\dfrac{\\pi}{6}\\right) - 8y\\!\\left(\\dfrac{\\pi}{4}\\right)$ is equal to:',
    options: ['$3\\pi$', '$\\pi$', '$-\\pi$', '$-3\\pi$'],
    correctIndex: 2,
    explanation:
      'Divide both sides by $x^2$:\n$$\\frac{x\\,dy - y\\,dx}{x^2} = \\cot x\\,dx \\implies d\\left(\\frac{y}{x}\\right) = \\cot x\\,dx$$\n\nIntegrating gives $\\dfrac{y}{x} = \\ln(\\sin x) + C$. Using $y(\\pi/2) = \\pi/2$: $1 = \\ln 1 + C \\implies C = 1$, so:\n$$y(x) = x\\big(1 + \\ln(\\sin x)\\big)$$\n\nEvaluating:\n- $6y\\!\\left(\\dfrac{\\pi}{6}\\right) = \\pi(1 - \\ln 2)$\n- $8y\\!\\left(\\dfrac{\\pi}{4}\\right) = 2\\pi\\left(1 - \\dfrac{1}{2}\\ln 2\\right) = 2\\pi - \\pi\\ln 2$\n\nTherefore:\n$$6y\\!\\left(\\frac{\\pi}{6}\\right) - 8y\\!\\left(\\frac{\\pi}{4}\\right) = (\\pi - \\pi\\ln 2) - (2\\pi - \\pi\\ln 2) = -\\pi$$',
  },
  {
    ...base(68, 'Vector Algebra', 'Area of a Triangle with a Point on the Angle Bisector', 'Moderate'),
    prompt:
      'Let $P$ be a point in the plane of the vectors $\\overrightarrow{AB} = 3\\hat{i} + \\hat{j} - \\hat{k}$ and $\\overrightarrow{AC} = \\hat{i} - \\hat{j} + 3\\hat{k}$ such that $P$ is equidistant from the lines $AB$ and $AC$. If $|\\overrightarrow{AP}| = \\dfrac{\\sqrt{5}}{2}$, then the area of the triangle $ABP$ is:',
    options: ['$2$', '$\\dfrac{\\sqrt{30}}{4}$', '$\\dfrac{3}{2}$', '$\\dfrac{\\sqrt{26}}{4}$'],
    correctIndex: 1,
    explanation:
      'Note that $|\\overrightarrow{AB}| = \\sqrt{9 + 1 + 1} = \\sqrt{11}$ and $|\\overrightarrow{AC}| = \\sqrt{1 + 1 + 9} = \\sqrt{11}$ are equal! Hence the internal angle bisector lies along:\n$$\\overrightarrow{AB} + \\overrightarrow{AC} = 4\\hat{i} + 2\\hat{k} \\parallel 2\\hat{i} + \\hat{k}$$\n\nSince $|2\\hat{i} + \\hat{k}| = \\sqrt{5}$ and $|\\overrightarrow{AP}| = \\dfrac{\\sqrt{5}}{2}$, we have $\\overrightarrow{AP} = \\pm\\left(\\hat{i} + \\dfrac{1}{2}\\hat{k}\\right)$.\n\nCompute the cross product:\n$$\\overrightarrow{AB} \\times \\overrightarrow{AP} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 3 & 1 & -1 \\\\ 1 & 0 & 1/2 \\end{vmatrix} = \\frac{1}{2}\\hat{i} - \\frac{5}{2}\\hat{j} - \\hat{k}$$\n\nArea of $\\triangle ABP$:\n$$\\frac{1}{2}|\\overrightarrow{AB} \\times \\overrightarrow{AP}| = \\frac{1}{2}\\sqrt{\\frac{1}{4} + \\frac{25}{4} + 1} = \\frac{1}{2}\\sqrt{\\frac{30}{4}} = \\frac{\\sqrt{30}}{4}$$',
  },
  {
    ...base(69, 'Three Dimensional Geometry', 'Distance of Image of a Point from Another 3D Line', 'Moderate'),
    prompt:
      'Let $Q(a, b, c)$ be the image of the point $P(3, 2, 1)$ in the line $\\dfrac{x - 1}{1} = \\dfrac{y}{2} = \\dfrac{z - 1}{1}$. Then the distance of $Q$ from the line $\\dfrac{x - 9}{3} = \\dfrac{y - 9}{2} = \\dfrac{z - 5}{-2}$ is:',
    options: ['$8$', '$5$', '$7$', '$6$'],
    correctIndex: 2,
    explanation:
      'A general point on the first line is $M(1 + t, 2t, 1 + t)$. Setting $\\overrightarrow{PM} \\perp (1, 2, 1)$:\n$$(t - 2)(1) + (2t - 2)(2) + t(1) = 6t - 6 = 0 \\implies t = 1 \\implies M = (2, 2, 2)$$\n\nThe image of $P(3, 2, 1)$ in $M(2, 2, 2)$ is $Q = 2M - P = (1, 2, 3)$.\n\nThe second line passes through $R(9, 9, 5)$ with direction vector $\\vec{d} = (3, 2, -2)$ ($|\\vec{d}| = \\sqrt{17}$). With $\\overrightarrow{QR} = (8, 7, 2)$:\n$$\\overrightarrow{QR} \\times \\vec{d} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 8 & 7 & 2 \\\\ 3 & 2 & -2 \\end{vmatrix} = (-18, 22, -5)$$\n\nDistance from $Q$ to the second line:\n$$d = \\frac{|\\overrightarrow{QR} \\times \\vec{d}|}{|\\vec{d}|} = \\sqrt{\\frac{324 + 484 + 25}{17}} = \\sqrt{\\frac{833}{17}} = \\sqrt{49} = 7$$',
  },
  {
    ...base(70, 'Probability', 'Discrete Random Variable Expectation and Cumulative Probability', 'Easy'),
    prompt:
      'The probability distribution of a random variable $X$ is given below. If $E(X) = \\dfrac{263}{15}$, then $P(X < 20)$ is equal to:',
    dataTable: {
      headers: ['$X$', '$4k$', '$\\frac{30}{7}k$', '$\\frac{32}{7}k$', '$\\frac{34}{7}k$', '$\\frac{36}{7}k$', '$\\frac{38}{7}k$', '$\\frac{40}{7}k$', '$6k$'],
      rows: [['$P(X)$', '$\\frac{2}{15}$', '$\\frac{1}{15}$', '$\\frac{2}{15}$', '$\\frac{1}{5}$', '$\\frac{1}{15}$', '$\\frac{2}{15}$', '$\\frac{1}{5}$', '$\\frac{1}{15}$']],
    },
    options: ['$\\dfrac{11}{15}$', '$\\dfrac{2}{3}$', '$\\dfrac{13}{15}$', '$\\dfrac{8}{15}$'],
    correctIndex: 0,
    explanation:
      'Compute $E(X) = \\sum X_i P(X_i)$:\n$$E(X) = \\frac{k}{105}\\big(28(2) + 30(1) + 32(2) + 34(3) + 36(1) + 38(2) + 40(3) + 42(1)\\big) = \\frac{526k}{105}$$\n\nSetting $\\dfrac{526k}{105} = \\dfrac{263}{15}$ gives $k = \\dfrac{7}{2}$.\n\nSubstituting $k = \\dfrac{7}{2}$, the values of $X$ are $14, 15, 16, 17, 18, 19, 20, 21$. Thus:\n$$P(X < 20) = 1 - P(X = 20) - P(X = 21) = 1 - \\frac{1}{5} - \\frac{1}{15} = \\frac{11}{15}$$',
  },
  {
    ...base(71, 'Permutations and Combinations', 'Elevator Floor Selection Permutations', 'Easy', 'numerical'),
    prompt:
      'Three persons enter in a lift at the ground floor. The lift will go up to $10^{\\text{th}}$ floor. The number of ways in which the three persons can exit the lift at three different floors, if the lift does not stop at first, second and third floors, is equal to ___.',
    numericalAnswer: '210',
    explanation:
      'The lift can stop at any of the $7$ floors $\\{4, 5, 6, 7, 8, 9, 10\\}$. The number of ways $3$ distinct persons can exit at $3$ different floors is:\n$${}^{7}P_3 = 7 \\times 6 \\times 5 = 210$$',
  },
  {
    ...base(72, 'Sequences and Series', 'Telescoping Sum of Rational Terms', 'Moderate', 'numerical'),
    prompt:
      'If $\\displaystyle\\sum_{r=1}^{25} \\left(\\frac{r}{r^4 + r^2 + 1}\\right) = \\frac{p}{q}$, where $p$ and $q$ are positive integers such that $\\gcd(p, q) = 1$, then $p + q$ is equal to ___.',
    numericalAnswer: '976',
    explanation:
      'Factor $r^4 + r^2 + 1 = (r^2 - r + 1)(r^2 + r + 1)$ and decompose into partial fractions:\n$$\\frac{r}{r^4 + r^2 + 1} = \\frac{1}{2}\\left(\\frac{1}{r^2 - r + 1} - \\frac{1}{r^2 + r + 1}\\right)$$\n\nNote that $(r+1)^2 - (r+1) + 1 = r^2 + r + 1$, so the series telescopes:\n$$\\sum_{r=1}^{25} \\frac{r}{r^4 + r^2 + 1} = \\frac{1}{2}\\left(\\frac{1}{1} - \\frac{1}{25^2 + 25 + 1}\\right) = \\frac{1}{2}\\left(1 - \\frac{1}{651}\\right) = \\frac{325}{651}$$\n\nSince $\\gcd(325, 651) = 1$, $p + q = 325 + 651 = 976$.',
  },
  {
    ...base(73, 'Matrices and Determinants', 'Powers of a Matrix Decomposed into Identity Plus Nilpotent Matrix', 'Easy', 'numerical'),
    prompt:
      'Let $A = \\begin{bmatrix} 3 & -4 \\\\ 1 & -1 \\end{bmatrix}$ and $B$ be two matrices such that $A^{100} = 100B + I$. Then the sum of all the elements of $B^{100}$ is ___.',
    numericalAnswer: '0',
    explanation:
      'Write $A = I + M$ where $M = \\begin{bmatrix} 2 & -4 \\\\ 1 & -2 \\end{bmatrix}$. Notice that:\n$$M^2 = \\begin{bmatrix} 2 & -4 \\\\ 1 & -2 \\end{bmatrix}\\begin{bmatrix} 2 & -4 \\\\ 1 & -2 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$$\n\nBy the binomial expansion, $A^{100} = (I + M)^{100} = I + 100M$, so $B = M$. Therefore $B^{100} = M^{100} = O$, and the sum of all its elements is $0$.',
  },
  {
    ...base(74, 'Application of Derivatives', 'Local Extrema of Integral Function via Volterra Integral Equation', 'Moderate', 'numerical'),
    prompt:
      'Let $f$ be a differentiable function satisfying $f(x) = 1 - 2x + \\displaystyle\\int_0^x e^{(x - t)}f(t)\\,dt,\\; x \\in \\mathbb{R}$ and let $g(x) = \\displaystyle\\int_0^x (f(t) + 2)^{15}(t - 4)^6(t + 12)^{17}\\,dt,\\; x \\in \\mathbb{R}$. If $p$ and $q$ are respectively the points of local minima and local maxima of $g$, then the value of $|p + q|$ is equal to ___.',
    numericalAnswer: '9',
    explanation:
      'Multiply the integral equation by $e^{-x}$:\n$$e^{-x}f(x) = (1 - 2x)e^{-x} + \\int_0^x e^{-t}f(t)\\,dt$$\n\nDifferentiating with respect to $x$:\n$$e^{-x}f\'(x) - e^{-x}f(x) = -2e^{-x} - (1 - 2x)e^{-x} + e^{-x}f(x) \\implies f\'(x) - 2f(x) = 2x - 3$$\n\nSolving this linear ODE with $f(0) = 1$ (using $\\mathrm{IF} = e^{-2x}$):\n$$f(x)e^{-2x} = \\int (2x - 3)e^{-2x}\\,dx = (1 - x)e^{-2x} + C \\implies 1 = 1 + C \\implies C = 0$$\n\nThus $f(x) = 1 - x$, and $f(t) + 2 = 3 - t$. Differentiating $g(x)$:\n$$g\'(x) = (3 - x)^{15}(x - 4)^6(x + 12)^{17} = -(x - 3)^{15}(x - 4)^6(x + 12)^{17}$$\n\nSign changes of $g\'(x)$:\n- At $x = -12$: changes from $-$ to $+$ $\\implies$ local minimum at $p = -12$.\n- At $x = 3$: changes from $+$ to $-$ $\\implies$ local maximum at $q = 3$.\n- At $x = 4$: even power $(x - 4)^6$, no sign change.\n\nHence $|p + q| = |-12 + 3| = 9$.',
  },
  {
    ...base(75, 'Three Dimensional Geometry', 'Distance of a Point from a Line Measured Along a Given Direction', 'Moderate', 'numerical'),
    prompt:
      'If the distance of the point $P(43, \\alpha, \\beta)$, $\\beta < 0$, from the line $\\vec{r} = 4\\hat{i} - \\hat{k} + \\mu(2\\hat{i} + 3\\hat{k})$, $\\mu \\in \\mathbb{R}$ along a line with direction ratios $3, -1, 0$ is $13\\sqrt{10}$, then $\\alpha^2 + \\beta^2$ is equal to ___.',
    numericalAnswer: '170',
    explanation:
      'A point $Q$ on the line through $P(43, \\alpha, \\beta)$ in the direction $(3, -1, 0)$ is $Q(43 + 3t, \\alpha - t, \\beta)$.\n\nFor $Q$ to lie on the line $(4 + 2\\mu, 0, -1 + 3\\mu)$:\n- $y$-coordinate: $\\alpha - t = 0 \\implies t = \\alpha$.\n- Distance $PQ = |t|\\sqrt{3^2 + (-1)^2 + 0^2} = |\\alpha|\\sqrt{10} = 13\\sqrt{10} \\implies \\alpha = \\pm 13$.\n- $x$-coordinate: $43 + 3\\alpha = 4 + 2\\mu \\implies 2\\mu = 39 + 3\\alpha$.\n\nCheck both signs of $\\alpha$ with $\\beta = -1 + 3\\mu < 0$:\n- If $\\alpha = 13$: $\\mu = 39 \\implies \\beta = 116 > 0$ (rejected).\n- If $\\alpha = -13$: $\\mu = 0 \\implies \\beta = -1 < 0$ (valid).\n\nTherefore $\\alpha^2 + \\beta^2 = (-13)^2 + (-1)^2 = 169 + 1 = 170$.',
  },
];
