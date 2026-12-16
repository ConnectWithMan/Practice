import type { Question } from '../types/exam';
import { JEE_ADV_2017_P1_TEST_ID } from './ja17P1Physics';

const COMMON = {
  examId: 'jee-advanced',
  testId: JEE_ADV_2017_P1_TEST_ID,
  subject: 'Mathematics',
  section: 'Mathematics',
  year: 2017,
  isPublished: true,
} as const;

const CONICS_TABLE = {
  caption:
    'Columns 1, 2 and 3 contain conics, equations of tangents to the conics and points of contact, respectively.',
  headers: ['Column 1', 'Column 2', 'Column 3'],
  rows: [
    [
      '(I) $x^2 + y^2 = a^2$',
      '(i) $my = m^2x + a$',
      '(P) $\\left(\\dfrac{a}{m^2}, \\dfrac{2a}{m}\\right)$',
    ],
    [
      '(II) $x^2 + a^2y^2 = a^2$',
      '(ii) $y = mx + a\\sqrt{m^2 + 1}$',
      '(Q) $\\left(\\dfrac{-ma}{\\sqrt{m^2 + 1}}, \\dfrac{a}{\\sqrt{m^2 + 1}}\\right)$',
    ],
    [
      '(III) $y^2 = 4ax$',
      '(iii) $y = mx + \\sqrt{a^2m^2 - 1}$',
      '(R) $\\left(\\dfrac{-a^2m}{\\sqrt{a^2m^2 + 1}}, \\dfrac{1}{\\sqrt{a^2m^2 + 1}}\\right)$',
    ],
    [
      '(IV) $x^2 - a^2y^2 = a^2$',
      '(iv) $y = mx + \\sqrt{a^2m^2 + 1}$',
      '(S) $\\left(\\dfrac{-a^2m}{\\sqrt{a^2m^2 - 1}}, \\dfrac{-1}{\\sqrt{a^2m^2 - 1}}\\right)$',
    ],
  ],
};

const CALCULUS_TABLE = {
  caption:
    'Let $f(x) = x + \\log_e x - x\\log_e x$, $x \\in (0, \\infty)$. Column 1 contains information about zeros of $f(x)$, $f\'(x)$ and $f\'\'(x)$. Column 2 contains information about the limiting behavior of $f(x)$, $f\'(x)$ and $f\'\'(x)$ at infinity. Column 3 contains information about increasing/decreasing nature of $f(x)$ and $f\'(x)$.',
  headers: ['Column 1', 'Column 2', 'Column 3'],
  rows: [
    [
      '(I) $f(x) = 0$ for some $x \\in (1, e^2)$',
      '(i) $\\lim\\limits_{x \\to \\infty} f(x) = 0$',
      '(P) $f$ is increasing in $(0, 1)$',
    ],
    [
      '(II) $f\'(x) = 0$ for some $x \\in (1, e)$',
      '(ii) $\\lim\\limits_{x \\to \\infty} f(x) = -\\infty$',
      '(Q) $f$ is decreasing in $(e, e^2)$',
    ],
    [
      '(III) $f\'(x) = 0$ for some $x \\in (0, 1)$',
      '(iii) $\\lim\\limits_{x \\to \\infty} f\'(x) = -\\infty$',
      '(R) $f\'$ is increasing in $(0, 1)$',
    ],
    [
      '(IV) $f\'\'(x) = 0$ for some $x \\in (1, e)$',
      '(iv) $\\lim\\limits_{x \\to \\infty} f\'\'(x) = 0$',
      '(S) $f\'$ is decreasing in $(e, e^2)$',
    ],
  ],
};

