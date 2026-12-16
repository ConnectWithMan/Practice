import type { Question } from '../types/exam';

export const JEE_2026_05APR_S2_TEST_ID = 'pyq-jee-main-2026-05apr-s2';

const IMG = '/assets/jee-main-2026-05apr-s2';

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
  subject: 'Physics',
  section: 'Physics',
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

export const JM26_05APR_S2_PHYSICS: Question[] = [
  {
    ...base(1, 'Units and Measurements', 'Matching SI Base Units with Combinations of h, G and c', 'Moderate'),
    prompt: 'Choose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List - I (SI Unit / Physical Quantity)',
      rightTitle: 'List - II (in terms of $h, G, c$)',
      leftItems: [
        { label: 'A', text: 'Meter ($L$)' },
        { label: 'B', text: 'Second ($S$)' },
        { label: 'C', text: 'Kilogram ($M$)' },
        { label: 'D', text: 'Kelvin ($K$)' },
      ],
      rightItems: [
        { label: 'I', text: '$\\sqrt{\\dfrac{Gh}{c^3}}$' },
        { label: 'II', text: '$\\sqrt{\\dfrac{c^5}{Gh}}$' },
        { label: 'III', text: '$\\sqrt{\\dfrac{Gh}{c^5}}$' },
        { label: 'IV', text: '$\\sqrt{\\dfrac{hc}{G}}$' },
      ],
    },
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-I, B-III, C-IV, D-III',
      'A-IV, B-I, C-II, D-III',
      'A-III, B-I, C-II, D-IV',
    ],
    correctIndex: 1,
    explanation:
      'Using dimensional analysis with $[h] = ML^2T^{-1}$, $[G] = M^{-1}L^3T^{-2}$, and $[c] = LT^{-1}$:\n- Planck length (Meter, **A**): $\\left[\\sqrt{\\dfrac{Gh}{c^3}}\\right] = L \\implies \\text{A-I}$.\n- Planck time (Second, **B**): $\\left[\\sqrt{\\dfrac{Gh}{c^5}}\\right] = T \\implies \\text{B-III}$.\n- Planck mass (Kilogram, **C**): $\\left[\\sqrt{\\dfrac{hc}{G}}\\right] = M \\implies \\text{C-IV}$.\n\nOnly Option B matches A-I, B-III, C-IV (note that Option B prints D-III as published in the official paper).',
  },
  {
    ...base(2, 'Kinematics', 'Total Distance and Average Velocity from a Velocity-Time Graph', 'Easy'),
    prompt:
      'The velocity ($v$) versus time ($t$) plot of a particle is shown in the figure, for a time interval of $40\\text{ s}$. The total distance travelled by the particle and the average velocity during this period are, respectively ___.',
    imageUrl: `${IMG}/q02.png`,
    options: ['$25\\text{ m}$ and zero', '$50\\text{ m}$ and zero', '$100\\text{ m}$ and zero', '$100\\text{ m}$ and $2.5\\text{ m/s}$'],
    correctIndex: 2,
    explanation:
      'Area of the positive triangle ($0$ to $20\\text{ s}$): $A_1 = \\dfrac{1}{2} \\times 20 \\times 5 = +50\\text{ m}$.\nArea of the negative triangle ($20$ to $40\\text{ s}$): $A_2 = \\dfrac{1}{2} \\times 20 \\times (-5) = -50\\text{ m}$.\n\n- Total distance $= |A_1| + |A_2| = 50 + 50 = 100\\text{ m}$.\n- Total displacement $= A_1 + A_2 = 0 \\implies$ average velocity $= 0$.',
  },
  {
    ...base(3, 'Work, Energy and Power', 'Work Done by Friction on a Block on a Vertically Moving Incline', 'Easy'),
    prompt:
      'A mass of $1\\text{ kg}$ is kept on an inclined plane with $30^\\circ$ inclination with respect to horizontal plane and it is at rest initially. Then the whole assembly is moved up with constant velocity of $4\\text{ m/s}$. The work done by the frictional force in time $2\\text{ s}$ is ___ $\\text{J}$. (Take $g = 10\\text{ m/s}^2$)',
    options: ['$20$', '$25$', '$30$', '$10$'],
    correctIndex: 0,
    explanation:
      'Since the assembly moves with constant velocity, the block is in equilibrium and static friction along the incline balances gravity:\n$$f = mg\\sin 30^\\circ = 1 \\times 10 \\times \\frac{1}{2} = 5\\text{ N}$$\n\nVertical displacement in $2\\text{ s}$ is $s = vt = 4 \\times 2 = 8\\text{ m}$. The angle between the frictional force (up the $30^\\circ$ incline) and the vertical displacement is $90^\\circ - 30^\\circ = 60^\\circ$.\n$$W = f s \\cos 60^\\circ = 5 \\times 8 \\times \\frac{1}{2} = 20\\text{ J}$$',
  },
  {
    ...base(4, 'Rotational Motion', 'Identifying a Rolling Body from Maximum Height Attained on a Curved Track', 'Easy'),
    prompt:
      'An object of uniform density rolls up the curved path with the initial velocity $v_0$ as shown in the figure. If the maximum height attained by an object is $\\dfrac{7 v_0^2}{10 g}$ ($g =$ acceleration due to gravity), the object is a ___.',
    imageUrl: `${IMG}/q04.png`,
    options: ['solid cylinder', 'ring', 'disc', 'solid sphere'],
    correctIndex: 3,
    explanation:
      'By conservation of mechanical energy for pure rolling:\n$$\\frac{1}{2} m v_0^2 \\left(1 + \\frac{k^2}{R^2}\\right) = mgh = mg\\left(\\frac{7 v_0^2}{10 g}\\right)$$\n$$1 + \\frac{k^2}{R^2} = \\frac{7}{5} \\implies \\frac{k^2}{R^2} = \\frac{2}{5}$$\n\nSince $I = \\dfrac{2}{5} m R^2$, the object is a **solid sphere**.',
  },
  {
    ...base(5, 'Rotational Motion', 'Ratio of Angular Displacements in Consecutive Equal Time Intervals', 'Easy'),
    prompt:
      'A wheel initially at rest is subjected to a uniform angular acceleration about its axis. In the first $2\\text{ s}$ it rotates through an angle $\\theta_1$, and in the next $2\\text{ s}$ it rotates through an angle $\\theta_2$. The ratio $\\dfrac{\\theta_2}{\\theta_1}$ is ___.',
    options: ['$6$', '$3$', '$4$', '$\\dfrac{1}{3}$'],
    correctIndex: 1,
    explanation:
      'Starting from rest ($\\omega_0 = 0$) with constant angular acceleration $\\alpha$:\n- In first $2\\text{ s}$: $\\theta_1 = \\dfrac{1}{2}\\alpha(2)^2 = 2\\alpha$.\n- In first $4\\text{ s}$: $\\theta_{\\text{total}} = \\dfrac{1}{2}\\alpha(4)^2 = 8\\alpha$.\n- In the next $2\\text{ s}$: $\\theta_2 = 8\\alpha - 2\\alpha = 6\\alpha$.\n\nHence $\\dfrac{\\theta_2}{\\theta_1} = \\dfrac{6\\alpha}{2\\alpha} = 3$.',
  },
  {
    ...base(6, 'Gravitation', 'Increase in Gravitational Potential Energy at Height Twice Earth\'s Radius', 'Easy'),
    prompt:
      'A body of mass $m$ is taken from the surface of earth to a height equal to twice the radius of earth ($R_e$). The increase in potential energy will be ___. ($g$ is acceleration due to gravity at the surface of earth)',
    options: [
      '$\\dfrac{1}{2} m g R_e$',
      '$\\dfrac{3}{4} m g R_e$',
      '$\\dfrac{1}{4} m g R_e$',
      '$\\dfrac{2}{3} m g R_e$',
    ],
    correctIndex: 3,
    explanation:
      'Using $\\Delta U = U_f - U_i = -\\dfrac{GMm}{R_e + 2R_e} - \\left(-\\dfrac{GMm}{R_e}\\right) = \\dfrac{2GMm}{3R_e}$ and $GM = g R_e^2$:\n$$\\Delta U = \\frac{2}{3} m g R_e$$',
  },
  {
    ...base(7, 'Mechanical Properties of Fluids', 'Surface Energy Released When Eight Mercury Drops Coalesce', 'Easy'),
    prompt:
      'Eight mercury drops, each of radius $r$, coalesce to form a bigger drop. The surface energy released in this process is ___. ($S$ is the surface tension of mercury.)',
    options: ['$8\\pi r^2 S$', '$16\\pi r^2 S$', '$64\\pi r^2 S$', '$4\\pi r^2 S$'],
    correctIndex: 1,
    explanation:
      'Volume conservation gives $\\dfrac{4}{3}\\pi R^3 = 8 \\times \\dfrac{4}{3}\\pi r^3 \\implies R = 2r$.\nSurface energy released:\n$$\\Delta U = \\bigl(8(4\\pi r^2) - 4\\pi (2r)^2\\bigr)S = (32\\pi r^2 - 16\\pi r^2)S = 16\\pi r^2 S$$',
  },
  {
    ...base(8, 'Thermodynamics', 'Coefficient of Volume Expansion for an Ideal Gas Obeying PT^3 = Constant', 'Easy'),
    prompt:
      'An ideal gas at pressure $P$ and temperature $T$ is expanding such that $PT^3 = \\text{constant}$. The coefficient of volume expansion of the gas is ___.',
    options: ['$\\dfrac{2}{T}$', '$\\dfrac{1}{T}$', '$\\dfrac{4}{T}$', '$\\dfrac{3}{T}$'],
    correctIndex: 2,
    explanation:
      'Substituting $P = \\dfrac{nRT}{V}$ into $PT^3 = \\text{const}$ gives $\\dfrac{T^4}{V} = \\text{const} \\implies V = k T^4$.\nTherefore, the coefficient of volume expansion is:\n$$\\gamma = \\frac{1}{V}\\frac{dV}{dT} = \\frac{4 k T^3}{k T^4} = \\frac{4}{T}$$',
  },
  {
    ...base(9, 'Oscillations', 'Periodicity and Simple Harmonic Motion of Trigonometric Combinations', 'Moderate'),
    prompt: 'Match List-I with List-II. Choose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List-I',
      rightTitle: 'List-II',
      leftItems: [
        { label: 'A', text: '$\\sin^2 \\omega t$' },
        { label: 'B', text: '$\\sin^3(2\\omega t)$' },
        { label: 'C', text: '$\\sin(\\omega t) + \\cos(\\pi\\omega t)$' },
        { label: 'D', text: '$\\cos\\omega t + \\cos 2\\omega t$' },
      ],
      rightItems: [
        { label: 'I', text: 'Periodic with time period $T = \\dfrac{\\pi}{\\omega}$ but not simple harmonic motion (SHM)' },
        { label: 'II', text: 'Periodic with time period $T = \\dfrac{2\\pi}{\\omega}$ but Not SHM' },
        { label: 'III', text: 'Periodic with time period $T = \\dfrac{\\pi}{\\omega}$ and SHM' },
        { label: 'IV', text: 'Non-periodic' },
      ],
    },
    options: [
      'A-III, B-I, C-IV, D-II',
      'A-II, B-I, C-III, D-IV',
      'A-III, B-II, C-IV, D-I',
      'A-II, B-I, C-IV, D-III',
    ],
    correctIndex: 0,
    explanation:
      '- **A:** $\\sin^2\\omega t = \\dfrac{1 - \\cos 2\\omega t}{2}$ is a single harmonic of angular frequency $2\\omega$, so it is **SHM** with $T = \\dfrac{\\pi}{\\omega}$ (**A-III**).\n- **B:** $\\sin^3(2\\omega t) = \\dfrac{3\\sin 2\\omega t - \\sin 6\\omega t}{4}$ has two harmonics, so it is periodic with $T = \\dfrac{2\\pi}{2\\omega} = \\dfrac{\\pi}{\\omega}$ but **not SHM** (**B-I**).\n- **C:** Ratio of angular frequencies $\\omega : \\pi\\omega = 1 : \\pi$ is irrational, so the sum is **non-periodic** (**C-IV**).\n- **D:** $\\cos\\omega t + \\cos 2\\omega t$ is periodic with $T = \\operatorname{LCM}\\left(\\dfrac{2\\pi}{\\omega}, \\dfrac{\\pi}{\\omega}\\right) = \\dfrac{2\\pi}{\\omega}$, but **not SHM** (**D-II**).\n\nHence A-III, B-I, C-IV, D-II.',
  },
  {
    ...base(10, 'Electrostatics', 'Change in Kinetic Energy of a Charge in Crossed Magnetic and Decaying Electric Fields', 'Moderate'),
    prompt:
      'A particle of charge $q$ and mass $m$ is projected from origin with an initial velocity $\\vec{v} = \\left(\\dfrac{v_0}{\\sqrt{2}}\\hat{x} + \\dfrac{v_0}{\\sqrt{2}}\\hat{y}\\right)$. There exists a uniform magnetic field $\\vec{B} = B_0\\hat{z}$ and a space varying electric field $\\vec{E} = E_0 e^{-\\lambda x}\\hat{x}$ within the region $0 \\le x \\le L$. After travelling a distance such that $x$-coordinate has changed from $x = 0$ to $x = L$, the change in the kinetic energy is ___.',
    options: [
      '$\\dfrac{q E_0}{\\lambda}[1 - e^{-\\lambda L}]$',
      '$\\left(\\dfrac{v_0 q B_0}{2\\lambda}\\right)[2 - e^{-2\\lambda L}]$',
      '$\\dfrac{q E_0}{\\lambda}[1 + e^{-\\lambda L}]$',
      '$q\\left(\\dfrac{E_0 + v_0 B_0}{\\lambda}\\right)[1 - e^{-\\lambda L / 2}]$',
    ],
    correctIndex: 0,
    explanation:
      'The magnetic force $q(\\vec{v} \\times \\vec{B})$ is always perpendicular to velocity and does zero work. By the work-energy theorem, $\\Delta K$ equals the work done by the electric field alone:\n$$\\Delta K = \\int_0^L q E_0 e^{-\\lambda x}\\,dx = q E_0\\left[-\\frac{e^{-\\lambda x}}{\\lambda}\\right]_0^L = \\frac{q E_0}{\\lambda}\\left[1 - e^{-\\lambda L}\\right]$$',
  },
  {
    ...base(11, 'Current Electricity', 'Steady-State Potential Difference Across a Capacitor in a DC Circuit', 'Easy'),
    prompt: 'Under steady state condition the potential difference across the capacitor in the circuit is ___ $\\text{V}$.',
    imageUrl: `${IMG}/q11.png`,
    options: ['$0.5$', '$1.5$', '$0$', '$2$'],
    correctIndex: 0,
    explanation:
      'In steady state, no current flows through the middle capacitor branch. Current flows only around the outer loop containing the $2\\text{ V}$ battery, $6\\ \\Omega$ resistor, and $2\\ \\Omega$ resistor:\n$$I = \\frac{2}{6 + 2} = 0.25\\text{ A}$$\n\nSince there is no voltage drop across the $4\\ \\Omega$ resistor, the potential difference across the capacitor equals the voltage across the $2\\ \\Omega$ resistor:\n$$V_C = I \\times 2 = 0.25 \\times 2 = 0.5\\text{ V}$$',
  },
  {
    ...base(12, 'Units and Measurements', 'Absolute Error in Resistance Measured via Voltmeter and Ammeter', 'Easy'),
    prompt:
      'In an experiment to determine the resistance of a given wire using Ohm\'s law, the voltmeter and ammeter readings are noted as $10\\text{ V}$ and $5\\text{ A}$, respectively. The least counts of voltmeter and ammeter are $500\\text{ mV}$ and $200\\text{ mA}$, respectively. The estimated error in the resistance measurement is ___ $\\Omega$.',
    options: ['$0.25$', '$2$', '$2.5$', '$0.18$'],
    correctIndex: 3,
    explanation:
      'Here $R = \\dfrac{V}{I} = \\dfrac{10}{5} = 2\\ \\Omega$, $\\Delta V = 0.5\\text{ V}$, and $\\Delta I = 0.2\\text{ A}$.\nMaximum permissible relative error:\n$$\\frac{\\Delta R}{R} = \\frac{\\Delta V}{V} + \\frac{\\Delta I}{I} = \\frac{0.5}{10} + \\frac{0.2}{5} = 0.05 + 0.04 = 0.09$$\n\nHence $\\Delta R = 2 \\times 0.09 = 0.18\\ \\Omega$.',
  },
  {
    ...base(13, 'Electromagnetic Induction', 'Motional EMF in a Rod Rotating in a Radially Decaying Magnetic Field', 'Moderate'),
    prompt:
      'A metal rod of length $L$ rotates about one end at origin with a uniform angular velocity $\\omega$. The magnetic field radially falls off as $B(r) = B_0 e^{-\\lambda r}$; $\\lambda$ being a positive constant. The emf induced (neglecting the centripetal force on electrons in the rod) is:',
    options: [
      '$B_0\\omega\\left[\\dfrac{1}{\\lambda^2} - e^{-\\lambda L}\\left(\\dfrac{1}{\\lambda^2} + \\dfrac{L}{\\lambda}\\right)\\right]$',
      '$B_0\\omega\\left[\\dfrac{1}{\\lambda^2} + e^{-\\lambda L}\\left(\\dfrac{1}{\\lambda^2} + \\dfrac{L}{\\lambda}\\right)\\right]$',
      '$B_0\\omega\\left[\\dfrac{4}{\\lambda^2} - e^{-2\\lambda L}\\left(\\dfrac{1}{\\lambda^2} + \\dfrac{2L}{\\lambda}\\right)\\right]$',
      '$B_0\\omega\\left[\\dfrac{3}{\\lambda^2} - e^{-3\\lambda L}\\left(\\dfrac{3}{\\lambda^2} + \\dfrac{L}{\\lambda}\\right)\\right]$',
    ],
    correctIndex: 0,
    explanation:
      'For an element $dr$ at radius $r$, speed is $v = \\omega r$, so $d\\mathcal{E} = B(r) v\\,dr = B_0\\omega r e^{-\\lambda r}\\,dr$.\nIntegrating by parts from $r = 0$ to $r = L$:\n$$\\mathcal{E} = B_0\\omega\\left[-\\frac{r}{\\lambda}e^{-\\lambda r} - \\frac{1}{\\lambda^2}e^{-\\lambda r}\\right]_0^L = B_0\\omega\\left[\\frac{1}{\\lambda^2} - e^{-\\lambda L}\\left(\\frac{1}{\\lambda^2} + \\frac{L}{\\lambda}\\right)\\right]$$',
  },
  {
    ...base(14, 'Ray Optics', 'Final Image Position and Size Through Two Coaxial Convex Lenses', 'Easy'),
    prompt:
      'An object $AB$ is placed $15\\text{ cm}$ on the left of a convex lens $P$ of focal length $10\\text{ cm}$. Another convex lens $Q$ is now placed $15\\text{ cm}$ right of lens $P$. If the focal length of lens $Q$ is $15\\text{ cm}$, the final image is ___.',
    options: [
      'virtual, formed at $7.5\\text{ cm}$ right of lens $Q$, with a size bigger than that of $AB$',
      'real, formed at $7.5\\text{ cm}$ right of lens $Q$, with a size same as that of $AB$',
      'formed at infinity.',
      'real, formed at $7\\text{ cm}$ right of lens $Q$, with a size smaller than that of $AB$',
    ],
    correctIndex: 1,
    explanation:
      'For lens $P$ ($u_1 = -15\\text{ cm},\\ f_1 = +10\\text{ cm}$):\n$$\\frac{1}{v_1} = \\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30} \\implies v_1 = +30\\text{ cm}, \\qquad m_1 = \\frac{30}{-15} = -2$$\n\nThis image serves as a virtual object for lens $Q$ at $u_2 = 30 - 15 = +15\\text{ cm}$ ($f_2 = +15\\text{ cm}$):\n$$\\frac{1}{v_2} = \\frac{1}{15} + \\frac{1}{15} = \\frac{2}{15} \\implies v_2 = +7.5\\text{ cm}, \\qquad m_2 = \\frac{7.5}{15} = \\frac{1}{2}$$\n\nTotal magnification $m = m_1 m_2 = -2 \\times \\dfrac{1}{2} = -1$, so the final image is **real**, formed at **$7.5\\text{ cm}$ right of lens $Q$**, and of the **same size** as $AB$.',
  },
  {
    ...base(15, 'Ray Optics', 'Converging or Diverging Nature of Thin Convex and Concave Lenses in Contact', 'Easy'),
    prompt:
      'A thin convex lens and a thin concave lens are kept in contact and are co-axial. Which of the following statements is correct for this combination of two lenses?',
    options: [
      'behaves as concave lens if $|f_{\\text{convex}}| > |f_{\\text{concave}}|$',
      'behaves as concave lens if $|f_{\\text{convex}}| < |f_{\\text{concave}}|$',
      'behaves as convex lens if $|f_{\\text{convex}}| > |f_{\\text{concave}}|$',
      'Focal length of the lens system will change if the positions of two lenses are interchanged',
    ],
    correctIndex: 0,
    explanation:
      'The equivalent focal length $F$ satisfies:\n$$\\frac{1}{F} = \\frac{1}{|f_{\\text{convex}}|} - \\frac{1}{|f_{\\text{concave}}|}$$\n\nIf $|f_{\\text{convex}}| > |f_{\\text{concave}}|$, then $\\dfrac{1}{F} < 0$, so $F$ is negative and the combination behaves as a concave (diverging) lens.',
  },
  {
    ...base(16, 'Wave Optics', 'Intensity Directly Opposite One Slit in Young\'s Double Slit Experiment', 'Easy'),
    prompt:
      'The maximum intensity in a Young\'s double slit experiment is $I_0$. Distance between the slits ($d$) is $5\\lambda$, where $\\lambda$ is the wavelength of light used. The intensity of the fringe, exactly opposite to one of the slits on the screen, placed at $D = 10d$ is ___.',
    options: ['$\\dfrac{I_0}{4}$', '$\\dfrac{I_0}{2}$', '$I_0$', '$\\dfrac{3 I_0}{4}$'],
    correctIndex: 1,
    explanation:
      'Directly opposite one slit, $y = d/2$. Path difference:\n$$\\Delta x = \\frac{yd}{D} = \\frac{(d/2)d}{10d} = \\frac{d}{20} = \\frac{5\\lambda}{20} = \\frac{\\lambda}{4}$$\n\nPhase difference $\\Delta\\phi = \\dfrac{2\\pi}{\\lambda}\\cdot\\dfrac{\\lambda}{4} = \\dfrac{\\pi}{2}$. Hence:\n$$I = I_0 \\cos^2\\left(\\frac{\\Delta\\phi}{2}\\right) = I_0 \\cos^2\\left(\\frac{\\pi}{4}\\right) = \\frac{I_0}{2}$$',
  },
  {
    ...base(17, 'Dual Nature of Radiation and Matter', 'Change in de Broglie Wavelength When Electron Speed Decreases by 20%', 'Easy'),
    prompt:
      'An electron is travelling with a velocity $v$ in free space and when it enters a medium, its velocity is reduced by $20\\%$. The de Broglie wavelength of electron in the medium is $\\alpha\\lambda_0$, where $\\lambda_0$ is its de Broglie wavelength in free space. The value of $\\alpha$ is ___.',
    options: ['$1.20$', '$1.0$', '$1.25$', '$0.75$'],
    correctIndex: 2,
    explanation:
      'In the medium, $v\' = 0.80 v$. Since $\\lambda = \\dfrac{h}{mv}$:\n$$\\lambda\' = \\frac{h}{m(0.80 v)} = \\frac{1}{0.80}\\lambda_0 = 1.25\\lambda_0 \\implies \\alpha = 1.25$$',
  },
  {
    ...base(18, 'Electromagnetic Waves', 'Radiation Pressure and Zero Rest Mass of Electromagnetic Waves', 'Easy'),
    prompt:
      'Given below are two statements: one is labelled as Assertion (A) and the other is labelled as Reason (R).\n\n**Assertion (A):** The electromagnetic wave exerts pressure on the surface on which they are allowed to fall.\n**Reason (R):** There is no mass associated with the electromagnetic waves.\n\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true but (R) is not the correct explanation of (A)',
      '(A) is true but (R) is false',
      '(A) is false but (R) is true',
    ],
    correctIndex: 1,
    explanation:
      'Assertion (A) is true because electromagnetic waves carry momentum ($p = E/c$) and transfer it to a surface, exerting radiation pressure.\nReason (R) is also true because electromagnetic waves consist of photons with zero rest mass.\nHowever, radiation pressure arises from momentum transport, not from being massless; thus (R) is not the correct explanation of (A).',
  },
  {
    ...base(19, 'Nuclei', 'Mass Defect of a Carbon-12 Atom in MeV/c^2', 'Easy'),
    prompt:
      'Assuming the experimental mass of ${}^{12}_6\\mathrm{C}$ as $12\\text{ u}$, the mass defect of ${}^{12}_6\\mathrm{C}$ atom is ___ $\\text{MeV}/c^2$. (Mass of proton $= 1.00727\\text{ u}$, mass of neutron $= 1.00866\\text{ u}$, $1\\text{ u} = 931.5\\text{ MeV}/c^2$ and $c$ is the speed of the light in vacuum).',
    options: ['$127.5$', '$89.03$', '$272.0$', '$92.0$'],
    correctIndex: 1,
    explanation:
      'Total mass of $6$ protons and $6$ neutrons:\n$$M_{\\text{nucleons}} = 6(1.00727) + 6(1.00866) = 6.04362 + 6.05196 = 12.09558\\text{ u}$$\n\nMass defect $\\Delta m = 12.09558 - 12 = 0.09558\\text{ u}$.\nConverting to $\\text{MeV}/c^2$:\n$$\\Delta m = 0.09558 \\times 931.5 \\approx 89.03\\text{ MeV}/c^2$$',
  },
  {
    ...base(20, 'Semiconductors', 'Depletion Region Width on p-Side vs n-Side for Asymmetric Doping', 'Easy'),
    prompt:
      'In a semiconductor p-n diode, the doping concentrations on p-side and n-side are $10^{15}\\text{ atoms/cm}^3$ and $10^{18}\\text{ atoms/cm}^3$, respectively. Which one of the following statements is true?',
    options: [
      'Widths of depletion region on either side of the interface are equal',
      'The depletion region width is more on p-side compared to that in n-side',
      'The depletion region width is more on n-side compared to that in p-side',
      'No depletion region forms because of unequal doping concentrations on p and n-sides',
    ],
    correctIndex: 1,
    explanation:
      'Charge neutrality across the depletion region requires $N_A x_p = N_D x_n$. Since $N_A = 10^{15}\\text{ cm}^{-3} < N_D = 10^{18}\\text{ cm}^{-3}$, we get $x_p = 10^3 x_n$, meaning the depletion region penetrates much wider into the lightly doped p-side.',
  },
  {
    ...base(21, 'Mechanical Properties of Solids', 'Elastic Potential Energy Stored in a Stretched Copper Wire', 'Easy', 'numerical'),
    prompt:
      'A copper wire of length $3\\text{ m}$ is stretched by $3\\text{ mm}$ by applying an external force. The volume of the wire is $600 \\times 10^{-6}\\text{ m}^3$. The elastic potential energy stored in the wire in stretched condition would be ___ $\\text{J}$. (Given Young modulus of copper $= 1.1 \\times 10^{11}\\text{ N/m}^2$)',
    numericalAnswer: '33',
    explanation:
      'Longitudinal strain $= \\dfrac{\\Delta L}{L} = \\dfrac{3 \\times 10^{-3}}{3} = 10^{-3}$.\nElastic potential energy stored:\n$$U = \\frac{1}{2} Y (\\text{strain})^2 V = \\frac{1}{2} \\times 1.1 \\times 10^{11} \\times (10^{-3})^2 \\times 600 \\times 10^{-6} = 33\\text{ J}$$',
  },
  {
    ...base(22, 'Thermal Properties of Matter', 'Calorimetry Heat Balance Between Cooling Water and Vaporising Water', 'Easy', 'numerical'),
    prompt:
      'The heat extracted out of $x$ gram of water initially at $50^\\circ\\text{C}$ to cool it down to $0^\\circ\\text{C}$ is sufficient to evaporate $(1000 - x)$ gram of water also initially at $50^\\circ\\text{C}$. The value of $x$ (closest integer) is ___. (Take latent heat of water $2256\\text{ kJ/kg}\\cdot\\text{K}$, specific heat capacity of water $4200\\text{ J/kg}\\cdot\\text{K}$)',
    numericalAnswer: '922',
    explanation:
      'Heat extracted from $x\\text{ g}$ cooling from $50^\\circ\\text{C}$ to $0^\\circ\\text{C}$:\n$$Q_1 = x \\times 4.2 \\times 50 = 210x\\text{ J}$$\n\nHeat required to heat $(1000 - x)\\text{ g}$ from $50^\\circ\\text{C}$ to $100^\\circ\\text{C}$ and vaporise it:\n$$Q_2 = (1000 - x)(4.2 \\times 50 + 2256) = 2466(1000 - x)\\text{ J}$$\n\nEquating $Q_1 = Q_2$:\n$$2676x = 2466000 \\implies x = \\frac{2466000}{2676} \\approx 921.52 \\approx 922$$',
  },
  {
    ...base(23, 'Current Electricity', 'Internal Resistance of a Cell from Two External Load Measurements', 'Easy', 'numerical'),
    prompt:
      'When an external resistance of $5\\ \\Omega$ is connected across terminals of a cell, a current of $0.25\\text{ A}$ flows through it. When the $5\\ \\Omega$ resistor is replaced by a $2\\ \\Omega$ resistor, a current of $0.5\\text{ A}$ flows through it. The internal resistance of the cell is ___ $\\Omega$.',
    numericalAnswer: '1',
    explanation:
      'From $E = I(R + r)$:\n$$0.25(5 + r) = 0.5(2 + r) \\implies 5 + r = 2(2 + r) \\implies r = 1\\ \\Omega$$',
  },
  {
    ...base(24, 'Electromagnetic Induction', 'Induced Current in a Circular Loop in a Time-Varying Magnetic Field', 'Easy', 'numerical'),
    prompt:
      'A circular loop of radius $20\\text{ cm}$ and resistance $2\\ \\Omega$ is placed in a time varying magnetic field $\\vec{B} = (2t^2 + 2t + 3)\\text{ T}$. At $t = 0$, for the plane of the loop being perpendicular to the magnetic field and, the induced current in the loop at $t = 3\\text{ s}$ is $\\dfrac{\\alpha}{50}\\text{ A}$. The value of $\\alpha$ is ___. (Take $\\pi = 22/7$)',
    numericalAnswer: '44',
    explanation:
      'Area of the loop $A = \\pi(0.2)^2 = 0.04\\pi\\text{ m}^2$. Rate of change of magnetic field at $t = 3\\text{ s}$:\n$$\\left.\\frac{dB}{dt}\\right|_{t=3} = (4t + 2)_{t=3} = 14\\text{ T/s}$$\n\nInduced current:\n$$I = \\frac{A}{R}\\frac{dB}{dt} = \\frac{0.04\\pi \\times 14}{2} = 0.28 \\times \\frac{22}{7} = 0.88\\text{ A} = \\frac{44}{50}\\text{ A} \\implies \\alpha = 44$$',
  },
  {
    ...base(25, 'Alternating Current', 'Inductive Reactance of a Series LCR Circuit at Resonant Frequency', 'Easy', 'numerical'),
    prompt:
      'A series LCR circuit with $R = 20\\ \\Omega$, $L = 1.6\\text{ H}$ and $C = 40\\ \\mu\\text{F}$ is connected to a variable frequency a.c. source. The inductive reactance at resonant frequency is ___ $\\Omega$.',
    numericalAnswer: '200',
    explanation:
      'At resonance $\\omega_r = \\dfrac{1}{\\sqrt{LC}}$, so the inductive reactance is:\n$$X_L = \\omega_r L = \\sqrt{\\frac{L}{C}} = \\sqrt{\\frac{1.6}{40 \\times 10^{-6}}} = \\sqrt{4 \\times 10^4} = 200\\ \\Omega$$',
  },
];
