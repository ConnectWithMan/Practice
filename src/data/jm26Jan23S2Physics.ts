import type { Question } from '../types/exam';

export const JEE_2026_23JAN_S2_TEST_ID = 'jee-pyq-2026-23jan-s2';

const IMG = '/assets/jee-main-2026-23jan-s2';

const NUM_OPTIONS: [string, string, string, string] = ['Numerical Value', '—', '—', '—'];

const base = (
  num: number,
  chapter: string,
  topic: string,
  difficulty: 'Easy' | 'Moderate' | 'Challenging',
  questionType: 'mcq' | 'numerical' = 'mcq'
) => ({
  id: `q-jm26-23j2-${String(num).padStart(2, '0')}`,
  testId: JEE_2026_23JAN_S2_TEST_ID,
  examId: 'jee-main',
  subject: 'Physics',
  section: 'Physics',
  chapter,
  topic,
  questionType,
  difficulty,
  positiveMarks: 4,
  negativeMarks: 1,
  source: 'JEE Main 2026 (23 Jan Shift 2)',
  year: 2026,
  syllabusTrack: 'JEE Main' as const,
  isPublished: true,
  options: NUM_OPTIONS,
  correctIndex: 0,
});

export const JM26_23JAN_S2_PHYSICS: Question[] = [
  {
    ...base(1, 'Kinematics', 'Motion Under Gravity', 'Easy'),
    prompt:
      'A paratrooper leaps from an aircraft, falls freely for $2\\text{ s}$, and then deploys a parachute to decelerate at $3\\text{ m/s}^2$. When $10\\text{ m}$ above the ground, the paratrooper descends at $5\\text{ m/s}$. Find the initial height of the aircraft in metres (take $g = 10\\text{ m/s}^2$).',
    options: ['$82.5$', '$20$', '$62.5$', '$92.5$'],
    correctIndex: 3,
    explanation:
      'In $2\\text{ s}$ of free fall: $v_1 = 10(2) = 20\\text{ m/s}$ and $h_1 = \\frac{1}{2}(10)(2^2) = 20\\text{ m}$. While decelerating at $a = -3\\text{ m/s}^2$ down to $5\\text{ m/s}$: $h_2 = \\dfrac{20^2 - 5^2}{2(3)} = \\dfrac{375}{6} = 62.5\\text{ m}$. Total altitude $= 20 + 62.5 + 10 = 92.5\\text{ m}$.',
  },
  {
    ...base(2, 'Laws of Motion', 'Motion on Smooth Inclined Plane', 'Easy'),
    prompt:
      'A block sliding down a frictionless incline of angle $\\theta$ is given an upward impulse at $t = 0$ so that it begins moving up the plane with speed $u$. What distance $S$ does it travel along the incline before momentarily stopping? ($g$ = acceleration due to gravity)',
    options: [
      '$\\dfrac{2u^2}{\\cos\\theta}$',
      '$\\dfrac{u^2}{2g\\sin\\theta}$',
      '$\\dfrac{u^2}{2g\\cos\\theta}$',
      '$\\dfrac{u^2}{\\sqrt{2}g\\cos\\theta}$',
    ],
    correctIndex: 1,
    explanation:
      'Moving up a smooth incline of angle $\\theta$, the component of gravity produces a constant retardation $a = -g\\sin\\theta$. From $0 = u^2 - 2(g\\sin\\theta)S$, we obtain $S = \\dfrac{u^2}{2g\\sin\\theta}$.',
  },
  {
    ...base(3, 'Work, Energy and Power', 'Constrained Motion Along Curved Track', 'Moderate'),
    prompt:
      'Bead $P$ slides along a smooth semicircular wire $ACB$ and passes point $S$ at $t = 0$ with horizontal velocity component $v$. Simultaneously, an identical bead $Q$ is projected from $A$ at speed $v$ along the smooth horizontal wire $AB$. Neglecting friction, compare the times $t_P$ and $t_Q$ taken by beads $P$ and $Q$ to reach point $B$.',
    imageUrl: `${IMG}/q03.png`,
    options: ['$t_P < t_Q$', '$t_P > t_Q$', '$t_P = t_Q$', '$t_P > 1.25\\,t_Q$'],
    correctIndex: 0,
    explanation:
      'Bead $P$ starts at $S$ which is already horizontally ahead of $A$, so its remaining horizontal displacement to $B$ is smaller than $AB$. Moreover, as $P$ dips below the horizontal level of $S$ along the semicircular arc, its speed increases and its horizontal velocity component exceeds $v$ over the lower portion. Hence $t_P < t_Q$.',
  },
  {
    ...base(4, 'Centre of Mass and Collisions', 'Conservation of Momentum in Explosion', 'Easy'),
    prompt:
      'A stationary $14\\text{ kg}$ body explodes into three pieces with mass ratio $2 : 2 : 3$. The two lighter equal pieces fly off at right angles to each other with speed $18\\text{ m/s}$ each. Determine the speed (in $\\text{m/s}$) of the heaviest piece.',
    options: ['$12$', '$10\\sqrt{2}$', '$24\\sqrt{2}$', '$12\\sqrt{2}$'],
    correctIndex: 3,
    explanation:
      'The three masses are $4\\text{ kg}$, $4\\text{ kg}$, and $6\\text{ kg}$. The two $4\\text{ kg}$ fragments carry orthogonal momenta of magnitude $4 \\times 18 = 72\\text{ kg}\\cdot\\text{m/s}$ each, so their resultant momentum is $72\\sqrt{2}\\text{ kg}\\cdot\\text{m/s}$. By momentum conservation, the $6\\text{ kg}$ fragment moves with speed $v_3 = \\dfrac{72\\sqrt{2}}{6} = 12\\sqrt{2}\\text{ m/s}$.',
  },
  {
    ...base(5, 'Thermal Properties of Matter', 'Ideal Gas Law and Hydrostatic Pressure', 'Easy'),
    prompt:
      'An air bubble of volume $2.9\\text{ cm}^3$ starts at the bottom of a $5\\text{ m}$ deep pool at $17^\\circ\\text{C}$ and rises to the surface where the temperature is $27^\\circ\\text{C}$. Find its volume at the surface in $\\text{cm}^3$ ($g = 10\\text{ m/s}^2$, $\\rho_w = 10^3\\text{ kg/m}^3$, $P_{\\text{atm}} = 10^5\\text{ Pa}$).',
    options: ['$4.5$', '$2.0$', '$4.2$', '$3.0$'],
    correctIndex: 0,
    explanation:
      'At depth $5\\text{ m}$, $P_1 = 10^5 + 10^3(10)(5) = 1.5 \\times 10^5\\text{ Pa}$ and $T_1 = 290\\text{ K}$. At the surface, $P_2 = 10^5\\text{ Pa}$ and $T_2 = 300\\text{ K}$. Using $\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$: $V_2 = 2.9 \\times 1.5 \\times \\dfrac{300}{290} = 4.5\\text{ cm}^3$.',
  },
  {
    ...base(6, 'Mechanical Properties of Fluids', "Stokes' Law and Terminal Velocity", 'Easy'),
    prompt:
      'A small metal sphere of diameter $2\\text{ mm}$ and density $10.5\\text{ g/cm}^3$ falls through glycerine of density $1.5\\text{ g/cm}^3$ and viscosity $10\\text{ poise}$. Calculate its terminal speed in $\\text{cm/s}$ ($g = 10\\text{ m/s}^2$).',
    options: ['$3.0$', '$1.0$', '$2.0$', '$1.5$'],
    correctIndex: 2,
    explanation:
      'In CGS units: $r = 0.1\\text{ cm}$, $g = 1000\\text{ cm/s}^2$, $\\rho_s - \\rho_l = 9.0\\text{ g/cm}^3$, $\\eta = 10\\text{ poise}$. Terminal speed $v_t = \\dfrac{2r^2 g(\\rho_s - \\rho_l)}{9\\eta} = \\dfrac{2(0.01)(1000)(9)}{9 \\times 10} = 2.0\\text{ cm/s}$.',
  },
  {
    ...base(7, 'Thermodynamics', 'Isobaric Expansion and First Law', 'Moderate'),
    prompt:
      'Take the internal energy of a monoatomic gas to be $3nRT$. One mole of helium is enclosed in a cylinder of cross-sectional area $17\\text{ cm}^2$ with a frictionless movable piston under $10^5\\text{ Pa}$ atmospheric pressure. When $126\\text{ J}$ of heat is supplied slowly, the temperature rises by $4^\\circ\\text{C}$. How far (in $\\text{cm}$) does the piston move?',
    options: ['$1.45$', '$15.5$', '$1.55$', '$14.5$'],
    correctIndex: 1,
    explanation:
      'With $U = 3nRT$, $\\Delta U = 3(1)(8.314)(4) = 99.77\\text{ J}$. By the first law, $W = Q - \\Delta U = 126 - 99.77 = 26.23\\text{ J}$. Since $W = P_{\\text{atm}} A\\,d$, piston displacement $d = \\dfrac{26.23}{10^5 \\times 17 \\times 10^{-4}} = 0.1543\\text{ m} \\approx 15.5\\text{ cm}$.',
  },
  {
    ...base(8, 'Thermodynamics', 'Isothermal vs Adiabatic Work', 'Moderate'),
    prompt:
      'One mole of an ideal diatomic gas expands isothermally from $V$ to $2V$ at $27^\\circ\\text{C}$, performing work $W$. If the same gas instead expands adiabatically from $27^\\circ\\text{C}$ and performs the exact same work $W$, find its final temperature in $^\\circ\\text{C}$ (nearest value, $\\ln 2 = 0.693$).',
    options: ['$-30$', '$-189$', '$-117$', '$-56$'],
    correctIndex: 3,
    explanation:
      'Isothermal work at $T_i = 300\\text{ K}$ is $W = RT_i\\ln 2 = 300R(0.693) = 207.9R$. For an adiabatic expansion of a diatomic gas ($C_V = \\frac{5}{2}R$), $W = -\\Delta U = \\frac{5}{2}R(T_i - T_f)$. Equating gives $2.5(300 - T_f) = 207.9 \\Rightarrow T_f = 300 - 83.16 = 216.84\\text{ K} \\approx -56^\\circ\\text{C}$.',
  },
  {
    ...base(9, 'Electrostatic Potential and Capacitance', 'Electrostatic Energy in External Field', 'Moderate'),
    prompt:
      'Point charges $7\\,\\mu\\text{C}$ and $-2\\,\\mu\\text{C}$ sit at $(-9, 0, 0)\\text{ cm}$ and $(9, 0, 0)\\text{ cm}$ inside an external electric field $\\vec{E} = \\dfrac{A}{r^2}\\hat{r}$, where $A = 9 \\times 10^5\\text{ N}\\cdot\\text{m}^2/\\text{C}$ and $V(\\infty) = 0$. Find the total electrostatic potential energy of the system in joules.',
    options: ['$49.3$', '$-90.7$', '$24.3$', '$1.4$'],
    correctIndex: 0,
    explanation:
      'The external potential is $V(r) = \\dfrac{A}{r}$. Both charges are at $r = 0.09\\text{ m}$ where $V = \\dfrac{9 \\times 10^5}{0.09} = 10^7\\text{ V}$, and their separation is $r_{12} = 0.18\\text{ m}$. Thus $U = q_1 V + q_2 V + \\dfrac{k q_1 q_2}{r_{12}} = (7 - 2)\\times 10^{-6}\\times 10^7 + \\dfrac{9\\times 10^9(7\\times 10^{-6})(-2\\times 10^{-6})}{0.18} = 50 - 0.7 = 49.3\\text{ J}$.',
  },
  {
    ...base(10, 'Electrostatics', 'Electric Field of Two Short Dipoles', 'Moderate'),
    prompt:
      'Two short dipoles $A$ (charges $\\pm 2\\,\\mu\\text{C}$, length $1\\text{ cm}$) and $B$ (charges $\\pm 4\\,\\mu\\text{C}$, length $1\\text{ cm}$) have their centres $80\\text{ cm}$ apart as depicted. Determine the net electric field (in $\\text{N/C}$) at the midpoint $P$.',
    imageUrl: `${IMG}/q10.png`,
    options: [
      '$\\dfrac{9}{16}\\sqrt{2} \\times 10^4$',
      '$9\\sqrt{2} \\times 10^4$',
      '$4.5\\sqrt{2} \\times 10^4$',
      '$\\dfrac{9}{16}\\sqrt{2} \\times 10^5$',
    ],
    correctIndex: 0,
    explanation:
      'Dipole moments are $p_A = 2\\times 10^{-8}\\text{ C}\\cdot\\text{m}$ and $p_B = 4\\times 10^{-8}\\text{ C}\\cdot\\text{m}$, with $r = 0.4\\text{ m}$ from $P$. Point $P$ is axial for $A$ ($E_A = \\frac{2kp_A}{r^3}$ along $+\\hat{i}$) and equatorial for $B$ ($E_B = \\frac{kp_B}{r^3}$ along $-\\hat{j}$). Since $2p_A = p_B = 4\\times 10^{-8}$, $E_A = E_B = \\dfrac{9\\times 10^9 \\times 4\\times 10^{-8}}{0.064} = \\dfrac{9}{16}\\times 10^4\\text{ N/C}$. Net field $= \\sqrt{E_A^2 + E_B^2} = \\dfrac{9}{16}\\sqrt{2}\\times 10^4\\text{ N/C}$.',
    explanationImageUrl: `${IMG}/q10-sol.png`,
  },
  {
    ...base(11, 'Electrostatic Potential and Capacitance', 'Dielectric Slab Inside Capacitor', 'Easy'),
    prompt:
      'A parallel-plate capacitor with $5\\text{ mm}$ plate spacing stays connected to a battery. Inserting a $2\\text{ mm}$ thick mica sheet between the plates causes the capacitor to draw $25\\%$ more charge from the battery. Find the dielectric constant of mica.',
    options: ['$1.0$', '$2.5$', '$2.0$', '$1.5$'],
    correctIndex: 2,
    explanation:
      'At constant voltage, $Q \\propto C$, so $C_2 / C_1 = 1.25$. With air gap $3\\text{ mm}$ and dielectric thickness $2\\text{ mm}$, effective spacing is $3 + \\frac{2}{K}\\text{ mm}$. Hence $\\dfrac{5}{3 + 2/K} = \\dfrac{5}{4} \\Rightarrow 3 + \\dfrac{2}{K} = 4 \\Rightarrow K = 2.0$.',
  },
  {
    ...base(12, 'Current Electricity', 'Potentiometer Error Analysis', 'Easy'),
    prompt:
      'In a potentiometer comparison of two cells, balancing lengths are measured as $200\\text{ cm}$ and $150\\text{ cm}$ on a scale of least count $1\\text{ cm}$. Compute the maximum percentage error in the ratio of their EMFs.',
    options: ['$1.65$', '$1.45$', '$1.75$', '$1.16$'],
    correctIndex: 3,
    explanation:
      'Since $y = \\mathcal{E}_1 / \\mathcal{E}_2 = l_1 / l_2$, the maximum percentage error is $\\left(\\dfrac{\\Delta l_1}{l_1} + \\dfrac{\\Delta l_2}{l_2}\\right)\\times 100 = \\left(\\dfrac{1}{200} + \\dfrac{1}{150}\\right)\\times 100 = \\dfrac{7}{6}\\% \\approx 1.16\\%$.',
  },
  {
    ...base(13, 'Moving Charges and Magnetism', 'Magnetic Field of Triangular Loop', 'Easy'),
    prompt:
      'An equilateral triangular loop of side $4\\sqrt{3}\\text{ cm}$ carries a current of $2\\text{ A}$. If the magnetic field at its centroid is $\\alpha \\times 10^{-5}\\text{ T}$, find $\\alpha$ ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ SI units}$).',
    options: ['$2\\sqrt{3}$', '$\\dfrac{\\sqrt{3}}{2}$', '$3\\sqrt{3}$', '$\\sqrt{3}$'],
    correctIndex: 2,
    explanation:
      'Perpendicular distance from the centroid to each side is $d = \\dfrac{a}{2\\sqrt{3}} = \\dfrac{4\\sqrt{3}\\text{ cm}}{2\\sqrt{3}} = 2\\times 10^{-2}\\text{ m}$, and each side subtends angles $\\theta_1 = \\theta_2 = 60^\\circ$. Total field $B = 3 \\times \\dfrac{\\mu_0 I}{4\\pi d}(\\sin 60^\\circ + \\sin 60^\\circ) = 3 \\times \\dfrac{10^{-7} \\times 2}{2\\times 10^{-2}}(\\sqrt{3}) = 3\\sqrt{3}\\times 10^{-5}\\text{ T}$, giving $\\alpha = 3\\sqrt{3}$.',
  },
  {
    ...base(14, 'Electromagnetic Induction', 'Induced EMF From Area Change', 'Easy'),
    prompt:
      'A circular conducting loop of radius $7\\text{ cm}$ sits perpendicular to a uniform $0.2\\text{ T}$ magnetic field. If it is reshaped into a square loop in $0.5\\text{ s}$, find the average induced EMF in $\\text{mV}$.',
    options: ['$13.2$', '$1.32$', '$8.25$', '$6.6$'],
    correctIndex: 1,
    explanation:
      'Initial area $A_1 = \\pi r^2 = \\frac{22}{7}(0.07)^2 = 1.54 \\times 10^{-2}\\text{ m}^2$. Perimeter $2\\pi r = 0.44\\text{ m}$ gives square side $a = 0.11\\text{ m}$ and area $A_2 = 1.21 \\times 10^{-2}\\text{ m}^2$. Average EMF $\\mathcal{E} = B\\dfrac{|A_1 - A_2|}{\\Delta t} = 0.2 \\times \\dfrac{0.33 \\times 10^{-2}}{0.5} = 1.32\\times 10^{-3}\\text{ V} = 1.32\\text{ mV}$.',
  },
  {
    ...base(15, 'Electromagnetic Induction', 'Mutual Induction in Solenoid', 'Moderate'),
    prompt:
      'A $100\\text{ cm}$ long solenoid of radius $2\\text{ cm}$ has $500\\text{ turns/m}$ and carries $I = 10\\sin(\\omega t)\\text{ A}$ with $\\omega = 1000\\text{ rad/s}$. A coaxial circular loop $B$ of radius $1\\text{ cm}$ and resistance $10\\,\\Omega$ slides inside at $1\\text{ cm/s}$. When $B$ is $10\\text{ cm}$ inside, its r.m.s. induced current is $\\dfrac{\\alpha}{\\sqrt{2}}\\,\\mu\\text{A}$. Find $\\alpha$.',
    options: ['$197$', '$80$', '$100$', '$280$'],
    correctIndex: 0,
    explanation:
      'Inside the long solenoid, $B(t) = \\mu_0 n I = \\mu_0 n I_0 \\sin(\\omega t)$ is spatially uniform, so translational motion creates zero flux change. Induced EMF is purely from $\\frac{dB}{dt}$: $\\mathcal{E}_0 = \\pi r^2 \\mu_0 n I_0 \\omega$. Peak current $i_0 = \\dfrac{\\pi (10^{-2})^2 (4\\pi\\times 10^{-7})(500)(10)(1000)}{10} = 20\\pi^2\\times 10^{-6}\\text{ A} \\approx 197.4\\,\\mu\\text{A}$. Hence $i_{\\text{rms}} = \\dfrac{i_0}{\\sqrt{2}} \\approx \\dfrac{197}{\\sqrt{2}}\\,\\mu\\text{A}$, giving $\\alpha = 197$.',
  },
  {
    ...base(16, 'Electromagnetic Waves', 'Speed of EM Wave in Medium', 'Easy'),
    prompt:
      'What is the ratio of the speed of electromagnetic waves in vacuum to that in a medium having dielectric constant $k = 3$ and permeability $\\mu = 2\\mu_0$?',
    options: ['$36 : 1$', '$3 : 2$', '$6 : 1$', '$\\sqrt{6} : 1$'],
    correctIndex: 3,
    explanation:
      'Refractive index $n = \\dfrac{c}{v} = \\sqrt{\\mu_r \\epsilon_r} = \\sqrt{2 \\times 3} = \\sqrt{6}$. Hence $c : v = \\sqrt{6} : 1$.',
  },
  {
    ...base(17, 'Ray Optics and Optical Instruments', 'Total Internal Reflection in Coated Prism', 'Moderate'),
    prompt:
      'A prism of angle $75^\\circ$ and refractive index $\\sqrt{3}$ has a thin film of refractive index $1.5$ coated on its back exit face. For total internal reflection to occur at the exit face, the angle of incidence at the first face must be ____. (Given $\\sin 15^\\circ = 0.25$ and $\\sin 25^\\circ = 0.43$)',
    options: ['$15^\\circ$', '$> 25^\\circ$', 'between $15^\\circ$ and $20^\\circ$', 'Both (A) & (C)'],
    correctIndex: 3,
    explanation:
      'Critical angle at the prism–film interface satisfies $\\sqrt{3}\\sin\\theta_c = 1.5 \\Rightarrow \\sin\\theta_c = \\frac{\\sqrt{3}}{2} \\Rightarrow \\theta_c = 60^\\circ$. For TIR, $r_2 > 60^\\circ$, so $r_1 = 75^\\circ - r_2 < 15^\\circ$. By Snell\'s law, $\\sin i = \\sqrt{3}\\sin r_1 < 1.732(0.25) \\approx 0.433 = \\sin 25^\\circ \\Rightarrow i < 25^\\circ$. Both $15^\\circ$ (Option A) and angles between $15^\\circ$ and $20^\\circ$ (Option C) satisfy $i < 25^\\circ$, so Option D.',
    explanationImageUrl: `${IMG}/q17-sol.png`,
  },
  {
    ...base(18, 'Wave Optics', "Brewster's Law of Polarization", 'Easy'),
    prompt:
      'Unpolarised light in air strikes a glass plate ($\\mu = 1.52$) such that the reflected light is completely linearly polarised. Find the angle of refraction (in degrees) with respect to the normal ($\\tan^{-1}(1.52) = 57.7^\\circ$).',
    options: ['$39.6^\\circ$', '$32.3^\\circ$', '$36.3^\\circ$', '$42.6^\\circ$'],
    correctIndex: 1,
    explanation:
      "At Brewster's angle $i_B = \\tan^{-1}(1.52) = 57.7^\\circ$, the reflected and refracted rays are perpendicular, so $r = 90^\\circ - i_B = 90^\\circ - 57.7^\\circ = 32.3^\\circ$.",
    explanationImageUrl: `${IMG}/q18-sol.png`,
  },
  {
    ...base(19, 'Nuclei', 'Isobars and Isotopes', 'Easy'),
    prompt: 'Which of the following pairs of nuclei are isobars?',
    options: [
      '$^3_1\\mathrm{H}$ and $^3_2\\mathrm{He}$',
      '$^2_1\\mathrm{H}$ and $^3_1\\mathrm{H}$',
      '$^{198}_{80}\\mathrm{Hg}$ and $^{197}_{79}\\mathrm{Au}$',
      '$^{236}_{92}\\mathrm{U}$ and $^{238}_{92}\\mathrm{U}$',
    ],
    correctIndex: 0,
    explanation:
      'Isobars have the same mass number $A$ but different atomic numbers $Z$. Both $^3_1\\mathrm{H}$ ($Z=1$) and $^3_2\\mathrm{He}$ ($Z=2$) have $A = 3$, making them isobars.',
  },
  {
    ...base(20, 'Semiconductor Electronics', 'Logic Gates and Truth Tables', 'Easy'),
    prompt: 'For the given logic gate circuit, which of the following is the correct truth table?',
    imageUrl: `${IMG}/q20.png`,
    options: ['Truth Table (A)', 'Truth Table (B)', 'Truth Table (C)', 'Truth Table (D)'],
    optionImages: [`${IMG}/q20a.png`, `${IMG}/q20b.png`, `${IMG}/q20c.png`, `${IMG}/q20d.png`],
    correctIndex: 3,
    explanation:
      'The OR gate outputs $y = n + m$, and the NAND gate computes $z = \\overline{n\\cdot(n + m)}$. By the absorption law $n(n + m) = n$, so $z = \\overline{n}$. Thus $z = 1$ whenever $n = 0$ and $z = 0$ whenever $n = 1$, matching Truth Table (D).',
  },
  {
    ...base(21, 'Units and Measurements', 'Dimensional Analysis', 'Easy', 'numerical'),
    prompt:
      'A sphere of radius $r$ and density $\\rho$ dropped in a liquid of density $\\sigma$ and viscosity $\\eta$ reaches terminal velocity in time $t = A\\rho^a r^b \\eta^c \\sigma^d$, where $A$ is dimensionless and $a, b, c, d$ are integers. Find the value of $\\dfrac{b + c}{a + d}$.',
    numericalAnswer: '1',
    explanation:
      'Matching dimensions $[T] = [ML^{-3}]^a [L]^b [ML^{-1}T^{-1}]^c [ML^{-3}]^d$: from $T$, $-c = 1 \\Rightarrow c = -1$; from $M$, $a + c + d = 0 \\Rightarrow a + d = 1$; from $L$, $-3(a+d) + b - c = 0 \\Rightarrow -3(1) + b + 1 = 0 \\Rightarrow b = 2$. Hence $\\dfrac{b + c}{a + d} = \\dfrac{2 - 1}{1} = 1$.',
  },
  {
    ...base(22, 'Rotational Motion', 'Moment of Inertia of Disc with Cutouts', 'Moderate', 'numerical'),
    prompt:
      'Two circular discs of radius $r/4$ (shaded) are removed from a uniform circular disc of mass $M$ and radius $r$, with each cutout centre at distance $3r/4$ from the centre as shown. If the moment of inertia of the remaining portion about axis $A$ (perpendicular to the plane through the centre) is $\\dfrac{x}{256}Mr^2$, find $x$.',
    imageUrl: `${IMG}/q22.png`,
    numericalAnswer: '109',
    explanation:
      'Full disc: $I_0 = \\frac{1}{2}Mr^2 = \\frac{128}{256}Mr^2$. Each cutout has radius $r/4$, so mass $m_1 = M/16$. By parallel-axis theorem, each cutout has $I_1 = \\frac{1}{2}m_1(r/4)^2 + m_1(3r/4)^2 = \\frac{M}{16}\\left(\\frac{1}{32} + \\frac{9}{16}\\right)r^2 = \\frac{19}{512}Mr^2$. Removing two cutouts gives $I = \\frac{128}{256}Mr^2 - \\frac{38}{512}Mr^2 = \\frac{109}{256}Mr^2$, so $x = 109$.',
  },
  {
    ...base(23, 'Waves', 'Speed of Sound and Temperature', 'Easy', 'numerical'),
    prompt:
      'The speed of sound in air doubles when its temperature is raised from $0^\\circ\\text{C}$ to $\\alpha^\\circ\\text{C}$. Find the nearest integer value of $\\alpha$.',
    numericalAnswer: '819',
    explanation:
      'Since $v \\propto \\sqrt{T}$, doubling $v$ quadruples absolute temperature: $T_2 = 4 T_1 = 4 \\times 273.15 = 1092.6\\text{ K}$. Therefore $\\alpha = 1092.6 - 273.15 = 819.45^\\circ\\text{C} \\approx 819$.',
  },
  {
    ...base(24, 'Ray Optics and Optical Instruments', 'Thin Lens Magnification', 'Easy', 'numerical'),
    prompt:
      'A thin convex lens produces images of the same size when an object is placed at $8\\text{ cm}$ and at $24\\text{ cm}$ from the lens. Find the focal length of the lens in $\\text{cm}$.',
    numericalAnswer: '16',
    explanation:
      'Equal-sized images at two distinct object distances require one virtual ($m_1 = +m$) and one real ($m_2 = -m$) image. Using $m = \\frac{f}{f+u}$ with $u_1 = -8\\text{ cm}$ and $u_2 = -24\\text{ cm}$: $\\dfrac{f}{f - 8} = -\\dfrac{f}{f - 24} \\Rightarrow f - 24 = -(f - 8) \\Rightarrow 2f = 32 \\Rightarrow f = 16\\text{ cm}$.',
  },
  {
    ...base(25, 'Nuclei', 'Nuclear Fission Energy Release', 'Easy', 'numerical'),
    prompt:
      'Each fission of $^{235}_{92}\\mathrm{U}$ releases $190\\text{ MeV}$ on average. When all atoms in $47\\text{ g}$ of pure $^{235}_{92}\\mathrm{U}$ undergo fission, the total energy released is $\\alpha \\times 10^{23}\\text{ MeV}$. Find $\\alpha$ (take $N_A = 6 \\times 10^{23}\\text{ mol}^{-1}$).',
    numericalAnswer: '228',
    explanation:
      'Number of moles $= \\dfrac{47}{235} = 0.2\\text{ mol}$, so number of nuclei $N = 0.2 \\times 6 \\times 10^{23} = 1.2 \\times 10^{23}$. Total energy $= 1.2 \\times 10^{23} \\times 190\\text{ MeV} = 228 \\times 10^{23}\\text{ MeV}$, giving $\\alpha = 228$.',
  },
];