export const JA17_P1_MATH_QUESTIONS: Question[] = [
  {
    ...COMMON,
    id: 'ja17-p1-mat-01',
    chapter: 'Hyperbola',
    topic: 'Condition of Tangency to a Hyperbola',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Easy',
    prompt:
      'If $2x - y + 1 = 0$ is a tangent to the hyperbola $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{16} = 1$, then which of the following CANNOT be sides of a right angled triangle?',
    options: [
      '$a, 4, 2$',
      '$2a, 8, 1$',
      '$2a, 4, 1$',
      '$a, 4, 1$',
    ],
    correctIndex: 0,
    correctIndices: [0, 1, 3],
    explanation:
      'Tangency of $y = 2x + 1$ to $\\frac{x^2}{a^2} - \\frac{y^2}{16} = 1$ requires $c^2 = a^2m^2 - b^2 \\Rightarrow 1 = 4a^2 - 16 \\Rightarrow 4a^2 = 17$. Thus $(2a)^2 = 4^2 + 1^2$, so $(2a, 4, 1)$ forms a right-angled triangle, whereas $(a, 4, 2)$, $(2a, 8, 1)$, and $(a, 4, 1)$ cannot.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-02',
    chapter: 'Parabola',
    topic: 'Chord with Given Midpoint',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Easy',
    prompt:
      'If a chord, which is not a tangent, of the parabola $y^2 = 16x$ has the equation $2x + y = p$, and midpoint $(h, k)$, then which of the following is(are) possible value(s) of $p$, $h$ and $k$?',
    options: [
      '$p = -2, h = 2, k = -4$',
      '$p = 5, h = 4, k = -3$',
      '$p = -1, h = 1, k = -3$',
      '$p = 2, h = 3, k = -4$',
    ],
    correctIndex: 3,
    correctIndices: [3],
    explanation:
      'The chord with midpoint $(h, k)$ is $T = S_1 \\Rightarrow ky - 8(x + h) = k^2 - 16h \\Rightarrow 8x - ky = 8h - k^2$. Comparing with $2x + y = p$ gives $-k/8 = 1/2 \\Rightarrow k = -4$ and $p = 2h - k^2/4 = 2h - 4$. Also $(h, k)$ must lie strictly inside the parabola: $k^2 - 16h < 0 \\Rightarrow 16 < 16h \\Rightarrow h > 1$. Only $h = 3, k = -4, p = 2$ satisfies all conditions (note $p = -2$ gives a tangent at $h = 1$, not $h = 2$).',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-03',
    chapter: 'Continuity & Differentiability',
    topic: 'Discontinuities Involving Greatest Integer Function',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Easy',
    prompt:
      'Let $[x]$ be the greatest integer less than or equal to $x$. Then, at which of the following point(s) is the function $f(x) = x\\cos(\\pi(x + [x]))$ discontinuous?',
    options: ['$x = 1$', '$x = -1$', '$x = 0$', '$x = 2$'],
    correctIndex: 0,
    correctIndices: [0, 1, 3],
    explanation:
      'For any integer $n$, $\\lim_{x \\to n^+} f(x) = n\\cos(2n\\pi) = n$ while $\\lim_{x \\to n^-} f(x) = n\\cos((2n - 1)\\pi) = -n$. These limits agree if and only if $n = 0$. Therefore $f$ is continuous at $x = 0$ and discontinuous at every non-zero integer, including $x = 1, -1, 2$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-04',
    chapter: 'Definite Integration',
    topic: 'Intermediate Value Theorem & Integral Bounds',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Moderate',
    prompt:
      'Let $f: \\mathbb{R} \\to (0, 1)$ be a continuous function. Then, which of the following function(s) has(have) the value zero at some point in the interval $(0, 1)$?',
    options: [
      '$x - \\displaystyle\\int_0^{\\frac{\\pi}{2} - x} f(t)\\cos t\\,dt$',
      '$x^9 - f(x)$',
      '$e^x - \\displaystyle\\int_0^x f(t)\\sin t\\,dt$',
      '$f(x) + \\displaystyle\\int_0^{\\frac{\\pi}{2}} f(t)\\sin t\\,dt$',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      'For (A), let $g(x) = x - \\int_0^{\\pi/2 - x} f(t)\\cos t\\,dt$: $g(0) = -\\int_0^{\\pi/2} f(t)\\cos t\\,dt < 0$, and since $0 < f(t) < 1$, $g(1) = 1 - \\int_0^{\\pi/2 - 1} f(t)\\cos t\\,dt > 1 - \\sin(\\pi/2 - 1) > 0$, so $g$ has a root in $(0, 1)$. For (B), let $h(x) = x^9 - f(x)$: $h(0) = -f(0) < 0$ and $h(1) = 1 - f(1) > 0$, so $h$ has a root in $(0, 1)$. Both (C) and (D) are strictly positive on $(0, 1)$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-05',
    chapter: 'Matrices & Determinants',
    topic: 'Determinant of Square of a Real Matrix',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Easy',
    prompt:
      'Which of the following is(are) NOT the square of a $3 \\times 3$ matrix with real entries?',
    options: [
      '$\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & -1 & 0 \\\\ 0 & 0 & -1 \\end{bmatrix}$',
      '$\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & -1 \\end{bmatrix}$',
      '$\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$',
      '$\\begin{bmatrix} -1 & 0 & 0 \\\\ 0 & -1 & 0 \\\\ 0 & 0 & -1 \\end{bmatrix}$',
    ],
    correctIndex: 1,
    correctIndices: [1, 3],
    explanation:
      'If $B = A^2$ for a real matrix $A$, then $\\det(B) = (\\det A)^2 \\ge 0$. Matrices in (B) and (D) both have determinant $-1 < 0$, so neither can be the square of a real matrix. By contrast, (A) is the square of $\\begin{bmatrix}1&0&0\\\\0&0&-1\\\\0&1&0\\end{bmatrix}$ and (C) is $I^2$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-06',
    chapter: 'Complex Numbers',
    topic: 'Imaginary Part of a Möbius Transformation',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Moderate',
    prompt:
      'Let $a, b, x$ and $y$ be real numbers such that $a - b = 1$ and $y \\neq 0$. If the complex number $z = x + iy$ satisfies $\\operatorname{Im}\\!\\left(\\dfrac{az + b}{z + 1}\\right) = y$, then which of the following is(are) possible value(s) of $x$?',
    options: [
      '$-1 + \\sqrt{1 - y^2}$',
      '$1 - \\sqrt{1 + y^2}$',
      '$1 + \\sqrt{1 + y^2}$',
      '$-1 - \\sqrt{1 - y^2}$',
    ],
    correctIndex: 0,
    correctIndices: [0, 3],
    explanation:
      'Since $a - b = 1$, $\\frac{az + b}{z + 1} = \\frac{a(z + 1) - 1}{z + 1} = a - \\frac{1}{(x + 1) + iy}$. Its imaginary part is $\\frac{y}{(x + 1)^2 + y^2} = y$. Since $y \\neq 0$, $(x + 1)^2 + y^2 = 1 \\Rightarrow x = -1 \\pm \\sqrt{1 - y^2}$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-07',
    chapter: 'Probability',
    topic: 'Conditional Probability & Identities',
    questionType: 'multi_mcq',
    questionFormatLabel: 'Section 1 · One or More Than One Correct',
    positiveMarks: 4,
    negativeMarks: 2,
    difficulty: 'Easy',
    prompt:
      'Let $X$ and $Y$ be two events such that $P(X) = \\dfrac{1}{3}$, $P(X \\mid Y) = \\dfrac{1}{2}$ and $P(Y \\mid X) = \\dfrac{2}{5}$. Then:',
    options: [
      '$P(Y) = \\dfrac{4}{15}$',
      '$P(X\' \\mid Y) = \\dfrac{1}{2}$',
      '$P(X \\cap Y) = \\dfrac{1}{5}$',
      '$P(X \\cup Y) = \\dfrac{2}{5}$',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '$P(X \\cap Y) = P(X)P(Y\\mid X) = \\frac{1}{3} \\times \\frac{2}{5} = \\frac{2}{15}$. Hence $P(Y) = \\frac{P(X \\cap Y)}{P(X\\mid Y)} = \\frac{2/15}{1/2} = \\frac{4}{15}$ (A), and $P(X\'\\mid Y) = 1 - P(X\\mid Y) = \\frac{1}{2}$ (B). Also $P(X \\cup Y) = \\frac{1}{3} + \\frac{4}{15} - \\frac{2}{15} = \\frac{7}{15}$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-08',
    chapter: 'Circles',
    topic: 'Intersection of Circle with Coordinate Axes',
    questionType: 'numerical',
    questionFormatLabel: 'Section 2 · Single-Digit Integer',
    positiveMarks: 3,
    negativeMarks: 0,
    difficulty: 'Moderate',
    prompt:
      'For how many values of $p$, does the circle $x^2 + y^2 + 2x + 4y - p = 0$ and the coordinate axes have exactly three common points?',
    options: ['', '', '', ''],
    correctIndex: 0,
    numericalAnswer: '2',
    explanation:
      'The circle has centre $(-1, -2)$ and radius $r = \\sqrt{5 + p}$. It meets the axes in exactly 3 distinct points in two cases: (1) it passes through the origin ($p = 0$, intersecting both axes in two other points), or (2) it touches one axis and cuts the other in two points: touching the $y$-axis gives $r = 1 \\Rightarrow 5 + p = 1 \\Rightarrow p = -4$ (does not cut $x$-axis since $r < 2$); touching the $x$-axis gives $r = 2 \\Rightarrow 5 + p = 4 \\Rightarrow p = -1$ (cuts $y$-axis in two points since $r > 1$). Thus there are $2$ values ($p = 0, -1$).',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-09',
    chapter: 'Definite Integration',
    topic: 'Exact Derivative Integration & Limit Evaluation',
    questionType: 'numerical',
    questionFormatLabel: 'Section 2 · Single-Digit Integer',
    positiveMarks: 3,
    negativeMarks: 0,
    difficulty: 'Easy',
    prompt:
      'Let $f: \\mathbb{R} \\to \\mathbb{R}$ be a differentiable function such that $f(0) = 0$, $f\\!\\left(\\dfrac{\\pi}{2}\\right) = 3$ and $f\'(0) = 1$. If $g(x) = \\displaystyle\\int_x^{\\pi/2} \\left[f\'(t)\\operatorname{cosec} t - \\cot t\\operatorname{cosec} t\\, f(t)\\right] dt$ for $x \\in \\left(0, \\dfrac{\\pi}{2}\\right]$, then $\\lim\\limits_{x \\to 0} g(x) =$',
    options: ['', '', '', ''],
    correctIndex: 0,
    numericalAnswer: '2',
    explanation:
      'Notice that the integrand is $\\frac{d}{dt}[f(t)\\operatorname{cosec} t]$. Hence $g(x) = \\left[f(t)\\operatorname{cosec} t\\right]_x^{\\pi/2} = f(\\pi/2) - \\frac{f(x)}{\\sin x}$. Taking $x \\to 0$ gives $3 - \\lim_{x \\to 0} \\frac{f(x) - f(0)}{x}\\cdot\\frac{x}{\\sin x} = 3 - f\'(0) = 3 - 1 = 2$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-10',
    chapter: 'Matrices & Determinants',
    topic: 'System of Linear Equations with Infinitely Many Solutions',
    questionType: 'numerical',
    questionFormatLabel: 'Section 2 · Single-Digit Integer',
    positiveMarks: 3,
    negativeMarks: 0,
    difficulty: 'Moderate',
    prompt:
      'For a real number $\\alpha$, if the system $\\begin{bmatrix} 1 & \\alpha & \\alpha^2 \\\\ \\alpha & 1 & \\alpha \\\\ \\alpha^2 & \\alpha & 1 \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ -1 \\\\ 1 \\end{bmatrix}$ of linear equations has infinitely many solutions, then $1 + \\alpha + \\alpha^2 =$',
    options: ['', '', '', ''],
    correctIndex: 0,
    numericalAnswer: '1',
    explanation:
      'The coefficient determinant is $(1 - \\alpha^2)^2 = 0 \\Rightarrow \\alpha = \\pm 1$. For $\\alpha = 1$, equations $1$ and $2$ give $x + y + z = 1$ and $x + y + z = -1$ (inconsistent). For $\\alpha = -1$, all three equations reduce to $x - y + z = 1$ (infinitely many solutions). Hence $1 + \\alpha + \\alpha^2 = 1 - 1 + 1 = 1$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-11',
    chapter: 'Permutations & Combinations',
    topic: 'Counting Words with Controlled Repetitions',
    questionType: 'numerical',
    questionFormatLabel: 'Section 2 · Single-Digit Integer',
    positiveMarks: 3,
    negativeMarks: 0,
    difficulty: 'Moderate',
    prompt:
      'Words of length $10$ are formed using the letters $A, B, C, D, E, F, G, H, I, J$. Let $x$ be the number of such words where no letter is repeated; and let $y$ be the number of such words where exactly one letter is repeated twice and no other letter is repeated. Then, $\\dfrac{y}{9x} =$',
    options: ['', '', '', ''],
    correctIndex: 0,
    numericalAnswer: '5',
    explanation:
      'Here $x = 10!$. For $y$, choose $1$ letter to appear twice ($\\binom{10}{1}$ ways), $8$ of the remaining $9$ letters to appear once each ($\\binom{9}{8}$ ways), and arrange the $10$ letters ($\\frac{10!}{2!}$ ways): $y = 10 \\times 9 \\times \\frac{10!}{2} = 45 \\cdot 10!$. Therefore $\\frac{y}{9x} = \\frac{45}{9} = 5$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-12',
    chapter: 'Sequences & Series',
    topic: 'Right Triangle with Sides in Arithmetic Progression',
    questionType: 'numerical',
    questionFormatLabel: 'Section 2 · Single-Digit Integer',
    positiveMarks: 3,
    negativeMarks: 0,
    difficulty: 'Easy',
    prompt:
      'The sides of a right angled triangle are in arithmetic progression. If the triangle has area $24$, then what is the length of its smallest side?',
    options: ['', '', '', ''],
    correctIndex: 0,
    numericalAnswer: '6',
    explanation:
      'Let the sides be $a - d, a, a + d$ ($d > 0$). By Pythagoras\' theorem, $(a - d)^2 + a^2 = (a + d)^2 \\Rightarrow a = 4d$, so the sides are $3d, 4d, 5d$. Area $= \\frac{1}{2}(3d)(4d) = 6d^2 = 24 \\Rightarrow d = 2$. The smallest side is $3d = 6$.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-13',
    chapter: 'Circles',
    topic: 'Tangent to a Circle & Point of Contact',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Easy',
    prompt:
      'For $a = \\sqrt{2}$, if a tangent is drawn to a suitable conic (Column 1) at the point of contact $(-1, 1)$, then which of the following options is the only CORRECT combination for obtaining its equation?',
    dataTable: CONICS_TABLE,
    options: [
      '(II) (ii) (Q)',
      '(III) (i) (P)',
      '(I) (ii) (Q)',
      '(I) (i) (P)',
    ],
    correctIndex: 2,
    explanation:
      'Point $(-1, 1)$ satisfies $x^2 + y^2 = 2 = a^2$ (I). Its slope-form tangent is $y = mx + a\\sqrt{m^2 + 1}$ (ii) with point of contact $\\left(\\frac{-ma}{\\sqrt{m^2 + 1}}, \\frac{a}{\\sqrt{m^2 + 1}}\\right)$ (Q) (setting $m = 1, a = \\sqrt{2}$ yields $(-1, 1)$). Thus (I)(ii)(Q) is correct.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-14',
    chapter: 'Parabola',
    topic: 'Tangent to a Parabola & Point of Contact',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Easy',
    prompt:
      'If a tangent to a suitable conic (Column 1) is found to be $y = x + 8$ and its point of contact is $(8, 16)$, then which of the following options is the only CORRECT combination?',
    dataTable: CONICS_TABLE,
    options: [
      '(III) (i) (P)',
      '(II) (iv) (R)',
      '(III) (ii) (Q)',
      '(I) (ii) (Q)',
    ],
    correctIndex: 0,
    explanation:
      'For the parabola $y^2 = 4ax$ (III), the slope-$m$ tangent is $my = m^2x + a$ (i) with point of contact $(a/m^2, 2a/m)$ (P). Setting $m = 1$ and $a = 8$ gives $y = x + 8$ and point of contact $(8, 16)$. Thus (III)(i)(P) is correct.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-15',
    chapter: 'Application of Derivatives',
    topic: 'Monotonicity & Limits of Logarithmic Function',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Moderate',
    prompt:
      'Based on the function $f(x) = x + \\log_e x - x\\log_e x$ in the table, which of the following options is the only CORRECT combination?',
    dataTable: CALCULUS_TABLE,
    options: [
      '(I) (i) (P)',
      '(II) (ii) (Q)',
      '(IV) (iv) (S)',
      '(III) (iii) (R)',
    ],
    correctIndex: 1,
    explanation:
      'We have $f\'(x) = \\frac{1}{x} - \\log_e x$ and $f\'\'(x) = -\\frac{1}{x^2} - \\frac{1}{x} < 0$. Since $f\'(1) = 1 > 0$ and $f\'(e) = \\frac{1}{e} - 1 < 0$, $f\'(x) = 0$ has a root in $(1, e)$ (II). As $x \\to \\infty$, $f(x) = x(1 - \\log_e x) + \\log_e x \\to -\\infty$ (ii). For $x \\in (e, e^2)$, $f\'(x) < 0$, so $f$ is decreasing (Q). Thus (II)(ii)(Q) is correct.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-16',
    chapter: 'Ellipse',
    topic: 'Tangent to an Ellipse & Point of Contact',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Easy',
    prompt:
      'The tangent to a suitable conic (Column 1) at $\\left(\\sqrt{3}, \\dfrac{1}{2}\\right)$ is found to be $\\sqrt{3}x + 2y = 4$, then which of the following options is the only CORRECT combination?',
    dataTable: CONICS_TABLE,
    options: [
      '(IV) (iii) (S)',
      '(II) (iv) (R)',
      '(IV) (iv) (S)',
      '(II) (iii) (R)',
    ],
    correctIndex: 1,
    explanation:
      'The ellipse $x^2 + a^2y^2 = a^2$ (II) with $a = 2$ becomes $x^2 + 4y^2 = 4$, which passes through $(\\sqrt{3}, 1/2)$ and has tangent $\\sqrt{3}x + 2y = 4$. Its slope-$m$ tangent is $y = mx + \\sqrt{a^2m^2 + 1}$ (iv) with point of contact $\\left(\\frac{-a^2m}{\\sqrt{a^2m^2 + 1}}, \\frac{1}{\\sqrt{a^2m^2 + 1}}\\right)$ (R). Thus (II)(iv)(R) is correct.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-17',
    chapter: 'Application of Derivatives',
    topic: 'Concavity & Derivative Behavior',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Moderate',
    prompt:
      'Based on the function $f(x) = x + \\log_e x - x\\log_e x$ in the table, which of the following options is the only INCORRECT combination?',
    dataTable: CALCULUS_TABLE,
    options: [
      '(II) (iv) (Q)',
      '(III) (i) (R)',
      '(I) (iii) (P)',
      '(II) (iii) (P)',
    ],
    correctIndex: 1,
    explanation:
      'On $(0, 1)$, $f\'(x) = \\frac{1}{x} - \\log_e x > 1 > 0$, so (III) is false; $\\lim_{x\\to\\infty} f(x) = -\\infty$, so (i) is false; and $f\'\'(x) = -\\frac{1}{x^2} - \\frac{1}{x} < 0$, so $f\'$ is decreasing, making (R) false. Meanwhile (I), (II), (iii), (iv), (P), and (Q) are all true, so (III)(i)(R) is the only incorrect combination.',
  },
  {
    ...COMMON,
    id: 'ja17-p1-mat-18',
    chapter: 'Application of Derivatives',
    topic: 'Higher Derivatives & Asymptotic Behaviour',
    questionType: 'mcq',
    questionFormatLabel: 'Section 3 · 3-Column Match',
    positiveMarks: 3,
    negativeMarks: 1,
    difficulty: 'Moderate',
    prompt:
      'Based on the function $f(x) = x + \\log_e x - x\\log_e x$ in the table, which of the following options is the only CORRECT combination?',
    dataTable: CALCULUS_TABLE,
    options: [
      '(III) (iv) (P)',
      '(I) (ii) (R)',
      '(II) (iii) (S)',
      '(IV) (i) (S)',
    ],
    correctIndex: 2,
    explanation:
      'As shown above, $f\'(x) = 0$ has a root in $(1, e)$ (II), $\\lim_{x\\to\\infty} f\'(x) = \\lim_{x\\to\\infty} (\\frac{1}{x} - \\log_e x) = -\\infty$ (iii), and $f\'\'(x) < 0$ everywhere so $f\'$ is decreasing on $(e, e^2)$ (S). Hence (II)(iii)(S) is the only correct combination.',
  },
];
