export type JeeNoteSubject = 'Physics' | 'Chemistry' | 'Mathematics';

export interface JeeNoteUnit {
  id: string;
  subject: JeeNoteSubject;
  name: string;
  shortName: string;
  description: string;
}

export interface JeeNoteDefinition {
  term: string;
  meaning: string;
}

export interface JeeNoteCallout {
  kind: string;
  title: string;
  body: string;
  points?: string[];
}

export interface JeeNoteTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface JeeNoteQuestion {
  level: string;
  q: string;
  hint: string;
}

export interface JeeNoteSection {
  heading: string;
  paragraphs?: string[];
  definitions?: JeeNoteDefinition[];
  formulas?: string[];
  bulletPoints?: string[];
  callouts?: JeeNoteCallout[];
  tables?: JeeNoteTable[];
  questions?: JeeNoteQuestion[];
}

export interface JeeChapterNote {
  id: string;
  slug: string;
  chapterSlug: string;
  number: string;
  subject: JeeNoteSubject;
  unitId: string;
  title: string;
  summary: string;
  topics: string[];
  tags: string[];
  notesTitle: string;
  notesDescription: string;
  notesDate: string;
  sections: JeeNoteSection[];
}

export const JEE_NOTE_UNITS: JeeNoteUnit[] = [
  {
    "id": "mechanics",
    "name": "Mechanics",
    "shortName": "Mechanics",
    "description": "Units, Kinematics, Laws of Motion, Work-Energy, Rotational Motion, and Gravitation.",
    "subject": "Physics"
  },
  {
    "id": "matter-thermo",
    "name": "Properties of Matter & Thermodynamics",
    "shortName": "Matter & Thermo",
    "description": "Elasticity, Fluid Mechanics, Surface Tension, Thermodynamics, and Kinetic Theory of Gases.",
    "subject": "Physics"
  },
  {
    "id": "waves-oscillations",
    "name": "Waves & Oscillations",
    "shortName": "Waves & SHM",
    "description": "Simple Harmonic Motion, Wave Equations, Standing Waves, Beats, and Doppler Effect.",
    "subject": "Physics"
  },
  {
    "id": "electromagnetism",
    "name": "Electromagnetism",
    "shortName": "Electromagnetism",
    "description": "Electrostatics, Current Electricity, Magnetism, EMI & AC Circuits, and EM Waves.",
    "subject": "Physics"
  },
  {
    "id": "optics-modern",
    "name": "Optics & Modern Physics",
    "shortName": "Optics & Modern",
    "description": "Ray & Wave Optics, Dual Nature, Atoms & Nuclei, and Semiconductor Electronic Devices.",
    "subject": "Physics"
  },
  {
    "id": "practical-skills",
    "name": "Practical Skills",
    "shortName": "Experimental",
    "description": "Vernier Caliper, Screw Gauge, Zero Error Corrections, and Core JEE Lab Experiments.",
    "subject": "Physics"
  },
  {
    "id": "physical",
    "name": "Physical Chemistry",
    "shortName": "Physical",
    "description": "Mole Concept, Atomic Structure, Chemical Bonding, Thermodynamics, Solutions, Equilibrium, Electrochemistry, and Kinetics.",
    "subject": "Chemistry"
  },
  {
    "id": "inorganic",
    "name": "Inorganic Chemistry",
    "shortName": "Inorganic",
    "description": "Periodic Properties, p-Block, d- & f-Block Elements, Coordination Compounds, and Practical Salt Analysis.",
    "subject": "Chemistry"
  },
  {
    "id": "organic",
    "name": "Organic Chemistry",
    "shortName": "Organic",
    "description": "GOC & Stereochemistry, Hydrocarbons, Haloalkanes, Alcohols & Phenols, Carbonyls, Amines, and Biomolecules.",
    "subject": "Chemistry"
  },
  {
    "id": "algebra",
    "name": "Algebra",
    "shortName": "Algebra",
    "description": "Sets, Relations & Functions, Complex Numbers, Quadratic Equations, Matrices & Determinants, Combinatorics, Binomial Theorem, and Sequences & Series.",
    "subject": "Mathematics"
  },
  {
    "id": "trigonometry",
    "name": "Trigonometry",
    "shortName": "Trigonometry",
    "description": "Trigonometric Ratios, Compound & Multiple Angles, General Solutions of Equations, and Inverse Trigonometric Principal Branches.",
    "subject": "Mathematics"
  },
  {
    "id": "coordinate-geometry",
    "name": "Coordinate Geometry",
    "shortName": "Coordinate",
    "description": "Straight Lines, Family of Lines & Pair of Lines, Circles, Parabola, Ellipse, and Hyperbola with Tangents, Normals & Chord Properties.",
    "subject": "Mathematics"
  },
  {
    "id": "calculus",
    "name": "Calculus",
    "shortName": "Calculus",
    "description": "Limits, Continuity & Differentiability, Applications of Derivatives, Indefinite & Definite Integration, Area Under Curves, and Differential Equations.",
    "subject": "Mathematics"
  },
  {
    "id": "vectors-3d",
    "name": "Vectors & 3D Geometry",
    "shortName": "Vectors & 3D",
    "description": "Scalar & Vector Triple Products, Direction Cosines, Lines in Space, Skew Line Shortest Distance, and Planes.",
    "subject": "Mathematics"
  },
  {
    "id": "statistics-probability",
    "name": "Statistics & Probability",
    "shortName": "Stats & Prob.",
    "description": "Mean, Variance & Standard Deviation, Conditional Probability, Bayes Theorem, and Binomial Random Variables.",
    "subject": "Mathematics"
  }
];

export const JEE_CHAPTER_NOTES: JeeChapterNote[] = [
  {
    "id": "jee-main-phy-units-measurements-notes",
    "slug": "jee-main-units-and-measurements-notes",
    "chapterSlug": "units-and-measurements",
    "number": "01",
    "subject": "Physics",
    "unitId": "mechanics",
    "title": "Units and Measurements",
    "summary": "SI base & derived units, dimensional formulas, dimensional analysis, error propagation, and significant figures.",
    "topics": [
      "SI Units - International System of Units",
      "Dimensional Formulas",
      "Dimensional Analysis",
      "Errors in Measurement",
      "Significant Figures"
    ],
    "tags": [
      "Units",
      "Dimensions",
      "Error Analysis",
      "Significant Figures",
      "Mechanics"
    ],
    "notesTitle": "Units and Measurements Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering SI units, dimensional formulas, dimensional homogeneity and unit conversions, absolute/relative/percentage error propagation, and significant figures.",
    "notesDate": "2026-12-01T09:00:00.000Z",
    "sections": [
      {
        "heading": "1. SI Units - International System of Units",
        "paragraphs": [
          "Every physical measurement expresses a quantity as Q = n * u, where n is the numerical magnitude and u is the chosen unit. Because the physical magnitude is invariant under unit changes, n1 * u1 = n2 * u2, meaning larger units yield smaller numerical values.",
          "The International System of Units (SI) establishes 7 mutually independent base quantities and 2 dimensionless supplementary units (radian for plane angle and steradian for solid angle), from which every derived mechanical, thermal, electrical, and optical unit is constructed."
        ],
        "formulas": [
          "Unit Invariance:  Q = n1 * u1 = n2 * u2",
          "Plane Angle:  theta = arc / radius  [rad]  |  Solid Angle:  Omega = dA / r^2  [sr]",
          "Astronomical Distances:  1 AU = 1.496 x 10^11 m  |  1 ly = 9.46 x 10^15 m  |  1 pc = 3.08 x 10^16 m"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Dimensionless Yet With Units",
            "body": "Plane angle (radian) and solid angle (steradian) have SI units but zero dimensions [M⁰L⁰T⁰]. Conversely, any quantity that has dimensions must always possess a unit."
          }
        ],
        "tables": [
          {
            "caption": "The Seven SI Base Quantities & Dimensional Symbols",
            "headers": [
              "Base Quantity",
              "SI Unit",
              "Symbol",
              "Dimension"
            ],
            "rows": [
              [
                "Length",
                "metre",
                "m",
                "[L]"
              ],
              [
                "Mass",
                "kilogram",
                "kg",
                "[M]"
              ],
              [
                "Time",
                "second",
                "s",
                "[T]"
              ],
              [
                "Electric Current",
                "ampere",
                "A",
                "[A] or [I]"
              ],
              [
                "Thermodynamic Temp.",
                "kelvin",
                "K",
                "[K] or [Θ]"
              ],
              [
                "Amount of Substance",
                "mole",
                "mol",
                "[mol]"
              ],
              [
                "Luminous Intensity",
                "candela",
                "cd",
                "[cd]"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Arrange 1 light-year (ly), 1 parsec (pc), and 1 Astronomical Unit (AU) in increasing order of length.",
            "hint": "1 AU ≈ 1.5 × 10¹¹ m < 1 ly ≈ 9.46 × 10¹⁵ m < 1 pc ≈ 3.08 × 10¹⁶ m (≈ 3.26 ly)."
          }
        ]
      },
      {
        "heading": "2. Dimensional Formulas",
        "paragraphs": [
          "The dimensional formula of a physical quantity expresses how it depends on the base dimensions [M], [L], [T], [A], and [K]. In JEE Main, matching physical constants or identifying pairs of quantities with identical dimensions is one of the highest-frequency 4-mark questions.",
          "Always derive unfamiliar electromagnetic or thermal dimensions quickly from fundamental laws such as F = qvB, U = (1/2)LI^2, P = VI, or PV = nRT rather than memorizing isolated strings."
        ],
        "formulas": [
          "Force: [M L T^-2]  |  Energy / Torque: [M L^2 T^-2]  |  Power: [M L^2 T^-3]",
          "Pressure / Stress / Energy Density / Elastic Modulus:  [M L^-1 T^-2]",
          "Planck Constant (h) & Angular Momentum (L):  [M L^2 T^-1]",
          "Gravitational Constant (G):  [M^-1 L^3 T^-2]  |  Coefficient of Viscosity (eta):  [M L^-1 T^-1]",
          "Permittivity (eps0): [M^-1 L^-3 T^4 A^2]  |  Permeability (mu0): [M L T^-2 A^-2]  |  1/sqrt(mu0*eps0) = c"
        ],
        "tables": [
          {
            "caption": "High-Yield Pairs with Identical Dimensions",
            "headers": [
              "Dimension",
              "Equivalent Physical Quantities"
            ],
            "rows": [
              [
                "[M L² T⁻²]",
                "Work, Energy, Torque, Couple, Heat"
              ],
              [
                "[M L⁻¹ T⁻²]",
                "Pressure, Stress, Young’s Modulus, Bulk Modulus, Energy Density"
              ],
              [
                "[M L² T⁻¹]",
                "Angular Momentum, Planck’s Constant h"
              ],
              [
                "[T⁻¹]",
                "Frequency, Angular Velocity ω, Velocity Gradient, Decay Constant λ"
              ],
              [
                "[T]",
                "RC, L/R, √(LC), √(l/g), √(R/g)"
              ],
              [
                "[M⁰ L⁰ T⁰]",
                "Strain, Refractive Index, Relative Density, Reynolds Number, Angle"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the dimensional formula of the ratio (eps0 / mu0)^(1/2) and identify the physical quantity it represents.",
            "hint": "Recall Z = √(μ₀/ε₀) is the impedance of free space (ohms, [M L² T⁻³ A⁻²]). Therefore √(ε₀/μ₀) = 1/Z has dimensions of conductance [M⁻¹ L⁻² T³ A²]."
          }
        ]
      },
      {
        "heading": "3. Dimensional Analysis",
        "paragraphs": [
          "By the Principle of Homogeneity, only quantities with identical dimensions can be added, subtracted, or equated. Furthermore, arguments of transcendental functions—sin(kx - omega*t), exp(-t/RC), ln(V2/V1)—must always be strictly dimensionless.",
          "Dimensional analysis serves three primary purposes: verifying the correctness of equations, converting numerical values across unit systems, and deriving power-law relations among up to three independent base variables."
        ],
        "formulas": [
          "Unit Conversion:  n2 = n1 * (M1/M2)^a * (L1/L2)^b * (T1/T2)^c",
          "Power-Law Deduction:  X = k * A^a * B^b * C^c  => equate powers of M, L, T",
          "van der Waals Constants:  [a] = [P V^2] = [M L^5 T^-2],   [b] = [V] = [L^3]"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Limitations of Dimensional Analysis",
            "body": "Dimensional consistency is necessary but NOT sufficient for physical correctness. It cannot find dimensionless constants (like 1/2 or 2π), cannot handle sums of terms (like s = ut + ½at²), and fails if a quantity depends on more than 3 independent mechanical variables."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If force (F), velocity (V), and time (T) are chosen as fundamental units, express the dimensions of mass and energy.",
            "hint": "From F = m * a = m * (V / T), we get [m] = [F V⁻¹ T]. Energy = Force × Distance = F × (V · T), so [E] = [F V T]."
          }
        ]
      },
      {
        "heading": "4. Errors in Measurement",
        "paragraphs": [
          "Every physical instrument has finite resolution, giving rise to systematic errors (consistent bias such as zero error) and random errors (unpredictable fluctuations minimized by taking the arithmetic mean of repeated observations).",
          "For compound physical quantities calculated from measured variables, maximum permissible errors always ADD regardless of whether variables are added, subtracted, multiplied, or divided—never cancel errors by subtracting them."
        ],
        "formulas": [
          "Mean Absolute Error:  Delta a_mean = (1/N) * Sum |a_i - a_mean|",
          "Sum or Difference (Z = A +/- B):  Delta Z = Delta A + Delta B",
          "Product or Quotient (Z = A * B or A / B):  Delta Z / Z = Delta A / A + Delta B / B",
          "Power Rule (Z = A^p * B^q / C^r):  (Delta Z / Z)% = p*(Delta A/A)% + q*(Delta B/B)% + r*(Delta C/C)%"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Error in Subtraction & Resistance in Parallel",
            "body": "In Z = A - B, absolute errors still add: ΔZ = ΔA + ΔB. For parallel resistors 1/R = 1/R1 + 1/R2, differentiate directly to get ΔR / R² = ΔR1 / R1² + ΔR2 / R2² (do NOT blindly add percentage errors of R1 and R2)."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "In an experiment measuring g = 4*pi^2*L / T^2, length L = 20.0 cm has least count 1 mm and time of 100 oscillations is 90 s with a 1 s stopwatch. Find the percentage error in g.",
            "hint": "ΔL/L = 0.1/20.0 = 0.005; ΔT/T = Δt/t = 1/90 ≈ 0.0111. Thus (Δg/g)% = (0.005 + 2 × 0.0111) × 100% ≈ 2.72%."
          }
        ]
      },
      {
        "heading": "5. Significant Figures",
        "paragraphs": [
          "Significant figures communicate measurement precision by retaining all reliable digits plus the first uncertain digit. Converting between units using scientific notation (e.g., 4.700 m = 4.700 × 10² cm) never changes the number of significant figures.",
          "When performing arithmetic, keep distinct rules for addition/subtraction versus multiplication/division, and apply round-to-even when dropping a terminal digit equal to 5."
        ],
        "bulletPoints": [
          "All non-zero digits and zeros trapped between non-zero digits are significant (e.g., 2005 has 4 SF).",
          "Leading zeros are NEVER significant (0.00340 has 3 SF: 3, 4, and trailing 0).",
          "Trailing zeros after a decimal point ARE significant (4.500 has 4 SF); trailing zeros in a whole number without a decimal are ambiguous unless written in scientific notation.",
          "Addition/Subtraction: Round result to the least number of DECIMAL PLACES among operands.",
          "Multiplication/Division: Round result to the least number of SIGNIFICANT FIGURES among operands."
        ],
        "callouts": [
          {
            "kind": "tip",
            "title": "Exact Constants Have Infinite Significant Figures",
            "body": "Numbers appearing from definitions or counts—such as 2 in circumference 2πr or 4/3 in sphere volume—have infinite significant figures and never limit the precision of the final answer."
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Compute (a) 12.11 + 18.0 + 1.012 and (b) 2.5 × 1.25 to the correct number of significant figures.",
            "hint": "(a) Exact sum is 31.122; 18.0 has 1 decimal place, so answer = 31.1. (b) Exact product is 3.125; 2.5 has 2 SF, so answer = 3.1."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-kinematics-notes",
    "slug": "jee-main-kinematics-notes",
    "chapterSlug": "kinematics",
    "number": "02",
    "subject": "Physics",
    "unitId": "mechanics",
    "title": "Kinematics",
    "summary": "Reference frames, straight-line motion, kinematic equations, x-t/v-t/a-t graphs, 2D motion, projectiles, relative velocity, and circular motion.",
    "topics": [
      "Frame of Reference",
      "Motion in a Straight Line",
      "Kinematic Equations",
      "Graphical Analysis (x-t, v-t, a-t)",
      "Motion in a Plane",
      "Projectile Motion",
      "Relative Velocity",
      "Circular Motion"
    ],
    "tags": [
      "Kinematics",
      "Projectile Motion",
      "Relative Velocity",
      "Graphs",
      "Circular Motion",
      "Mechanics"
    ],
    "notesTitle": "Kinematics Complete Notes: Equations, Graphs & Projectile Motion",
    "notesDescription": "Complete JEE Physics chapter notes covering all 8 Kinematics topics: reference frames, 1D calculus kinematics, constant-acceleration equations, x-t/v-t/a-t graphs, 2D motion, ground & inclined projectiles, relative velocity, and circular motion.",
    "notesDate": "2026-12-01T10:00:00.000Z",
    "sections": [
      {
        "heading": "1. Frame of Reference",
        "paragraphs": [
          "Rest and motion are strictly relative concepts defined with respect to a Frame of Reference—a coordinate system attached to an observer together with a clock. A passenger seated inside a moving train is at rest in the train frame but moving at high speed in the ground frame.",
          "Position vector r(t) = x(t)i + y(t)j + z(t)k locates a particle relative to the chosen origin O. Choosing the right frame (such as an elevator frame or a freely falling frame where relative gravity vanishes) often turns a two-body JEE problem into trivial 1D motion."
        ],
        "definitions": [
          {
            "term": "Inertial Frame",
            "meaning": "A non-accelerating reference frame (at rest or moving with constant velocity) in which Newton’s laws hold directly without pseudo forces."
          },
          {
            "term": "Non-Inertial Frame",
            "meaning": "An accelerating or rotating reference frame where an observer must introduce pseudo forces (-m * a_frame) to apply Newton’s second law."
          }
        ],
        "formulas": [
          "Position Vector:  r(t) = x(t) i + y(t) j + z(t) k",
          "Displacement Vector:  Delta r = r_final - r_initial",
          "Frame Transformation:  r_(A/Ground) = r_(A/B) + r_(B/Ground)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A coin is dropped inside an elevator accelerating upward at a = 2 m/s². What is the acceleration of the coin relative to the elevator floor?",
            "hint": "Relative acceleration a_(coin/lift) = a_coin - a_lift = (-g) - (+a) = -(g + a) = -12 m/s² (downward)."
          }
        ]
      },
      {
        "heading": "2. Motion in a Straight Line",
        "paragraphs": [
          "Distance is the total scalar path length traversed, whereas displacement is the directed straight-line change in position (|Delta x| <= distance, with equality only for unidirectional motion). Similarly, average speed = total distance / total time while average velocity = total displacement / total time.",
          "When acceleration varies with time, velocity, or position, standard algebraic equations fail—you must use differential and integral calculus directly."
        ],
        "formulas": [
          "Instantaneous Velocity & Acceleration:  v = dx / dt,   a = dv / dt = d^2x / dt^2 = v * (dv / dx)",
          "Equal Time Intervals:  v_avg = (v1 + v2) / 2  |  Equal Distance Halves:  v_avg = 2*v1*v2 / (v1 + v2)",
          "Calculus Integrals:  Delta x = Integral(v dt),   Delta v = Integral(a dt),   (v^2 - u^2)/2 = Integral(a dx)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Distance vs Displacement When Velocity Changes Sign",
            "body": "Whenever v(t) changes sign inside an interval [t1, t2], locate the turning instant t* where v(t*) = 0 and integrate |v(t)| piecewise. Integrating v(t) directly gives displacement, NOT distance!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A particle moves along the x-axis with velocity v = alpha * sqrt(x), starting from x = 0 at t = 0. Express displacement x and acceleration a as functions of time t.",
            "hint": "Separate dx/√x = α dt => 2√x = αt => x(t) = (α²/4)t². Differentiating twice gives constant acceleration a = α²/2."
          }
        ]
      },
      {
        "heading": "3. Kinematic Equations",
        "paragraphs": [
          "When acceleration a is strictly constant (both magnitude and direction), integrating dv/dt = a yields the classic equations of uniformly accelerated motion. Always assign a positive axis first and keep algebraic signs consistent for u, v, a, and s.",
          "For free fall under uniform gravity g, upward projection exhibits perfect time symmetry (t_up = t_down = u/g), and a particle dropped from rest covers distances in consecutive equal time intervals in Galileo’s odd-number ratio 1 : 3 : 5 : 7."
        ],
        "formulas": [
          "v = u + a*t  |  s = u*t + (1/2)*a*t^2  |  v^2 = u^2 + 2*a*s  |  s = ((u + v)/2)*t",
          "Displacement in nth Second:  s_n = u + (a / 2) * (2n - 1)",
          "Stopping Distance:  d_stop = u^2 / (2*a)  (proportional to u^2)",
          "Vertical Projection:  H_max = u^2 / (2g),   T_total = 2u / g"
        ],
        "callouts": [
          {
            "kind": "tip",
            "title": "Tower Drop Shortcut",
            "body": "If a ball projected upward from a tower of height H takes time t1 to reach the ground, and the same ball projected downward at the same speed takes t2, then a ball simply dropped from rest takes t = √(t1 · t2) and H = ½ g t1 t2."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A body starting from rest moves with constant acceleration. Find the ratio of the distance covered in the 4th second to the total distance covered in 4 seconds.",
            "hint": "s_4th = (a/2)(2×4 - 1) = 7a/2; S_4 = ½ a (4²) = 8a. Ratio = (7/2) / 8 = 7 / 16."
          }
        ]
      },
      {
        "heading": "4. Graphical Analysis (x-t, v-t, a-t)",
        "paragraphs": [
          "Kinematics graphs visually encode derivatives as slopes and integrals as signed areas. Moving downward along the chain x(t) -> v(t) -> a(t) uses slopes, while moving upward a(t) -> v(t) -> x(t) uses areas under the curves.",
          "Non-standard JEE graphs plot v versus x or v² versus x: remember that slope of a v–x curve gives dv/dx, so instantaneous acceleration is a = v * (slope), while slope of a v²–x graph equals 2a directly."
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Speeding Up vs Slowing Down",
            "body": "Positive acceleration does NOT always mean speeding up! A particle speeds up whenever v and a have the SAME sign (v·a > 0) and slows down whenever v and a have OPPOSITE signs (v·a < 0)."
          }
        ],
        "tables": [
          {
            "caption": "Master Slope & Area Interpretation Table",
            "headers": [
              "Graph",
              "Slope Means",
              "Signed Area Means"
            ],
            "rows": [
              [
                "x vs t",
                "Velocity v = dx/dt",
                "Not physically used"
              ],
              [
                "v vs t",
                "Acceleration a = dv/dt",
                "Displacement Δx (|Area| = Distance)"
              ],
              [
                "a vs t",
                "Jerk da/dt",
                "Change in Velocity Δv = v - u"
              ],
              [
                "a vs x",
                "da/dx",
                "½(v² - u²) = Change in KE per unit mass"
              ],
              [
                "v² vs x",
                "2a (straight line => constant a)",
                "Not physically used"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A car accelerates from rest at constant rate α for some time and then decelerates at constant rate β to rest over total time T. Find the maximum velocity and total distance covered.",
            "hint": "Draw a triangular v–t graph of base T and height v_max. Then T = v_max/α + v_max/β => v_max = αβT / (α + β). Area = ½ T v_max = αβT² / [2(α + β)]."
          }
        ]
      },
      {
        "heading": "5. Motion in a Plane",
        "paragraphs": [
          "By the principle of independence of orthogonal motions, 2D motion decomposes into two completely independent 1D motions along perpendicular x- and y-axes coupled solely by the common parameter time t.",
          "The trajectory equation y = f(x) is obtained by eliminating t between x(t) and y(t). The velocity vector v is always tangent to the path, whereas the acceleration vector a points inward toward the concave side of the curve."
        ],
        "formulas": [
          "Component Velocity & Acceleration:  v = v_x i + v_y j,   a = a_x i + a_y j",
          "Constant 2D Acceleration:  r = r_0 + u*t + (1/2)*a*t^2,   v = u + a*t",
          "Tangent Angle of Velocity:  tan(phi) = v_y / v_x = dy / dx"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A particle moves with x(t) = 3t and y(t) = 4t - 5t² (SI units). Find its trajectory equation and initial speed.",
            "hint": "t = x/3 => y = (4/3)x - (5/9)x² (parabola). At t = 0, v_x = 3, v_y = 4 => u = √(3² + 4²) = 5 m/s."
          }
        ]
      },
      {
        "heading": "6. Projectile Motion",
        "paragraphs": [
          "A projectile launched with speed u at angle theta above horizontal experiences zero horizontal acceleration (a_x = 0) and constant downward acceleration (a_y = -g). Its horizontal velocity u*cos(theta) remains constant throughout flight, reaching minimum speed u*cos(theta) at the apex.",
          "For projection on an inclined plane at angle beta to the horizontal, rotate the coordinate axes along and perpendicular to the incline so g decomposes into g_parallel = -g*sin(beta) and g_perp = -g*cos(beta)."
        ],
        "formulas": [
          "Time of Flight:  T = 2*u*sin(theta) / g  |  Max Height:  H = u^2 * sin^2(theta) / (2g)",
          "Horizontal Range:  R = u^2 * sin(2*theta) / g  (Max R = u^2 / g at theta = 45°)",
          "Equation of Trajectory:  y = x*tan(theta) - (g*x^2) / (2*u^2*cos^2(theta)) = x*tan(theta)*(1 - x/R)",
          "Inclined Plane Upward (alpha to horizontal, plane angle beta):  T = 2*u*sin(alpha - beta)/(g*cos(beta)),  R_max = u^2 / [g*(1 + sin(beta))]"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Complementary Angles & Trajectory Shortcut",
            "body": "Angles θ and (90° - θ) produce the SAME horizontal range R, with H1 / H2 = tan²θ, T1 / T2 = tanθ, and R = 4√(H1·H2). Also memorize y = x tanθ (1 - x/R) for instant JEE Main wall-clearance problems."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A projectile has trajectory y = √3 x - (g/2)x² (in SI units). Find its angle of projection and initial speed u.",
            "hint": "Compare with y = x tanθ - g x² / (2 u² cos²θ): tanθ = √3 => θ = 60°, cosθ = 1/2. Then 2 u² (1/4) = 2 => u² = 4 => u = 2 m/s."
          },
          {
            "level": "JEE Advanced",
            "q": "Two projectiles are launched simultaneously from the same point with different speeds and angles. What is the shape of the path of one as seen from the other?",
            "hint": "Both share acceleration g downward, so relative acceleration a_rel = g - g = 0! Therefore relative velocity is constant and the relative path is always a straight line."
          }
        ]
      },
      {
        "heading": "7. Relative Velocity",
        "paragraphs": [
          "Relative velocity of body A with respect to observer B is v_AB = v_A - v_B. This single vector relation solves overtaking trains, rain-umbrella inclination angles, river-boat crossings, and minimum separation between moving ships.",
          "For river-boat problems (boat speed v_b in still water, river speed v_r, width d), always distinguish between shortest TIME crossing (aim straight across, theta = 0°) and shortest PATH crossing (aim upstream at sin(theta) = v_r / v_b, possible only if v_b > v_r)."
        ],
        "formulas": [
          "Relative Velocity & Acceleration:  v_AB = v_A - v_B,   a_AB = a_A - a_B",
          "Rain-Man Angle (with vertical):  tan(theta) = v_man / v_rain",
          "Shortest Time Crossing:  t_min = d / v_b  (drift x = v_r * d / v_b)",
          "Shortest Path (Zero Drift, v_b > v_r):  sin(theta) = v_r / v_b,   t = d / sqrt(v_b^2 - v_r^2)",
          "Closest Approach:  d_min = |r_AB0 x v_AB| / |v_AB|  at  t = -(r_AB0 . v_AB) / |v_AB|^2"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A swimmer can swim at 5 km/h in still water and wishes to cross a 1 km wide river flowing at 3 km/h in the shortest possible path. Find the angle upstream and crossing time.",
            "hint": "For zero drift, sinθ = v_r / v_b = 3/5 => θ = 37° upstream from normal. Cross-river speed = √(5² - 3²) = 4 km/h => t = 1/4 h = 15 min."
          }
        ]
      },
      {
        "heading": "8. Circular Motion",
        "paragraphs": [
          "Even when a particle moves along a circle at constant speed (Uniform Circular Motion), its velocity direction rotates continuously, producing a centripetal acceleration a_c = v^2 / R = omega^2 * R directed strictly toward the center.",
          "In Non-Uniform Circular Motion, speed also changes, adding a tangential acceleration a_t = dv/dt = alpha * R perpendicular to a_c. The net acceleration has magnitude sqrt(a_c^2 + a_t^2) and makes angle phi = arctan(a_t / a_c) with the inward radius."
        ],
        "formulas": [
          "Angular-Linear Relations:  v = omega * R,   a_t = dv / dt = alpha * R,   a_c = v^2 / R = omega^2 * R",
          "Net Acceleration:  a_net = sqrt(a_c^2 + a_t^2) = sqrt((v^2 / R)^2 + (dv / dt)^2)",
          "Radius of Curvature of General Path:  R_c = v^2 / a_perp = [1 + (dy/dx)^2]^(3/2) / |d^2y/dx^2|",
          "Angular Velocity of A w.r.t. B:  omega_AB = (v_rel_perp) / r_AB"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Radius of Curvature of a Projectile at Topmost Point",
            "body": "At the highest point of a projectile, velocity is horizontal (v = u cosθ) and total acceleration g is purely perpendicular to velocity (a_⊥ = g). Hence R_c = v² / a_⊥ = u² cos²θ / g."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A particle moves in a circle of radius 2 m with speed increasing uniformly as v = 2t m/s. Find its net acceleration at t = 1 s.",
            "hint": "At t = 1 s: v = 2 m/s, so a_c = v²/R = 4/2 = 2 m/s². Tangential a_t = dv/dt = 2 m/s². Net acceleration a = √(2² + 2²) = 2√2 m/s²."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-laws-of-motion-notes",
    "slug": "jee-main-laws-of-motion-notes",
    "chapterSlug": "laws-of-motion",
    "number": "03",
    "subject": "Physics",
    "unitId": "mechanics",
    "title": "Laws of Motion",
    "summary": "Newton’s three laws, free-body diagrams, pulley/wedge constraints, static & kinetic friction, impulse-momentum, and circular dynamics.",
    "topics": [
      "Newton's First Law - Law of Inertia",
      "Newton's Second Law - Force and Momentum",
      "Newton's Third Law - Action and Reaction",
      "Friction - Static and Kinetic",
      "Impulse and Conservation of Momentum",
      "Circular Motion Dynamics - Centripetal Force"
    ],
    "tags": [
      "Laws of Motion",
      "Friction",
      "Newton Laws",
      "Pulley Constraints",
      "Circular Dynamics",
      "Mechanics"
    ],
    "notesTitle": "Laws of Motion Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering Newton’s three laws, free-body diagrams, string & wedge constraints, pseudo forces, static & kinetic friction, impulse-momentum conservation, and circular motion dynamics.",
    "notesDate": "2026-12-01T11:00:00.000Z",
    "sections": [
      {
        "heading": "1. Newton's First Law - Law of Inertia",
        "paragraphs": [
          "Newton's First Law states that a body remains at rest or in uniform straight-line motion unless acted upon by a non-zero net external force. Beyond defining inertia (quantified by mass m), the First Law formally defines Inertial Frames of Reference.",
          "A body in translational equilibrium satisfies Sum F_x = 0, Sum F_y = 0, and Sum F_z = 0. When three coplanar concurrent forces keep a particle in equilibrium, Lami’s Theorem relates each force magnitude directly to the sine of the angle between the other two."
        ],
        "definitions": [
          {
            "term": "Inertia",
            "meaning": "Inherent property of matter to resist any change in its state of rest, uniform speed, or direction of motion."
          }
        ],
        "formulas": [
          "Translational Equilibrium:  Sum F = 0  <=>  a = 0",
          "Lami's Theorem (3 concurrent forces):  F1 / sin(alpha) = F2 / sin(beta) = F3 / sin(gamma)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A 10 kg mass is suspended from two strings making 30° and 60° with the horizontal ceiling. Find the tensions T1 and T2 (g = 10 m/s²).",
            "hint": "Angles opposite T1, T2, and mg are 150°, 120°, and 90° respectively. By Lami’s theorem: T1 = mg sin(30°) = 50 N, T2 = mg sin(60°) = 50√3 N."
          }
        ]
      },
      {
        "heading": "2. Newton's Second Law - Force and Momentum",
        "paragraphs": [
          "Newton's Second Law states that the net external force equals the rate of change of linear momentum: F_ext = dp / dt. For a fixed-mass body, this reduces to F = m * a; for variable-mass systems like rockets or conveyor belts, include the thrust term v_rel * (dm / dt).",
          "Complex pulley and wedge problems yield cleanly to Free Body Diagrams (FBDs) paired with the virtual-work string constraint Sum(T . a) = 0. In a non-inertial frame accelerating with a_0, simply add a pseudo force F_pseudo = -m * a_0 to the FBD."
        ],
        "formulas": [
          "General Second Law:  F_ext = dp / dt = m*(dv/dt) + v*(dm/dt)",
          "String Virtual Work Constraint:  Sum(T . a_i) = 0",
          "Atwood Machine (m1 > m2):  a = (m1 - m2)*g / (m1 + m2),   T = 2*m1*m2*g / (m1 + m2)",
          "Apparent Weight in Lift:  N = m*(g + a) (upward a),   N = m*(g - a) (downward a)",
          "Spring Cutting Rule:  Spring force kx CANNOT change instantaneously; string tension T CAN jump instantaneously!"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Spring vs String Cut Instantaneous Acceleration",
            "body": "Immediately after a string is cut, its tension drops to zero, whereas a stretched spring maintains its exact prior force kx at t = 0⁺ because its length cannot change instantaneously."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Block A (mass m) hangs from a ceiling via a spring, and block B (mass m) hangs below A via an inextensible string. Find the instantaneous accelerations of A and B right after the string is cut.",
            "hint": "Before cut: T = mg and spring force F_s = 2mg. Right after cut: T = 0, F_s stays 2mg. For A: (2mg - mg)/m = g upward; for B: mg/m = g downward."
          }
        ]
      },
      {
        "heading": "3. Newton's Third Law - Action and Reaction",
        "paragraphs": [
          "Whenever body A exerts a force F_BA on body B, body B simultaneously exerts an equal and opposite force F_AB = -F_BA on body A. Action and reaction always belong to the same interaction type (gravitational, normal contact, tension, or friction).",
          "Because action and reaction act on TWO DIFFERENT bodies, they NEVER cancel each other on a single body’s FBD; they cancel only when both bodies are grouped inside one combined system."
        ],
        "bulletPoints": [
          "Normal contact force N is always perpendicular to the tangent plane at the contact surface and strictly pushes (N >= 0).",
          "A massless, frictionless rope transmits uniform tension T along its entire length, always pulling away from the body.",
          "Weight (mg by Earth on block) and Normal force (N by table on block) are NOT an action-reaction pair—both act on the block!"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Three blocks of masses 2 kg, 3 kg, and 5 kg rest in contact on a smooth horizontal floor. A horizontal push of 20 N is applied to the 2 kg block. Find the contact force between the 3 kg and 5 kg blocks.",
            "hint": "Common acceleration a = 20 / (2 + 3 + 5) = 2 m/s². Contact force pushing the 5 kg block alone is N = 5 × 2 = 10 N."
          }
        ]
      },
      {
        "heading": "4. Friction - Static and Kinetic",
        "paragraphs": [
          "Friction acts tangentially along contact surfaces to oppose RELATIVE SLIPPING (or the tendency of relative slipping)—never necessarily opposing motion itself. Static friction f_s is self-adjusting from 0 up to its limiting value mu_s * N, while kinetic friction during slipping has constant magnitude f_k = mu_k * N.",
          "On a rough incline of angle theta, a block begins sliding spontaneously when theta exceeds the angle of repose theta_r = arctan(mu_s). For two-block stacked systems, assume they move together first, compute the required friction, and verify whether f_req <= mu_s * N."
        ],
        "formulas": [
          "Static Friction:  0 <= f_s <= mu_s * N  |  Kinetic Friction:  f_k = mu_k * N  (mu_k <= mu_s)",
          "Angle of Friction & Repose:  tan(lambda) = tan(theta_r) = mu_s",
          "Minimum Force to Move Block on Flat Floor:  F_min = mu_s * m * g / sqrt(1 + mu_s^2)  at angle theta = arctan(mu_s)",
          "Rough Incline Acceleration Downward:  a = g * (sin(theta) - mu_k * cos(theta))"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Never Blindly Set f = μ_s N",
            "body": "Always check whether the driving force exceeds μ_s N first! If a 2 kg block on a surface with μ_s = 0.5 (f_max = 10 N) is pulled with 6 N, the friction force is 6 N—not 10 N."
          }
        ],
        "tables": [
          {
            "caption": "Static vs Kinetic Friction Comparison",
            "headers": [
              "Property",
              "Static Friction (f_s)",
              "Kinetic Friction (f_k)"
            ],
            "rows": [
              [
                "Relative Slipping",
                "Zero (surfaces locked)",
                "Non-zero (surfaces sliding)"
              ],
              [
                "Magnitude",
                "Self-adjusting (0 to μ_s N)",
                "Fixed value μ_k N"
              ],
              [
                "Direction",
                "Opposes impending slipping",
                "Opposes relative velocity of surface"
              ],
              [
                "Work Done",
                "Can be +, -, or 0",
                "Always negative in net for the pair"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A 2 kg block sits atop a 4 kg block on a smooth floor with μ = 0.3 between them (g = 10 m/s²). What is the maximum horizontal force F on the bottom 4 kg block so both move together?",
            "hint": "Maximum friction on top 2 kg block is f_max = 0.3 × 20 = 6 N, giving a_max = 6 / 2 = 3 m/s². Therefore F_max = (2 + 4) × 3 = 18 N."
          }
        ]
      },
      {
        "heading": "5. Impulse and Conservation of Momentum",
        "paragraphs": [
          "Impulse J = Integral(F dt) = Delta p measures the total momentum transferred by a force during a time interval, graphically equal to the area under the F–t curve. Impulsive forces (bat hitting a ball, explosions) are huge over tiny durations so finite forces like gravity are negligible during impact.",
          "Whenever net external force along any axis vanishes (F_ext,x = 0), total linear momentum along that axis is strictly conserved: Sum m_i v_ix = constant, even when kinetic energy is lost or generated internally."
        ],
        "formulas": [
          "Impulse-Momentum Theorem:  J = Integral(F dt) = p_f - p_i = m*(v - u)",
          "Conservation of Momentum (F_ext = 0):  m1*u1 + m2*u2 = m1*v1 + m2*v2",
          "Rocket Thrust:  F_thrust = v_rel * (-dm / dt),   v = v_0 + v_rel * ln(m_0 / m) - g*t"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A 0.15 kg ball moving horizontally at 20 m/s rebounds along the same line at 20 m/s after striking a wall for 0.01 s. Find the impulse and average force on the ball.",
            "hint": "Δp = m(v - u) = 0.15 × (-20 - 20) = -6 N·s. Magnitude of impulse = 6 N·s; average force F_avg = 6 / 0.01 = 600 N."
          }
        ]
      },
      {
        "heading": "6. Circular Motion Dynamics - Centripetal Force",
        "paragraphs": [
          "Centripetal force is NOT a separate fundamental force—it is simply the net radial inward component of real forces (tension, normal, gravity, or friction) required to bend a trajectory into a circle of radius R: Sum F_radial = m v^2 / R.",
          "On horizontal circular turns, static friction supplies centripetal force up to v_max = sqrt(mu_s * g * R). Banking a highway at angle theta allows safe turning even without friction at optimum speed v_0 = sqrt(R * g * tan(theta))."
        ],
        "formulas": [
          "Radial Dynamics Equation:  Sum F_inward = m*v^2 / R = m*omega^2*R",
          "Flat Road Max Speed:  v_max = sqrt(mu_s * g * R)",
          "Smooth Banked Road:  v_0 = sqrt(R * g * tan(theta))",
          "Rough Banked Road Max Speed:  v_max = sqrt( R*g * (tan(theta) + mu_s) / (1 - mu_s*tan(theta)) )",
          "Conical Pendulum:  T*cos(theta) = m*g,   T*sin(theta) = m*omega^2*L*sin(theta)  =>  T_period = 2*pi*sqrt(L*cos(theta)/g)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A cyclist rides inside a cylindrical \"well of death\" of radius R = 5 m with coefficient of friction μ_s = 0.5 between tires and wall. Find the minimum speed to avoid slipping down (g = 10 m/s²).",
            "hint": "Wall normal N = mv²/R and vertical equilibrium requires μ_s N >= mg => v_min = √(gR / μ_s) = √(10 × 5 / 0.5) = 10 m/s."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-work-energy-power-notes",
    "slug": "jee-main-work-energy-and-power-notes",
    "chapterSlug": "work-energy-and-power",
    "number": "04",
    "subject": "Physics",
    "unitId": "mechanics",
    "title": "Work, Energy and Power",
    "summary": "Work done by constant & variable forces, kinetic energy, work-energy theorem, potential energy & equilibrium, vertical circles, power, and collisions.",
    "topics": [
      "Work Done by Forces",
      "Kinetic Energy",
      "Work-Energy Theorem",
      "Potential Energy",
      "Conservation of Mechanical Energy",
      "Vertical Circular Motion",
      "Power",
      "Collisions"
    ],
    "tags": [
      "Work Energy Power",
      "Collisions",
      "Vertical Circle",
      "Potential Energy",
      "Mechanics"
    ],
    "notesTitle": "Work, Energy and Power Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering all 8 topics of Work, Energy and Power: constant & variable work, kinetic energy, work-energy theorem, potential energy & stability, vertical circular motion, power, and 1D/2D collisions.",
    "notesDate": "2026-12-01T12:00:00.000Z",
    "sections": [
      {
        "heading": "1. Work Done by Forces",
        "paragraphs": [
          "Mechanical work transfers energy via force acting through displacement: dW = F . dr = F * ds * cos(theta). Work is a frame-dependent scalar that can be positive (theta < 90°), zero (theta = 90°, e.g., centripetal or normal force on a fixed track), or negative (theta > 90°).",
          "For variable forces, work equals the signed area under the Force-Displacement (F–x) graph. For an ideal spring of stiffness k stretched or compressed from x1 to x2, work done by the spring force is W_spring = (1/2)k(x1^2 - x2^2)."
        ],
        "formulas": [
          "Constant Force:  W = F . s = F * s * cos(theta)",
          "Variable Force:  W = Integral(F . dr) = Integral(F_x dx + F_y dy + F_z dz)",
          "Spring Force Work:  W_spring = -(1/2)*k*(x_f^2 - x_i^2)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A force F = (3x² i + 4y j) N moves a particle from (1, 0) m to (2, 3) m. Compute the work done.",
            "hint": "W = ∫₁² 3x² dx + ∫₀³ 4y dy = [x³]₁² + [2y²]₀³ = (8 - 1) + (18 - 0) = 25 J."
          }
        ]
      },
      {
        "heading": "2. Kinetic Energy",
        "paragraphs": [
          "Kinetic energy K = (1/2) m v^2 is the non-negative scalar energy possessed by a body due to its motion. Like work, kinetic energy depends on the observer’s reference frame.",
          "Relating kinetic energy directly to linear momentum p = m v via K = p^2 / (2m) is an indispensable shortcut for explosion, recoil, and percentage-change questions."
        ],
        "formulas": [
          "Kinetic Energy:  K = (1/2) * m * v^2 = p^2 / (2*m)",
          "Momentum from KE:  p = sqrt(2 * m * K)",
          "Equal Momentum Split (2-body explosion):  K1 / K2 = m2 / m1  (lighter fragment takes larger KE!)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If the linear momentum of a body increases by 50%, find the percentage increase in its kinetic energy.",
            "hint": "p_new = 1.5 p => K_new = (1.5)² K = 2.25 K. Percentage increase = (2.25 - 1) × 100% = 125%."
          }
        ]
      },
      {
        "heading": "3. Work-Energy Theorem",
        "paragraphs": [
          "The Work-Energy Theorem is the single most versatile tool in mechanics: the sum of work done by ALL forces acting on a particle (conservative, non-conservative, external, and even pseudo forces in non-inertial frames) equals the change in its kinetic energy.",
          "Whenever a problem asks for speed, stopping distance, or maximum spring compression without mentioning time, apply W_all = Delta K directly instead of integrating Newton’s second law."
        ],
        "formulas": [
          "Universal Work-Energy Theorem:  W_conservative + W_non-conservative + W_external + W_pseudo = K_f - K_i",
          "In Terms of Potential Energy:  W_non-conservative + W_external = Delta K + Delta U"
        ],
        "callouts": [
          {
            "kind": "tip",
            "title": "Master Strategy for Mechanics Numericals",
            "body": "If you know initial and final states (height, spring stretch, speed) and friction acts along the path, write W_gravity + W_spring + W_friction = ΔK in one line."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A 2 kg block slides down a curved frictionless ramp of height 5 m onto a rough horizontal floor (μ = 0.25). How far does it travel on the rough floor before stopping?",
            "hint": "By W_all = ΔK = 0: mgh - μmgd = 0 => d = h / μ = 5 / 0.25 = 20 m."
          }
        ]
      },
      {
        "heading": "4. Potential Energy",
        "paragraphs": [
          "Potential energy U is defined ONLY for conservative forces (gravity, spring, electrostatic) whose work is path-independent and zero around every closed loop. The conservative force points in the direction of steepest decrease of potential energy: F = -grad(U).",
          "Equilibrium occurs where F = -dU/dx = 0. Checking the second derivative d^2U/dx^2 immediately classifies equilibrium as stable (local minimum), unstable (local maximum), or neutral (flat)."
        ],
        "formulas": [
          "Force from Potential Energy:  F_x = -dU/dx,   F = -(dU/dx i + dU/dy j + dU/dz k)",
          "Gravitational PE (near surface):  U = m*g*h  |  Elastic Spring PE:  U = (1/2)*k*x^2",
          "Equilibrium Condition:  dU/dx = 0  (Stable: d^2U/dx^2 > 0,  Unstable: d^2U/dx^2 < 0,  Neutral: d^2U/dx^2 = 0)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "The potential energy of a diatomic molecule is U(r) = A/r¹² - B/r⁶. Find the equilibrium bond distance r_0 and verify whether it is stable.",
            "hint": "dU/dr = -12A/r¹³ + 6B/r⁷ = 0 => r_0 = (2A/B)^(1/6). At r_0, d²U/dr² > 0, so equilibrium is stable."
          }
        ]
      },
      {
        "heading": "5. Conservation of Mechanical Energy",
        "paragraphs": [
          "When only conservative forces perform work (W_nc = 0 and W_ext = 0), total mechanical energy E = K + U remains strictly constant throughout the motion. Note that normal forces on stationary smooth tracks perform zero work, so mechanical energy is conserved even on curved roller-coaster loops.",
          "Always choose a clean zero-reference level for gravitational potential energy (such as the lowest point of a pendulum or unstretched spring equilibrium) before writing K_i + U_i = K_f + U_f."
        ],
        "formulas": [
          "Mechanical Energy Conservation:  K_i + U_i = K_f + U_f  (when W_nc = W_ext = 0)",
          "Chain Sliding Off Smooth Table (hanging fraction 1/n):  W_ext to pull back = M*g*L / (2*n^2)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A block of mass m is dropped from height h onto a vertical massless spring of stiffness k. Write the equation for maximum spring compression x_max.",
            "hint": "Loss in gravitational PE = gain in spring PE => mg(h + x_max) = ½ k x_max². Solve the quadratic for positive x_max."
          }
        ]
      },
      {
        "heading": "6. Vertical Circular Motion",
        "paragraphs": [
          "For a bob tied to a massless string of length L rotating in a vertical circle, both gravity and tension act radially. To complete the full loop without the string going slack, tension at the top must satisfy T_top >= 0, requiring critical speed v_top = sqrt(gL) and bottom launch speed u_min = sqrt(5gL).",
          "If the string is replaced by a light rigid rod (or a bead on a circular wire), the bob cannot fall inward, so the critical condition at the top relaxes to v_top = 0, giving bottom launch speed u_min = sqrt(4gL) = 2*sqrt(gL)."
        ],
        "formulas": [
          "Tension at Angle theta from Bottom:  T = m*v^2 / L + m*g*cos(theta)",
          "Tension Difference (Bottom - Top):  T_bottom - T_top = 6*m*g  (independent of speed!)",
          "String Critical Speeds:  u_bottom = sqrt(5*g*L),   v_mid = sqrt(3*g*L),   v_top = sqrt(g*L)",
          "Rigid Rod Critical Speeds:  u_bottom = sqrt(4*g*L),   v_top = 0"
        ],
        "tables": [
          {
            "caption": "String Vertical Circle Regimes by Launch Speed u at Bottom",
            "headers": [
              "Bottom Speed u",
              "Resulting Motion"
            ],
            "rows": [
              [
                "u ≤ √(2gL)",
                "Oscillates below horizontal diameter (never exceeds θ = 90°)"
              ],
              [
                "√(2gL) < u < √(5gL)",
                "String goes slack in upper half (90° < θ < 180°); follows parabolic path"
              ],
              [
                "u ≥ √(5gL)",
                "Completes full vertical circular loop with taut string"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "A small block slides from rest off the top of a smooth fixed hemisphere of radius R. At what angle θ from the vertical does it leave the surface?",
            "hint": "Conservation of energy: ½mv² = mgR(1 - cosθ). Leaving surface => N = mg cosθ - mv²/R = 0 => cosθ = 2/3 => θ = arccos(2/3)."
          }
        ]
      },
      {
        "heading": "7. Power",
        "paragraphs": [
          "Power measures the rate at which work is done or energy is transferred. Average power is W / Delta t, while instantaneous power equals the dot product P = F . v = F * v * cos(theta).",
          "When a vehicle or machine operates at CONSTANT power P from rest, velocity scales as v propto t^(1/2) and displacement scales as x propto t^(3/2)—a classic JEE Main graph and scaling relation."
        ],
        "formulas": [
          "Average Power:  P_avg = Delta W / Delta t  |  Instantaneous Power:  P = dW / dt = F . v",
          "Constant Power from Rest:  v = sqrt(2*P*t / m),   x = sqrt(8*P / (9*m)) * t^(3/2)",
          "Water Pump Lifting & Ejecting:  P = (dm / dt) * (g*h + v^2 / 2)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A motor pumps water at 10 kg/s from a 15 m deep well and discharges it at 10 m/s. Calculate the minimum power of the motor (g = 10 m/s²).",
            "hint": "P = (dm/dt)(gh + ½v²) = 10 × (10 × 15 + ½ × 100) = 10 × 200 = 2000 W = 2 kW."
          }
        ]
      },
      {
        "heading": "8. Collisions",
        "paragraphs": [
          "During every collision between isolated bodies, total linear momentum is conserved because internal impact forces cancel in action-reaction pairs. Kinetic energy is conserved ONLY in perfectly elastic collisions (e = 1); in inelastic collisions (0 <= e < 1), a fraction of mechanical energy dissipates as heat and sound.",
          "Newton’s Law of Restitution defines the coefficient of restitution e = (velocity of separation along line of impact) / (velocity of approach along line of impact). For oblique smooth collisions, velocity components perpendicular to the line of impact remain completely unchanged."
        ],
        "formulas": [
          "Coefficient of Restitution:  e = (v2 - v1) / (u1 - u2)   [along line of impact]",
          "1D Head-On Final Velocities:  v1 = [(m1 - e*m2)u1 + (1 + e)m2*u2] / (m1 + m2)",
          "KE Loss in Head-On Collision:  Delta K = (1/2) * [m1*m2 / (m1 + m2)] * (1 - e^2) * (u1 - u2)^2",
          "Bouncing Ball from Height H:  h_n = e^(2n) * H,   Total Distance = H*(1 + e^2)/(1 - e^2),   Total Time = sqrt(2H/g)*(1 + e)/(1 - e)"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Equal-Mass Elastic Collision Shortcuts",
            "body": "In a 1D elastic collision (e = 1) between equal masses (m1 = m2), they simply EXCHANGE velocities. In a 2D oblique elastic collision where one equal mass starts at rest, the two masses always fly apart at 90°!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A ball of mass m moving at speed u collides head-on with an identical stationary ball with e = 1/2. Find the fraction of initial kinetic energy lost.",
            "hint": "ΔK = ½ · (m/2) · (1 - ¼) · u² = (3/16)mu². Since K_i = ½ mu², fractional loss = (3/16) / (1/2) = 3/8 = 37.5%."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-rotational-motion-notes",
    "slug": "jee-main-rotational-motion-notes",
    "chapterSlug": "rotational-motion",
    "number": "05",
    "subject": "Physics",
    "unitId": "mechanics",
    "title": "Rotational Motion",
    "summary": "Centre of mass, moment of inertia, parallel & perpendicular axis theorems, torque, angular momentum conservation, and rolling motion.",
    "topics": [
      "Centre of Mass",
      "Moment of Inertia",
      "Parallel and Perpendicular Axis Theorems",
      "Torque",
      "Angular Momentum",
      "Rolling Motion"
    ],
    "tags": [
      "Rotational Motion",
      "Moment of Inertia",
      "Torque",
      "Angular Momentum",
      "Rolling",
      "Mechanics"
    ],
    "notesTitle": "Rotational Motion Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering all 6 topics of Rotational Motion: centre of mass & cavity method, moments of inertia of standard rigid bodies, parallel & perpendicular axis theorems, torque & equilibrium, angular momentum conservation, and pure rolling.",
    "notesDate": "2026-12-01T13:00:00.000Z",
    "sections": [
      {
        "heading": "1. Centre of Mass",
        "paragraphs": [
          "The Centre of Mass (COM) is the mass-weighted average position of a system that moves as if the entire system mass M were concentrated there and all external forces acted upon it (F_ext = M * a_cm). Internal forces—even explosions—can NEVER alter the motion of the COM.",
          "For bodies with cavities or cut-outs, apply the Superposition (Negative Mass) principle: treat the cut-out region as having negative mass -m_removed superimposed on the complete solid body."
        ],
        "formulas": [
          "Discrete System:  r_cm = Sum(m_i * r_i) / Sum(m_i)  |  Continuous:  r_cm = (1/M) * Integral(r dm)",
          "Cavity Formula:  r_cm = (M_full * r_full - m_cut * r_cut) / (M_full - m_cut)",
          "COM Motion:  v_cm = P_total / M,   a_cm = F_ext / M"
        ],
        "tables": [
          {
            "caption": "Standard Centre of Mass Locations (from Base / Center)",
            "headers": [
              "Uniform Body",
              "COM Distance from Base / Center"
            ],
            "rows": [
              [
                "Semicircular Ring (radius R)",
                "2R / π from center"
              ],
              [
                "Semicircular Disc (radius R)",
                "4R / (3π) from center"
              ],
              [
                "Hollow Hemisphere (radius R)",
                "R / 2 from center"
              ],
              [
                "Solid Hemisphere (radius R)",
                "3R / 8 from center"
              ],
              [
                "Hollow Cone (height H)",
                "H / 3 from base"
              ],
              [
                "Solid Cone (height H)",
                "H / 4 from base"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A circular hole of radius R/2 is cut from a uniform disc of radius R touching its outer rim. Find the shift in the centre of mass of the remaining disc.",
            "hint": "Area ratio m_cut / M_full = (R/2)² / R² = 1/4, with hole center at +R/2. Thus x_cm = (0 - (1/4)(R/2)) / (1 - 1/4) = -R/6 (away from cavity)."
          }
        ]
      },
      {
        "heading": "2. Moment of Inertia",
        "paragraphs": [
          "Moment of inertia I = Sum(m_i r_i^2) is the rotational analogue of mass, quantifying a rigid body’s resistance to angular acceleration about a specific axis. Unlike mass, I depends critically on both the mass distribution and the exact axis location and orientation.",
          "Radius of gyration K is defined by I = M K^2, representing the distance at which the entire mass could be concentrated to yield the same moment of inertia. The dimensionless factor beta = K^2 / R^2 governs rolling speeds and accelerations."
        ],
        "formulas": [
          "Definition:  I = Sum(m_i * r_i^2) = Integral(r^2 dm) = M * K^2",
          "Rotational Kinetic Energy:  K_rot = (1/2) * I * omega^2"
        ],
        "tables": [
          {
            "caption": "Moments of Inertia of Standard Uniform Rigid Bodies (Axis Through COM)",
            "headers": [
              "Rigid Body",
              "Axis",
              "Moment of Inertia I",
              "K² / R²"
            ],
            "rows": [
              [
                "Thin Rod (length L)",
                "Perp. through center (end)",
                "ML²/12  (end: ML²/3)",
                "—"
              ],
              [
                "Circular Ring / Hollow Cyl.",
                "Central symmetry axis",
                "MR²",
                "1"
              ],
              [
                "Circular Disc / Solid Cyl.",
                "Central symmetry axis",
                "½ MR²",
                "1/2"
              ],
              [
                "Hollow Sphere",
                "Any diameter",
                "⅔ MR²",
                "2/3"
              ],
              [
                "Solid Sphere",
                "Any diameter",
                "⅖ MR²",
                "2/5"
              ],
              [
                "Rectangular Plate (a × b)",
                "Perp. through center",
                "M(a² + b²)/12",
                "—"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Two identical uniform rods of mass M and length L are welded into a \"+\" cross. Find the moment of inertia about an axis perpendicular to the cross passing through its center.",
            "hint": "Moment of inertia is additive: I = ML²/12 + ML²/12 = ML²/6."
          }
        ]
      },
      {
        "heading": "3. Parallel and Perpendicular Axis Theorems",
        "paragraphs": [
          "The Parallel Axis Theorem shifts the moment of inertia from the centre-of-mass axis to ANY parallel axis at perpendicular distance d: I = I_cm + M d^2. This shows that moment of inertia is always MINIMUM about the axis through the COM among all parallel axes.",
          "The Perpendicular Axis Theorem applies STRICTLY to flat planar laminae lying in the x-y plane: I_z = I_x + I_y. Never apply it to 3D bodies like spheres or cylinders!"
        ],
        "formulas": [
          "Parallel Axis Theorem (any 2D/3D body):  I = I_cm + M * d^2",
          "Perpendicular Axis Theorem (2D lamina ONLY):  I_z = I_x + I_y",
          "Tangent Axis Examples:  Ring (in plane) = 3/2 MR^2 | Disc (in plane) = 5/4 MR^2 | Solid Sphere = 7/5 MR^2"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Parallel Axis Requires I_cm First",
            "body": "To shift from one non-COM axis (distance d1 from COM) to another (distance d2 from COM), NEVER write I2 = I1 + M(d2 - d1)². Always go via COM: I2 = I1 - M d1² + M d2²."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the moment of inertia of a uniform circular disc of mass M and radius R about a tangent in its own plane.",
            "hint": "By perpendicular axis theorem, I_diameter = ½ I_z = MR²/4. By parallel axis theorem, I_tangent = MR²/4 + MR² = (5/4)MR²."
          }
        ]
      },
      {
        "heading": "4. Torque",
        "paragraphs": [
          "Torque tau = r x F (magnitude r * F * sin(theta) = F * r_perp) is the rotational analogue of force. For a rigid body rotating about a fixed axis, net torque equals I * alpha.",
          "Complete static equilibrium of a rigid body requires BOTH zero net force (Sum F = 0) AND zero net torque about ANY chosen reference point (Sum tau = 0). Choosing the pivot where unknown forces act eliminates them immediately."
        ],
        "formulas": [
          "Torque Vector:  tau = r x F  |  Magnitude:  tau = r * F * sin(theta) = F * r_perp",
          "Rotational Dynamics:  tau_net = I * alpha  |  Rotational Work:  W = Integral(tau d(theta))",
          "Rotational Power:  P = tau * omega  |  Toppling Condition:  Line of action of mg crosses base edge"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A uniform rod of mass M and length L is hinged at one end and released from rest in the horizontal position. Find its initial angular acceleration and the hinge reaction force immediately after release.",
            "hint": "Torque about hinge: Mg(L/2) = (ML²/3)α => α = 3g/(2L). COM acceleration a_cm = α(L/2) = 3g/4 downward, so Mg - N = M(3g/4) => N = Mg/4."
          }
        ]
      },
      {
        "heading": "5. Angular Momentum",
        "paragraphs": [
          "For a particle, angular momentum about origin O is L = r x p = m(r x v). For a rigid body in general planar motion, total angular momentum about any fixed point O splits into spin about COM plus orbital angular momentum of COM: L_O = I_cm * omega + M(r_cm x v_cm).",
          "Whenever net external torque about an axis or pivot vanishes (tau_ext = 0), angular momentum is strictly conserved (I1 * omega1 = I2 * omega2), even if internal forces change the body’s shape or kinetic energy."
        ],
        "formulas": [
          "Particle:  L = r x p = m * v * r_perp  |  Rigid Body:  L_O = I_cm * omega + r_cm x (M * v_cm)",
          "Torque-Angular Momentum:  tau_ext = dL / dt  |  Angular Impulse:  J_ang = Integral(tau dt) = Delta L",
          "Conservation (tau_ext = 0):  I1 * omega1 = I2 * omega2"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A uniform disc of mass M and radius R rotates freely at ω_0. A gentle identical ring of mass M and radius R is dropped coaxially onto it. Find the final common angular velocity.",
            "hint": "No external torque => I_disc ω_0 = (I_disc + I_ring) ω_f => (½ MR²)ω_0 = (½ MR² + MR²)ω_f => ω_f = ω_0 / 3."
          }
        ]
      },
      {
        "heading": "6. Rolling Motion",
        "paragraphs": [
          "Pure rolling without slipping occurs when the instantaneous velocity of the contact point relative to the surface is zero: v_cm = omega * R and a_cm = alpha * R (on a stationary surface). The contact point acts as the Instantaneous Axis of Rotation (IAOR), so the topmost point moves at 2 * v_cm.",
          "In pure rolling down an incline of angle theta, static friction does ZERO work because the contact point is instantaneously at rest; therefore mechanical energy is conserved and bodies race in exact reverse order of their K^2 / R^2 factor."
        ],
        "formulas": [
          "Pure Rolling Condition:  v_cm = omega * R,   a_cm = alpha * R  |  Total KE:  K = (1/2)*M*v_cm^2*(1 + K^2/R^2)",
          "Incline Rolling Acceleration:  a = g*sin(theta) / (1 + K^2/R^2)",
          "Speed at Bottom of Height h:  v = sqrt( 2*g*h / (1 + K^2/R^2) )",
          "Minimum Friction for Pure Rolling:  mu_min = tan(theta) / (1 + R^2/K^2)"
        ],
        "tables": [
          {
            "caption": "Rolling Race Down an Incline (Fastest to Slowest)",
            "headers": [
              "Body",
              "K²/R²",
              "Acceleration a",
              "Min μ for Pure Rolling"
            ],
            "rows": [
              [
                "Solid Sphere (Winner!)",
                "2/5",
                "(5/7) g sinθ",
                "(2/7) tanθ"
              ],
              [
                "Solid Cylinder / Disc",
                "1/2",
                "(2/3) g sinθ",
                "(1/3) tanθ"
              ],
              [
                "Hollow Sphere",
                "2/3",
                "(3/5) g sinθ",
                "(2/5) tanθ"
              ],
              [
                "Ring / Hollow Cylinder",
                "1",
                "(1/2) g sinθ",
                "(1/2) tanθ"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "A solid sphere, a disc, and a ring of equal mass and radius are released simultaneously from rest at the top of a rough incline. Which reaches the bottom first and with what ratio of translational to total KE for the sphere?",
            "hint": "Solid sphere has smallest K²/R² = 2/5, so it has largest acceleration (5/7)g sinθ and wins. K_trans / K_total = 1 / (1 + 2/5) = 5/7."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-gravitation-notes",
    "slug": "jee-main-gravitation-notes",
    "chapterSlug": "gravitation",
    "number": "06",
    "subject": "Physics",
    "unitId": "mechanics",
    "title": "Gravitation",
    "summary": "Newton’s law of gravitation, variation of g, gravitational field & potential, Kepler’s laws, escape velocity, and satellite orbital mechanics.",
    "topics": [
      "Newton's Law of Universal Gravitation",
      "Acceleration due to Gravity and Its Variation",
      "Gravitational Field and Potential",
      "Kepler's Laws of Planetary Motion",
      "Escape Velocity",
      "Satellite Motion: Orbital Velocity, Time Period, and Energy"
    ],
    "tags": [
      "Gravitation",
      "Kepler Laws",
      "Satellites",
      "Escape Velocity",
      "Mechanics"
    ],
    "notesTitle": "Gravitation Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering all 6 topics of Gravitation: universal law, altitude/depth/latitude variation of g, spherical shell & solid sphere fields/potentials, Kepler’s laws, escape speed, and satellite energy.",
    "notesDate": "2026-12-01T14:00:00.000Z",
    "sections": [
      {
        "heading": "1. Newton's Law of Universal Gravitation",
        "paragraphs": [
          "Every pair of point masses m1 and m2 separated by distance r attracts each other along the line joining them with central, conservative force F = G m1 m2 / r^2, completely independent of the intervening medium.",
          "By Newton’s Shell Theorem, a uniform spherical shell attracts any external mass as if all its mass were concentrated at the center, while exerting strictly ZERO gravitational force on any mass inside the hollow cavity."
        ],
        "formulas": [
          "Universal Gravitation:  F = G * m1 * m2 / r^2,   G = 6.674 x 10^-11 N m^2 / kg^2",
          "Vector Form:  F_12 = -(G * m1 * m2 / |r_12|^3) * r_12",
          "Superposition Principle:  F_net = Sum F_i"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Three identical particles of mass m are placed at the vertices of an equilateral triangle of side a. Find the net gravitational force on any one particle.",
            "hint": "Two forces of magnitude Gm²/a² act at 60° to each other, giving F_net = √3 G m² / a² directed toward the centroid."
          }
        ]
      },
      {
        "heading": "2. Acceleration due to Gravity and Its Variation",
        "paragraphs": [
          "At Earth’s surface (radius R, mass M, density rho), g = G M / R^2 = (4/3) pi G rho R. Moving upward to altitude h decreases g by inverse-square law, whereas descending to depth d below the surface decreases g linearly because only the inner sphere of radius (R - d) contributes.",
          "Earth’s rotation at angular velocity omega reduces apparent gravity at latitude lambda according to g_eff = g - omega^2 R cos^2(lambda): maximum reduction occurs at the equator (lambda = 0°) and zero reduction at the poles (lambda = 90°)."
        ],
        "formulas": [
          "Surface Gravity:  g = G*M / R^2 = (4/3)*pi*G*rho*R",
          "Altitude h:  g_h = g / (1 + h/R)^2  ≈  g*(1 - 2h/R)  for h << R",
          "Depth d:  g_d = g*(1 - d/R)  (exact for uniform Earth)",
          "Rotation at Latitude lambda:  g_eff = g - omega^2 * R * cos^2(lambda)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Exact vs Approximate Altitude Formula",
            "body": "Use g_h ≈ g(1 - 2h/R) ONLY when h << R (typically h < 0.05 R). For h = R/2 or h = R, you MUST use the exact formula g_h = g R² / (R + h)²!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "At what depth d below Earth’s surface is the value of g equal to its value at height h = 100 km above the surface (R = 6400 km)?",
            "hint": "Since h << R, g(1 - d/R) = g(1 - 2h/R) => d = 2h = 200 km."
          }
        ]
      },
      {
        "heading": "3. Gravitational Field and Potential",
        "paragraphs": [
          "Gravitational field intensity E = F / m = -grad(V) is the force per unit test mass, while gravitational potential V = -Integral(E . dr) is the work done per unit mass in bringing a test mass slowly from infinity (where V = 0). Because gravity is always attractive, V is always negative.",
          "For a uniform solid sphere of mass M and radius R, inside field grows linearly (E = G M r / R^3) and potential reaches its deepest minimum at the center: V_center = -1.5 G M / R = 1.5 * V_surface."
        ],
        "formulas": [
          "Point Mass:  E = -G*M / r^2,   V = -G*M / r  |  Potential Energy:  U = -G*M*m / r",
          "Hollow Spherical Shell:  Inside (r < R): E = 0, V = -GM/R  |  Outside (r >= R): E = GM/r^2, V = -GM/r",
          "Uniform Solid Sphere (r < R):  E = G*M*r / R^3,   V = -(G*M / (2*R^3))*(3*R^2 - r^2)",
          "Uniform Ring (axis at x):  E = G*M*x / (R^2 + x^2)^(3/2),   V = -G*M / sqrt(R^2 + x^2)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the work done by an external agent in slowly lifting a mass m from Earth’s surface to height h = R.",
            "hint": "W_ext = U_f - U_i = (-GMm / 2R) - (-GMm / R) = +GMm / (2R) = +½ mgR."
          }
        ]
      },
      {
        "heading": "4. Kepler's Laws of Planetary Motion",
        "paragraphs": [
          "Kepler's three empirical laws follow directly from the inverse-square central nature of gravity: (1) orbits are ellipses with the Sun at one focus; (2) the radius vector sweeps equal areas in equal times (conservation of angular momentum L); and (3) T^2 propto a^3.",
          "Because angular momentum L = m v r_perp is conserved along an elliptical orbit, the planet moves fastest at perihelion (r_min = a(1 - e)) and slowest at aphelion (r_max = a(1 + e)), satisfying v_max * r_min = v_min * r_max."
        ],
        "formulas": [
          "Areal Velocity (Second Law):  dA / dt = L / (2*m) = constant",
          "Harmonic Law (Third Law):  T^2 = (4*pi^2 / (G*M)) * a^3",
          "Elliptical Speed Ratio:  v_max / v_min = r_max / r_min = (1 + e) / (1 - e)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A geostationary satellite orbits at radius 6R from Earth’s center with period 24 h. Find the time period of another satellite orbiting at radius 1.5R.",
            "hint": "By T² ∝ r³: (T2 / 24)² = (1.5R / 6R)³ = (1/4)³ = 1/64 => T2 = 24 / 8 = 3 hours."
          }
        ]
      },
      {
        "heading": "5. Escape Velocity",
        "paragraphs": [
          "Escape velocity v_e is the minimum launch speed from a celestial body so that a projectile reaches infinity with zero residual speed (total mechanical energy E = K + U = 0). Remarkably, v_e depends only on the launch point’s gravitational potential and is completely independent of the projectile’s mass or launch angle!",
          "If a body is launched with speed v > v_e, energy conservation immediately gives its residual speed at infinity: v_inf = sqrt(v^2 - v_e^2)."
        ],
        "formulas": [
          "Escape Velocity from Surface:  v_e = sqrt(2*G*M / R) = sqrt(2*g*R) ≈ 11.2 km/s (Earth)",
          "From General Potential V:  v_e = sqrt(-2 * V)",
          "Speed at Infinity (v > v_e):  v_inf = sqrt(v^2 - v_e^2)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A projectile is launched from Earth’s surface at speed v = 3 v_e. Find its speed far away in interstellar space.",
            "hint": "v_∞ = √(v² - v_e²) = √(9 v_e² - v_e²) = √8 v_e = 2√2 v_e."
          }
        ]
      },
      {
        "heading": "6. Satellite Motion: Orbital Velocity, Time Period, and Energy",
        "paragraphs": [
          "A satellite of mass m in a circular orbit of radius r = R + h around planet M balances gravity with centripetal force: G M m / r^2 = m v_0^2 / r. Notice that escape speed at any orbit is always exactly sqrt(2) times the circular orbital speed (v_e = sqrt(2) * v_0).",
          "A bound satellite has negative total energy E = -K = U / 2. Consequently, atmospheric drag—which removes total energy—actually causes the satellite to spiral inward to a smaller orbit and SPEED UP!"
        ],
        "formulas": [
          "Orbital Velocity:  v_0 = sqrt(G*M / r)  |  Near-Earth:  v_0 = sqrt(g*R) ≈ 7.92 km/s",
          "Time Period:  T = 2*pi*sqrt(r^3 / (G*M))  |  Near-Earth:  T ≈ 84.6 min",
          "Orbital Energies:  K = +GMm/(2r),   U = -GMm/r,   E_total = -GMm/(2r) = -K = U/2",
          "Binding Energy:  BE = -E_total = +GMm / (2r)"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Energy Shift Between Orbits r1 and r2",
            "body": "Work required to boost a satellite from orbit r1 to r2 is ΔE = E2 - E1 = ½ GMm (1/r1 - 1/r2). Notice ΔK = -ΔE and ΔU = +2ΔE."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the minimum additional energy needed to transfer a satellite of mass m from a circular orbit of radius 2R to radius 4R.",
            "hint": "ΔE = (-GMm / 8R) - (-GMm / 4R) = +GMm / (8R) = +mgR / 8."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-solids-liquids-notes",
    "slug": "jee-main-properties-of-solids-and-liquids-notes",
    "chapterSlug": "properties-of-solids-and-liquids",
    "number": "07",
    "subject": "Physics",
    "unitId": "matter-thermo",
    "title": "Properties of Solids and Liquids",
    "summary": "Stress-strain curves, elastic moduli, hydrostatics & Pascal’s law, viscosity & Stokes’ law, Bernoulli’s equation, and surface tension & capillarity.",
    "topics": [
      "Stress and Strain",
      "Elastic Moduli",
      "Fluid Pressure and Pascal's Law",
      "Viscosity and Stokes' Law",
      "Bernoulli's Theorem and Applications",
      "Surface Tension and Capillarity"
    ],
    "tags": [
      "Elasticity",
      "Fluid Mechanics",
      "Bernoulli",
      "Viscosity",
      "Surface Tension",
      "Matter & Thermo"
    ],
    "notesTitle": "Properties of Solids and Liquids Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering stress-strain curves, Young/Bulk/Shear moduli, Pascal’s law & buoyancy, viscosity & terminal velocity, Bernoulli’s theorem & efflux, and surface tension, excess pressure & capillarity.",
    "notesDate": "2026-12-01T15:00:00.000Z",
    "sections": [
      {
        "heading": "1. Stress and Strain",
        "paragraphs": [
          "Stress (sigma = F_restoring / A, SI unit Pa) is the internal restoring force per unit cross-sectional area developed inside a deformed body, while Strain (epsilon = Delta L / L) is the dimensionless fractional deformation. Within the proportional limit, Hooke’s law states Stress propto Strain.",
          "The stress-strain curve distinguishes ductile metals (large plastic region past yield point before fracture) from brittle solids (fracture right after elastic limit) and elastomers (non-linear elastic stretch with no plastic region)."
        ],
        "formulas": [
          "Longitudinal Stress:  sigma = F / A  |  Longitudinal Strain:  epsilon = Delta L / L",
          "Elastic Potential Energy Density:  u = (1/2) * Stress * Strain = (1/2) * Y * epsilon^2 = sigma^2 / (2*Y)",
          "Thermal Stress (rigidly clamped rod):  sigma_th = Y * alpha * Delta T,   F = Y * A * alpha * Delta T"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A steel wire of length 2 m and cross-section 1 mm² (Y = 2 × 10¹¹ Pa) is stretched by 2 mm. Calculate the elastic potential energy stored in the wire.",
            "hint": "U = ½ (YA/L)(ΔL)² = ½ × (2×10¹¹ × 10⁻⁶ / 2) × (2×10⁻³)² = 0.2 J."
          }
        ]
      },
      {
        "heading": "2. Elastic Moduli",
        "paragraphs": [
          "The three elastic moduli—Young’s modulus Y (tension/compression), Bulk modulus B (hydrostatic volume change), and Shear modulus G or eta (shape distortion)—are intrinsic material constants independent of dimensions. Notice steel has a larger Y than rubber because steel requires far more stress for the same strain.",
          "For a wire hanging vertically under its own weight Mg, the tension varies linearly from 0 at the bottom to Mg at the top, producing half the elongation of an end-loaded wire: Delta L = M g L / (2 A Y)."
        ],
        "formulas": [
          "Young's Modulus:  Y = (F/A) / (Delta L / L)  |  Self-Weight Elongation:  Delta L = rho*g*L^2 / (2*Y)",
          "Bulk Modulus:  B = -Delta P / (Delta V / V)  |  Compressibility:  kappa = 1 / B",
          "Shear Modulus:  G = (F_t / A) / theta  |  Poisson Ratio:  sigma_p = -(Delta r / r) / (Delta L / L)",
          "Inter-Moduli Relations:  Y = 3*B*(1 - 2*sigma_p) = 2*G*(1 + sigma_p),   9/Y = 3/G + 1/B"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A metal wire of length L breaks under load W. If the wire is cut in half and two such wires are joined in parallel, what is the new breaking load?",
            "hint": "Breaking stress depends only on material, not length. Two parallel wires double the cross-sectional area, so breaking load becomes 2W."
          }
        ]
      },
      {
        "heading": "3. Fluid Pressure and Pascal's Law",
        "paragraphs": [
          "Pressure in a static fluid acts isotropically (same in all directions) and increases linearly with depth: P = P_0 + rho * g * h. By Pascal’s law, any external pressure increment applied to an enclosed incompressible fluid transmits undiminished everywhere—enabling hydraulic lifts (F2 / A2 = F1 / A1).",
          "By Archimedes’ principle, a submerged body experiences an upward buoyant force equal to the weight of displaced fluid (F_B = rho_fluid * V_sub * g). In an accelerating container, effective gravity g_eff = g - a tilts the free fluid surface at tan(theta) = a_x / (g + a_y)."
        ],
        "formulas": [
          "Hydrostatic Pressure:  P = P_atm + rho * g * h  |  Hydraulic Lift:  F2 = F1 * (A2 / A1)",
          "Buoyant Force:  F_B = rho_fluid * V_submerged * g_eff",
          "Horizontally Accelerating Liquid Surface:  tan(theta) = a / g",
          "Rotating Cylinder Paraboloid:  y(r) = omega^2 * r^2 / (2*g)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "An ice cube with an embedded steel ball floats in a beaker of water. When the ice melts completely, does the water level rise, fall, or stay the same?",
            "hint": "While floating, the steel ball displaces water equal to its WEIGHT (m/ρ_w). After melting, it sinks and displaces only its VOLUME (m/ρ_steel < m/ρ_w). Hence the water level FALLS."
          }
        ]
      },
      {
        "heading": "4. Viscosity and Stokes' Law",
        "paragraphs": [
          "Viscosity is internal fluid friction opposing relative sliding between adjacent fluid layers: F = -eta * A * (dv / dy). Heating decreases the viscosity of liquids (weakening intermolecular cohesion) but INCREASES the viscosity of gases (higher molecular momentum exchange).",
          "A small sphere of radius r falling through a viscous fluid experiences Stokes’ drag F_v = 6 pi eta r v. When drag plus buoyancy balances weight, the sphere reaches constant terminal velocity v_T propto r^2."
        ],
        "formulas": [
          "Newton's Law of Viscosity:  F = eta * A * (dv / dy)  [SI: Pa·s = 10 Poise]",
          "Stokes' Drag:  F_v = 6 * pi * eta * r * v",
          "Terminal Velocity:  v_T = (2 * r^2 * (rho_solid - rho_fluid) * g) / (9 * eta)",
          "Poiseuille Pipe Flow:  Q = pi * Delta P * r^4 / (8 * eta * L)  |  Reynolds Number:  Re = rho*v*D / eta"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Eight identical spherical raindrops falling at terminal speed 5 cm/s coalesce into one larger drop. Find the new terminal velocity.",
            "hint": "Volume conservation: 8 r³ = R³ => R = 2r. Since v_T ∝ r², new terminal velocity = 4 × 5 = 20 cm/s."
          }
        ]
      },
      {
        "heading": "5. Bernoulli's Theorem and Applications",
        "paragraphs": [
          "For steady, incompressible, non-viscous, irrotational fluid flow, the Continuity Equation A1 v1 = A2 v2 expresses mass conservation, while Bernoulli’s Theorem expresses mechanical energy conservation per unit volume along a streamline: P + (1/2) rho v^2 + rho g h = constant.",
          "Wherever streamlines crowd together (narrow pipe constriction or curved top of an airfoil), speed rises and static pressure drops—explaining Venturimeter flow measurement, Magnus curveball lift, and Torricelli’s efflux velocity."
        ],
        "formulas": [
          "Continuity Equation:  A1 * v1 = A2 * v2 = Q (volume flow rate)",
          "Bernoulli's Equation:  P + (1/2)*rho*v^2 + rho*g*h = constant",
          "Torricelli's Efflux Speed:  v = sqrt(2*g*h)  |  Horizontal Range (hole at depth h in height H):  R = 2*sqrt(h*(H - h))",
          "Venturimeter Flow:  Q = A1*A2 * sqrt(2*g*Delta h / (A1^2 - A2^2))"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Water is filled to height H = 20 m in a large tank. At what depth h from the top should a small hole be punched for maximum horizontal range of the emerging jet, and what is R_max?",
            "hint": "R = 2√(h(H - h)) is maximum at h = H/2 = 10 m, giving R_max = H = 20 m."
          }
        ]
      },
      {
        "heading": "6. Surface Tension and Capillarity",
        "paragraphs": [
          "Surface molecules experience a net inward cohesive pull, endowing liquid surfaces with surface energy per unit area equal to surface tension T (N/m = J/m²). Consequently, free droplets minimize surface area into spheres and curved liquid interfaces sustain excess pressure on their concave side.",
          "When a narrow capillary tube of radius r dips into a wetting liquid (contact angle theta < 90°), upward surface tension lifts the liquid column to Jurin height h = 2 T cos(theta) / (rho g r). If the available tube length L < h, the liquid NEVER overflows—it simply flattens its meniscus radius R_m to satisfy R_m * L = R * h."
        ],
        "formulas": [
          "Surface Energy Work:  W = T * Delta A  (Soap film has TWO free surfaces: Delta A = 2 * Delta A_one-side)",
          "Excess Pressure:  Liquid Drop: Delta P = 2T/R  |  Soap Bubble in Air: Delta P = 4T/R",
          "Capillary Rise (Jurin Law):  h = 2*T*cos(theta) / (rho*g*r)",
          "Coalescing Two Soap Bubbles (isothermal vacuum):  R_new = sqrt(R1^2 + R2^2)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Drop vs Soap Bubble Factor of 2",
            "body": "An air bubble inside water or a liquid drop in air has ONE liquid-air interface (ΔP = 2T/R). A soap bubble in air has TWO interfaces (inner + outer), giving ΔP = 4T/R and surface energy 8πR²T."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Two soap bubbles of radii 3 cm and 4 cm coalesce isothermally in vacuum. Find the radius of the resulting single bubble.",
            "hint": "Isothermal ideal gas conservation (P1V1 + P2V2 = PV) with P = 4T/R gives R² = R1² + R2² = 9 + 16 = 25 => R = 5 cm."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-thermodynamics-notes",
    "slug": "jee-main-thermodynamics-notes",
    "chapterSlug": "thermodynamics",
    "number": "08",
    "subject": "Physics",
    "unitId": "matter-thermo",
    "title": "Thermodynamics",
    "summary": "Zeroth & First laws, molar heat capacities, isothermal/adiabatic/polytropic processes, P-V cycles, Carnot engines, Second Law, and entropy.",
    "topics": [
      "Zeroth Law of Thermodynamics",
      "First Law of Thermodynamics",
      "Specific Heat and Molar Heat Capacity",
      "Thermodynamic Processes",
      "PV Diagrams and Cyclic Processes",
      "Heat Engines and Carnot Cycle",
      "Second Law of Thermodynamics",
      "Entropy and Irreversibility"
    ],
    "tags": [
      "Thermodynamics",
      "Carnot Engine",
      "First Law",
      "Entropy",
      "PV Diagrams",
      "Matter & Thermo"
    ],
    "notesTitle": "Thermodynamics Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering all 8 Thermodynamics topics: Zeroth & First laws, Mayer’s relation & mixtures, isothermal/adiabatic/polytropic processes, P-V cycles, Carnot engine & refrigerator, Second Law, and entropy.",
    "notesDate": "2026-12-01T16:00:00.000Z",
    "sections": [
      {
        "heading": "1. Zeroth Law of Thermodynamics",
        "paragraphs": [
          "If system A is in thermal equilibrium with system C and system B is separately in thermal equilibrium with C, then A and B are in thermal equilibrium with each other. This transitivity defines Temperature as the state variable that uniquely governs the direction of heat flow.",
          "Thermometric scales map a linear property X (mercury length, platinum resistance, or constant-volume gas pressure) linearly between ice and steam points. The Kelvin absolute scale fixes the triple point of water at 273.16 K."
        ],
        "formulas": [
          "Temperature Conversions:  T(K) = T(°C) + 273.15  |  C / 5 = (F - 32) / 9",
          "Linear Thermometry:  t = [(X_t - X_0) / (X_100 - X_0)] * 100 °C"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "At what numerical temperature do the Celsius and Fahrenheit scales give the exact same reading?",
            "hint": "Set C = F = x in x/5 = (x - 32)/9 => 9x = 5x - 160 => x = -40°."
          }
        ]
      },
      {
        "heading": "2. First Law of Thermodynamics",
        "paragraphs": [
          "In Physics convention, heat Q supplied TO a system splits into an increase in internal energy Delta U plus mechanical work W done BY the system: Q = Delta U + W. Internal energy U is strictly a state function (depends only on T for an ideal gas), whereas Q and W are path functions.",
          "Always verify sign conventions cleanly: Q > 0 when heat enters, W = Integral(P dV) > 0 when gas expands, and Delta U = n C_v Delta T > 0 when temperature rises."
        ],
        "formulas": [
          "First Law (Physics Convention):  dQ = dU + dW  =>  Q = Delta U + W",
          "Ideal Gas Internal Energy:  Delta U = n * C_v * Delta T = (f/2) * n * R * Delta T  (ALWAYS valid for ideal gas!)",
          "Boundary Work:  W = Integral(P dV)  (Area under P–V curve)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Physics vs Chemistry Sign Convention for Work",
            "body": "Physics uses ΔQ = ΔU + W (W = +∫P dV is work done BY the gas). Chemistry IUPAC uses ΔU = q + w (w = -∫P dV is work done ON the gas). Keep the conventions strictly separate across papers!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A gas expands along a path absorbing 500 J of heat while doing 200 J of work. If it returns to its initial state along another path where 150 J of work is done ON the gas, find the heat exchanged on the return path.",
            "hint": "Forward: ΔU = 500 - 200 = +300 J. Return: ΔU = -300 J and W = -150 J => Q = ΔU + W = -300 + (-150) = -450 J (450 J rejected)."
          }
        ]
      },
      {
        "heading": "3. Specific Heat and Molar Heat Capacity",
        "paragraphs": [
          "Molar heat capacity C = dQ / (n dT) depends on the thermodynamic path! At constant volume (dW = 0), all heat raises internal energy (C_v = fR/2). At constant pressure, additional heat supplies expansion work (P dV = n R dT), yielding Mayer’s relation C_p - C_v = R.",
          "For a general polytropic process P V^x = constant, the molar heat capacity is C = C_v + R / (1 - x), which unifies all standard processes into one master equation."
        ],
        "formulas": [
          "Mayer's Relation:  C_p - C_v = R  |  gamma = C_p / C_v = 1 + 2/f",
          "Polytropic Molar Heat Capacity (P*V^x = const):  C = C_v + R / (1 - x)",
          "Gas Mixture Equivalent:  C_v,mix = (n1*C_v1 + n2*C_v2)/(n1 + n2),   gamma_mix = (n1*C_p1 + n2*C_p2)/(n1*C_v1 + n2*C_v2)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "One mole of a monoatomic ideal gas undergoes a process P V² = constant. Find its molar heat capacity.",
            "hint": "Here C_v = 3R/2 and x = 2. Using C = C_v + R / (1 - x) = 3R/2 + R / (1 - 2) = R/2."
          }
        ]
      },
      {
        "heading": "4. Thermodynamic Processes",
        "paragraphs": [
          "Mastering the four canonical quasi-static processes—Isochoric (V constant), Isobaric (P constant), Isothermal (T constant), and Adiabatic (Q = 0)—plus Free Expansion (P_ext = 0, Q = 0 => W = 0, Delta U = 0, T constant) covers the core of JEE Thermodynamics.",
          "On a P–V diagram, an adiabatic curve is always STEEPER than an isothermal curve at any intersection point by exactly the factor gamma: (dP/dV)_adiabatic = gamma * (dP/dV)_isothermal."
        ],
        "tables": [
          {
            "caption": "Master Summary of Ideal Gas Processes",
            "headers": [
              "Process",
              "Condition",
              "Work W",
              "Heat Q & ΔU"
            ],
            "rows": [
              [
                "Isochoric",
                "V = const",
                "0",
                "Q = ΔU = n C_v ΔT"
              ],
              [
                "Isobaric",
                "P = const",
                "PΔV = nRΔT",
                "Q = n C_p ΔT; ΔU = n C_v ΔT"
              ],
              [
                "Isothermal",
                "T = const (PV = c)",
                "nRT ln(V2/V1)",
                "ΔU = 0; Q = W"
              ],
              [
                "Adiabatic",
                "Q = 0 (PV^γ = c)",
                "nR(T1 - T2)/(γ - 1)",
                "Q = 0; ΔU = -W"
              ],
              [
                "Free Expansion",
                "Vacuum, insulated",
                "0",
                "Q = 0, ΔU = 0, ΔT = 0"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "An ideal diatomic gas (γ = 1.4) is compressed adiabatically to 1/32 of its initial volume. If its initial temperature is 300 K, find the final temperature.",
            "hint": "T V^(γ-1) = const => T2 = T1 (V1/V2)^0.4 = 300 × (32)^(2/5) = 300 × 2² = 1200 K."
          }
        ]
      },
      {
        "heading": "5. PV Diagrams and Cyclic Processes",
        "paragraphs": [
          "In any closed cyclic process, the gas returns to its initial state so net internal energy change is strictly zero (Delta U_cycle = 0), and therefore net heat absorbed equals net work done: Q_net = W_cycle = Enclosed Area on the P–V diagram.",
          "Check loop orientation immediately: a CLOCKWISE loop on a P–V diagram (P vertical, V horizontal) produces positive net work (heat engine), while an ANTICLOCKWISE loop consumes work (refrigerator)."
        ],
        "formulas": [
          "Cyclic Process:  Delta U_cycle = 0  =>  Q_net = W_cycle = Enclosed P-V Area",
          "Thermal Efficiency of Any Cycle:  eta = W_net / Q_absorbed  (include ONLY positive heat branches in denominator!)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Denominator of Efficiency Is Q_in, Not Q_net",
            "body": "When computing cycle efficiency η = W_net / Q_in, sum heat ONLY over segments where Q > 0 (heat enters the gas). Never put Q_net in the denominator—that would trivially give 100%!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A gas undergoes a clockwise elliptical cycle bounded by pressures P_0 to 3P_0 and volumes V_0 to 5V_0. Find the net work done per cycle.",
            "hint": "Semi-axes are a = (3P_0 - P_0)/2 = P_0 and b = (5V_0 - V_0)/2 = 2V_0. Area = π a b = 2π P_0 V_0."
          }
        ]
      },
      {
        "heading": "6. Heat Engines and Carnot Cycle",
        "paragraphs": [
          "A Carnot engine operates reversibly between hot reservoir T_H and cold sink T_C using two isothermal and two adiabatic strokes. By Carnot’s Theorem, NO engine operating between T_H and T_C can exceed the Carnot efficiency eta = 1 - T_C / T_H.",
          "Running a Carnot cycle in reverse gives a refrigerator or heat pump whose Coefficient of Performance (COP) measures heat extracted from the cold space per unit mechanical work input."
        ],
        "formulas": [
          "Heat Engine Efficiency:  eta = W / Q_H = 1 - Q_C / Q_H",
          "Carnot Efficiency (Kelvin ONLY!):  eta_Carnot = 1 - T_C / T_H",
          "Refrigerator COP:  beta = Q_C / W = T_C / (T_H - T_C) = (1 - eta) / eta",
          "Heat Pump COP:  COP_HP = Q_H / W = T_H / (T_H - T_C) = beta + 1"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A Carnot engine has 40% efficiency with sink at 27°C. By how much should the source temperature be raised to increase efficiency to 50%?",
            "hint": "T_C = 300 K. For η = 0.4: 300/T_H1 = 0.6 => T_H1 = 500 K. For η = 0.5: 300/T_H2 = 0.5 => T_H2 = 600 K. Increase = 100 K."
          }
        ]
      },
      {
        "heading": "7. Second Law of Thermodynamics",
        "paragraphs": [
          "While the First Law guarantees energy conservation, it never prohibits heat from flowing spontaneously from cold to hot. The Second Law establishes the arrow of thermodynamic direction through two logically equivalent statements.",
          "Kelvin-Planck Statement: It is impossible to build a cyclic heat engine that converts all absorbed heat completely into work with zero heat rejection. Clausius Statement: Heat cannot flow spontaneously from a colder body to a hotter body without external work."
        ],
        "bulletPoints": [
          "100% conversion of heat to work IS possible in a single non-cyclic isothermal expansion, but IMPOSSIBLE in a continuous cyclic engine.",
          "All reversible engines operating between the same two reservoirs have identical efficiency regardless of working substance."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "An inventor claims a cyclic engine absorbs 1000 J at 600 K and rejects 350 J at 300 K while delivering 650 J of work. Is this engine possible?",
            "hint": "Claimed η = 650/1000 = 65%, exceeding the Carnot limit 1 - 300/600 = 50%. Violates the Second Law—impossible!"
          }
        ]
      },
      {
        "heading": "8. Entropy and Irreversibility",
        "paragraphs": [
          "Entropy S is a state function measuring molecular disorder, defined for a reversible path by dS = dQ_rev / T. Even for an irreversible process (such as free expansion or heat conduction across a finite temperature difference), compute Delta S by connecting the SAME initial and final states with any convenient reversible path.",
          "For every natural (irreversible) process, the total entropy of the universe strictly increases: Delta S_universe = Delta S_system + Delta S_surroundings > 0 (zero only for ideal reversible processes)."
        ],
        "formulas": [
          "Entropy Change Definition:  Delta S = Integral(dQ_rev / T)",
          "Ideal Gas Entropy Change:  Delta S = n*C_v*ln(T2/T1) + n*R*ln(V2/V1) = n*C_p*ln(T2/T1) - n*R*ln(P2/P1)",
          "Phase Change at Constant T:  Delta S = m * L / T",
          "Clausius Inequality:  Closed Integral(dQ / T) <= 0  |  Delta S_universe >= 0"
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "1 mole of an ideal gas expands freely into vacuum to double its volume. Find ΔS_gas, ΔS_surroundings, and ΔS_universe.",
            "hint": "Free expansion is isothermal (T2 = T1), so ΔS_gas = R ln(2V/V) = R ln 2. Since Q = 0, ΔS_surr = 0, hence ΔS_univ = +R ln 2 > 0 (irreversible)."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-ktg-notes",
    "slug": "jee-main-kinetic-theory-of-gases-notes",
    "chapterSlug": "kinetic-theory-of-gases",
    "number": "09",
    "subject": "Physics",
    "unitId": "matter-thermo",
    "title": "Kinetic Theory of Gases",
    "summary": "Postulates & pressure derivation, ideal gas equation, RMS/average/most-probable speeds, degrees of freedom & equipartition, and mean free path.",
    "topics": [
      "Kinetic Theory: Basic Postulates and Assumptions",
      "Ideal Gas Equation and Gas Laws",
      "Molecular Speeds: RMS, Average, and Most Probable",
      "Degrees of Freedom and Law of Equipartition of Energy",
      "Mean Free Path and Molecular Collisions"
    ],
    "tags": [
      "Kinetic Theory",
      "Ideal Gas",
      "Equipartition",
      "Mean Free Path",
      "Matter & Thermo"
    ],
    "notesTitle": "Kinetic Theory of Gases Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering all 5 KTG topics: microscopic postulates & pressure formula, ideal gas laws & Dalton’s law, Maxwell molecular speeds, degrees of freedom & equipartition, and mean free path.",
    "notesDate": "2026-12-01T17:00:00.000Z",
    "sections": [
      {
        "heading": "1. Kinetic Theory: Basic Postulates and Assumptions",
        "paragraphs": [
          "Kinetic theory links macroscopic gas pressure and temperature directly to microscopic Newtonian collisions of point-like molecules. Ideal gas molecules occupy negligible volume compared to the container, exert zero intermolecular forces except during brief elastic collisions, and move isotropically in all directions.",
          "Computing the rate of momentum transfer to container walls yields the cornerstone pressure relation P = (1/3) rho v_rms^2 = (2/3) E_trans, establishing that translational kinetic energy per unit volume equals (3/2)P."
        ],
        "formulas": [
          "Kinetic Pressure Formula:  P = (1/3) * (M*N / V) * v_rms^2 = (1/3) * rho * v_rms^2",
          "Pressure & Translational KE Density:  P = (2/3) * (K_trans / V)",
          "Avg. Translational KE per Molecule:  K_avg = (3/2) * k_B * T  (depends ONLY on T!)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Oxygen (M = 32) and Hydrogen (M = 2) gases are kept at the same temperature T. Find the ratio of their average translational kinetic energies per molecule.",
            "hint": "K_avg = (3/2) k_B T depends solely on absolute temperature T, independent of molar mass. Ratio = 1 : 1."
          }
        ]
      },
      {
        "heading": "2. Ideal Gas Equation and Gas Laws",
        "paragraphs": [
          "Combining Boyle’s law (PV = const), Charles’s law (V/T = const), Gay-Lussac’s law (P/T = const), and Avogadro’s law yields the ideal gas equation of state PV = nRT = N k_B T. Real gases approach ideal behavior at LOW pressure and HIGH temperature.",
          "For non-reacting gas mixtures, Dalton’s Law of Partial Pressures states P_total = P1 + P2 + ... and mixing two vessels adiabatically conserves total moles (n = n1 + n2) and total internal energy (U = U1 + U2)."
        ],
        "formulas": [
          "Ideal Gas Law:  P*V = n*R*T = N*k_B*T  |  Density Form:  P*M = rho*R*T",
          "Gas Constants:  R = 8.314 J/(mol·K),   k_B = R / N_A = 1.38 x 10^-23 J/K",
          "Connected Vessels Mixing (Same Monoatomic/Diatomic f):  T_mix = (n1*T1 + n2*T2) / (n1 + n2)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "An air bubble of volume V_0 rises from the bottom of a 30 m deep lake (atmospheric pressure = 10 m of water) to the surface at constant temperature. Find its final volume.",
            "hint": "P1 = 10 + 30 = 40 m water, P2 = 10 m water. By Boyle’s law P1 V1 = P2 V2 => V_final = 4 V_0."
          }
        ]
      },
      {
        "heading": "3. Molecular Speeds: RMS, Average, and Most Probable",
        "paragraphs": [
          "According to the Maxwell-Boltzmann speed distribution, gas molecules span a wide range of speeds whose peak shifts rightward and flattens as temperature increases or molar mass decreases.",
          "Three characteristic speeds summarize the distribution, always obeying the fixed order v_rms > v_avg > v_mp with ratios sqrt(3) : sqrt(8/pi) : sqrt(2) ≈ 1.732 : 1.596 : 1.414."
        ],
        "formulas": [
          "Root Mean Square Speed:  v_rms = sqrt(3*R*T / M) = sqrt(3*P / rho) = sqrt(3*k_B*T / m)",
          "Average (Mean) Speed:  v_avg = sqrt(8*R*T / (pi*M)) ≈ 0.921 * v_rms",
          "Most Probable Speed:  v_mp = sqrt(2*R*T / M) ≈ 0.816 * v_rms",
          "Speed of Sound vs RMS:  v_sound = sqrt(gamma*R*T / M) = sqrt(gamma / 3) * v_rms"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "At what temperature is the RMS speed of nitrogen (M = 28) molecules equal to the RMS speed of hydrogen (M = 2) molecules at 27°C?",
            "hint": "v_rms ∝ √(T/M) => T_N2 / 28 = 300 / 2 => T_N2 = 4200 K = 3927°C."
          }
        ]
      },
      {
        "heading": "4. Degrees of Freedom and Law of Equipartition of Energy",
        "paragraphs": [
          "Degrees of freedom f equal the number of independent quadratic coordinates specifying a molecule’s energy. By the Law of Equipartition of Energy, at thermal equilibrium each active degree of freedom contributes an average energy of (1/2) k_B T per molecule (or (1/2) RT per mole).",
          "Vibrational modes each possess BOTH kinetic and potential quadratic terms, contributing 2 degrees of freedom (k_B T) per vibrational mode—activated significantly only at elevated temperatures."
        ],
        "tables": [
          {
            "caption": "Degrees of Freedom, Heat Capacities & γ at Room Temperature",
            "headers": [
              "Gas Type",
              "f (Trans + Rot)",
              "C_v",
              "C_p",
              "γ = C_p / C_v"
            ],
            "rows": [
              [
                "Monoatomic (He, Ne, Ar)",
                "3 (3 + 0)",
                "3R / 2",
                "5R / 2",
                "5/3 ≈ 1.67"
              ],
              [
                "Diatomic / Linear Rigid (O₂, N₂)",
                "5 (3 + 2)",
                "5R / 2",
                "7R / 2",
                "7/5 = 1.40"
              ],
              [
                "Diatomic + 1 Vibration (high T)",
                "7 (3 + 2 + 2)",
                "7R / 2",
                "9R / 2",
                "9/7 ≈ 1.29"
              ],
              [
                "Polyatomic Non-Linear (CH₄, H₂O)",
                "6 (3 + 3)",
                "3R",
                "4R",
                "4/3 ≈ 1.33"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the total internal energy of a mixture of 2 moles of He (monoatomic) and 4 moles of O₂ (rigid diatomic) at temperature T.",
            "hint": "U = n1(3/2)RT + n2(5/2)RT = 3RT + 10RT = 13RT."
          }
        ]
      },
      {
        "heading": "5. Mean Free Path and Molecular Collisions",
        "paragraphs": [
          "Between successive elastic collisions, a gas molecule travels in a straight line over a random free path. The average distance between consecutive collisions is the Mean Free Path lambda, which decreases as molecular diameter d or number density n = N/V increases.",
          "Expressing n = P / (k_B T) shows that at constant temperature lambda is inversely proportional to pressure (lambda propto 1/P), while at constant pressure lambda scales linearly with absolute temperature (lambda propto T)."
        ],
        "formulas": [
          "Mean Free Path:  lambda = 1 / (sqrt(2) * pi * n * d^2) = k_B * T / (sqrt(2) * pi * d^2 * P)",
          "Collision Frequency:  f_coll = v_avg / lambda = sqrt(2) * pi * n * d^2 * v_avg",
          "Relaxation Time Between Collisions:  tau = lambda / v_avg"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If the pressure of an ideal gas is doubled while its absolute temperature is halved, by what factor does its mean free path change?",
            "hint": "λ ∝ T / P. Replacing T → T/2 and P → 2P gives λ_new = (1/2) / 2 × λ = λ / 4."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-oscillations-waves-notes",
    "slug": "jee-main-oscillations-and-waves-notes",
    "chapterSlug": "oscillations-and-waves",
    "number": "10",
    "subject": "Physics",
    "unitId": "waves-oscillations",
    "title": "Oscillations and Waves",
    "summary": "SHM kinematics & pendulums, SHM energy, travelling waves, superposition/standing waves/organ pipes/beats, and Doppler effect.",
    "topics": [
      "Simple Harmonic Motion (SHM)",
      "Energy in Simple Harmonic Motion",
      "Wave Motion",
      "Superposition of Waves",
      "Doppler Effect"
    ],
    "tags": [
      "SHM",
      "Waves",
      "Standing Waves",
      "Beats",
      "Doppler Effect",
      "Oscillations"
    ],
    "notesTitle": "Oscillations and Waves Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering all 5 topics of Oscillations and Waves: SHM dynamics & pendulums, energy partitioning, travelling wave equations & sound speed, interference/standing waves/organ pipes/beats, and Doppler effect.",
    "notesDate": "2026-12-01T18:00:00.000Z",
    "sections": [
      {
        "heading": "1. Simple Harmonic Motion (SHM)",
        "paragraphs": [
          "Simple Harmonic Motion occurs whenever a restoring force (or torque) is strictly proportional to displacement from stable equilibrium and directed opposite to it: d^2x / dt^2 = -omega^2 * x. Visualizing SHM as the shadow of Uniform Circular Motion on a diameter makes phase-angle time intervals instantaneous.",
          "For spring systems, the time period T = 2*pi*sqrt(m/k) is completely independent of gravity (even on an incline or inside an accelerating lift)—gravity merely shifts the equilibrium position!"
        ],
        "formulas": [
          "SHM Equation:  x(t) = A*sin(omega*t + phi),   v = omega*sqrt(A^2 - x^2),   a = -omega^2 * x",
          "Spring-Mass System:  T = 2*pi*sqrt(m / k)  |  Two-Body Reduced Mass:  T = 2*pi*sqrt(mu / k),  mu = m1*m2/(m1 + m2)",
          "Simple Pendulum:  T = 2*pi*sqrt(L / g_eff)  |  Long Pendulum (L ~ R):  T = 2*pi*sqrt(1 / (g*(1/L + 1/R)))",
          "Physical Pendulum:  T = 2*pi*sqrt(I / (m*g*d))  |  Torsional:  T = 2*pi*sqrt(I / C)"
        ],
        "callouts": [
          {
            "kind": "tip",
            "title": "Phasor Circle Time-Interval Shortcuts",
            "body": "From mean position (x = 0) to x = A/2 takes T/12 (30°); from x = A/2 to extreme (x = A) takes T/6 (60°)—twice as long because the particle slows down near the extreme!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A spring of stiffness k is cut into three equal pieces and connected in parallel to support mass m. Find the new time period in terms of the original period T.",
            "hint": "Cutting into 3 equal parts gives each piece stiffness 3k. Three in parallel give k_eq = 9k => T_new = T / √9 = T/3."
          }
        ]
      },
      {
        "heading": "2. Energy in Simple Harmonic Motion",
        "paragraphs": [
          "In undamped SHM, kinetic energy K = (1/2) m omega^2 (A^2 - x^2) and potential energy U = (1/2) m omega^2 x^2 continuously trade into each other while total energy E = (1/2) k A^2 stays constant.",
          "Both K(t) and U(t) oscillate at TWICE the SHM frequency (2f, period T/2) because each reaches its maximum twice per complete oscillation. Over one full period, time-averaged kinetic energy equals time-averaged potential energy: <K> = <U> = E / 2."
        ],
        "formulas": [
          "Potential & Kinetic Energy:  U = (1/2)*k*x^2,   K = (1/2)*k*(A^2 - x^2),   E = (1/2)*k*A^2",
          "Equal Energy Position (K = U):  x = +/- A / sqrt(2)",
          "Time Averages Over Full Cycle:  <K>_t = <U>_t = E / 2  |  Space Averages:  <U>_x = E / 3,  <K>_x = 2E / 3"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "At what displacement x in terms of amplitude A is the kinetic energy of a harmonic oscillator equal to three times its potential energy?",
            "hint": "K = 3U => E - U = 3U => U = E/4 => ½ k x² = ¼ (½ k A²) => x = ± A/2."
          }
        ]
      },
      {
        "heading": "3. Wave Motion",
        "paragraphs": [
          "A progressive mechanical wave transports energy and momentum without net transport of matter. Any twice-differentiable function f(kx - omega*t) represents a wave travelling along +x at speed v = omega / k = f * lambda, whereas f(kx + omega*t) travels along -x.",
          "Carefully distinguish wave propagation velocity v = omega/k from local particle velocity v_p = dy/dt = -v * (dy/dx). For sound in gases, Laplace replaced Newton’s isothermal assumption with adiabatic compression, giving v_sound = sqrt(gamma * R * T / M)."
        ],
        "formulas": [
          "Harmonic Travelling Wave:  y(x, t) = A * sin(omega*t - k*x + phi),   k = 2*pi / lambda,   v = omega / k",
          "Particle Velocity Relation:  v_p = dy / dt = -v_wave * (dy / dx)",
          "String Transverse Speed:  v = sqrt(T / mu)  |  Sound in Gas (Laplace):  v = sqrt(gamma*P / rho) = sqrt(gamma*R*T / M)",
          "Wave Intensity & Sound Level:  I = 2*pi^2*f^2*A^2*rho*v,   beta(dB) = 10 * log10(I / I_0)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A stretched string has mass 20 g, length 2 m, and tension 40 N. Calculate the speed of transverse waves along it.",
            "hint": "Linear mass density μ = 0.02 / 2 = 0.01 kg/m. Speed v = √(T / μ) = √(40 / 0.01) = √4000 ≈ 63.25 m/s."
          }
        ]
      },
      {
        "heading": "4. Superposition of Waves",
        "paragraphs": [
          "By the Principle of Superposition, overlapping waves add algebraically: y = y1 + y2. Two coherent waves of identical frequency produce spatial interference with I_res = I1 + I2 + 2*sqrt(I1*I2)*cos(Delta phi); two identical waves travelling in opposite directions form Standing Waves with fixed Nodes (zero amplitude, spacing lambda/2) and Antinodes.",
          "Two waves of slightly different frequencies f1 and f2 produce periodic loudness pulsations called Beats at beat frequency f_beat = |f1 - f2| (audible up to ~10 Hz)."
        ],
        "formulas": [
          "Standing Wave:  y(x, t) = 2*A*sin(k*x)*cos(omega*t)  |  Node-to-Node = lambda / 2",
          "String (Both Ends Fixed) & Open Organ Pipe:  f_n = n * v / (2*L)   (n = 1, 2, 3... ALL harmonics)",
          "Closed Organ Pipe (1 End Closed):  f_n = (2n - 1) * v / (4*L)   (ODD harmonics ONLY: 1 : 3 : 5)",
          "End Correction:  e ≈ 0.6 * r  (Closed pipe L_eff = L + e; Open pipe L_eff = L + 2e)",
          "Beat Frequency:  f_beat = |f1 - f2|  (waxing prong LOWERS f; filing prong RAISES f)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A tuning fork A produces 4 beats/s with fork B (frequency 256 Hz). Loading prong A slightly with wax increases the beat frequency to 6 beats/s. Find the original frequency of A.",
            "hint": "Initial f_A = 256 ± 4 (260 or 252 Hz). Wax lowers f_A; since beat frequency increased from 4 to 6, f_A must have moved farther below 256, so original f_A = 252 Hz."
          }
        ]
      },
      {
        "heading": "5. Doppler Effect",
        "paragraphs": [
          "Relative motion between a sound source and an observer shifts the observed frequency f_app. Motion of the observer changes the rate at which wavefronts are intercepted, whereas motion of the source physically compresses or stretches the wavelength in the medium.",
          "A foolproof sign rule avoids every JEE trap: write f_app = f_0 * (v +/- v_o) / (v -/+ v_s) and ask separately whether the observer’s motion tends to INCREASE (use + in numerator) or DECREASE (-) heard pitch, and whether the source’s motion tends to INCREASE (use - in denominator) or DECREASE (+) pitch!"
        ],
        "formulas": [
          "Master Doppler Formula:  f_app = f_0 * [(v +/- v_o) / (v -/+ v_s)]   (use radial components along line joining S & O)",
          "With Wind Speed v_w Along S -> O:  replace v by (v + v_w)",
          "Wall Reflection (Moving Source):  f_echo = f_0 * (v + v_s) / (v - v_s)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Source Motion and Observer Motion Are NOT Symmetric in Sound",
            "body": "Because sound propagates through air, a source approaching at u gives f_0 · v/(v - u), which is slightly HIGHER than an observer approaching at the same speed u giving f_0 · (v + u)/v!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A train blows a 600 Hz whistle while approaching a stationary cliff at 30 m/s (speed of sound v = 330 m/s). Find the frequency of the reflected sound heard by the train driver.",
            "hint": "Cliff receives f1 = 600 × 330/(330 - 30) = 660 Hz and re-emits it. Approaching driver hears f2 = 660 × (330 + 30)/330 = 720 Hz."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-electrostatics-notes",
    "slug": "jee-main-electrostatics-notes",
    "chapterSlug": "electrostatics",
    "number": "11",
    "subject": "Physics",
    "unitId": "electromagnetism",
    "title": "Electrostatics",
    "summary": "Coulomb’s law, electric field & continuous distributions, dipoles, Gauss’s law, electric potential, and capacitors with dielectrics.",
    "topics": [
      "Electric Charges and Coulomb's Law",
      "Electric Field",
      "Electric Dipole",
      "Gauss's Law",
      "Electric Potential and Potential Energy",
      "Capacitors and Capacitance"
    ],
    "tags": [
      "Electrostatics",
      "Gauss Law",
      "Electric Dipole",
      "Capacitors",
      "Electromagnetism"
    ],
    "notesTitle": "Electrostatics & Capacitance Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering all 6 topics of Electrostatics: Coulomb’s law, electric fields, electric dipoles, Gauss’s law & conductors, electric potential & energy, and capacitors with dielectrics.",
    "notesDate": "2026-12-02T09:00:00.000Z",
    "sections": [
      {
        "heading": "1. Electric Charges and Coulomb's Law",
        "paragraphs": [
          "Electric charge is quantized (q = +/- n e, e = 1.6 × 10^-19 C), strictly conserved in any isolated system, and relativistically invariant (independent of speed). Like charges repel and unlike charges attract along the line joining them.",
          "Coulomb’s Law gives the pairwise electrostatic force between stationary point charges in vacuum or a homogeneous dielectric medium of relative permittivity K = eps / eps0 (which reduces the net force on each charge by factor K)."
        ],
        "formulas": [
          "Coulomb's Law:  F = k * |q1*q2| / r^2,   k = 1/(4*pi*eps0) = 9 x 10^9 N m^2 / C^2",
          "Dielectric Medium Force:  F_med = F_vacuum / K   (eps0 = 8.854 x 10^-12 C^2 / (N m^2))",
          "Third Charge Equilibrium (same sign q1, q2 separated by d):  x = d / (1 + sqrt(q2/q1))  from q1"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Two fixed point charges +4q and +q are separated by distance d. Where should a third charge Q be placed for equilibrium, and what value of Q makes the entire system stay in equilibrium?",
            "hint": "Null point lies between them at x = d / (1 + √(4q/q)) = d/3 from +q (2d/3 from +4q). Balancing forces on +q gives Q = -4q/9."
          }
        ]
      },
      {
        "heading": "2. Electric Field",
        "paragraphs": [
          "Electric field E = F / q_0 represents the electrostatic force per unit positive test charge. Field lines originate on positive charges, terminate on negative charges, never cross one another, and never form closed loops in electrostatics.",
          "For continuous charge distributions, apply symmetry first to eliminate cancelling components before integrating dq along rings, arcs, rods, or discs."
        ],
        "formulas": [
          "Point Charge:  E = k*q / r^2  |  Charged Ring (axis at x):  E = k*Q*x / (R^2 + x^2)^(3/2)  (max at x = +/- R/sqrt(2))",
          "Uniform Circular Arc (angle alpha, linear density lambda):  E = (2*k*lambda / R) * sin(alpha / 2)",
          "Infinite Wire:  E = lambda / (2*pi*eps0*r)  |  Infinite Sheet:  E = sigma / (2*eps0)",
          "Uniform Disc (axis at x):  E = (sigma / (2*eps0)) * (1 - x / sqrt(x^2 + R^2))"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A uniformly charged ring of radius R carries total charge Q. At what axial distance x is the electric field magnitude maximum?",
            "hint": "Differentiating E(x) = kQx / (R² + x²)^(3/2) and setting dE/dx = 0 gives x = ± R / √2."
          }
        ]
      },
      {
        "heading": "3. Electric Dipole",
        "paragraphs": [
          "An electric dipole consists of equal and opposite charges +q and -q separated by small distance 2a, with dipole moment vector p = q * (2a) directed from -q to +q. Far-field dipole electric fields fall off as 1 / r^3 rather than 1 / r^2.",
          "In a UNIFORM electric field E, net translational force on a dipole is always zero, but it experiences a restoring torque tau = p x E. In a NON-UNIFORM field, a dipole experiences BOTH torque and net force F = (p . grad) E."
        ],
        "formulas": [
          "Axial Field:  E_axial = 2*k*p / r^3  |  Equatorial Field:  E_eq = -k*p / r^3",
          "General Point (r, theta):  E = (k*p / r^3) * sqrt(1 + 3*cos^2(theta)),   V = k*p*cos(theta) / r^2",
          "Torque & Potential Energy:  tau = p x E = p*E*sin(theta),   U = -p . E = -p*E*cos(theta)",
          "Work to Rotate (theta1 -> theta2):  W_ext = p*E*(cos(theta1) - cos(theta2))"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "How much external work is required to rotate an electric dipole p from stable equilibrium (θ = 0°) to unstable equilibrium (θ = 180°) inside a uniform electric field E?",
            "hint": "W_ext = pE(cos 0° - cos 180°) = pE(1 - (-1)) = 2pE."
          }
        ]
      },
      {
        "heading": "4. Gauss's Law",
        "paragraphs": [
          "Gauss’s Law states that the total outward electric flux through ANY closed Gaussian surface equals Q_enclosed / eps0, independent of surface shape or external charges (note: E on the surface is still the total field due to ALL charges, inside and outside!).",
          "Inside a conductor in electrostatic equilibrium, E = 0 everywhere in the bulk, excess charge resides solely on the outer surface, the conductor is an equipotential volume, and electrostatic outward pressure on the surface is sigma^2 / (2*eps0)."
        ],
        "formulas": [
          "Gauss's Law:  Closed Integral(E . dA) = Q_enclosed / eps0",
          "Cube Symmetry Flux:  Center: q/eps0 (face: q/6eps0) | Corner: q/(8*eps0) | Edge center: q/(4*eps0)",
          "Conducting Sphere:  E_in = 0, E_out = kQ/r^2  |  Insulating Solid Sphere (r < R):  E_in = k*Q*r / R^3 = rho*r / (3*eps0)",
          "Conductor Surface Field & Pressure:  E = sigma / eps0,   P = sigma^2 / (2*eps0) = (1/2)*eps0*E^2"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Spherical Cavity Inside a Uniformly Charged Solid Sphere",
            "body": "Using negative-density superposition, the electric field inside an off-center spherical cavity of center offset a from the sphere center is strictly UNIFORM: E_cavity = (ρ · a) / (3 ε₀)."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A point charge q is placed at one corner of a cube of side a. Find the electric flux passing through each of the three faces NOT touching the charge.",
            "hint": "Total flux through the cube = q / (8ε₀). The three faces touching the corner have E parallel to the face (zero flux), so the remaining three symmetrical faces each receive q / (24ε₀)."
          }
        ]
      },
      {
        "heading": "5. Electric Potential and Potential Energy",
        "paragraphs": [
          "Electric potential V is the scalar electrostatic potential energy per unit charge: Delta V = -Integral(E . dr). Because E = -grad(V), the electric field always points perpendicular to equipotential surfaces from higher potential toward lower potential.",
          "For a uniformly charged solid non-conducting sphere, potential inside exceeds surface potential and reaches V_center = 1.5 * kQ / R. Self-energy of a conducting shell is kQ^2 / (2R), whereas a solid insulating sphere stores (3/5) kQ^2 / R."
        ],
        "formulas": [
          "Field-Potential Link:  E_x = -dV/dx,   V_B - V_A = -Integral[A to B](E . dr)",
          "Point Charge & System PE:  V = k*q / r,   U = Sum_(i<j) k*q_i*q_j / r_ij",
          "Solid Insulating Sphere (r < R):  V(r) = (k*Q / (2*R^3)) * (3*R^2 - r^2)  =>  V_center = 1.5 * k*Q / R",
          "Earthing / Concentric Shells:  Set V_earthed = 0 to solve induced charge immediately"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Two concentric conducting shells of radii R and 2R carry charges +Q (inner) and +2Q (outer). Find the potential at distance R/2 from the center.",
            "hint": "At r = R/2 (inside both shells), potentials add algebraically: V = kQ/R + k(2Q)/(2R) = 2kQ/R."
          }
        ]
      },
      {
        "heading": "6. Capacitors and Capacitance",
        "paragraphs": [
          "A capacitor stores electrostatic energy inside the electric field between two isolated conductors: C = Q / V depends purely on geometry and dielectric medium, NOT on Q or V. Inserting a dielectric slab of thickness t and constant K replaces effective air gap d by (d - t + t/K).",
          "Every JEE capacitor problem hinges on whether the battery stays CONNECTED (constant V) or is DISCONNECTED (constant Q) when plates are moved or a dielectric is inserted."
        ],
        "formulas": [
          "Parallel Plate:  C = K*eps0*A / d  |  Partial Slab (t, K):  C = eps0*A / (d - t + t/K)",
          "Spherical (a < b):  C = 4*pi*eps0*a*b / (b - a)  |  Cylindrical:  C = 2*pi*eps0*L / ln(b/a)",
          "Stored Energy & Plate Attraction:  U = (1/2)*C*V^2 = Q^2 / (2*C),   F_plate = Q^2 / (2*eps0*A)",
          "Charge Sharing Heat Loss:  Delta H = (1/2) * [C1*C2 / (C1 + C2)] * (V1 - V2)^2"
        ],
        "tables": [
          {
            "caption": "Inserting Dielectric K: Battery Connected vs Disconnected",
            "headers": [
              "Quantity",
              "Battery Connected (V const)",
              "Battery Disconnected (Q const)"
            ],
            "rows": [
              [
                "Capacitance C",
                "Increases to K · C",
                "Increases to K · C"
              ],
              [
                "Charge Q",
                "Increases to K · Q",
                "Remains constant Q"
              ],
              [
                "Potential Diff. V",
                "Remains constant V",
                "Decreases to V / K"
              ],
              [
                "Electric Field E",
                "Remains constant E",
                "Decreases to E / K"
              ],
              [
                "Stored Energy U",
                "Increases to K · U",
                "Decreases to U / K"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A 4 μF capacitor charged to 100 V is disconnected and connected in parallel to an uncharged 6 μF capacitor. Find the common voltage and heat dissipated.",
            "hint": "V_common = (4×100 + 0)/(4 + 6) = 40 V. Heat loss ΔH = ½ · (4×6)/(4+6) × 10⁻⁶ × (100 - 0)² = 12 mJ."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-current-electricity-notes",
    "slug": "jee-main-current-electricity-notes",
    "chapterSlug": "current-electricity",
    "number": "12",
    "subject": "Physics",
    "unitId": "electromagnetism",
    "title": "Current Electricity",
    "summary": "Drift velocity, Ohm’s law, temperature dependence of resistivity, electrical power, Kirchhoff’s laws, and Wheatstone/Meter bridges.",
    "topics": [
      "Drift Velocity and Current Density",
      "Ohm's Law and V-I Characteristics",
      "Resistance, Resistivity, and Temperature Dependence",
      "Electrical Power and Heating Effects",
      "Kirchhoff's Current and Voltage Laws",
      "Wheatstone Bridge and Meter Bridge"
    ],
    "tags": [
      "Current Electricity",
      "Kirchhoff Laws",
      "Wheatstone Bridge",
      "Ohm Law",
      "Electromagnetism"
    ],
    "notesTitle": "Current Electricity Complete Notes",
    "notesDescription": "Complete JEE Physics notes covering all 6 topics of Current Electricity: drift velocity & relaxation time, microscopic Ohm’s law, resistance stretching & thermal coefficients, Joule heating & maximum power transfer, Kirchhoff’s KCL/KVL & cell groupings, and Wheatstone/Meter bridge & RC transients.",
    "notesDate": "2026-12-02T10:00:00.000Z",
    "sections": [
      {
        "heading": "1. Drift Velocity and Current Density",
        "paragraphs": [
          "In the absence of an electric field, free electrons in a metallic conductor move randomly at high thermal speeds (~10^5 m/s) with zero net displacement. When an electric field E is applied, electrons acquire a tiny steady average drift velocity v_d (~10^-4 m/s) opposite to E between thermal collisions separated by average relaxation time tau.",
          "Electric current I = dq/dt is a scalar quantity even though it carries a direction along a wire, whereas current density J = I / A is a true vector pointing in the direction of positive charge flow."
        ],
        "definitions": [
          {
            "term": "Relaxation Time (tau)",
            "meaning": "Average time interval between two successive collisions of a free electron with fixed lattice ions. Rising temperature increases lattice vibrations and reduces tau."
          },
          {
            "term": "Electron Mobility (mu)",
            "meaning": "Magnitude of drift velocity acquired per unit applied electric field (mu = v_d / E, SI unit: m^2 V^-1 s^-1)."
          }
        ],
        "formulas": [
          "Drift Velocity:  v_d = (e * E * tau) / m  |  Mobility:  mu = v_d / E = e*tau / m",
          "Current & Drift Relation:  I = n * e * A * v_d",
          "Current Density & Microscopic Law:  J = I / A = n * e * v_d = sigma * E",
          "Resistivity & Conductivity:  rho = m / (n * e^2 * tau)  |  sigma = 1 / rho"
        ],
        "callouts": [
          {
            "kind": "insight",
            "title": "Why Lights Switch On Instantly Even Though Drift Speed Is Slow",
            "body": "Individual electrons drift at fractions of a millimeter per second, but the electric field propagates along the wire near the speed of light (~10^8 m/s), setting electrons everywhere in the circuit into motion almost simultaneously."
          }
        ]
      },
      {
        "heading": "2. Ohm's Law and V-I Characteristics",
        "paragraphs": [
          "At constant physical conditions (especially constant temperature and mechanical strain), the electric current I flowing through a metallic conductor is directly proportional to the potential difference V across its ends: V = I * R.",
          "Think of voltage V as the electrical pressure pushing charges, current I as the rate of charge flow, and resistance R as the opposition offered by the lattice. Unlike universal conservation laws, Ohm's law is an empirical material relation that holds strictly for ohmic conductors."
        ],
        "formulas": [
          "Macroscopic Ohm's Law:  V = I * R  (constant temperature & geometry)",
          "Microscopic Ohm's Law:  J = sigma * E  or  E = rho * J",
          "Slope of I-V Graph (I on y-axis):  slope = I / V = 1 / R",
          "Slope of V-I Graph (V on y-axis):  slope = V / I = R"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Confusing V–I Slope with I–V Slope",
            "body": "Always inspect which quantity is plotted on the vertical axis before reading resistance from an angle theta. If V is on the y-axis, R = tan(theta); if I is on the y-axis, R = cot(theta) = 1 / tan(theta).",
            "points": [
              "At two temperatures T2 > T1 for a metal, R(T2) > R(T1).",
              "On an I–V graph (I vertical), the line closer to the V-axis corresponds to the HIGHER temperature T2."
            ]
          },
          {
            "kind": "tip",
            "title": "High-Yield JEE Check: When Ohm's Law Breaks Down",
            "body": "Assertion–Reason problems frequently test the three standard breakdown modes of Ohm’s law:",
            "points": [
              "Temperature rises due to Joule heating (tungsten filament bulb curves toward the V-axis).",
              "V–I relation depends on the sign of V (semiconductor p-n junction diode).",
              "V is not uniquely determined by I (GaAs shows a negative differential resistance region)."
            ]
          }
        ],
        "tables": [
          {
            "caption": "Ohmic vs Non-Ohmic Conductors at a Glance",
            "headers": [
              "Property",
              "Ohmic Conductors",
              "Non-Ohmic Devices"
            ],
            "rows": [
              [
                "V–I Graph Shape",
                "Straight line passing through origin",
                "Curved / non-linear or asymmetric"
              ],
              [
                "Resistance R = V/I",
                "Constant at fixed temperature",
                "Varies with applied V and I"
              ],
              [
                "Polarity Reversal",
                "Symmetric (same I magnitude)",
                "May be asymmetric (e.g. p-n diode)"
              ],
              [
                "Classic Examples",
                "Copper, silver, nichrome, manganin",
                "Filament bulb, p-n diode, LED, GaAs, electrolyte"
              ]
            ]
          },
          {
            "caption": "Quick Revision Box — Ohm's Law",
            "headers": [
              "Exam Situation",
              "Direct Formula / Approach"
            ],
            "rows": [
              [
                "Linear V–I graph (V on y-axis)",
                "R = tan(theta) = V / I (steeper line = higher R)"
              ],
              [
                "Linear I–V graph (I on y-axis)",
                "R = 1 / tan(theta) = cot(theta) (steeper line = lower R)"
              ],
              [
                "Non-ohmic curve at point (V, I)",
                "Static R = V / I; Dynamic r_d = dV / dI"
              ],
              [
                "Negative dynamic resistance region",
                "dV / dI < 0 (seen in GaAs tunnel diode)"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A copper wire carries a steady current of 2 A when connected across a 12 V battery at room temperature. Find its resistance and the current if voltage is doubled to 24 V.",
            "hint": "Using V = I * R: R = V / I = 12 / 2 = 6 Ω. Since copper is ohmic at constant temperature, doubling V doubles I to 24 / 6 = 4 A."
          },
          {
            "level": "JEE Main",
            "q": "The I–V graph (I on y-axis, V on x-axis) of a metallic wire is plotted at two temperatures T1 and T2, making angles 60° and 30° with the V-axis respectively. Find the ratio R2 / R1 and compare T1 and T2.",
            "hint": "For an I–V graph, slope = 1/R = tan(theta), so R = cot(theta). Thus R1 = cot(60°) = 1/√3 and R2 = cot(30°) = √3. Ratio R2 / R1 = 3. Because metallic resistance rises with temperature, T2 > T1."
          },
          {
            "level": "JEE Advanced",
            "q": "A non-ohmic element obeys I = 2V + 3V² (I in A, V in V). Compute both its static resistance and dynamic resistance at V = 2 V.",
            "hint": "At V = 2 V: I = 2(2) + 3(4) = 16 A, so static resistance R = V / I = 2 / 16 = 0.125 Ω. Differentiating gives dI/dV = 2 + 6V = 14 A/V, so dynamic resistance r_d = dV / dI = 1 / 14 ≈ 0.071 Ω."
          }
        ]
      },
      {
        "heading": "3. Resistance, Resistivity, and Temperature Dependence",
        "paragraphs": [
          "Electrical resistance depends on both material resistivity rho and conductor geometry (R = rho * L / A). When a wire is stretched without changing volume (A * L = V = constant), resistance scales quadratically with length (R propto L^2) and inversely with the fourth power of radius (R propto 1 / r^4).",
          "Temperature variation separates material classes sharply: in metals, carrier density n is nearly constant while relaxation time tau decreases, so resistivity rises (alpha > 0); in semiconductors, carrier density n increases exponentially with temperature, so resistivity falls (alpha < 0)."
        ],
        "formulas": [
          "Volume-Conserving Stretching:  R = rho * L / A = rho * L^2 / V = rho * V / A^2",
          "Stretched Wire Shortcuts:  L -> n*L => R_new = n^2 * R  |  r -> r/n => R_new = n^4 * R",
          "Temperature Dependence:  R_T = R_0 * (1 + alpha * dT)  |  rho_T = rho_0 * (1 + alpha * dT)",
          "Series & Parallel Combinations:  R_s = R1 + R2  |  1/R_p = 1/R1 + 1/R2"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Small vs Large Percentage Stretching",
            "body": "For small elongations (< 5%), the binomial approximation ΔR/R ≈ 2(ΔL/L) works cleanly. For large stretches (e.g. +20% or +100% length), NEVER double the percentage — use the exact ratio R2 / R1 = (L2 / L1)²!"
          }
        ]
      },
      {
        "heading": "4. Electrical Power and Heating Effects",
        "paragraphs": [
          "When current I passes through a resistor R across potential drop V, electrical energy converts into thermal energy at rate P = V * I = I^2 * R = V^2 / R (Joule heating).",
          "A commercial bulb rated (P_rated, V_rated) has fixed filament resistance R_bulb = V_rated^2 / P_rated. Comparing brightness depends strictly on how the bulbs are connected: in series (same I), higher R (lower wattage rating) glows brighter; in parallel (same V), lower R (higher wattage rating) glows brighter."
        ],
        "formulas": [
          "Joule Power & Heat:  P = V * I = I^2 * R = V^2 / R  |  H = Integral(I^2 * R dt)",
          "Bulb Resistance from Rating:  R_bulb = V_rated^2 / P_rated",
          "Maximum Power Transfer (at R = r):  P_max = E^2 / (4 * r)  (efficiency = 50%)"
        ],
        "tables": [
          {
            "caption": "Two Bulbs Rated P1 and P2 at the Same Voltage V",
            "headers": [
              "Connection",
              "Constant Quantity",
              "Total Power P_eq",
              "Brighter Bulb"
            ],
            "rows": [
              [
                "Series",
                "Current I",
                "1/P_eq = 1/P1 + 1/P2",
                "Lower rated wattage (higher R)"
              ],
              [
                "Parallel",
                "Voltage V",
                "P_eq = P1 + P2",
                "Higher rated wattage (lower R)"
              ]
            ]
          }
        ]
      },
      {
        "heading": "5. Kirchhoff's Current and Voltage Laws",
        "paragraphs": [
          "Kirchhoff's Current Law (KCL: Sum I = 0 at any node) follows from conservation of electric charge. Kirchhoff's Voltage Law (KVL: Sum dV = 0 around any closed loop) follows from the conservative nature of electrostatic fields (conservation of energy).",
          "For multi-branch circuits with multiple cells, nodal analysis combined with equivalent parallel cell reduction (E_eq / r_eq = Sum E_i / r_i) is far faster and less error-prone than writing large loop-current determinants."
        ],
        "formulas": [
          "Terminal Voltage of a Cell:  V = E - I * r (discharging)  |  V = E + I * r (charging)",
          "Parallel Cells Equivalent:  E_eq = (E1/r1 + E2/r2) / (1/r1 + 1/r2),  1/r_eq = 1/r1 + 1/r2",
          "RC Charging Transient:  q(t) = C * E * (1 - e^(-t / RC)),  I(t) = (E / R) * e^(-t / RC)",
          "RC Discharging Transient:  q(t) = q_0 * e^(-t / RC)"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "RC Circuit Instantaneous Shortcuts (t = 0 and t → ∞)",
            "body": "At t = 0+, an initially uncharged capacitor acts as a zero-resistance short circuit (V_C = 0). At steady state (t → ∞), a fully charged capacitor draws zero DC current and acts as an open circuit."
          }
        ]
      },
      {
        "heading": "6. Wheatstone Bridge and Meter Bridge",
        "paragraphs": [
          "A Wheatstone bridge reaches null deflection (zero galvanometer current) when opposite resistance products are equal: R1 * R4 = R2 * R3. The Meter Bridge realizes this principle on a 100 cm uniform resistance wire of constantan or manganin so that resistance is proportional to wire length.",
          "A sensitive moving-coil galvanometer (resistance G, full-scale current I_g) converts into an ammeter by adding a very small shunt resistance S in parallel, or into a voltmeter by adding a large multiplier resistance R_s in series."
        ],
        "formulas": [
          "Balanced Wheatstone Bridge:  R1 / R2 = R3 / R4",
          "Meter Bridge Unknown Resistance:  X = R * l / (100 - l)",
          "Ammeter Shunt (parallel):  S = I_g * G / (I - I_g)",
          "Voltmeter Multiplier (series):  R_s = (V / I_g) - G"
        ],
        "callouts": [
          {
            "kind": "tip",
            "title": "Maximum Sensitivity in a Meter Bridge",
            "body": "Percentage error in determining unknown resistance X is minimized when the null point lies at the center of the wire (l = 50 cm), where l(100 - l) is maximum."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "In a meter bridge experiment, a known resistance R = 12 Ω gives a null point at l = 40 cm from the left end. Find the unknown resistance X connected in the right gap.",
            "hint": "At balance, R / X = l / (100 - l) => 12 / X = 40 / 60 = 2 / 3 => X = 18 Ω."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-magnetism-notes",
    "slug": "jee-main-magnetic-effects-of-current-notes",
    "chapterSlug": "magnetic-effects-of-current",
    "number": "13",
    "subject": "Physics",
    "unitId": "electromagnetism",
    "title": "Magnetic Effects of Current and Magnetism",
    "summary": "Ampere’s law, Biot-Savart law, force on current conductors, Lorentz force & cyclotrons, moving coil galvanometer, dipoles, and magnetic materials.",
    "topics": [
      "Ampere's Circuital Law",
      "Biot-Savart Law",
      "Force on Current-Carrying Conductors",
      "Lorentz Force on Moving Charges",
      "Moving Coil Galvanometer",
      "Magnetic Dipole",
      "Magnetic Materials: Dia, Para, and Ferromagnetism"
    ],
    "tags": [
      "Magnetism",
      "Biot-Savart",
      "Ampere Law",
      "Lorentz Force",
      "Galvanometer",
      "Electromagnetism"
    ],
    "notesTitle": "Magnetic Effects of Current and Magnetism Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering all 7 Magnetism topics: Ampere’s circuital law, Biot-Savart law, forces between currents, Lorentz force & helical paths, moving coil galvanometer, magnetic dipoles, and dia/para/ferromagnetic materials.",
    "notesDate": "2026-12-02T11:00:00.000Z",
    "sections": [
      {
        "heading": "1. Ampere's Circuital Law",
        "paragraphs": [
          "Ampere’s Circuital Law states that the line integral of magnetic field B around any closed Amperian loop equals mu0 times the total steady current piercing the enclosed surface: Closed Integral(B . dl) = mu0 * I_enclosed.",
          "Just like Gauss’s law in electrostatics, Ampere’s law unlocks high-symmetry geometries instantly: long solid and hollow cylindrical wires, infinitely long solenoids, toroids, and infinite current sheets."
        ],
        "formulas": [
          "Ampere's Law:  Closed Integral(B . dl) = mu0 * I_enclosed   (mu0 = 4*pi x 10^-7 T·m/A)",
          "Solid Cylindrical Wire (radius R):  Inside (r < R): B = mu0*I*r / (2*pi*R^2)  |  Outside: B = mu0*I / (2*pi*r)",
          "Long Solenoid:  B_interior = mu0 * n * I,   B_end = (1/2) * mu0 * n * I",
          "Toroid (mean radius r, N turns):  B = mu0 * N * I / (2*pi*r)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A long straight solid wire of radius R carries uniformly distributed current I. At what distances from the axis (one inside, one outside) is the magnetic field equal to half its maximum surface value?",
            "hint": "B_max = μ₀I/(2πR) at r = R. Inside: r/R = 1/2 => r = R/2. Outside: R/r = 1/2 => r = 2R."
          }
        ]
      },
      {
        "heading": "2. Biot-Savart Law",
        "paragraphs": [
          "Biot-Savart Law gives the elementary magnetic field dB produced by a tiny current element I dl at displacement r: dB = (mu0 / 4pi) * (I dl x r) / r^3. Note that any point lying directly along the line of a straight wire segment experiences ZERO field from that segment.",
          "Mastering four exact formulas—finite wire, circular arc, circular loop on axis, and Helmholtz coils—solves nearly every JEE magnetostatics geometry."
        ],
        "formulas": [
          "Biot-Savart Law:  dB = (mu0 / (4*pi)) * (I * dl x r_hat) / r^2",
          "Finite Straight Wire (angles theta1, theta2):  B = (mu0*I / (4*pi*d)) * (sin(theta1) + sin(theta2))",
          "Circular Arc (subtending angle alpha at center):  B = (mu0*I / (4*pi*R)) * alpha",
          "Circular Loop on Axis (distance x):  B = (mu0*I*R^2) / [2*(R^2 + x^2)^(3/2)]"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A circular coil of radius R carries current I. At what axial distance x is the magnetic field equal to 1/8 of the field at its center?",
            "hint": "B(x)/B(0) = R³ / (R² + x²)^(3/2) = 1/8 => R² / (R² + x²) = 1/4 => x² = 3R² => x = √3 R."
          }
        ]
      },
      {
        "heading": "3. Force on Current-Carrying Conductors",
        "paragraphs": [
          "A wire segment carrying steady current I inside an external magnetic field B experiences force dF = I (dl x B). In a UNIFORM magnetic field, the net force on an arbitrarily curved wire between endpoints A and B equals the force on a straight wire directly connecting A to B: F = I (L_eff x B).",
          "Consequently, the net magnetic force on ANY closed current loop in a uniform magnetic field is always ZERO (though it may experience a torque!). Two long parallel wires attract if currents are parallel and repel if antiparallel."
        ],
        "formulas": [
          "Conductor Force (Uniform B):  F = I * (L_eff x B)",
          "Force per Unit Length Between Parallel Wires:  F / L = mu0 * I1 * I2 / (2*pi*d)",
          "Ampere Definition:  1 A gives F/L = 2 x 10^-7 N/m for d = 1 m in vacuum"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A semicircular wire of radius R carrying current I lies in a uniform magnetic field B directed perpendicular to its plane. Find the magnitude of the net magnetic force on the wire.",
            "hint": "Effective straight vector connecting the two ends has length 2R perpendicular to B, so F = I · (2R) · B = 2 I R B."
          }
        ]
      },
      {
        "heading": "4. Lorentz Force on Moving Charges",
        "paragraphs": [
          "A charge q moving with velocity v through electric field E and magnetic field B experiences the Lorentz force F = q(E + v x B). Because the magnetic force q(v x B) is ALWAYS perpendicular to velocity v, a static magnetic field performs ZERO work and NEVER changes a particle’s speed or kinetic energy!",
          "When v is perpendicular to uniform B, the particle traces a circle of radius R = mv/(qB) with cyclotron time period T = 2*pi*m/(qB) completely independent of speed. When v makes angle theta with B, the trajectory is a helix of pitch p = (v cos theta) * T."
        ],
        "formulas": [
          "Lorentz Force:  F = q * (E + v x B)",
          "Circular Orbit Radius & Period:  R = m*v / (q*B) = sqrt(2*m*K) / (q*B),   T = 2*pi*m / (q*B)",
          "Helical Pitch:  p = v*cos(theta) * (2*pi*m / (q*B))",
          "Velocity Selector (E perp B, zero deflection):  v = E / B"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A proton, a deuteron, and an α-particle accelerated through the SAME potential difference V enter a uniform transverse magnetic field B. Find the ratio of their circular radii.",
            "hint": "R = √(2mV / q) / B ∝ √(m/q). Ratios (m/q): p = 1/1, d = 2/1, α = 4/2 = 2/1. Hence R_p : R_d : R_α = 1 : √2 : √2."
          }
        ]
      },
      {
        "heading": "5. Moving Coil Galvanometer",
        "paragraphs": [
          "A moving coil galvanometer suspends a rectangular coil of N turns and area A inside a RADIAL magnetic field (created by concave pole pieces and a soft-iron core) so that the coil plane is always parallel to B and deflecting torque tau = N I A B stays strictly linear with current I.",
          "At equilibrium, deflecting torque balances the torsional spring restoring torque C * theta, giving linear deflection theta = (N A B / C) * I."
        ],
        "formulas": [
          "Equilibrium Deflection:  N * I * A * B = C * theta  =>  I = (C / (N*A*B)) * theta",
          "Current Sensitivity:  S_I = theta / I = N*A*B / C",
          "Voltage Sensitivity:  S_V = theta / V = N*A*B / (C*R) = S_I / R"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Doubling Coil Turns N Does NOT Double Voltage Sensitivity!",
            "body": "Doubling N doubles current sensitivity S_I = NAB/C, BUT it also doubles the wire length and coil resistance R, leaving voltage sensitivity S_V = NAB/(CR) unchanged!"
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A galvanometer of resistance 50 Ω shows full-scale deflection for 2 mA. What shunt resistance converts it into a 1 A ammeter?",
            "hint": "S = I_g G / (I - I_g) = (0.002 × 50) / (1 - 0.002) = 0.1 / 0.998 ≈ 0.10 Ω in parallel."
          }
        ]
      },
      {
        "heading": "6. Magnetic Dipole",
        "paragraphs": [
          "Every planar current loop acts as a magnetic dipole of moment M = N * I * A directed by the right-hand curl rule. For any circulating charged particle (charge q, mass m), the gyromagnetic ratio links magnetic moment directly to orbital angular momentum: M / L = q / (2m).",
          "Magnetic dipole field, torque (tau = M x B), and potential energy (U = -M . B) mirror electric dipoles exactly, with k = 1/(4pi eps0) replaced by mu0/(4pi)."
        ],
        "formulas": [
          "Current Loop Dipole Moment:  M = N * I * A  |  Rotating Charge:  M / L = q / (2*m)",
          "Torque & Potential Energy:  tau = M x B,   U = -M . B",
          "Bar Magnet Oscillation Period in Field B:  T = 2*pi*sqrt(I / (M*B))",
          "Earth Magnetism:  B_H = B*cos(delta),   B_V = B*sin(delta),   tan(delta) = B_V / B_H"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A uniform thin rod of charge Q and mass M rotates about one end with angular speed ω. Find its magnetic dipole moment using the gyromagnetic ratio.",
            "hint": "For any uniform q/m distribution, μ / L = Q / (2M). Since L = (ML²/3)ω, μ = (Q/2M)(ML²ω/3) = Q L² ω / 6."
          }
        ]
      },
      {
        "heading": "7. Magnetic Materials: Dia, Para, and Ferromagnetism",
        "paragraphs": [
          "Inside matter, total magnetic field B = mu0(H + I_m) = mu0(1 + chi)H = mu_r * mu0 * H, where H is magnetizing intensity, I_m is magnetization, and chi is magnetic susceptibility.",
          "Diamagnetic substances weakly expel magnetic fields (chi small negative, temperature-independent); paramagnetic substances weakly align with B following Curie’s Law (chi = C / T); ferromagnetic substances form domains with giant positive susceptibility and hysteresis loops below their Curie temperature T_C."
        ],
        "tables": [
          {
            "caption": "Diamagnetic vs Paramagnetic vs Ferromagnetic Materials",
            "headers": [
              "Property",
              "Diamagnetic",
              "Paramagnetic",
              "Ferromagnetic"
            ],
            "rows": [
              [
                "Susceptibility χ",
                "Small negative (-10⁻⁵)",
                "Small positive (+10⁻⁵ to 10⁻³)",
                "Very large positive (>> 1)"
              ],
              [
                "Relative Perm. μ_r",
                "0 ≤ μ_r < 1",
                "1 < μ_r < 1 + ε",
                "μ_r >> 1 (10² – 10⁵)"
              ],
              [
                "Temp. Dependence",
                "Independent of T",
                "Curie Law: χ ∝ 1/T",
                "Curie-Weiss: χ = C/(T - T_C) above T_C"
              ],
              [
                "In Non-Uniform B",
                "Moves strong → weak",
                "Moves weak → strong",
                "Pulled strongly toward strong B"
              ],
              [
                "Examples",
                "Bi, Cu, H₂O, Supercond.",
                "Al, Na, O₂, CuCl₂",
                "Fe, Co, Ni, Alnico"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Why is soft iron chosen for transformer cores while steel/Alnico is chosen for permanent magnets?",
            "hint": "Soft iron has high permeability, low coercivity, and a narrow hysteresis loop (minimal AC energy loss). Steel has high retentivity and high coercivity so it resists demagnetization."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-emi-ac-notes",
    "slug": "jee-main-electromagnetic-induction-and-ac-notes",
    "chapterSlug": "electromagnetic-induction-and-ac",
    "number": "14",
    "subject": "Physics",
    "unitId": "electromagnetism",
    "title": "Electromagnetic Induction and AC",
    "summary": "Faraday’s laws, Lenz’s law, motional EMF, self & mutual inductance, AC fundamentals, LCR resonance & power factor, and transformers.",
    "topics": [
      "Faraday's Laws of Electromagnetic Induction",
      "Lenz's Law - The Opposition Principle",
      "Motional EMF - EMF in Moving Conductors",
      "Self Inductance",
      "Mutual Inductance",
      "AC Circuits - Alternating Current Fundamentals",
      "LCR Circuits - Impedance and Resonance",
      "Transformers - Power Transmission"
    ],
    "tags": [
      "EMI",
      "Faraday Law",
      "AC Circuits",
      "LCR Resonance",
      "Transformers",
      "Electromagnetism"
    ],
    "notesTitle": "Electromagnetic Induction and AC Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering all 8 topics of EMI & AC: Faraday’s & Lenz’s laws, motional & rotational EMF, self & mutual inductance, RL transients, AC RMS values, series LCR resonance & power factor, and transformers.",
    "notesDate": "2026-12-02T12:00:00.000Z",
    "sections": [
      {
        "heading": "1. Faraday's Laws of Electromagnetic Induction",
        "paragraphs": [
          "Whenever the magnetic flux Phi_B = Integral(B . dA) linked with a closed circuit changes—whether by varying B, area A, or orientation theta—an EMF is induced equal to the negative rate of flux change: E = -N (dPhi_B / dt).",
          "A high-yield JEE shortcut: total induced charge Delta q flowing through a loop of resistance R equals |Delta Phi_B| / R—completely INDEPENDENT of how fast or slow the flux changed!"
        ],
        "formulas": [
          "Faraday's Law:  E = -N * (dPhi_B / dt)  |  Total Induced Charge:  Delta q = N * |Delta Phi_B| / R",
          "Induced Non-Conservative Electric Field:  Closed Integral(E_ind . dl) = -dPhi_B / dt",
          "Cylindrical Time-Varying B(t) (r < R):  E_ind = (r / 2) * |dB / dt|  |  (r > R):  E_ind = (R^2 / (2*r)) * |dB / dt|"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A 100-turn coil of area 0.02 m² and resistance 10 Ω lies perpendicular to a 0.5 T magnetic field. If the coil is flipped by 180°, how much total charge flows through it?",
            "hint": "ΔΦ = Φ_f - Φ_i = -BA - BA = -2BA. Total charge Δq = N|ΔΦ|/R = 100 × 2 × 0.5 × 0.02 / 10 = 0.2 C."
          }
        ]
      },
      {
        "heading": "2. Lenz's Law - The Opposition Principle",
        "paragraphs": [
          "Lenz’s Law specifies the polarity of induced EMF: induced current always flows in the direction that OPPOSES the change in magnetic flux that produced it. Lenz’s law is a direct consequence of Conservation of Energy—if induced current aided the flux change, perpetual motion would occur.",
          "When a bar magnet drops vertically through a closed conducting ring, the ring repels the approaching magnet and attracts the receding magnet, reducing its downward acceleration strictly below g; if the ring has a tiny cut, induced current is zero and a = g."
        ],
        "bulletPoints": [
          "Flux increasing into page => induced B comes OUT of page (anticlockwise current).",
          "Flux decreasing into page => induced B goes INTO page (clockwise current).",
          "Eddy currents induced in bulk metal plates create magnetic damping (electromagnetic brakes) and induction heating."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A north pole of a bar magnet moves rapidly toward a circular copper loop lying in the plane of the page. What is the direction of induced current as viewed from the magnet?",
            "hint": "The loop develops a North face to repel the approaching magnet, requiring ANTICLOCKWISE current."
          }
        ]
      },
      {
        "heading": "3. Motional EMF - EMF in Moving Conductors",
        "paragraphs": [
          "When a conductor moves through a magnetic field B with velocity v, free electrons experience magnetic force q(v x B) until electrostatic separation balances it, inducing motional EMF E = Integral((v x B) . dl). For a straight rod moving perpendicularly to B, E = B * L * v.",
          "When a conducting rod of length L rotates at angular speed omega about one end in a perpendicular uniform field B, every element at radius r has speed omega*r, integrating to E = (1/2) B omega L^2 regardless of the number of spokes on a wheel!"
        ],
        "formulas": [
          "Straight Rod (v perp B perp L):  E = B * L * v  |  General Vector:  E = (v x B) . L_eff",
          "Rotating Rod / Faraday Disc:  E = (1/2) * B * omega * L^2 = (1/2) * B * omega * R^2",
          "Sliding Rod on Rails (Resistance R):  F_mag = B^2*L^2*v / R,   Terminal Velocity v_T = m*g*R / (B^2*L^2)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A 1 m metal rod rotates at 60 rad/s about one end in a uniform 0.2 T magnetic field perpendicular to the plane of rotation. Find the EMF developed between its center and outer tip.",
            "hint": "V(r) ∝ r² from pivot. Between r = L/2 and r = L: E = ½ B ω (L² - (L/2)²) = (3/8) B ω L² = (3/8)(0.2)(60)(1) = 4.5 V."
          }
        ]
      },
      {
        "heading": "4. Self Inductance",
        "paragraphs": [
          "A changing current inside a coil changes its own magnetic flux (Phi = L * I), inducing a back EMF E = -L (dI/dt) that resists rapid current changes—making inductance L the electromagnetic analogue of mechanical inertia (mass).",
          "In an RL circuit connected to battery E, current grows exponentially with time constant tau = L / R. At t = 0+ an unenergized inductor acts like an OPEN circuit (I = 0), while at steady state (t -> inf) an ideal inductor acts like a zero-resistance SHORT circuit."
        ],
        "formulas": [
          "Self-Induced EMF:  E = -L * (dI / dt)  |  Solenoid Self-Inductance:  L = mu0 * mu_r * n^2 * A * l",
          "Magnetic Energy & Energy Density:  U = (1/2) * L * I^2,   u_B = B^2 / (2*mu0)",
          "RL Current Growth:  I(t) = (E / R) * (1 - e^(-R*t / L))  |  Decay:  I(t) = I_0 * e^(-R*t / L)",
          "LC Oscillation Frequency:  omega = 1 / sqrt(L*C)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A 2 H inductor carries 4 A of current. If the current reverses direction uniformly to -4 A in 0.1 s, find the magnitude of the induced EMF and initial stored energy.",
            "hint": "ΔI = -8 A, so |E| = L|ΔI/Δt| = 2 × (8 / 0.1) = 160 V. Initial energy U = ½ L I² = ½ × 2 × 16 = 16 J."
          }
        ]
      },
      {
        "heading": "5. Mutual Inductance",
        "paragraphs": [
          "When current I1 in coil 1 links magnetic flux Phi_21 = M * I1 through neighboring coil 2, a changing current dI1/dt induces EMF E2 = -M (dI1/dt) in coil 2. By Neumann’s Reciprocity Theorem, M_12 = M_21 = M always—so compute whichever direction has the simpler uniform field!",
          "Coupling coefficient k = M / sqrt(L1 * L2) lies between 0 and 1. When two coupled coils are wired in series, equivalent inductance is L_eq = L1 + L2 +/- 2M depending on whether their fluxes aid or oppose."
        ],
        "formulas": [
          "Mutual Inductance:  Phi_2 = M * I1,   E2 = -M * (dI1 / dt),   M = k * sqrt(L1 * L2)",
          "Coaxial Solenoids (inner area A1):  M = mu0 * n1 * n2 * A1 * l",
          "Concentric Coplanar Loops (r << R):  M = mu0 * pi * r^2 / (2*R)",
          "Coupled Inductors in Series:  L_eq = L1 + L2 +/- 2*M"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A small circular loop of radius r = 2 cm lies concentrically inside a large coplanar loop of radius R = 2 m. Estimate their mutual inductance M.",
            "hint": "Since r << R, B at center of large loop is nearly uniform: B = μ₀I/(2R). Flux in small loop = B · πr² => M = μ₀πr²/(2R) ≈ (4π×10⁻⁷ × π × 4×10⁻⁴)/4 ≈ 3.95 × 10⁻¹⁰ H."
          }
        ]
      },
      {
        "heading": "6. AC Circuits - Alternating Current Fundamentals",
        "paragraphs": [
          "Alternating voltage V = V_0 sin(omega t) has zero full-cycle average, so its heating effectiveness is measured by its Root-Mean-Square (RMS) value V_rms = V_0 / sqrt(2) (which is what AC voltmeters and household ratings like 220 V always display!).",
          "Purely reactive elements shift phase cleanly: current is IN PHASE with voltage in a resistor, LAGS voltage by 90° in an inductor (X_L = omega L), and LEADS voltage by 90° in a capacitor (X_C = 1 / (omega C))."
        ],
        "formulas": [
          "Sinusoidal RMS & Half-Cycle Mean:  I_rms = I_0 / sqrt(2),   I_avg(half) = 2*I_0 / pi ≈ 0.637 * I_0",
          "DC + AC Composite Signal (I = I_dc + I_0 sin(wt)):  I_rms = sqrt(I_dc^2 + I_0^2 / 2)",
          "Inductive & Capacitive Reactance:  X_L = omega * L = 2*pi*f*L,   X_C = 1 / (omega * C)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find the RMS value of the current I(t) = 3 + 4 sin(ωt) A.",
            "hint": "I_rms = √(3² + 4²/2) = √(9 + 8) = √17 A."
          }
        ]
      },
      {
        "heading": "7. LCR Circuits - Impedance and Resonance",
        "paragraphs": [
          "In a series LCR circuit, phasor addition yields total impedance Z = sqrt(R^2 + (X_L - X_C)^2) and phase angle tan(phi) = (X_L - X_C) / R. Remember that reactive elements L and C consume ZERO average power over a cycle—all real power P_avg = V_rms * I_rms * cos(phi) dissipates strictly in R!",
          "At Series Resonance (X_L = X_C => omega_0 = 1/sqrt(LC)), impedance drops to its minimum Z = R, current peaks, power factor cos(phi) = 1, and individual voltages V_L = V_C = Q * V_source can vastly exceed the source voltage."
        ],
        "formulas": [
          "Impedance & Phase:  Z = sqrt(R^2 + (X_L - X_C)^2),   V_rms = sqrt(V_R^2 + (V_L - V_C)^2),   cos(phi) = R / Z",
          "Average Power & Wattless Current:  P_avg = V_rms * I_rms * cos(phi),   I_wattless = I_rms * sin(phi)",
          "Resonant Frequency:  f_0 = 1 / (2*pi*sqrt(L*C))",
          "Quality Factor & Bandwidth:  Q = (1/R) * sqrt(L/C) = omega_0 / Delta omega,   Delta omega = R / L"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "In a series LCR circuit connected to a 200 V AC source, V_R = 120 V, V_L = 200 V, and V_C = 40 V. Verify the source voltage and compute the power factor.",
            "hint": "V = √(V_R² + (V_L - V_C)²) = √(120² + 160²) = 200 V. Power factor cosφ = V_R / V = 120 / 200 = 0.6."
          }
        ]
      },
      {
        "heading": "8. Transformers - Power Transmission",
        "paragraphs": [
          "A transformer steps AC voltage up or down via mutual induction across a laminated soft-iron core (never works on steady DC!). Stepping voltage up by factor k reduces transmission line current by factor k and cuts I^2 R line power loss by factor k^2.",
          "Core energy losses are systematically engineered down: thin insulated laminations minimize eddy currents, soft iron minimizes hysteresis loss, thick copper windings cut Joule loss, and closed-loop cores suppress flux leakage."
        ],
        "formulas": [
          "Turns & Voltage Ratio:  V_s / V_p = N_s / N_p = k",
          "Ideal Transformer (100% eff.):  V_s * I_s = V_p * I_p  =>  I_s / I_p = N_p / N_s",
          "Real Transformer Efficiency:  eta = (V_s * I_s) / (V_p * I_p)",
          "Transmission Line Power Loss:  P_loss = I^2 * R_line = (P_transmitted / V)^2 * R_line"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A step-down transformer (N_p : N_s = 10 : 1) operates at 90% efficiency from a 220 V AC line delivering 4.5 A to a secondary load. Find the primary current.",
            "hint": "V_s = 220 / 10 = 22 V, P_out = 22 × 4.5 = 99 W. P_in = 99 / 0.9 = 110 W => I_p = 110 / 220 = 0.5 A."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-em-waves-notes",
    "slug": "jee-main-electromagnetic-waves-notes",
    "chapterSlug": "electromagnetic-waves",
    "number": "15",
    "subject": "Physics",
    "unitId": "electromagnetism",
    "title": "Electromagnetic Waves",
    "summary": "Maxwell’s displacement current, transverse EM wave properties & radiation pressure, and the full EM spectrum.",
    "topics": [
      "Maxwell's Displacement Current",
      "Properties of Electromagnetic Waves",
      "Electromagnetic Spectrum and Wave Properties"
    ],
    "tags": [
      "EM Waves",
      "Maxwell Equations",
      "Displacement Current",
      "EM Spectrum",
      "Electromagnetism"
    ],
    "notesTitle": "Electromagnetic Waves Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering Maxwell’s displacement current & Ampere-Maxwell law, transverse EM wave relations, Poynting intensity & radiation pressure, and the complete electromagnetic spectrum.",
    "notesDate": "2026-12-02T13:00:00.000Z",
    "sections": [
      {
        "heading": "1. Maxwell's Displacement Current",
        "paragraphs": [
          "To fix an inconsistency in Ampere’s law between the plates of a charging capacitor—where zero conduction current flows yet magnetic field still exists—Maxwell introduced Displacement Current I_d = eps0 * (dPhi_E / dt) generated by a time-varying electric field.",
          "Inside a charging parallel-plate capacitor, I_d between the plates is ALWAYS instantaneously equal to conduction current I_c in the connecting wires, ensuring total current (I_c + I_d) is continuous everywhere."
        ],
        "formulas": [
          "Displacement Current:  I_d = eps0 * (dPhi_E / dt) = C * (dV / dt)",
          "Ampere-Maxwell Law:  Closed Integral(B . dl) = mu0 * (I_c + eps0 * dPhi_E / dt)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A parallel-plate capacitor of capacitance 2 μF is charged at a steady rate such that dV/dt = 5 × 10⁵ V/s. Find the displacement current between the plates.",
            "hint": "I_d = ε₀ dΦ_E/dt = C (dV/dt) = 2 × 10⁻⁶ × 5 × 10⁵ = 1 A."
          }
        ]
      },
      {
        "heading": "2. Properties of Electromagnetic Waves",
        "paragraphs": [
          "Electromagnetic waves are generated by ACCELERATED electric charges. They are strictly transverse waves with E, B, and propagation direction k forming a right-handed orthogonal triad (direction of E x B gives wave propagation direction) oscillating IN PHASE.",
          "Electric and magnetic fields share total EM energy equally (u_E = u_B), and EM waves carry linear momentum p = U / c—exerting radiation pressure I/c on absorbing surfaces and 2I/c on perfectly reflecting surfaces."
        ],
        "formulas": [
          "Speed in Vacuum & Medium:  c = 1/sqrt(mu0*eps0) = E_0 / B_0,   v = c / sqrt(mu_r * eps_r) = c / n",
          "Energy Density (Equal Split):  u_avg = (1/2)*eps0*E_0^2 = B_0^2 / (2*mu0) = eps0*E_rms^2",
          "Intensity (Poynting Vector):  I = u_avg * c = (1/2)*eps0*c*E_0^2 = E_0*B_0 / (2*mu0)",
          "Radiation Pressure:  P_abs = I / c (absorbing),   P_ref = 2*I / c (perfect mirror)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A plane EM wave in vacuum has E = 60 sin(ωt - kx) j V/m. Write the exact expression for the magnetic field vector B.",
            "hint": "Wave travels along +x (i) and E is along +j. Since E × B must point along +i, B points along +k with B_0 = E_0/c = 60 / (3×10⁸) = 2×10⁻⁷ T: B = 2×10⁻⁷ sin(ωt - kx) k T."
          }
        ]
      },
      {
        "heading": "3. Electromagnetic Spectrum and Wave Properties",
        "paragraphs": [
          "All electromagnetic waves travel at c = 3 × 10^8 m/s in vacuum and differ solely in frequency f and wavelength lambda = c / f. Memorize the exact ordering by increasing frequency (decreasing wavelength) alongside characteristic production sources and practical applications.",
          "Order of increasing frequency (decreasing wavelength): Radio Waves < Microwaves < Infrared < Visible (400–700 nm) < Ultraviolet < X-Rays < Gamma Rays."
        ],
        "tables": [
          {
            "caption": "Electromagnetic Spectrum Quick Revision Reference",
            "headers": [
              "Band",
              "Wavelength Range",
              "Primary Source",
              "Key Applications"
            ],
            "rows": [
              [
                "Radio Waves",
                "> 0.1 m",
                "LC oscillating circuits",
                "AM/FM broadcast, TV, mobile comms"
              ],
              [
                "Microwaves",
                "0.1 m – 1 mm",
                "Klystron / Magnetron",
                "Radar, satellite links, microwave ovens"
              ],
              [
                "Infrared (IR)",
                "1 mm – 700 nm",
                "Hot bodies / molecular vib.",
                "Night vision, TV remotes, greenhouse"
              ],
              [
                "Visible Light",
                "700 nm – 400 nm",
                "Valence electron transitions",
                "Human vision, optical fibers"
              ],
              [
                "Ultraviolet (UV)",
                "400 nm – 1 nm",
                "Inner-shell / arcs / Sun",
                "LASIK, water sterilizer, ozone absorbed"
              ],
              [
                "X-Rays",
                "1 nm – 10⁻³ nm",
                "Fast electrons on metal target",
                "Medical imaging, crystal diffraction"
              ],
              [
                "Gamma Rays",
                "< 10⁻³ nm",
                "Radioactive nuclear decay",
                "Cancer radiotherapy, nuclear physics"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Which electromagnetic band is absorbed by the Earth’s ozone layer, and which band is responsible for the greenhouse trapping of terrestrial heat?",
            "hint": "Ozone absorbs Ultraviolet (UV) rays; greenhouse gases (CO₂, H₂O vapor) trap outgoing Infrared (IR) radiation."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-optics-notes",
    "slug": "jee-main-optics-notes",
    "chapterSlug": "optics",
    "number": "16",
    "subject": "Physics",
    "unitId": "optics-modern",
    "title": "Optics",
    "summary": "Reflection & mirrors, refraction & TIR, prisms, thin lenses & combinations, optical instruments, Huygens principle, YDSE interference, diffraction, and polarization.",
    "topics": [
      "Reflection and Refraction",
      "Reflection of Light - Laws and Mirror Systems",
      "Refraction of Light - Snell's Law and Total Internal Reflection",
      "Prism - Dispersion and Deviation",
      "Thin Lenses",
      "Thin Lens Formula - Power, Magnification & Combinations",
      "Optical Instruments - Microscope, Telescope & Human Eye",
      "Wave Optics - Huygens Principle & Wavefronts",
      "Interference - Young's Double Slit & Thin Films",
      "Diffraction",
      "Polarization - Malus Law & Brewster's Angle"
    ],
    "tags": [
      "Ray Optics",
      "Wave Optics",
      "YDSE",
      "Lenses",
      "Prisms",
      "Diffraction",
      "Polarization"
    ],
    "notesTitle": "Optics Complete Notes: Ray Optics, Wave Optics & Optical Instruments",
    "notesDescription": "Complete JEE Physics chapter notes covering all 11 Optics topics: reflection & mirrors, Snell’s law & TIR, prisms, lensmaker & thin lens combinations, microscopes & telescopes, Huygens wavefronts, YDSE & thin films, diffraction, and Malus/Brewster polarization.",
    "notesDate": "2026-12-02T14:00:00.000Z",
    "sections": [
      {
        "heading": "1. Reflection and Refraction",
        "paragraphs": [
          "Geometrical optics treats light as rays travelling in straight lines inside homogeneous media when obstacle dimensions vastly exceed wavelength lambda. Always adopt the New Cartesian Sign Convention: measure all distances from the pole/optical center, taking the direction of INCIDENT light as positive.",
          "When light crosses a boundary between media of refractive indices n1 and n2, its FREQUENCY f remains strictly invariant, while its speed v = c / n and wavelength lambda = lambda_0 / n scale inversely with n."
        ],
        "formulas": [
          "Refractive Index:  n = c / v = lambda_0 / lambda  (frequency f unchanged)",
          "Optical Path Length:  L_opt = n * L_geom",
          "Fermat Principle:  Light follows the path of extremal (usually stationary/minimum) optical time"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A monochromatic beam of wavelength 600 nm in air enters glass (n = 1.5). Find its wavelength and speed inside glass.",
            "hint": "λ_glass = 600 / 1.5 = 400 nm; v_glass = (3 × 10⁸) / 1.5 = 2 × 10⁸ m/s; frequency remains 5 × 10¹⁴ Hz."
          }
        ]
      },
      {
        "heading": "2. Reflection of Light - Laws and Mirror Systems",
        "paragraphs": [
          "At any reflecting surface, angle of incidence equals angle of reflection (i = r). Rotating a plane mirror by angle theta rotates the reflected ray by 2*theta, and two plane mirrors inclined at angle theta form N = (360°/theta) - 1 images when 360°/theta is even.",
          "For spherical mirrors (f = R / 2, independent of surrounding medium!), the mirror formula 1/v + 1/u = 1/f governs paraxial rays; longitudinal velocity of an image along the principal axis scales as -(v/u)^2 times object velocity relative to the mirror."
        ],
        "formulas": [
          "Mirror Formula:  1/v + 1/u = 1/f = 2/R  |  Transverse Magnification:  m = -v/u = f / (f - u)",
          "Axial Image Velocity (Mirror Rest):  v_I = -(v/u)^2 * v_O = -m^2 * v_O",
          "Vector Reflection Law:  r_hat = e_hat - 2*(e_hat . n_hat)*n_hat"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "An object moves toward a concave mirror of focal length 20 cm at 9 cm/s along the principal axis. Find the image speed when the object is 60 cm from the mirror.",
            "hint": "u = -60, f = -20 => 1/v = -1/20 + 1/60 = -2/60 => v = -30 cm. m = -(-30)/(-60) = -1/2. Image speed = -m² v_O = -(1/4)(9) = -2.25 cm/s (away from mirror)."
          }
        ]
      },
      {
        "heading": "3. Refraction of Light - Snell's Law and Total Internal Reflection",
        "paragraphs": [
          "Snell’s Law n1 sin(i) = n2 sin(r) governs ray bending across interfaces. For a plane-parallel glass slab of thickness t, an emerging ray is undeviated but laterally shifted, and normal viewing produces apparent depth d_app = d_real / n_rel and shift s = t(1 - 1/n).",
          "Total Internal Reflection (TIR) occurs ONLY when light travels from a DENSER medium to a RARER medium (n1 > n2) at incidence angle exceeding the critical angle sin(i_c) = n2 / n1—powering optical fibers, Porro prisms, and sparkling diamonds."
        ],
        "formulas": [
          "Snell's Law:  n1 * sin(i) = n2 * sin(r)  |  Slab Normal Shift:  Delta x = t * (1 - 1/n)",
          "Critical Angle (TIR):  sin(i_c) = n_rarer / n_denser  |  Fish Cone Radius at Depth h:  R = h / sqrt(n^2 - 1)",
          "Spherical Refracting Surface:  n2 / v - n1 / u = (n2 - n1) / R"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A point light source sits at the bottom of a 4 m deep water tank (n = 4/3). Find the radius of the circular patch on the water surface through which light escapes into air.",
            "hint": "R = h / √(n² - 1) = 4 / √(16/9 - 1) = 4 / (√7 / 3) = 12 / √7 ≈ 4.54 m."
          }
        ]
      },
      {
        "heading": "4. Prism - Dispersion and Deviation",
        "paragraphs": [
          "In a triangular prism of apex angle A, internal angles satisfy r1 + r2 = A and net deviation is delta = i + e - A. Minimum deviation delta_m occurs symmetrically when i = e and r1 = r2 = A/2 (ray parallel to prism base).",
          "Because glass refractive index varies slightly with wavelength (Cauchy’s relation: n_violet > n_red), white light splits into a spectrum. Two thin prisms of crown and flint glass can be paired for either dispersion without net deviation (direct-vision spectroscope) or deviation without dispersion (achromatic doublet)."
        ],
        "formulas": [
          "Prism Relations:  r1 + r2 = A,   delta = i + e - A  |  Grazing Emergence Max A:  A_max = 2 * i_c",
          "Minimum Deviation:  n = sin((A + delta_m) / 2) / sin(A / 2)",
          "Thin Prism (small A):  delta = (n - 1)*A,   Angular Dispersion theta = (n_v - n_r)*A,   omega = (n_v - n_r)/(n_y - 1)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "An equilateral glass prism (A = 60°) produces minimum deviation of 30°. Calculate its refractive index.",
            "hint": "n = sin((60° + 30°)/2) / sin(30°) = sin(45°) / sin(30°) = (1/√2) / (1/2) = √2 ≈ 1.414."
          }
        ]
      },
      {
        "heading": "5. Thin Lenses",
        "paragraphs": [
          "A thin lens bends light via two closely spaced spherical refractions governed by the Lensmaker’s Formula: 1/f = (n_lens / n_med - 1)(1/R1 - 1/R2). Notice that unlike a mirror, a lens’s focal length depends directly on the surrounding medium—a convex glass lens dipped in a denser liquid (n_med > n_lens) actually turns DIVERGING!",
          "Cutting a lens perpendicular to its principal axis splits its power in half (doubles f for each plano-convex half), whereas slicing a lens parallel to the principal axis leaves focal length unchanged and merely halves image brightness."
        ],
        "formulas": [
          "Lensmaker's Formula:  1/f = (n_lens / n_med - 1) * (1/R1 - 1/R2)",
          "Equiconvex Lens in Air (R1 = +R, R2 = -R):  f = R / [2*(n - 1)]",
          "Displacement Method (Screen Distance D > 4f):  f = (D^2 - d^2) / (4*D),   O = sqrt(I1 * I2)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "An equiconvex glass lens (n = 1.5) has focal length 20 cm in air. Find its focal length when fully immersed in water (n = 4/3).",
            "hint": "f_w / f_a = (1.5 - 1) / (1.5 / (4/3) - 1) = 0.5 / (1.125 - 1) = 0.5 / 0.125 = 4 => f_w = 80 cm."
          }
        ]
      },
      {
        "heading": "6. Thin Lens Formula - Power, Magnification & Combinations",
        "paragraphs": [
          "The thin lens equation 1/v - 1/u = 1/f relates object and image positions, with optical power P = 1/f(in meters) measured in Diopters (D). For coaxial thin lenses in contact, powers simply add algebraically: P_eq = P1 + P2.",
          "When one face of a thin lens is silvered, light passes through the lens, reflects from the mirror surface, and passes back through the lens—behaving as an equivalent mirror of power P_eq = 2*P_lens + P_mirror (1/F_eq = 1/f_m - 2/f_l)."
        ],
        "formulas": [
          "Thin Lens Equation:  1/v - 1/u = 1/f  |  Magnification:  m = v / u = f / (f + u)",
          "Two Thin Lenses Separated by d:  1/f_eq = 1/f1 + 1/f2 - d / (f1*f2)",
          "Silvered Thin Lens (Equivalent Mirror):  1/F_eq = 1/f_mirror - 2/f_lens"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A plano-convex lens of refractive index 1.5 and curved radius R = 30 cm has its flat face silvered. Find the focal length of the equivalent mirror.",
            "hint": "f_lens = R/(n - 1) = 30/0.5 = +60 cm; flat face has f_mirror = ∞. Thus 1/F_eq = 1/∞ - 2/60 = -1/30 => F_eq = -30 cm (concave mirror of f = 30 cm)."
          }
        ]
      },
      {
        "heading": "7. Optical Instruments - Microscope, Telescope & Human Eye",
        "paragraphs": [
          "Optical instruments increase the visual angle subtended at the human eye (near point D = 25 cm). Simple and compound microscopes magnify tiny nearby objects, whereas astronomical telescopes collect faint light from distant stars and boost angular magnification M = f_o / f_e.",
          "Human eye defects are corrected by matching the eye’s missing optical power: Myopia (nearsightedness, far point < inf) uses a diverging concave lens, while Hypermetropia (farsightedness, near point > 25 cm) uses a converging convex lens."
        ],
        "formulas": [
          "Simple Microscope:  M = D/f (relaxed eye)  |  M = 1 + D/f (image at D)",
          "Compound Microscope:  M = -(v_o / u_o)*(D / f_e)  (relaxed),   Tube Length L = v_o + f_e",
          "Astronomical Telescope (Normal Adjustment):  M = -f_o / f_e,   L = f_o + f_e",
          "Rayleigh Resolving Limit:  Telescope d(theta) = 1.22*lambda / D  |  Microscope d_min = lambda / (2*n*sin(beta))"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "An astronomical telescope has objective focal length 120 cm and eyepiece focal length 4 cm in normal adjustment. Find its magnifying power and tube length.",
            "hint": "M = -f_o / f_e = -120 / 4 = -30 (inverted); tube length L = f_o + f_e = 124 cm."
          }
        ]
      },
      {
        "heading": "8. Wave Optics - Huygens Principle & Wavefronts",
        "paragraphs": [
          "A wavefront is the continuous locus of all medium points vibrating in the SAME phase; light rays are always strictly perpendicular to wavefronts. Point sources emit spherical wavefronts, line sources emit cylindrical wavefronts, and very distant sources yield plane wavefronts.",
          "Huygens’ Principle states that every point on a primary wavefront acts as a source of secondary spherical wavelets travelling at local wave speed v, whose forward tangent envelope forms the new wavefront—elegantly proving both reflection and Snell’s law of refraction."
        ],
        "bulletPoints": [
          "Wavefront shapes: Diverging lens/convex mirror converts plane wavefront to diverging spherical; converging lens converts plane wavefront to converging spherical.",
          "Coherent sources maintain a CONSTANT phase difference and identical frequency—essential for sustained interference fringes."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "What is the shape of the emergent wavefront when a plane wavefront passes through (a) a thin prism and (b) a thin convex lens?",
            "hint": "(a) A tilted plane wavefront (lower thicker glass delays the bottom edge more). (b) A converging spherical wavefront centered on the focal point."
          }
        ]
      },
      {
        "heading": "9. Interference - Young's Double Slit & Thin Films",
        "paragraphs": [
          "In Young’s Double Slit Experiment (YDSE), coherent waves from slits separated by d interfere on a screen at distance D >> d, producing equally spaced bright and dark fringes of width beta = lambda * D / d.",
          "Inserting a thin transparent slab of thickness t and refractive index mu in front of one slit introduces optical path difference (mu - 1)t and shifts the ENTIRE fringe pattern toward that slit by Delta y = (D/d)(mu - 1)t without altering fringe width beta."
        ],
        "formulas": [
          "Resultant Intensity:  I = I1 + I2 + 2*sqrt(I1*I2)*cos(phi)  |  Equal Slits (I_0):  I = 4*I_0*cos^2(phi / 2)",
          "Path & Phase Relation:  phi = (2*pi / lambda) * Delta x  |  Fringe Width:  beta = lambda * D / d",
          "Slab Fringe Shift:  Delta y = (beta / lambda) * (mu - 1) * t   (Number of fringes shifted = (mu - 1)*t / lambda)",
          "Thin Film Reflected Constructive (1 hard reflection):  2*mu*t*cos(r) = (n - 1/2)*lambda"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "In YDSE with λ = 600 nm, a thin mica sheet (μ = 1.5) placed over one slit shifts the central bright fringe to the position previously occupied by the 5th bright fringe. Find the sheet thickness t.",
            "hint": "(μ - 1)t = 5λ => 0.5 t = 5 × 600 nm => t = 6000 nm = 6 μm."
          }
        ]
      },
      {
        "heading": "10. Diffraction",
        "paragraphs": [
          "Diffraction is the bending and spreading of light around obstacle edges or narrow apertures of width a comparable to wavelength lambda. In Fraunhofer single-slit diffraction, the central bright maximum is TWICE as wide as every secondary maximum and carries most of the transmitted intensity.",
          "Carefully note the inverted integer condition compared to YDSE: in single-slit diffraction, a*sin(theta) = n*lambda produces DARK minima (n = 1, 2, 3...), NOT bright maxima!"
        ],
        "formulas": [
          "Single-Slit Dark Minima:  a * sin(theta) = n * lambda   (n = +/-1, +/-2, ...)",
          "Secondary Maxima (approx.):  a * sin(theta) = (2n + 1) * lambda / 2",
          "Central Maximum Angular & Linear Width:  theta_central = 2*lambda / a,   W_central = 2*lambda*D / a",
          "Fresnel Distance (ray optics limit):  z_F = a^2 / lambda"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Light of wavelength 500 nm illuminates a single slit of width 0.25 mm with a screen 1 m away. Find the width of the central bright maximum.",
            "hint": "W_central = 2 λ D / a = 2 × (5 × 10⁻⁷) × 1 / (2.5 × 10⁻⁴) = 4 × 10⁻³ m = 4 mm."
          }
        ]
      },
      {
        "heading": "11. Polarization - Malus Law & Brewster's Angle",
        "paragraphs": [
          "Polarization proves conclusively that light waves are TRANSVERSE (longitudinal sound waves in air can never be polarized!). Passing unpolarized light of intensity I_0 through an ideal polarizer halves its intensity to I_0 / 2 regardless of axis orientation.",
          "When plane-polarized light of intensity I_1 passes through an analyzer rotated at angle theta to its polarization axis, Malus’s Law gives transmitted intensity I = I_1 cos^2(theta). At Brewster’s incidence angle tan(i_B) = n, reflected light is 100% linearly polarized and perpendicular to the refracted ray (i_B + r = 90°)."
        ],
        "formulas": [
          "Unpolarized -> First Polarizer:  I_1 = I_0 / 2",
          "Malus's Law (Polarized -> Analyzer at angle theta):  I = I_1 * cos^2(theta)",
          "Brewster's Law:  tan(i_B) = n2 / n1,   i_B + r = 90°"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Unpolarized light of intensity I_0 passes through two polarizers whose transmission axes are at 60° to each other. Find the final emergent intensity.",
            "hint": "After first polarizer: I_1 = I_0 / 2. After second polarizer (Malus law): I_2 = (I_0 / 2) cos²(60°) = (I_0 / 2)(1/4) = I_0 / 8."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-dual-nature-notes",
    "slug": "jee-main-dual-nature-of-matter-notes",
    "chapterSlug": "dual-nature-of-matter",
    "number": "17",
    "subject": "Physics",
    "unitId": "optics-modern",
    "title": "Dual Nature of Matter and Radiation",
    "summary": "Einstein’s photoelectric equation, stopping potential & intensity graphs, de Broglie matter waves, and Davisson-Germer electron diffraction.",
    "topics": [
      "Photoelectric Effect - Einstein's Revolutionary Equation",
      "de Broglie Hypothesis - Matter Waves Revolution",
      "Davisson-Germer Experiment - Proving Matter Waves"
    ],
    "tags": [
      "Modern Physics",
      "Photoelectric Effect",
      "de Broglie",
      "Dual Nature"
    ],
    "notesTitle": "Dual Nature of Matter and Radiation Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering Einstein’s photoelectric equation, threshold frequency & V_0-f graphs, photon momentum & radiation force, de Broglie wavelengths, and the Davisson-Germer experiment.",
    "notesDate": "2026-12-02T15:00:00.000Z",
    "sections": [
      {
        "heading": "1. Photoelectric Effect - Einstein's Revolutionary Equation",
        "paragraphs": [
          "Light consists of discrete energy quanta (photons) of energy E = h*f = h*c/lambda and momentum p = h/lambda. When a single photon strikes a metal of work function phi_0, it transfers its entire energy instantaneously to one electron, yielding Einstein’s equation K_max = e V_0 = h*f - phi_0.",
          "Separating frequency effects from intensity effects resolves every JEE graph question cleanly: FREQUENCY (at fixed intensity) controls K_max and stopping potential V_0, whereas INTENSITY (at fixed frequency > f_0) controls photon flux and saturation photocurrent."
        ],
        "formulas": [
          "Photon Energy Shortcut:  E(eV) = 12400 / lambda(Angstrom) = 1240 / lambda(nm)",
          "Einstein's Photoelectric Equation:  K_max = e * V_0 = h*f - phi_0 = h*c*(1/lambda - 1/lambda_0)",
          "V_0 vs Frequency Graph:  Slope = h / e  (universal for ALL metals!),   y-intercept = -phi_0 / e",
          "Photon Flux:  N / t = P * lambda / (h * c)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Radiation of wavelength 310 nm strikes a metal surface of work function 2.2 eV. Find the maximum kinetic energy of photoelectrons and the stopping potential.",
            "hint": "E = 1240 / 310 = 4.0 eV. K_max = E - φ₀ = 4.0 - 2.2 = 1.8 eV => Stopping potential V_0 = 1.8 V."
          }
        ]
      },
      {
        "heading": "2. de Broglie Hypothesis - Matter Waves Revolution",
        "paragraphs": [
          "Extending wave-particle duality symmetrically to matter, Louis de Broglie proposed that every moving particle of momentum p = m*v exhibits wave behavior with wavelength lambda = h / p. Macroscopic objects have immeasurably tiny wavelengths, while subatomic electrons display crisp interference and diffraction.",
          "For charged particles accelerated from rest through potential V, lambda = h / sqrt(2 m q V). Memorizing the electron numerical shortcut lambda_e = 12.27 / sqrt(V) Angstroms saves precious calculation time in JEE Main."
        ],
        "formulas": [
          "de Broglie Wavelength:  lambda = h / p = h / (m*v) = h / sqrt(2*m*K) = h / sqrt(2*m*q*V)",
          "Electron Shortcut:  lambda_e = 12.27 / sqrt(V)  Angstroms",
          "Thermal Gas Molecule (Temp T):  lambda = h / sqrt(3*m*k_B*T)",
          "Bohr Quantization via Matter Waves:  2*pi*r_n = n * lambda  =>  L = n*h / (2*pi)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "An electron and a proton have the same de Broglie wavelength. Which particle has greater kinetic energy, and by what approximate factor?",
            "hint": "λ = h/p => both have equal momentum p. Since K = p²/(2m), K ∝ 1/m, so the electron has ~1836 times higher kinetic energy!"
          }
        ]
      },
      {
        "heading": "3. Davisson-Germer Experiment - Proving Matter Waves",
        "paragraphs": [
          "In 1927, Davisson and Germer directed a low-energy electron beam accelerated by potential V onto a single nickel crystal (atomic plane spacing d = 0.91 Angstrom) and observed a sharp diffraction intensity peak at scattering angle phi = 50° for V = 54 V.",
          "The wavelength deduced via Bragg’s X-ray diffraction law (2 d sin(theta) = lambda, giving 1.65 Angstrom) matched de Broglie’s theoretical prediction 12.27 / sqrt(54) = 1.67 Angstrom to within 1%, experimentally confirming matter waves."
        ],
        "formulas": [
          "Bragg's Crystal Diffraction:  2*d*sin(theta) = n * lambda   (glancing angle theta = (180° - phi)/2)",
          "Nickel Crystal Benchmark:  V = 54 V,  phi = 50° => theta = 65°,  lambda ≈ 1.67 Angstrom"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "If the accelerating voltage in an electron diffraction experiment is quadrupled, how does the electron de Broglie wavelength change?",
            "hint": "λ ∝ 1/√V, so quadrupling V halves the de Broglie wavelength."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-atoms-nuclei-notes",
    "slug": "jee-main-atoms-and-nuclei-notes",
    "chapterSlug": "atoms-and-nuclei",
    "number": "18",
    "subject": "Physics",
    "unitId": "optics-modern",
    "title": "Atoms and Nuclei",
    "summary": "Rutherford scattering, Bohr quantization, hydrogen spectral series, nuclear radius & mass defect, binding energy curve, radioactivity, and fission/fusion.",
    "topics": [
      "Rutherford Model - The Nuclear Atom",
      "Bohr Model - Quantization of Energy Levels",
      "Hydrogen Spectrum - Spectral Series",
      "Nuclear Structure - Mass Defect & Packing Fraction",
      "Binding Energy Curve - Nuclear Stability",
      "Radioactivity - Alpha, Beta, Gamma Decay & Half-Life",
      "Nuclear Reactions - Fission and Fusion"
    ],
    "tags": [
      "Atoms",
      "Nuclei",
      "Bohr Model",
      "Radioactivity",
      "Nuclear Binding Energy",
      "Modern Physics"
    ],
    "notesTitle": "Atoms and Nuclei Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering all 7 topics of Atoms & Nuclei: Rutherford scattering, Bohr orbit scaling, hydrogen spectral series, nuclear mass defect, binding energy curve, radioactive decay kinetics, and fission/fusion Q-values.",
    "notesDate": "2026-12-02T16:00:00.000Z",
    "sections": [
      {
        "heading": "1. Rutherford Model - The Nuclear Atom",
        "paragraphs": [
          "Geiger-Marsden alpha-particle scattering on thin gold foil revealed that almost all atomic mass and positive charge is concentrated in a tiny dense nucleus (~10^-15 m), while most of the atom (~10^-10 m) is empty space.",
          "At head-on collision (impact parameter b = 0), initial kinetic energy K of the alpha particle converts completely into electrostatic potential energy at the Distance of Closest Approach r_0—setting an upper bound on nuclear radius."
        ],
        "formulas": [
          "Distance of Closest Approach (alpha particle, q = 2e):  r_0 = 2*k*Z*e^2 / K",
          "Impact Parameter Relation:  b = (k*Z*e^2 / K) * cot(theta / 2)",
          "Scattered Intensity Distribution:  N(theta) propto 1 / sin^4(theta / 2)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "If the kinetic energy of an incoming α-particle is doubled in a head-on Rutherford scattering experiment, how does the distance of closest approach r_0 change?",
            "hint": "r_0 ∝ 1/K, so doubling K halves the distance of closest approach."
          }
        ]
      },
      {
        "heading": "2. Bohr Model - Quantization of Energy Levels",
        "paragraphs": [
          "Bohr resolved classical atomic collapse for hydrogen-like single-electron species (H, He+, Li2+) via three postulates: stable non-radiating circular orbits, quantized angular momentum L = n h / (2 pi), and photon emission/absorption h*f = E_high - E_low during quantum jumps.",
          "Memorize the exact (n, Z) scaling laws and the energy virial relation: K = -E_total = -U / 2."
        ],
        "formulas": [
          "Orbit Radius:  r_n = 0.529 * (n^2 / Z)  Angstrom  |  Speed:  v_n = (c / 137) * (Z / n) = 2.18 x 10^6 * (Z/n) m/s",
          "Total Orbit Energy:  E_n = -13.6 * (Z^2 / n^2) eV  |  Virial Ratio:  K = -E_n,  U = 2*E_n",
          "Hydrogen Levels:  E1 = -13.6 eV,  E2 = -3.4 eV,  E3 = -1.51 eV,  E4 = -0.85 eV",
          "Time Period & Frequency:  T_n propto n^3 / Z^2,   Magnetic Moment mu_n = n * mu_B"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the excitation energy required to excite a He⁺ ion (Z = 2) from its ground state (n = 1) to its second excited state (n = 3).",
            "hint": "E_n = -13.6 × 4 / n² = -54.4 / n² eV. ΔE = E_3 - E_1 = (-54.4/9) - (-54.4) = 54.4 × (8/9) ≈ 48.36 eV."
          }
        ]
      },
      {
        "heading": "3. Hydrogen Spectrum - Spectral Series",
        "paragraphs": [
          "When electrons cascade from higher orbit n2 to lower orbit n1, they emit line spectra obeying the Rydberg formula 1/lambda = R Z^2 (1/n1^2 - 1/n2^2). An ensemble of atoms initially in level n can emit up to n(n - 1)/2 distinct spectral lines; a SINGLE atom can emit at most (n - 1) photons.",
          "Series limit (shortest wavelength, highest energy) occurs for n2 = infinity, while the first line (longest wavelength, lowest energy) occurs for n2 = n1 + 1."
        ],
        "formulas": [
          "Rydberg Equation:  1 / lambda = R * Z^2 * (1/n1^2 - 1/n2^2),   R = 1.097 x 10^7 m^-1",
          "Max Distinct Lines (Ensemble from level n):  N_max = n*(n - 1) / 2",
          "Moseley Law (Characteristic X-rays):  sqrt(f) = a * (Z - b)   (K_alpha: b ≈ 1)"
        ],
        "tables": [
          {
            "caption": "Hydrogen Spectral Series Quick Reference",
            "headers": [
              "Series",
              "Lower n1",
              "Upper n2",
              "EM Region"
            ],
            "rows": [
              [
                "Lyman",
                "1",
                "2, 3, 4, ...",
                "Ultraviolet (UV)"
              ],
              [
                "Balmer",
                "2",
                "3, 4, 5, ...",
                "Visible (H_α = 656.3 nm red)"
              ],
              [
                "Paschen",
                "3",
                "4, 5, 6, ...",
                "Near Infrared"
              ],
              [
                "Brackett",
                "4",
                "5, 6, 7, ...",
                "Infrared"
              ],
              [
                "Pfund",
                "5",
                "6, 7, 8, ...",
                "Far Infrared"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the ratio of the shortest wavelength of the Lyman series to the shortest wavelength of the Balmer series in hydrogen.",
            "hint": "1/λ_Lyman,min = R(1/1² - 0) = R; 1/λ_Balmer,min = R(1/2² - 0) = R/4. Hence λ_Lyman / λ_Balmer = 1 / 4."
          }
        ]
      },
      {
        "heading": "4. Nuclear Structure - Mass Defect & Packing Fraction",
        "paragraphs": [
          "Nucleons (Z protons + N neutrons, mass number A = Z + N) are held together by the short-range, charge-independent, saturating Strong Nuclear Force. Nuclear radius grows as R = R_0 A^(1/3), implying that nuclear VOLUME is proportional to A and nuclear DENSITY is remarkably constant (~2.3 × 10^17 kg/m³) for all nuclei!",
          "A bound nucleus always weighs slightly LESS than the sum of its free constituent nucleons. This mass defect Delta m converts into Binding Energy BE = Delta m * c^2 = Delta m(amu) × 931.5 MeV."
        ],
        "formulas": [
          "Nuclear Radius:  R = R_0 * A^(1/3)   (R_0 ≈ 1.2 x 10^-15 m = 1.2 fm)",
          "Mass Defect:  Delta m = [Z*m_p + (A - Z)*m_n] - M_nucleus",
          "Binding Energy:  BE = Delta m(u) * 931.5 MeV  |  Packing Fraction:  f_p = (M - A) / A"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "If the radius of an Al-27 nucleus is 3.6 fm, calculate the radius of a Te-125 nucleus.",
            "hint": "R ∝ A^(1/3) => R_Te / R_Al = (125 / 27)^(1/3) = 5 / 3 => R_Te = 3.6 × (5/3) = 6.0 fm."
          }
        ]
      },
      {
        "heading": "5. Binding Energy Curve - Nuclear Stability",
        "paragraphs": [
          "Nuclear stability is governed by Binding Energy per Nucleon (BE / A), NOT total binding energy. Plotting BE/A against mass number A reveals a broad maximum plateau (~8.5 MeV) for 30 < A < 170, peaking at Iron-56 (8.75 MeV/nucleon).",
          "Because moving UP the BE/A curve releases energy, very light nuclei release enormous energy via FUSION while very heavy nuclei (A > 200) release energy via FISSION into mid-mass fragments."
        ],
        "bulletPoints": [
          "Sharp local peaks at He-4, C-12, and O-16 explain exceptional stability of alpha-cluster nuclei.",
          "For heavy nuclei, Coulomb proton-proton repulsion grows as Z², demanding an excess of neutrons (N/Z ≈ 1.5 for U-238) for stability."
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A heavy nucleus (A = 240, BE/A = 7.6 MeV) splits into two identical fragments (A = 120, BE/A = 8.5 MeV). Find the energy released.",
            "hint": "Q = BE_products - BE_reactants = 240 × (8.5 - 7.6) = 240 × 0.9 = 216 MeV."
          }
        ]
      },
      {
        "heading": "6. Radioactivity - Alpha, Beta, Gamma Decay & Half-Life",
        "paragraphs": [
          "Radioactive decay is a spontaneous, first-order statistical nuclear process completely unaffected by temperature, pressure, or chemical bonding: dN/dt = -lambda * N. Activity A = lambda * N decays exponentially alongside N(t).",
          "Track conservation of A and Z cleanly across decay modes: Alpha emits ⁴He (A - 4, Z - 2), Beta-minus converts a neutron to a proton + e⁻ + antineutrino (A same, Z + 1), Beta-plus emits e⁺ + neutrino (A same, Z - 1), and Gamma de-excites with no change in A or Z."
        ],
        "formulas": [
          "Exponential Decay:  N(t) = N_0 * e^(-lambda*t) = N_0 * (1/2)^(t / T_half)",
          "Half-Life & Mean Life:  T_half = ln(2) / lambda ≈ 0.693 / lambda,   tau_mean = 1 / lambda = 1.44 * T_half",
          "Parallel Decay Channels:  lambda_eff = lambda_1 + lambda_2  =>  1/T_eff = 1/T_1 + 1/T_2",
          "Activity Units:  1 Bq = 1 decay/s,   1 Curie (Ci) = 3.7 x 10^10 Bq"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A radioactive isotope decays simultaneously via α-emission (T_1 = 1620 yr) and β-emission (T_2 = 810 yr). Find the effective half-life of the sample.",
            "hint": "1/T_eff = 1/1620 + 1/810 = 3/1620 = 1/540 => T_eff = 540 years."
          }
        ]
      },
      {
        "heading": "7. Nuclear Reactions - Fission and Fusion",
        "paragraphs": [
          "In every nuclear reaction A + B -> C + D + Q, charge (Z), nucleon number (A), linear momentum, and mass-energy are strictly conserved. Positive Q (exothermic) means mass decreases and total binding energy of products exceeds that of reactants.",
          "Thermal-neutron fission of U-235 releases ~200 MeV per fission and 2–3 fast neutrons slowed by moderators (D₂O, graphite) for controlled chain reactions (k = 1). Stellar fusion (proton-proton cycle) fuses 4 protons into He-4 releasing ~26.7 MeV."
        ],
        "formulas": [
          "Reaction Q-Value:  Q = (m_reactants - m_products)*c^2 = BE_products - BE_reactants = K_products - K_reactants",
          "Alpha Decay Recoil KE Share:  K_alpha = [(A - 4) / A] * Q  (nearly all Q goes to lighter alpha particle!)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A stationary nucleus of mass number A = 220 undergoes α-decay with Q = 5.5 MeV. Find the kinetic energy of the emitted α-particle.",
            "hint": "By momentum conservation, K_α = [(A - 4)/A] Q = (216/220) × 5.5 = 5.4 MeV."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-electronic-devices-notes",
    "slug": "jee-main-electronic-devices-notes",
    "chapterSlug": "electronic-devices",
    "number": "19",
    "subject": "Physics",
    "unitId": "optics-modern",
    "title": "Electronic Devices",
    "summary": "Energy bands & doped semiconductors, p-n junctions, diode rectifiers, LED/photodiode/solar cell, Zener regulators, BJT amplifiers, and logic gates.",
    "topics": [
      "Semiconductors and Band Theory",
      "p-n Junction Formation and Depletion Region",
      "Diode Characteristics and Rectifiers",
      "Special Purpose Diodes - LED, Photodiode, Solar Cell",
      "Zener Diode and Voltage Regulation",
      "Transistor as Amplifier and Switch",
      "Basic Logic Gates and Truth Tables"
    ],
    "tags": [
      "Semiconductors",
      "Zener Diode",
      "Logic Gates",
      "Rectifiers",
      "Transistors",
      "Modern Physics"
    ],
    "notesTitle": "Electronic Devices & Semiconductors Complete Notes",
    "notesDescription": "Complete JEE Physics chapter notes covering all 7 topics of Electronic Devices: band theory & doping, p-n junction barrier, rectifiers, LED/photodiode/solar cell, Zener voltage regulation, BJT amplifiers, and Boolean logic gates.",
    "notesDate": "2026-12-02T17:00:00.000Z",
    "sections": [
      {
        "heading": "1. Semiconductors and Band Theory",
        "paragraphs": [
          "Solids classify by their forbidden energy band gap E_g between valence and conduction bands: metals overlap (E_g = 0), semiconductors have modest gaps (Si: 1.1 eV, Ge: 0.7 eV), and insulators have wide gaps (E_g > 3 eV). At T = 0 K, pure intrinsic semiconductors behave as perfect insulators.",
          "Doping Si/Ge with pentavalent Group 15 donors (P, As, Sb) creates n-type semiconductors (n_e >> n_h); doping with trivalent Group 13 acceptors (B, Al, In) creates p-type semiconductors (n_h >> n_e). In thermal equilibrium, BOTH stay electrically neutral and obey the Mass-Action Law n_e * n_h = n_i^2."
        ],
        "formulas": [
          "Mass-Action Law:  n_e * n_h = n_i^2",
          "Semiconductor Conductivity:  sigma = e * (n_e * mu_e + n_h * mu_h)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Pure silicon has n_i = 1.5 × 10¹⁶ m⁻³. After doping with phosphorus to n_e = 4.5 × 10²² m⁻³, calculate the hole concentration n_h.",
            "hint": "n_h = n_i² / n_e = (2.25 × 10³²) / (4.5 × 10²²) = 5 × 10⁹ m⁻³."
          }
        ]
      },
      {
        "heading": "2. p-n Junction Formation and Depletion Region",
        "paragraphs": [
          "When p-type and n-type regions meet, majority carriers diffuse across the junction (holes p -> n, electrons n -> p), leaving behind immobile ionized acceptor (-) and donor (+) cores that form an electric field (directed n -> p) and a depletion region of barrier potential V_b (~0.7 V for Si, ~0.3 V for Ge).",
          "At equilibrium with zero external bias, majority diffusion current exactly cancels minority drift current, giving zero net current."
        ],
        "bulletPoints": [
          "Forward Bias (p to +, n to -): Reduces barrier potential (V_b - V), NARROWS depletion layer, yields large mA majority current.",
          "Reverse Bias (p to -, n to +): Increases barrier potential (V_b + V), WIDENS depletion layer, yields tiny μA minority saturation current.",
          "Higher doping concentration makes the depletion width NARROWER."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A silicon p-n junction has depletion width 0.5 μm and barrier potential 0.7 V. Estimate the built-in electric field inside the depletion region.",
            "hint": "E = V_b / d = 0.7 / (5 × 10⁻⁷) = 1.4 × 10⁶ V/m (directed from n-side to p-side)."
          }
        ]
      },
      {
        "heading": "3. Diode Characteristics and Rectifiers",
        "paragraphs": [
          "An ideal diode acts as a closed switch (R = 0) in forward bias and an open switch (R = inf) in reverse bias; a practical silicon diode drops ~0.7 V once conducting above its knee voltage.",
          "Rectifiers convert AC into pulsating DC: a Half-Wave Rectifier conducts on one half-cycle (ripple frequency = f_in), while a Full-Wave Center-Tap or Bridge Rectifier conducts on both half-cycles (ripple frequency = 2 * f_in, higher efficiency 81.2%)."
        ],
        "formulas": [
          "Dynamic Forward Resistance:  r_d = Delta V / Delta I",
          "Half-Wave Rectifier:  V_dc = V_0 / pi,   f_ripple = f_in,   max eff. = 40.6%",
          "Full-Wave Rectifier:  V_dc = 2*V_0 / pi,   f_ripple = 2*f_in,   max eff. = 81.2%"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A 50 Hz AC signal is fed into a full-wave bridge rectifier. What is the fundamental ripple frequency of the pulsating DC output?",
            "hint": "Full-wave rectification flips negative half-cycles positive, doubling the ripple frequency to 2 × 50 = 100 Hz."
          }
        ]
      },
      {
        "heading": "4. Special Purpose Diodes - LED, Photodiode, Solar Cell",
        "paragraphs": [
          "Optoelectronic p-n junctions convert between electrical energy and photons cleanly depending on biasing and band gap E_g (always check hc / lambda >= E_g for photon absorption/emission!).",
          "LEDs operate in FORWARD bias emitting photons of energy ~E_g (direct-bandgap semiconductors like GaAsP); Photodiodes operate in REVERSE bias because fractional change in reverse minority current with light intensity is far more sensitive; Solar Cells operate in the FOURTH quadrant with ZERO external bias."
        ],
        "tables": [
          {
            "caption": "Optoelectronic Diodes Comparison (High-Yield JEE Main)",
            "headers": [
              "Device",
              "Biasing Mode",
              "Operating Quadrant",
              "Key Function"
            ],
            "rows": [
              [
                "LED",
                "Forward biased",
                "1st Quadrant",
                "Electrical energy → light (λ ≈ hc / E_g)"
              ],
              [
                "Photodiode",
                "Reverse biased",
                "3rd Quadrant",
                "Optical sensor (I_reverse ∝ light intensity)"
              ],
              [
                "Solar Cell",
                "Unbiased (open-circuit V_oc)",
                "4th Quadrant",
                "Light → electrical power (Si / GaAs, E_g ≈ 1.5 eV)"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Can a photodiode with band gap E_g = 2.5 eV detect light of wavelength 600 nm?",
            "hint": "Photon energy E = 1240 / 600 = 2.07 eV < 2.5 eV. Cannot excite electrons across the band gap—NO!"
          }
        ]
      },
      {
        "heading": "5. Zener Diode and Voltage Regulation",
        "paragraphs": [
          "A Zener diode is a heavily doped p-n junction engineered to operate safely in REVERSE BREAKDOWN, maintaining a rock-steady voltage V_Z across its terminals over a wide range of reverse currents I_Z.",
          "In a shunt regulator (series resistor R_s feeding parallel Zener + load R_L), solve every JEE numerical in 3 crisp steps: (1) check whether open-circuit voltage across R_L exceeds V_Z; (2) compute I_total = (V_in - V_Z) / R_s; (3) compute I_L = V_Z / R_L and I_Z = I_total - I_L."
        ],
        "formulas": [
          "Series Resistor Current:  I_s = (V_in - V_Z) / R_s",
          "Load & Zener Currents:  I_L = V_Z / R_L,   I_Z = I_s - I_L",
          "Zener Power Dissipation:  P_Z = V_Z * I_Z  <=  P_Z,max"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A 10 V Zener diode is connected across a 2 kΩ load in series with a 500 Ω resistor to a 15 V DC supply. Calculate the current through the Zener diode.",
            "hint": "Check open voltage: 15 × (2000/2500) = 12 V > 10 V (Zener ON). I_s = (15 - 10)/500 = 10 mA; I_L = 10/2000 = 5 mA => I_Z = 10 - 5 = 5 mA."
          }
        ]
      },
      {
        "heading": "6. Transistor as Amplifier and Switch",
        "paragraphs": [
          "A Bipolar Junction Transistor (n-p-n or p-n-p) has a heavily doped Emitter, very thin lightly doped Base, and large moderately doped Collector. For active linear amplification, the Emitter-Base junction is FORWARD biased and the Collector-Base junction is REVERSE biased.",
          "In Common-Emitter (CE) configuration, a small base current controls a large collector current (I_C = beta * I_B), producing both high voltage gain and a 180° phase inversion between input and output signals."
        ],
        "formulas": [
          "Current Conservation:  I_E = I_B + I_C",
          "Current Gains:  alpha = I_C / I_E (< 1),   beta = I_C / I_B (>> 1),   beta = alpha / (1 - alpha)",
          "CE Amplifier Voltage & Power Gain:  A_v = -beta * (R_out / R_in),   A_p = beta^2 * (R_out / R_in)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A CE amplifier has β = 100, input resistance 1 kΩ, and load resistance 5 kΩ. Find its voltage gain and power gain.",
            "hint": "|A_v| = β (R_L / R_in) = 100 × (5/1) = 500. Power gain A_p = β · |A_v| = 100 × 500 = 50,000."
          }
        ]
      },
      {
        "heading": "7. Basic Logic Gates and Truth Tables",
        "paragraphs": [
          "Digital circuits manipulate binary voltage states (0 = LOW, 1 = HIGH) using Boolean algebra. NAND and NOR are UNIVERSAL gates because any other gate (NOT, AND, OR, XOR) can be built purely out of NANDs or purely out of NORs.",
          "De Morgan’s Theorems—(A + B)' = A' · B' and (A · B)' = A' + B'—simplify almost every multi-gate JEE circuit diagram in two lines. When in doubt, evaluate all 4 input pairs (00, 01, 10, 11) directly!"
        ],
        "formulas": [
          "De Morgan Laws:  NOT(A OR B) = (NOT A) AND (NOT B)  |  NOT(A AND B) = (NOT A) OR (NOT B)",
          "XOR Gate:  Y = A·B' + A'·B  |  XNOR Gate:  Y = A·B + A'·B'"
        ],
        "tables": [
          {
            "caption": "Truth Tables of Core Logic Gates",
            "headers": [
              "A",
              "B",
              "AND",
              "OR",
              "NAND",
              "NOR",
              "XOR"
            ],
            "rows": [
              [
                "0",
                "0",
                "0",
                "0",
                "1",
                "1",
                "0"
              ],
              [
                "0",
                "1",
                "0",
                "1",
                "1",
                "0",
                "1"
              ],
              [
                "1",
                "0",
                "0",
                "1",
                "1",
                "0",
                "1"
              ],
              [
                "1",
                "1",
                "1",
                "1",
                "0",
                "0",
                "0"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Two inputs A and B are each inverted by NOT gates and then fed into a NAND gate. Which single standard gate is this circuit equivalent to?",
            "hint": "Output Y = (A' · B')' = A'' + B'' = A + B by De Morgan’s theorem—an OR gate!"
          }
        ]
      }
    ]
  },
  {
    "id": "jee-main-phy-experimental-skills-notes",
    "slug": "jee-main-experimental-skills-notes",
    "chapterSlug": "experimental-skills",
    "number": "20",
    "subject": "Physics",
    "unitId": "practical-skills",
    "title": "Experimental Skills",
    "summary": "Vernier caliper least count & zero error, screw gauge pitch & backlash error, and key JEE Physics laboratory experiments.",
    "topics": [
      "Vernier Caliper - Measurement and Least Count",
      "Screw Gauge: Least Count, Zero Error & Readings",
      "Important JEE Experiments - Quick Reference"
    ],
    "tags": [
      "Experimental Skills",
      "Vernier Caliper",
      "Screw Gauge",
      "Practical Physics"
    ],
    "notesTitle": "Experimental Skills Complete Notes: Vernier, Screw Gauge & JEE Labs",
    "notesDescription": "Complete JEE Physics Practical Skills notes covering Vernier Caliper least count & zero-error sign rules, Screw Gauge pitch & reading formula, and all core NCERT/JEE Main lab experiments.",
    "notesDate": "2026-12-02T18:00:00.000Z",
    "sections": [
      {
        "heading": "1. Vernier Caliper - Measurement and Least Count",
        "paragraphs": [
          "A Vernier Caliper achieves sub-millimeter precision by sliding an auxiliary Vernier Scale (N divisions) alongside a Main Scale. Standard calipers have 10 VSD = 9 MSD (1 MSD = 1 mm), yielding Least Count LC = 1 MSD - 1 VSD = 0.1 mm = 0.01 cm.",
          "Always subtract Zero Error algebraically with its sign: True Reading = (MSR + VSR × LC) - Zero Error. If the Vernier zero lies to the RIGHT of Main Scale zero when jaws touch, zero error is POSITIVE (+k × LC); if to the LEFT, zero error is NEGATIVE (-(N - k) × LC)."
        ],
        "formulas": [
          "Standard Least Count (N VSD = (N - 1) MSD):  LC = 1 MSD - 1 VSD = 1 MSD / N",
          "General Non-Standard Vernier (N VSD = M MSD):  LC = |1 MSD - (M/N) MSD|",
          "True Reading:  L = MSR + (VSR * LC) - Zero Error"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Negative Zero Error Calculation Trap",
            "body": "When the Vernier zero sits to the LEFT of Main Scale zero and the k-th Vernier mark coincides (on an N-division scale), the negative zero error is -(N - k) × LC — NOT -k × LC!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "In a Vernier caliper, 1 MSD = 1 mm and 20 VSD coincide with 19 MSD. Measuring a cylinder gives MSR = 2.4 cm and 12th VSD coinciding, with zero error = -0.02 cm. Find the true diameter.",
            "hint": "LC = 1 mm / 20 = 0.05 mm = 0.005 cm. Observed = 2.4 + 12 × 0.005 = 2.460 cm. True = 2.460 - (-0.02) = 2.480 cm."
          }
        ]
      },
      {
        "heading": "2. Screw Gauge: Least Count, Zero Error & Readings",
        "paragraphs": [
          "A Micrometer Screw Gauge translates tiny circular rotations into precise linear motion (typically 0.01 mm precision). Pitch is the linear distance advanced in one complete rotation of the circular thimble, and Least Count = Pitch / Total Circular Scale Divisions.",
          "Always rotate the ratchet in ONE consistent direction to eliminate Backlash Error caused by thread play. Positive zero error occurs when circular zero lies BELOW the reference line; negative zero error occurs when circular zero lies ABOVE the reference line."
        ],
        "formulas": [
          "Pitch = Distance Moved / Number of Rotations  |  Least Count:  LC = Pitch / N_circular",
          "True Reading:  d = PSR + (CSR * LC) - Zero Error"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A screw gauge advances 2 mm in 4 full rotations and has 50 circular divisions. Find its pitch and least count.",
            "hint": "Pitch = 2 mm / 4 = 0.5 mm. Least Count = 0.5 mm / 50 = 0.01 mm = 0.001 cm."
          }
        ]
      },
      {
        "heading": "3. Important JEE Experiments - Quick Reference",
        "paragraphs": [
          "NTA JEE Main consistently includes 1–2 questions directly from the core physics laboratory syllabus: Searle’s Young’s modulus apparatus, Resonance Air Column tube, Half-Deflection Galvanometer resistance, Travelling Microscope refractive index, and Focal Length (u–v) plots.",
          "Focus on each experiment’s working equation, end-correction elimination trick, and dominant error source."
        ],
        "tables": [
          {
            "caption": "High-Yield JEE Physics Lab Experiments Reference",
            "headers": [
              "Experiment",
              "Working Formula",
              "Key Practical Trick"
            ],
            "rows": [
              [
                "Resonance Air Column",
                "v = 2f (l2 - l1);  e = (l2 - 3 l1)/2",
                "Subtracting l2 - l1 eliminates unknown end correction e"
              ],
              [
                "Searle’s Apparatus (Y)",
                "Y = (4 M g L) / (π d² ΔL)",
                "Reference wire compensates thermal expansion automatically"
              ],
              [
                "Half-Deflection (G)",
                "G = R · S / (R - S) ≈ S  (R >> S)",
                "Large series R keeps total current nearly constant"
              ],
              [
                "Travelling Microscope",
                "μ = (R3 - R1) / (R3 - R2)",
                "R1 = mark, R2 = mark through slab, R3 = dust on top surface"
              ],
              [
                "Simple Pendulum (g)",
                "g = 4π² L / T²",
                "Keep angular amplitude < 5° and measure 20+ oscillations"
              ],
              [
                "Focal Length (1/v vs 1/u)",
                "Intercepts give ±1/f",
                "Linear plot makes f accurate without single-point noise"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "In a resonance tube experiment with a 512 Hz tuning fork, first and second resonances occur at air column lengths 16.0 cm and 50.0 cm. Find the speed of sound and end correction.",
            "hint": "v = 2f(l2 - l1) = 2 × 512 × (0.50 - 0.16) = 348.16 m/s. End correction e = (l2 - 3 l1)/2 = (50 - 48)/2 = 1.0 cm."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-01-basic-concepts-notes",
    "slug": "jee-chem-some-basic-concepts-in-chemistry-notes",
    "chapterSlug": "some-basic-concepts-in-chemistry",
    "number": "01",
    "subject": "Chemistry",
    "unitId": "physical",
    "title": "Some Basic Concepts in Chemistry",
    "summary": "Laws of chemical combination, mole concept, empirical & molecular formulas, stoichiometry & limiting reagents, and concentration terms.",
    "topics": [
      "Laws of Chemical Combination & Dalton's Atomic Theory",
      "Mole Concept, Molar Mass & Avogadro Number",
      "Percentage Composition, Empirical & Molecular Formula",
      "Stoichiometry & Limiting Reagent",
      "Concentration Terms (Molarity, Molality, Mole Fraction & Normality)"
    ],
    "tags": [
      "Physical Chemistry",
      "Mole Concept",
      "Stoichiometry",
      "Concentration Terms"
    ],
    "notesTitle": "Some Basic Concepts in Chemistry Complete Notes",
    "notesDescription": "Complete JEE Physical Chemistry notes covering laws of chemical combination, mole concept & Avogadro number, empirical formulas, limiting reagents & POAC, and molarity/molality/normality interconversions.",
    "notesDate": "2026-12-03T09:00:00.000Z",
    "sections": [
      {
        "heading": "1. Laws of Chemical Combination & Dalton's Atomic Theory",
        "paragraphs": [
          "Quantitative chemistry rests on five experimental laws: Conservation of Mass (Lavoisier), Definite Proportions (Proust), Multiple Proportions (Dalton), Gay-Lussac’s Law of Gaseous Volumes, and Avogadro’s Law (equal volumes of gases at identical T and P contain equal molecules).",
          "Dalton’s atomic theory explained mass conservation and fixed combining ratios by postulating indivisible atoms of fixed mass, later refined to account for isotopes, isobars, and subatomic structure."
        ],
        "formulas": [
          "Average Atomic Mass:  M_avg = Sum(f_i * M_i) / 100",
          "Vapour Density Relation:  Molar Mass (M) = 2 * Vapour Density (VD)",
          "Dulong-Petit Law (Solid Metals):  Atomic Mass * Specific Heat (cal/g·°C) ≈ 6.4"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Copper forms two oxides containing 88.8% and 79.9% copper by mass. Which law of chemical combination is illustrated?",
            "hint": "Mass of oxygen combining with 1 g Cu is 0.126 g and 0.252 g (exact simple ratio 1 : 2) — Law of Multiple Proportions."
          }
        ]
      },
      {
        "heading": "2. Mole Concept, Molar Mass & Avogadro Number",
        "paragraphs": [
          "One mole is the amount of substance containing exactly Avogadro’s number N_A = 6.022 × 10^23 elementary entities (atoms, molecules, ions, or electrons). At modern STP (0°C, 1 bar), 1 mole of an ideal gas occupies 22.7 L (or 22.4 L at 0°C, 1 atm).",
          "Every stoichiometry calculation converts mass, particle count, or gas volume cleanly into moles first before applying reaction ratios."
        ],
        "formulas": [
          "Number of Moles:  n = w / M = N / N_A = V(STP, 1 atm) / 22.4 L = P*V / (R*T)",
          "Atomic Mass Unit:  1 amu (u) = 1 / N_A g = 1.66 x 10^-24 g",
          "Average Molar Mass of Gas Mixture:  M_mix = (n1*M1 + n2*M2) / (n1 + n2)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Calculate the total number of valence electrons present in 4.2 g of azide ion (N₃⁻).",
            "hint": "Molar mass of N₃⁻ = 42 g/mol => n = 0.1 mol. Each N₃⁻ has 3(5) + 1 = 16 valence electrons => 0.1 × 16 × N_A = 1.6 N_A."
          }
        ]
      },
      {
        "heading": "3. Percentage Composition, Empirical & Molecular Formula",
        "paragraphs": [
          "Mass percentage of an element in a compound is (% element) = (mass of element in 1 mol / molar mass) × 100. Dividing mass percentages by atomic masses yields the simplest whole-number ratio—the Empirical Formula.",
          "The true Molecular Formula is an integer multiple of the empirical formula: Molecular Formula = (Empirical Formula)_n where n = Molar Mass / Empirical Formula Mass."
        ],
        "formulas": [
          "Empirical Multiplier:  n = Molecular Mass / Empirical Formula Mass",
          "Combustion of Hydrocarbon C_xH_y:  C_xH_y + (x + y/4) O2 -> x CO2 + (y/2) H2O"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "An organic compound contains 40% C, 6.67% H, and 53.33% O by mass with molar mass 180 g/mol. Determine its molecular formula.",
            "hint": "Moles ratio C : H : O = 40/12 : 6.67/1 : 53.33/16 = 3.33 : 6.67 : 3.33 = 1 : 2 : 1 (CH₂O, mass 30). n = 180/30 = 6 => C₆H₁₂O₆."
          }
        ]
      },
      {
        "heading": "4. Stoichiometry & Limiting Reagent",
        "paragraphs": [
          "The Limiting Reagent (LR) is the reactant completely consumed first, controlling the maximum theoretical yield of every product. Identify LR immediately by dividing given moles of each reactant by its balanced stoichiometric coefficient—the SMALLEST ratio is the LR!",
          "For multi-step or parallel reactions without writing every balanced equation, apply the Principle of Atom Conservation (POAC): moles of a conserved element in reactants equal moles of that element in products."
        ],
        "formulas": [
          "Limiting Reagent Check:  Minimum of (n_reactant / stoichiometric_coeff)",
          "Percentage Yield:  % Yield = (Actual Yield / Theoretical Yield) * 100",
          "Equivalent Mass:  E = Molar Mass / n-factor  |  Equivalents = n * n-factor"
        ],
        "callouts": [
          {
            "kind": "tip",
            "title": "POAC Saves Huge Time in Sequential Reactions",
            "body": "If all carbon in K₂CO₃ converts across 4 steps into K₂Zn₃[Fe(CN)₆]₂, simply equate moles of C atoms: 1 × n(K₂CO₃) = 12 × n(product) without balancing a single intermediate step!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "50 g of N₂ reacts with 10 g of H₂ to produce NH₃. Identify the limiting reagent and maximum moles of NH₃ formed.",
            "hint": "N₂ + 3H₂ → 2NH₃. n(N₂) = 50/28 = 1.786 mol (ratio 1.786); n(H₂) = 10/2 = 5 mol (ratio 5/3 = 1.667). H₂ is LR => NH₃ = (2/3) × 5 = 3.33 mol."
          }
        ]
      },
      {
        "heading": "5. Concentration Terms (Molarity, Molality, Mole Fraction & Normality)",
        "paragraphs": [
          "Concentration terms divide sharply into TEMPERATURE-DEPENDENT volume-based terms (Molarity M, Normality N, % w/V) and TEMPERATURE-INDEPENDENT mass-based terms (Molality m, Mole Fraction X, % w/w, ppm).",
          "Memorize the exact density conversion linking Molarity M and Molality m, as well as the oleum labelling (% free SO₃) and H₂O₂ volume-strength shortcuts frequently tested in JEE Main."
        ],
        "formulas": [
          "Molarity & Molality:  M = n_solute / V_sol(L),   m = n_solute / W_solvent(kg)",
          "Molarity-Molality Link:  m = (1000 * M) / (1000*d - M*M_solute)   [d in g/mL]",
          "Dilution & Mixing:  M1*V1 = M2*V2,   M_mix = (M1*V1 + M2*V2) / (V1 + V2)",
          "Normality & H2O2 Volume Strength:  N = M * n-factor  |  Volume Strength = 11.2 * M = 5.6 * N"
        ],
        "tables": [
          {
            "caption": "Temperature Dependence of Concentration Units",
            "headers": [
              "Concentration Unit",
              "Formula",
              "Depends on Temperature?"
            ],
            "rows": [
              [
                "Molarity (M)",
                "moles solute / L solution",
                "Yes (volume expands with T)"
              ],
              [
                "Normality (N)",
                "gram-eq solute / L solution",
                "Yes"
              ],
              [
                "Molality (m)",
                "moles solute / kg solvent",
                "No (strictly mass-based)"
              ],
              [
                "Mole Fraction (X)",
                "n_A / (n_A + n_B)",
                "No"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Calculate the molality of a 3 M aqueous NaCl solution whose density is 1.25 g/mL (Molar mass of NaCl = 58.5 g/mol).",
            "hint": "m = (1000 × 3) / (1000 × 1.25 - 3 × 58.5) = 3000 / (1250 - 175.5) = 3000 / 1074.5 ≈ 2.79 mol/kg."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-02-atomic-structure-notes",
    "slug": "jee-chem-atomic-structure-notes",
    "chapterSlug": "atomic-structure",
    "number": "02",
    "subject": "Chemistry",
    "unitId": "physical",
    "title": "Atomic Structure",
    "summary": "Bohr’s model, electromagnetic spectrum & photoelectric effect, de Broglie & Heisenberg uncertainty, Schrödinger wave equation, quantum numbers & orbital nodes, and electronic configuration.",
    "topics": [
      "Subatomic Particles & Bohr's Model of Hydrogen Atom",
      "Electromagnetic Spectrum & Photoelectric Effect",
      "de Broglie Wavelength & Heisenberg Uncertainty Principle",
      "Quantum Mechanical Model & Schrödinger Wave Equation",
      "Quantum Numbers & Shapes of Orbitals (s, p, d)",
      "Electronic Configuration Rules (Aufbau, Pauli, Hund)"
    ],
    "tags": [
      "Physical Chemistry",
      "Atomic Structure",
      "Quantum Numbers",
      "Bohr Model",
      "Orbitals"
    ],
    "notesTitle": "Atomic Structure Complete Notes",
    "notesDescription": "Complete JEE Chemistry notes covering Bohr’s atomic model & hydrogen spectra, photoelectric effect, de Broglie & Heisenberg uncertainty, radial/angular wavefunctions & nodes, quantum numbers, and electronic configurations.",
    "notesDate": "2026-12-03T10:00:00.000Z",
    "sections": [
      {
        "heading": "1. Subatomic Particles & Bohr's Model of Hydrogen Atom",
        "paragraphs": [
          "Atoms consist of a tiny positively charged nucleus (protons Z + neutrons A - Z) surrounded by electrons. Bohr’s model accurately predicts the energy levels and line spectra of strictly ONE-ELECTRON species (H, He⁺, Li²⁺, Be³⁺), but fails for multi-electron atoms, Zeeman/Stark splitting, and fine structure.",
          "All Bohr parameters follow crisp power laws in orbit number n and nuclear charge Z, with total energy always negative (bound state) and equal to -K = U / 2."
        ],
        "formulas": [
          "Bohr Radius & Velocity:  r_n = 0.529 * (n^2 / Z) Angstrom,   v_n = 2.18 x 10^6 * (Z / n) m/s",
          "Energy of nth Orbit:  E_n = -13.6 * (Z^2 / n^2) eV/atom = -1312 * (Z^2 / n^2) kJ/mol",
          "Rydberg Wavenumber:  nu_bar = 1/lambda = R_H * Z^2 * (1/n1^2 - 1/n2^2)   (R_H = 109677 cm^-1)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Calculate the ionization energy of a Li²⁺ ion (Z = 3) from its first excited state (n = 2).",
            "hint": "E_2 = -13.6 × (3² / 2²) = -13.6 × 2.25 = -30.6 eV. Ionization energy = 0 - (-30.6) = +30.6 eV."
          }
        ]
      },
      {
        "heading": "2. Electromagnetic Spectrum & Photoelectric Effect",
        "paragraphs": [
          "Planck quantized radiant energy into discrete packets E = h*nu = h*c/lambda, explaining blackbody radiation and enabling Einstein’s photoelectric equation h*nu = h*nu_0 + (1/2) m v_max^2.",
          "Threshold frequency nu_0 depends purely on the metal’s work function phi_0 (lowest for alkali metals like Cs); no electrons eject below nu_0 regardless of beam intensity."
        ],
        "formulas": [
          "Photon Energy:  E = h*nu = h*c / lambda  (h = 6.626 x 10^-34 J·s)",
          "Einstein Equation:  K_max = e*V_0 = h*(nu - nu_0) = h*c*(1/lambda - 1/lambda_0)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A 100 W bulb emits monochromatic light of wavelength 400 nm. Calculate the number of photons emitted per second.",
            "hint": "E_photon = hc/λ = (6.626×10⁻³⁴ × 3×10⁸) / (4×10⁻⁷) ≈ 4.97 × 10⁻¹⁹ J. N/t = 100 / (4.97×10⁻¹⁹) ≈ 2.01 × 10²⁰ photons/s."
          }
        ]
      },
      {
        "heading": "3. de Broglie Wavelength & Heisenberg Uncertainty Principle",
        "paragraphs": [
          "Louis de Broglie united wave and particle descriptions via lambda = h / (m v), proving that Bohr’s quantized orbits correspond precisely to standing electron matter waves fitting an integer number of wavelengths around the circumference (2 pi r = n lambda).",
          "Heisenberg’s Uncertainty Principle proves that position x and momentum p along the same axis cannot both be known simultaneously with arbitrary precision (Delta x * Delta p >= h / (4 pi)), immediately ruling out fixed classical orbits inside atoms."
        ],
        "formulas": [
          "de Broglie Wavelength:  lambda = h / (m*v) = h / sqrt(2*m*K)",
          "Heisenberg Uncertainty:  Delta x * Delta p >= h / (4*pi)  <=>  Delta x * Delta v >= h / (4*pi*m)",
          "Energy-Time Uncertainty:  Delta E * Delta t >= h / (4*pi)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If the uncertainty in position of an electron equals its de Broglie wavelength λ, show that the minimum uncertainty in velocity is v / (4π).",
            "hint": "Δx = λ = h/(mv). From Δx · m Δv ≥ h/(4π) => (h/v) Δv ≥ h/(4π) => Δv ≥ v / (4π)."
          }
        ]
      },
      {
        "heading": "4. Quantum Mechanical Model & Schrödinger Wave Equation",
        "paragraphs": [
          "Schrödinger replaced deterministic orbits with 3D probability amplitudes psi(r, theta, phi) = R(r) * Y(theta, phi). While psi itself has no direct physical meaning (and can be positive or negative), |psi|^2 gives the probability density of finding the electron at a point.",
          "Radial Probability Distribution 4 pi r^2 R^2(r) dr measures the probability of finding the electron inside a thin spherical shell at radius r—it ALWAYS starts at zero at the nucleus (r = 0) and peaks at r = a_0 = 0.529 Angstrom for the hydrogen 1s orbital!"
        ],
        "formulas": [
          "Radial Nodes (Spherical):  n - l - 1",
          "Angular Nodes (Nodal Planes/Cones):  l",
          "Total Nodes in Any Orbital:  (n - l - 1) + l = n - 1",
          "Radial Probability Distribution Function:  P(r) = 4*pi*r^2 * R(r)^2"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Counting Nodes Is a Guaranteed JEE Main Score",
            "body": "For a 3p orbital (n = 3, l = 1): Radial nodes = 3 - 1 - 1 = 1; Angular nodes = 1; Total nodes = 2. For a 4d orbital (n = 4, l = 2): Radial = 1, Angular = 2, Total = 3."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the number of radial nodes, angular nodes, and total nodes in a 4p orbital and a 3d_z² orbital.",
            "hint": "4p (n=4, l=1): radial = 2, angular = 1, total = 3. 3d_z² (n=3, l=2): radial = 0, angular = 2 (two nodal cones, 0 nodal planes!), total = 2."
          }
        ]
      },
      {
        "heading": "5. Quantum Numbers & Shapes of Orbitals (s, p, d)",
        "paragraphs": [
          "Four quantum numbers uniquely address every electron in an atom: Principal (n = 1, 2, 3...) sets size and energy; Azimuthal (l = 0 to n - 1) sets subshell shape and orbital angular momentum; Magnetic (m_l = -l to +l) sets spatial orientation; and Spin (m_s = +1/2 or -1/2) gives intrinsic spin.",
          "s-orbitals are spherically symmetric; p-orbitals are dumbbell-shaped along x, y, z; d-orbitals form four cloverleaf lobes (d_xy, d_yz, d_xz, d_x²-y²) plus d_z² (dumbbell with equatorial torus ring)."
        ],
        "formulas": [
          "Orbital Angular Momentum:  L = sqrt(l*(l + 1)) * (h / (2*pi))",
          "Spin Angular Momentum:  S = sqrt(s*(s + 1)) * (h / (2*pi))  (s = 1/2)",
          "Max Electrons:  In subshell l = 2*(2l + 1)  |  In shell n = 2*n^2"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Which of the following quantum number sets is impossible? (a) n=3, l=2, m=-2, s=+1/2  (b) n=3, l=3, m=0, s=-1/2",
            "hint": "Set (b) is impossible because l must satisfy 0 ≤ l ≤ n - 1, so for n = 3 the maximum allowed l is 2."
          }
        ]
      },
      {
        "heading": "6. Electronic Configuration Rules (Aufbau, Pauli, Hund)",
        "paragraphs": [
          "Ground-state electron filling follows three rules: Aufbau Principle (fill orbitals in increasing (n + l) order; if tied, lower n fills first), Pauli Exclusion Principle (no two electrons share all 4 quantum numbers—at most 2 opposite-spin electrons per orbital), and Hund’s Rule of Maximum Multiplicity (fill degenerate orbitals singly with parallel spins before pairing).",
          "In hydrogen-like single-electron atoms, energy depends ONLY on n (3s = 3p = 3d), whereas in multi-electron atoms shielding and penetration split subshells by (n + l). Half-filled (d⁵) and fully-filled (d¹⁰) exchange-energy stability causes classic exceptions like Cr ([Ar] 3d⁵ 4s¹) and Cu ([Ar] 3d¹⁰ 4s¹)."
        ],
        "formulas": [
          "Exchange Energy Pairs (n parallel spins):  N_ex = n*(n - 1) / 2",
          "Spin-Only Magnetic Moment:  mu = sqrt(n*(n + 2)) BM  (n = unpaired electrons)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Write the ground-state electronic configuration and spin-only magnetic moment of Cr³⁺ (Z = 24) and Fe²⁺ (Z = 26).",
            "hint": "Always remove 4s electrons FIRST! Cr³⁺: [Ar] 3d³ (3 unpaired, μ = √15 ≈ 3.87 BM). Fe²⁺: [Ar] 3d⁶ (4 unpaired, μ = √24 ≈ 4.90 BM)."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-03-chemical-bonding-notes",
    "slug": "jee-chem-chemical-bonding-notes",
    "chapterSlug": "chemical-bonding",
    "number": "03",
    "subject": "Chemistry",
    "unitId": "physical",
    "title": "Chemical Bonding and Molecular Structure",
    "summary": "Ionic bonding & Fajans’ rules, covalent bonding & Lewis/formal charge, VSEPR geometry, hybridization, Molecular Orbital Theory, and dipole moment & hydrogen bonding.",
    "topics": [
      "Ionic Bonding, Lattice Energy & Fajans' Rules",
      "Covalent Bonding",
      "VSEPR Theory & Molecular Geometry",
      "Valence Bond Theory & Hybridization (sp, sp², sp³, sp³d, sp³d²)",
      "Molecular Orbital Theory (MOT) & Bond Order",
      "Dipole Moment & Hydrogen Bonding"
    ],
    "tags": [
      "Chemical Bonding",
      "Covalent Bonding",
      "VSEPR",
      "Hybridization",
      "MOT",
      "Physical Chemistry"
    ],
    "notesTitle": "Chemical Bonding and Molecular Structure Complete Notes",
    "notesDescription": "Complete JEE Chemistry chapter notes covering ionic bonding & Fajans’ rules, covalent bonding & resonance, VSEPR molecular shapes, hybridization, Molecular Orbital Theory (MOT), dipole moments, and hydrogen bonding.",
    "notesDate": "2026-12-03T11:00:00.000Z",
    "sections": [
      {
        "heading": "1. Ionic Bonding, Lattice Energy & Fajans' Rules",
        "paragraphs": [
          "Ionic (electrovalent) bonds form by complete electrostatic transfer of electrons from low-ionization-enthalpy metals to high-electron-affinity non-metals, stabilized overall by high Lattice Enthalpy U (energy released when 1 mole of ionic solid forms from gaseous ions, calculated via the Born-Haber cycle).",
          "No real ionic bond is 100% ionic. By Fajans’ Rules, covalent character increases whenever the cation strongly polarizes the anion: SMALL cation, HIGH cation charge, LARGE anion, HIGH anion charge, or a pseudo-noble-gas cation configuration (18 valence electrons like Cu⁺, Ag⁺, Zn²⁺)."
        ],
        "formulas": [
          "Lattice Energy Trend:  U propto (q_+ * q_-) / (r_+ + r_-)",
          "Solubility Criterion:  Hydration Energy (|Delta H_hyd|) > Lattice Energy (U)",
          "Covalent Character (Fajans):  LiCl > NaCl > KCl  |  LiI > LiBr > LiCl > LiF  |  CuCl > NaCl"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Arrange NaCl, MgCl₂, and AlCl₃ in increasing order of covalent character and melting point.",
            "hint": "Cation charge increases Na⁺ < Mg²⁺ < Al³⁺ and size decreases => polarizing power & covalent character: NaCl < MgCl₂ < AlCl₃. Melting point follows the reverse (ionic) order: AlCl₃ < MgCl₂ < NaCl."
          }
        ]
      },
      {
        "heading": "2. Covalent Bonding",
        "paragraphs": [
          "Covalent bonding arises from mutual sharing of valence electron pairs between non-metal atoms to achieve stable octet (or duplet) configurations. Single bonds consist of one axial sigma (σ) bond; double bonds have 1σ + 1π; triple bonds have 1σ + 2π. Coordinate (dative) covalent bonds share a lone pair donated exclusively by one atom (e.g., NH₄⁺, CO, H₃O⁺).",
          "Formal Charge identifies the most stable Lewis structure (closest to zero formal charges, negative charges on more electronegative atoms). When multiple equivalent Lewis structures exist (O₃, CO₃²⁻, SO₄²⁻, C₆H₆), the true molecule is a lower-energy Resonance Hybrid with equalized fractional bond orders."
        ],
        "formulas": [
          "Formal Charge:  FC = Valence e^- - Non-bonding e^- - (1/2)*(Bonding e^-)",
          "Resonance Bond Order:  BO = Total Bonds Between All Equivalent Pairs / Total Resonance Positions",
          "Covalent Bond Properties:  Higher Bond Order => Shorter Bond Length & Higher Bond Enthalpy"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Sigma vs Pi Bond Essentials",
            "body": "Head-on σ overlap is stronger than sideways π overlap and permits free rotation around the bond axis. A π bond restricts rotation (creating cis-trans isomerism) and never forms without an underlying σ bond."
          }
        ],
        "tables": [
          {
            "caption": "Octet Rule Exceptions & Resonance Bond Orders (JEE Favorites)",
            "headers": [
              "Category / Species",
              "Key Structural Feature",
              "Bond Order / Notes"
            ],
            "rows": [
              [
                "Incomplete Octet",
                "BeCl₂ (4e⁻), BF₃ (6e⁻), AlCl₃ (6e⁻)",
                "Act as strong Lewis acids"
              ],
              [
                "Expanded Octet",
                "PCl₅ (10e⁻), SF₆ (12e⁻), IF₇ (14e⁻)",
                "Period 3+ elements only"
              ],
              [
                "Odd-Electron Molecules",
                "NO (11e⁻), NO₂ (17e⁻), ClO₂ (19e⁻)",
                "Paramagnetic; NO₂ dimerizes to N₂O₄"
              ],
              [
                "CO₃²⁻ / NO₃⁻",
                "3 equivalent resonance forms",
                "C–O / N–O Bond Order = 4/3 = 1.33"
              ],
              [
                "SO₄²⁻ / ClO₄⁻",
                "4 equivalent resonance forms",
                "S–O = 1.50; Cl–O = 1.75"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Calculate the formal charge on the central oxygen atom and terminal single-bonded oxygen atom in ozone (O₃).",
            "hint": "In O=O⁺–O⁻: central O has 6 - 2 - (6/2) = +1; single-bonded terminal O has 6 - 6 - (2/2) = -1; double-bonded terminal O has 0."
          },
          {
            "level": "JEE Main",
            "q": "Compare the P–O bond order in PO₄³⁻, S–O bond order in SO₄²⁻, and Cl–O bond order in ClO₄⁻.",
            "hint": "PO₄³⁻ has 5 bonds over 4 positions (1.25), SO₄²⁻ has 6/4 = 1.50, and ClO₄⁻ has 7/4 = 1.75. Hence bond length: P–O > S–O > Cl–O."
          }
        ]
      },
      {
        "heading": "3. VSEPR Theory & Molecular Geometry",
        "paragraphs": [
          "Valence Shell Electron Pair Repulsion (VSEPR) theory predicts 3D molecular shapes by minimizing repulsions among electron domains around the central atom in the strict strength order: Lone Pair–Lone Pair (lp–lp) > Lone Pair–Bond Pair (lp–bp) > Bond Pair–Bond Pair (bp–bp).",
          "Multiple bonds (double/triple) count as a SINGLE electron domain for geometry, though they occupy slightly more angular space than single bonds. In trigonal bipyramidal (sp³d) geometries, lone pairs ALWAYS occupy EQUATORIAL positions (only two 90° repulsions), while more electronegative atoms prefer AXIAL positions (Bent’s Rule)."
        ],
        "tables": [
          {
            "caption": "Master VSEPR Shapes & Examples",
            "headers": [
              "Steric No. (bp + lp)",
              "Hybridization",
              "Molecular Shape",
              "Classic JEE Examples"
            ],
            "rows": [
              [
                "2 (2 + 0)",
                "sp",
                "Linear (180°)",
                "BeCl₂, CO₂, C₂H₂, I₃⁻"
              ],
              [
                "3 (3 + 0 / 2 + 1)",
                "sp²",
                "Trigonal Planar / Bent",
                "BF₃, SO₃ / SO₂, O₃, SnCl₂"
              ],
              [
                "4 (4+0 / 3+1 / 2+2)",
                "sp³",
                "Tetrahedral / Pyramidal / Bent",
                "CH₄ / NH₃ (107°) / H₂O (104.5°)"
              ],
              [
                "5 (5+0 / 4+1 / 3+2 / 2+3)",
                "sp³d",
                "TBP / See-saw / T-shape / Linear",
                "PCl₅ / SF₄ / ClF₃ / XeF₂, I₃⁻"
              ],
              [
                "6 (6+0 / 5+1 / 4+2)",
                "sp³d²",
                "Octahedral / Sq. Pyr. / Sq. Planar",
                "SF₆ / BrF₅, XeOF₄ / XeF₄, ICl₄⁻"
              ],
              [
                "7 (7+0 / 6+1)",
                "sp³d³",
                "Pentagonal Bipyramidal / Distorted Oct.",
                "IF₇ / XeF₆"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Predict the shapes of XeF₂, XeF₄, XeOF₄, and XeO₃ using VSEPR theory.",
            "hint": "XeF₂ (2bp+3lp): Linear. XeF₄ (4bp+2lp): Square planar. XeOF₄ (5bp+1lp): Square pyramidal. XeO₃ (3bp+1lp): Trigonal pyramidal."
          }
        ]
      },
      {
        "heading": "4. Valence Bond Theory & Hybridization (sp, sp², sp³, sp³d, sp³d²)",
        "paragraphs": [
          "Hybridization mixes atomic orbitals of nearly equal energy on the central atom to create identical, strongly directional hybrid orbitals. Compute Steric Number (SN) instantaneously as SN = (1/2) * (Valence e^- of central atom + Monovalent atoms - Cation charge + Anion charge).",
          "Drago’s Rule explains a favorite JEE exception: Period 3+ hydrides with low electronegativity difference (PH₃, AsH₃, H₂S, H₂Se) undergo negligible hybridization, bonding via nearly pure p-orbitals with bond angles close to 90°!"
        ],
        "formulas": [
          "Steric Number Shortcut:  SN = (1/2) * (V + M - C + A)",
          "s-Character & Electronegativity:  sp (50%) > sp2 (33.3%) > sp3 (25%)",
          "Bent Rule:  More electronegative substituents prefer orbitals with LESS s-character (longer axial bonds in PCl5)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why is the axial P–Cl bond longer than the equatorial P–Cl bond in PCl₅, and what happens to PCl₅ in the solid state?",
            "hint": "Axial bonds suffer three 90° repulsions vs two for equatorial (and use p_z d_z² hybrid character). In the solid state, PCl₅ exists as ionic [PCl₄]⁺ (sp³, tetrahedral) and [PCl₆]⁻ (sp³d², octahedral)!"
          }
        ]
      },
      {
        "heading": "5. Molecular Orbital Theory (MOT) & Bond Order",
        "paragraphs": [
          "MOT combines atomic orbitals linearly across the entire molecule into lower-energy Bonding MOs and higher-energy Antibonding MOs (*). It triumphantly explains the paramagnetism of O₂ (two unpaired electrons in pi*2p) and the existence of fractional-bond-order ions like H₂⁺ and O₂⁻.",
          "Crucial s–p mixing energy crossover: up to 14 electrons (B₂, C₂, N₂), pi_2p lies BELOW sigma_2p_z; for >14 electrons (O₂, F₂, Ne₂), sigma_2p_z drops BELOW pi_2p!"
        ],
        "formulas": [
          "Bond Order:  BO = (1/2) * (N_bonding - N_antibonding)",
          "14-Electron Peak Shortcut:  14e^- (N2, CO, CN^-) -> BO = 3.0; each +/- 1 electron drops BO by 0.5!",
          "O2 Family Bond Order & Magnetism:  O2^+ (2.5, para) > O2 (2.0, para) > O2^- (1.5, para) > O2^2- (1.0, dia)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "B₂ Is Paramagnetic While C₂ Is Diamagnetic (Pure π Bond!)",
            "body": "Because of s–p mixing, B₂ (10e⁻) puts 2 electrons singly into degenerate π_2p orbitals (paramagnetic, 1 π bond), while C₂ (12e⁻) fills both π_2p orbitals (diamagnetic, BO = 2 consisting of TWO π bonds and NO σ bond!)."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Arrange O₂, O₂⁺, O₂⁻, and O₂²⁻ in increasing order of O–O bond length.",
            "hint": "Higher bond order = shorter bond length. BO: O₂⁺ (2.5) > O₂ (2.0) > O₂⁻ (1.5) > O₂²⁻ (1.0). Thus bond length: O₂⁺ < O₂ < O₂⁻ < O₂²⁻."
          }
        ]
      },
      {
        "heading": "6. Dipole Moment & Hydrogen Bonding",
        "paragraphs": [
          "Dipole moment mu = q * d (1 Debye = 3.336 × 10^-30 C·m) is a vector quantity pointing from positive to negative center (or atom to lone pair). Symmetrical molecules (CO₂, BF₃, CCl₄, PCl₅, SF₆, XeF₄) have zero net dipole moment despite polar bonds.",
          "Hydrogen bonding occurs when H is covalently bonded to strongly electronegative, small F, O, or N atoms. Intermolecular H-bonding raises boiling point and water solubility (H₂O > HF > NH₃; p-nitrophenol), whereas Intramolecular H-bonding lowers boiling point and makes ortho-nitrophenol steam-volatile!"
        ],
        "formulas": [
          "Dipole Moment:  mu = q * d  |  % Ionic Character = (mu_observed / mu_calculated) * 100",
          "NH3 vs NF3 Dipole Trap:  mu(NH3) = 1.47 D  >>  mu(NF3) = 0.23 D  (lone pair opposes N-F dipoles!)",
          "Hydride Boiling Point Order:  H2O > HF > NH3  (H2O forms up to 4 H-bonds per molecule)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why does ice float on liquid water, and why is o-nitrophenol more volatile than p-nitrophenol?",
            "hint": "Ice forms an open tetrahedral H-bonded cage with empty spaces (lower density than liquid water). o-Nitrophenol forms intramolecular H-bonds (chelation), weakening intermolecular attraction and increasing volatility."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-04-thermodynamics-notes",
    "slug": "jee-chem-chemical-thermodynamics-notes",
    "chapterSlug": "chemical-thermodynamics",
    "number": "04",
    "subject": "Chemistry",
    "unitId": "physical",
    "title": "Chemical Thermodynamics",
    "summary": "IUPAC first law, reversible/irreversible work, enthalpy & ΔH–ΔU relations, Hess’s law & bond enthalpies, entropy, and Gibbs free energy spontaneity.",
    "topics": [
      "System, Surroundings & First Law of Thermodynamics",
      "Work, Heat & Enthalpy (ΔH vs ΔU)",
      "Thermochemistry, Hess's Law & Bond Enthalpies",
      "Entropy & Second Law of Thermodynamics",
      "Gibbs Free Energy & Spontaneity Criteria",
      "Third Law of Thermodynamics & Standard Thermodynamic Relations"
    ],
    "tags": [
      "Physical Chemistry",
      "Thermodynamics",
      "Hess Law",
      "Gibbs Energy",
      "Entropy"
    ],
    "notesTitle": "Chemical Thermodynamics Complete Notes",
    "notesDescription": "Complete JEE Physical Chemistry notes covering IUPAC first law conventions, reversible & irreversible expansion work, ΔH = ΔU + Δn_g RT, Hess’s law & Kirchhoff equation, entropy, and Gibbs free energy spontaneity.",
    "notesDate": "2026-12-03T12:00:00.000Z",
    "sections": [
      {
        "heading": "1. System, Surroundings & First Law of Thermodynamics",
        "paragraphs": [
          "Distinguish Extensive properties (additive with mass/moles: V, U, H, S, G, heat capacity C) from Intensive properties (mass-independent: T, P, density, molar heat capacity C_m, EMF E°). The ratio of any two extensive properties is always intensive.",
          "Under IUPAC Chemistry convention, energy entering the system is positive: Delta U = q + w, where w = -Integral(P_ext dV) is work done ON the system."
        ],
        "formulas": [
          "IUPAC First Law:  Delta U = q + w   (q > 0 absorbed, w > 0 work done ON system)",
          "Irreversible Expansion against Constant P_ext:  w = -P_ext * (V2 - V1)",
          "Reversible Isothermal Ideal Gas Work:  w_rev = -n*R*T*ln(V2/V1) = -2.303*n*R*T*log10(P1/P2)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "2 moles of an ideal gas expand isothermally and reversibly from 10 L to 20 L at 300 K. Find q, w, and ΔU (ln 2 = 0.693).",
            "hint": "Isothermal ideal gas => ΔU = 0. w = -2 × 8.314 × 300 × 0.693 ≈ -3.46 kJ. Hence q = -w = +3.46 kJ."
          }
        ]
      },
      {
        "heading": "2. Work, Heat & Enthalpy (ΔH vs ΔU)",
        "paragraphs": [
          "Constant-volume calorimetry (bomb calorimeter) directly measures Delta U = q_v, whereas open constant-pressure lab reactions measure Enthalpy Change Delta H = q_p, defined via the state function H = U + PV.",
          "For reactions involving ideal gases at constant temperature, Delta H and Delta U are linked strictly by the change in GASEOUS moles Delta n_g = n_products(g) - n_reactants(g) (ignore solids and liquids!)."
        ],
        "formulas": [
          "Enthalpy Definition:  H = U + P*V  =>  Delta H = Delta U + Delta(P*V)",
          "Ideal Gas Reaction Link:  Delta H = Delta U + Delta n_g * R * T",
          "Kirchhoff Equation (Temp. Dependence of Delta H):  Delta H(T2) - Delta H(T1) = Delta C_p * (T2 - T1)",
          "Reversible vs Irreversible Expansion Magnitude:  |w_rev| > |w_irrev|  (free expansion: w = 0)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "For the combustion of 1 mole of liquid benzene (C₆H₆) at 300 K, ΔU = -3264 kJ/mol. Calculate ΔH (R = 8.3 J/mol·K).",
            "hint": "C₆H₆(l) + 15/2 O₂(g) → 6 CO₂(g) + 3 H₂O(l). Δn_g = 6 - 7.5 = -1.5. ΔH = -3264 + (-1.5)(8.3×10⁻³)(300) ≈ -3267.7 kJ/mol."
          }
        ]
      },
      {
        "heading": "3. Thermochemistry, Hess's Law & Bond Enthalpies",
        "paragraphs": [
          "Because enthalpy H is a state function, Hess’s Law guarantees that total reaction enthalpy Delta H is identical whether a reaction occurs in one step or multiple steps—allowing algebraic addition/subtraction of thermochemical equations.",
          "Pay razor-sharp attention to formula direction: Formation enthalpy uses (Products - Reactants), whereas Combustion enthalpy and Bond dissociation enthalpy use (Reactants - Products)!"
        ],
        "formulas": [
          "From Formation Enthalpies:  Delta H_rxn = Sum Delta H_f°(Products) - Sum Delta H_f°(Reactants)",
          "From Combustion Enthalpies:  Delta H_rxn = Sum Delta H_c°(Reactants) - Sum Delta H_c°(Products)",
          "From Bond Enthalpies (Gaseous):  Delta H_rxn = Sum BE(Bonds Broken) - Sum BE(Bonds Formed)",
          "Strong Acid + Strong Base Neutralization:  Delta H_neut = -57.1 kJ/eq  (HF is MORE exothermic: -68.6 kJ/eq due to F^- hydration!)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Reference States Have ΔH_f° = 0",
            "body": "Standard enthalpy of formation is zero ONLY for the most stable allotrope at 1 bar, 298 K: C(graphite), S(rhombic), P(white — IUPAC convention!), O₂(g), Br₂(l), I₂(s). It is NON-ZERO for C(diamond) or O₃(g)."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Resonance energy of benzene is calculated by comparing experimental hydrogenation enthalpy (-208 kJ/mol) with 3 × cyclohexene hydrogenation (-120 kJ/mol). Find its magnitude.",
            "hint": "Expected for 3 isolated double bonds = 3 × (-120) = -360 kJ/mol. Resonance stabilization energy = |-360 - (-208)| = 152 kJ/mol."
          }
        ]
      },
      {
        "heading": "4. Entropy & Second Law of Thermodynamics",
        "paragraphs": [
          "Entropy S measures microscopic randomness (S_gas >> S_liquid > S_solid). Any reaction producing more moles of gas (Delta n_g > 0), dissolving a crystalline solid, or raising temperature increases entropy.",
          "The Second Law demands Delta S_total = Delta S_sys + Delta S_surr > 0 for every spontaneous process. For an isothermal reservoir at T, Delta S_surr = -Delta H_sys / T."
        ],
        "formulas": [
          "Ideal Gas Entropy Change:  Delta S = n*C_v*ln(T2/T1) + n*R*ln(V2/V1) = n*C_p*ln(T2/T1) - n*R*ln(P2/P1)",
          "Phase Transition (Trouton Rule for Boiling):  Delta S_vap = Delta H_vap / T_b ≈ 88 J/(mol·K)",
          "Entropy of Mixing Ideal Gases (const T, P):  Delta S_mix = -R * Sum(n_i * ln X_i) > 0"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Calculate ΔS when 1 mole of liquid water vaporizes reversibly at 373 K (ΔH_vap = 40.66 kJ/mol).",
            "hint": "ΔS_vap = ΔH_vap / T = 40660 / 373 ≈ +109 J/(mol·K) (higher than Trouton’s 88 due to H-bonding in liquid water)."
          }
        ]
      },
      {
        "heading": "5. Gibbs Free Energy & Spontaneity Criteria",
        "paragraphs": [
          "Gibbs Free Energy G = H - TS converts the universe-wide Second Law criterion into a single system-only check at constant T and P: Delta G < 0 (spontaneous), Delta G = 0 (equilibrium), Delta G > 0 (non-spontaneous).",
          "Standard Gibbs change Delta G° connects thermodynamics directly to chemical equilibrium (Delta G° = -R T ln K_eq) and electrochemistry (Delta G° = -n F E°_cell), while -Delta G equals maximum non-PV (useful electrical) work."
        ],
        "formulas": [
          "Gibbs-Helmholtz Relation:  Delta G = Delta H - T * Delta S",
          "Reaction Quotient & Equilibrium:  Delta G = Delta G^o + R*T*ln(Q),   Delta G^o = -2.303*R*T*log10(K_eq)",
          "Equilibrium Crossover Temp (same sign Delta H & Delta S):  T_eq = Delta H / Delta S"
        ],
        "tables": [
          {
            "caption": "Spontaneity Sign Matrix (ΔG = ΔH - TΔS)",
            "headers": [
              "ΔH",
              "ΔS",
              "ΔG = ΔH - TΔS",
              "Spontaneity Behavior"
            ],
            "rows": [
              [
                "-",
                "+",
                "Always Negative",
                "Spontaneous at ALL temperatures"
              ],
              [
                "+",
                "-",
                "Always Positive",
                "Non-spontaneous at ALL temperatures"
              ],
              [
                "-",
                "-",
                "Negative at Low T",
                "Spontaneous below T = ΔH/ΔS (enthalpy-driven)"
              ],
              [
                "+",
                "+",
                "Negative at High T",
                "Spontaneous above T = ΔH/ΔS (entropy-driven)"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A reaction has ΔH = +40 kJ/mol and ΔS = +100 J/(mol·K). Above what temperature does it become spontaneous?",
            "hint": "Convert units consistently! T_eq = ΔH / ΔS = 40000 / 100 = 400 K. Spontaneous for all T > 400 K."
          }
        ]
      },
      {
        "heading": "6. Third Law of Thermodynamics & Standard Thermodynamic Relations",
        "paragraphs": [
          "The Third Law states that the absolute entropy of a perfectly ordered crystalline substance approaches ZERO at absolute zero temperature (0 K). Consequently, unlike absolute U or H, absolute molar entropies S° can be determined experimentally.",
          "For JEE Advanced conceptual checks, keep the fundamental differential relations (dG = V dP - S dT) and Joule-Thomson inversion temperature in sight."
        ],
        "formulas": [
          "Fundamental Gibbs Differential:  dG = V*dP - S*dT  =>  (dG/dT)_P = -S,   (dG/dP)_T = V",
          "Gibbs-Helmholtz Derivative Form:  d(Delta G / T) / dT = -Delta H / T^2",
          "Residual Entropy (imperfect crystal at 0 K):  S_0 = k_B * ln(W)   (e.g., CO, N2O)"
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "Explain why a crystal of CO exhibits small non-zero residual entropy even as T → 0 K.",
            "hint": "CO has nearly zero dipole moment and similar C/O sizes, freezing in random CO / OC orientations (W = 2 per molecule), giving residual entropy ≈ R ln 2 ≈ 5.76 J/(mol·K)."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-05-solutions-notes",
    "slug": "jee-chem-solutions-notes",
    "chapterSlug": "solutions",
    "number": "05",
    "subject": "Chemistry",
    "unitId": "physical",
    "title": "Solutions",
    "summary": "Henry’s law, Raoult’s law & ideal/non-ideal azeotropes, vapour pressure lowering, boiling/freezing point colligative shifts, osmotic pressure, and van ’t Hoff factor.",
    "topics": [
      "Solubility & Henry's Law",
      "Vapour Pressure & Raoult's Law (Ideal & Non-Ideal Solutions)",
      "Relative Lowering of Vapour Pressure & Boiling Point Elevation",
      "Freezing Point Depression & Osmotic Pressure",
      "Abnormal Molar Mass & van 't Hoff Factor (i)"
    ],
    "tags": [
      "Physical Chemistry",
      "Solutions",
      "Raoult Law",
      "Colligative Properties",
      "van t Hoff"
    ],
    "notesTitle": "Solutions Complete Notes",
    "notesDescription": "Complete JEE Physical Chemistry notes covering Henry’s law, Raoult’s law & azeotropes, all four colligative properties (RLVP, ΔTb, ΔTf, π), and van ’t Hoff factor for dissociation and association.",
    "notesDate": "2026-12-03T13:00:00.000Z",
    "sections": [
      {
        "heading": "1. Solubility & Henry's Law",
        "paragraphs": [
          "Gas solubility in liquids increases with pressure and DECREASES with rising temperature (gas dissolution is exothermic, explaining why aquatic species prefer cold water). Henry’s Law states p = K_H * x_gas, where higher K_H means LOWER solubility at the same partial pressure.",
          "Applications include carbonated beverages, scuba diving decompression sickness (\"bends\", mitigated by helium-diluted tanks because He has high K_H and low blood solubility), and high-altitude anoxia."
        ],
        "formulas": [
          "Henry's Law:  p_gas = K_H * X_gas   (Higher K_H => Lower solubility; K_H increases with T)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "At 298 K, K_H for N₂ is 76.5 kbar and for O₂ is 34.9 kbar in water. Which gas is more soluble in water at equal pressure?",
            "hint": "Solubility x = p / K_H is inversely proportional to K_H. Since O₂ has smaller K_H, O₂ is more than twice as soluble as N₂."
          }
        ]
      },
      {
        "heading": "2. Vapour Pressure & Raoult's Law (Ideal & Non-Ideal Solutions)",
        "paragraphs": [
          "For volatile liquid mixtures, Raoult’s Law gives P_A = P_A^o * X_A and P_total = P_A^o X_A + P_B^o X_B. In the vapour phase above an ideal mixture, Dalton’s law gives mole fraction Y_A = P_A / P_total—always richer in the MORE volatile component!",
          "Real mixtures deviate from Raoult’s law: Positive deviation (A–B weaker than A–A/B–B, Delta H_mix > 0, Delta V_mix > 0) forms MINIMUM-boiling azeotropes (ethanol + water); Negative deviation (A–B stronger, Delta H_mix < 0, Delta V_mix < 0) forms MAXIMUM-boiling azeotropes (HNO₃ + water, acetone + chloroform)."
        ],
        "formulas": [
          "Raoult's Law:  P_total = P_A^o * X_A + P_B^o * X_B = P_B^o + (P_A^o - P_B^o)*X_A",
          "Vapour Composition Relation:  1 / P_total = Y_A / P_A^o + Y_B / P_B^o"
        ],
        "tables": [
          {
            "caption": "Ideal vs Positive vs Negative Deviation Solutions",
            "headers": [
              "Type",
              "ΔH_mix & ΔV_mix",
              "Azeotrope Formed",
              "Classic Examples"
            ],
            "rows": [
              [
                "Ideal Solution",
                "ΔH = 0, ΔV = 0",
                "None (separable)",
                "Benzene + Toluene, n-Hexane + n-Heptane"
              ],
              [
                "Positive Deviation",
                "ΔH > 0, ΔV > 0",
                "Minimum-boiling",
                "Ethanol + Water, Ethanol + Acetone, CS₂ + Acetone"
              ],
              [
                "Negative Deviation",
                "ΔH < 0, ΔV < 0",
                "Maximum-boiling",
                "Chloroform + Acetone (H-bond!), H₂O + HNO₃, H₂O + HCl"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Liquids A (P°_A = 100 torr) and B (P°_B = 300 torr) form an equimolar ideal solution. Find the mole fraction of A in the vapour phase.",
            "hint": "P_A = 100 × 0.5 = 50 torr; P_B = 300 × 0.5 = 150 torr; P_total = 200 torr => Y_A = 50 / 200 = 0.25."
          }
        ]
      },
      {
        "heading": "3. Relative Lowering of Vapour Pressure & Boiling Point Elevation",
        "paragraphs": [
          "Adding a non-volatile solute lowers solvent vapour pressure because fewer solvent molecules occupy the surface, requiring a higher temperature to reach 1 atm—Elevation of Boiling Point Delta T_b.",
          "Colligative properties depend SOLELY on the number of solute particles, never on their chemical identity. Notice the exact form of RLVP: (P^o - P_s) / P_s = n_solute / n_solvent holds cleanly even for concentrated solutions!"
        ],
        "formulas": [
          "RLVP (Exact):  (P^o - P_s) / P^o = X_solute  |  (P^o - P_s) / P_s = n_solute / n_solvent",
          "Boiling Point Elevation:  Delta T_b = i * K_b * m",
          "Ebullioscopic Constant:  K_b = R * M_solvent * T_b^2 / (1000 * Delta H_vap)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "18 g of glucose (M = 180) is dissolved in 1 kg of water (K_b = 0.52 K·kg/mol). Calculate the boiling point of the solution at 1 atm.",
            "hint": "m = (18/180) / 1 = 0.1 mol/kg. ΔT_b = 1 × 0.52 × 0.1 = 0.052 K => T_b = 373.202 K (100.052 °C)."
          }
        ]
      },
      {
        "heading": "4. Freezing Point Depression & Osmotic Pressure",
        "paragraphs": [
          "Dissolved solutes lower the freezing point of the solvent (Delta T_f = i K_f m, used in road de-icing salts and ethylene glycol car antifreeze) because pure solid solvent freezes out first at lower vapour pressure.",
          "Osmotic pressure pi = i C R T is the gold-standard method for measuring molar masses of biomolecules and polymers because it gives large, easily measurable pressures at room temperature without denaturing the macromolecule."
        ],
        "formulas": [
          "Freezing Point Depression:  Delta T_f = i * K_f * m   (Water: K_f = 1.86, K_b = 0.52 K·kg/mol)",
          "Osmotic Pressure:  pi = i * C * R * T = i * (n / V) * R * T",
          "Isotonic Solutions (Same T):  i1 * C1 = i2 * C2  (Zero net osmosis)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Calculate the osmotic pressure at 300 K of an aqueous solution containing 1.5 g urea (M = 60) in 250 mL of solution (R = 0.0821 L·atm/mol·K).",
            "hint": "n = 1.5/60 = 0.025 mol; C = 0.025 / 0.25 = 0.1 M. π = 1 × 0.1 × 0.0821 × 300 = 2.463 atm."
          }
        ]
      },
      {
        "heading": "5. Abnormal Molar Mass & van 't Hoff Factor (i)",
        "paragraphs": [
          "Electrolytes dissociate into multiple ions (NaCl -> Na⁺ + Cl⁻, i > 1), while carboxylic acids in non-polar solvents like benzene dimerize via H-bonding (2 CH₃COOH <=> (CH₃COOH)₂, i < 1). Neglecting i yields abnormally small or abnormally large apparent molar masses.",
          "Always multiply EVERY colligative equation by i = M_normal / M_observed to stay 100% accurate across electrolytes and associating solutes."
        ],
        "formulas": [
          "van 't Hoff Factor:  i = Observed Colligative Property / Normal Value = M_normal / M_observed",
          "Dissociation (1 -> n ions, degree alpha):  i = 1 + (n - 1)*alpha  =>  alpha = (i - 1) / (n - 1)",
          "Association (n -> 1 polymer, degree beta):  i = 1 - (1 - 1/n)*beta  =>  beta = (1 - i) / (1 - 1/n)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "0.1 M aqueous K₄[Fe(CN)₆] is 50% dissociated at 300 K. Find its van ’t Hoff factor i.",
            "hint": "K₄[Fe(CN)₆] gives 4 K⁺ + [Fe(CN)₆]⁴⁻, so n = 5 ions! i = 1 + (5 - 1)(0.5) = 1 + 2 = 3.0."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-06-equilibrium-notes",
    "slug": "jee-chem-equilibrium-notes",
    "chapterSlug": "equilibrium",
    "number": "06",
    "subject": "Chemistry",
    "unitId": "physical",
    "title": "Equilibrium",
    "summary": "Chemical equilibrium Kp/Kc, reaction quotient & Le Chatelier’s principle, acid-base theories & Ostwald dilution, pH & salt hydrolysis, buffers, and solubility product Ksp.",
    "topics": [
      "Law of Mass Action & Equilibrium Constants (Kp and Kc)",
      "Reaction Quotient (Q), ΔG° & Le Chatelier's Principle",
      "Acids, Bases & Ostwald Dilution Law",
      "pH Scale, Hydrolysis of Salts & Common Ion Effect",
      "Buffer Solutions & Henderson-Hasselbalch Equation",
      "Solubility Product (Ksp) & Selective Precipitation"
    ],
    "tags": [
      "Physical Chemistry",
      "Equilibrium",
      "Ionic Equilibrium",
      "Buffers",
      "Ksp",
      "pH"
    ],
    "notesTitle": "Equilibrium Complete Notes: Chemical & Ionic Equilibrium",
    "notesDescription": "Complete JEE Chemistry notes covering all 6 Equilibrium topics: Kp/Kc & vapour density degree of dissociation, Le Chatelier’s principle, Ostwald dilution, pH & salt hydrolysis, Henderson buffers, and Ksp precipitation.",
    "notesDate": "2026-12-03T14:00:00.000Z",
    "sections": [
      {
        "heading": "1. Law of Mass Action & Equilibrium Constants (Kp and Kc)",
        "paragraphs": [
          "At dynamic chemical equilibrium, forward and reverse rates equalize and concentrations stay constant. Remember two cardinal rules: pure solids and pure liquids have activity = 1 (omitted from K), and K depends ONLY on temperature T (NEVER on pressure, volume, initial concentration, or catalyst!).",
          "For dissociating gases like PCl₅(g) <=> PCl₃(g) + Cl₂(g), abnormal vapour density directly reveals degree of dissociation alpha = (D - d) / [(n - 1) d]."
        ],
        "formulas": [
          "Kp-Kc Link:  K_p = K_c * (R*T)^(Delta n_g)   [use R = 0.0821 L·atm/(mol·K) when P in atm]",
          "Stoichiometry Scaling:  Reverse rxn -> 1/K  |  Multiply by n -> K^n  |  Add rxns -> K1 * K2",
          "Vapour Density Dissociation:  alpha = (D_theoretical - d_observed) / [(n - 1) * d_observed]"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "For PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), Kp = 2 atm. At what total pressure P will PCl₅ be 50% dissociated?",
            "hint": "K_p = α² P / (1 - α²). For α = 0.5: 2 = (0.25 P) / 0.75 = P / 3 => P = 6 atm."
          }
        ]
      },
      {
        "heading": "2. Reaction Quotient (Q), ΔG° & Le Chatelier's Principle",
        "paragraphs": [
          "Comparing Reaction Quotient Q against K predicts spontaneous direction immediately: Q < K proceeds forward, Q > K proceeds backward, and Q = K is equilibrium. Temperature shifts K strictly according to the van ’t Hoff equation.",
          "By Le Chatelier’s Principle, an equilibrium shifts to partially counter an imposed stress. Adding an INERT GAS has zero effect at constant volume, while at constant pressure it increases volume and shifts equilibrium toward MORE gaseous moles (just like lowering pressure!)."
        ],
        "formulas": [
          "van 't Hoff Equation:  log10(K2 / K1) = (Delta H^o / (2.303*R)) * (1/T1 - 1/T2)",
          "Temp. Rule:  Endothermic (Delta H > 0) => K increases with T  |  Exothermic (Delta H < 0) => K decreases with T"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "In the Haber process N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH < 0), how do high pressure and adding argon at constant volume affect NH₃ yield?",
            "hint": "Δn_g = -2 < 0, so high pressure favors forward (more NH₃). Adding inert argon at constant volume does NOT change partial pressures, so zero shift."
          }
        ]
      },
      {
        "heading": "3. Acids, Bases & Ostwald Dilution Law",
        "paragraphs": [
          "Three complementary definitions govern acid-base chemistry: Arrhenius (H⁺/OH⁻ in water), Brønsted-Lowry (proton donor/acceptor—conjugate acid-base pairs differ by one H⁺), and Lewis (electron-pair acceptor acid like BF₃, AlCl₃ / donor base like NH₃, H₂O).",
          "For weak monoprotic acids/bases, Ostwald’s Dilution Law gives alpha = sqrt(K_a / C) when alpha < 0.05, showing that dilution INCREASES degree of ionization while still lowering [H⁺] = sqrt(K_a * C)."
        ],
        "formulas": [
          "Conjugate Pair Product (25°C):  K_a * K_b = K_w = 10^-14   <=>   pK_a + pK_b = 14",
          "Weak Acid Approximation (alpha < 0.05):  alpha = sqrt(K_a / C),   [H^+] = sqrt(K_a * C),   pH = (1/2)*(pK_a - log10 C)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the pH of a 10⁻⁸ M aqueous HCl solution at 25°C.",
            "hint": "Never write pH = 8 for an acid! Include water’s [H⁺]: [H⁺]([H⁺] - 10⁻⁸) = 10⁻¹⁴ => [H⁺] ≈ 1.05 × 10⁻⁷ M => pH ≈ 6.98."
          }
        ]
      },
      {
        "heading": "4. pH Scale, Hydrolysis of Salts & Common Ion Effect",
        "paragraphs": [
          "Water self-ionization is ENDOTHERMIC, so raising temperature increases K_w and lowers neutral pH below 7 (e.g., at 90°C, neutral water has pH ≈ 6.1, yet remains strictly neutral because [H⁺] = [OH⁻]!).",
          "Salts of weak acids/bases hydrolyze in water shifting pH away from 7. Memorize the exact pH table for the four salt categories alongside the Common Ion Effect (adding a strong electrolyte sharing an ion suppresses weak electrolyte dissociation)."
        ],
        "tables": [
          {
            "caption": "Salt Hydrolysis pH Formulas at 25°C (C = Salt Concentration)",
            "headers": [
              "Salt Type",
              "Example",
              "Nature",
              "pH Formula"
            ],
            "rows": [
              [
                "Strong Acid + Strong Base",
                "NaCl, KNO₃",
                "Neutral (no hydrolysis)",
                "pH = 7"
              ],
              [
                "Weak Acid + Strong Base",
                "CH₃COONa, KCN",
                "Basic (anionic)",
                "pH = 7 + ½(pK_a + log C)"
              ],
              [
                "Strong Acid + Weak Base",
                "NH₄Cl, FeCl₃",
                "Acidic (cationic)",
                "pH = 7 - ½(pK_b + log C)"
              ],
              [
                "Weak Acid + Weak Base",
                "CH₃COONH₄",
                "Depends on K_a vs K_b",
                "pH = 7 + ½(pK_a - pK_b)  [independent of C!]"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Calculate the pH of 0.1 M aqueous CH₃COONa at 25°C given pK_a(CH₃COOH) = 4.74.",
            "hint": "Weak acid + strong base salt: pH = 7 + ½(4.74 + log(0.1)) = 7 + ½(3.74) = 8.87."
          }
        ]
      },
      {
        "heading": "5. Buffer Solutions & Henderson-Hasselbalch Equation",
        "paragraphs": [
          "A buffer solution resists drastic pH shifts upon dilution or small additions of strong acid/base. Acidic buffers pair a weak acid with its conjugate salt (CH₃COOH + CH₃COONa); basic buffers pair a weak base with its salt (NH₄OH + NH₄Cl).",
          "Buffer capacity peaks when [Salt] = [Acid] (i.e., pH = pK_a), with an effective buffering window of pK_a +/- 1."
        ],
        "formulas": [
          "Acidic Buffer:  pH = pK_a + log10([Salt] / [Acid])",
          "Basic Buffer:  pOH = pK_b + log10([Salt] / [Base]),   pH = 14 - pOH",
          "Titration Half-Equivalence Point:  pH = pK_a  (exactly half neutralized!)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "50 mL of 0.2 M CH₃COOH (pK_a = 4.76) is mixed with 25 mL of 0.2 M NaOH. Calculate the pH of the resulting solution.",
            "hint": "Initial mmol: acid = 10, NaOH = 5. After neutralization: 5 mmol CH₃COOH + 5 mmol CH₃COONa => [Salt]/[Acid] = 1 => pH = pK_a = 4.76."
          }
        ]
      },
      {
        "heading": "6. Solubility Product (Ksp) & Selective Precipitation",
        "paragraphs": [
          "For a sparingly soluble salt A_x B_y(s) <=> x A^(y+) + y B^(x-), the solubility product K_sp = [A^(y+)]^x [B^(x-)]^y = x^x y^y s^(x+y). Comparing the Ionic Product Q_ip against K_sp predicts precipitation: Q_ip > K_sp precipitates; Q_ip < K_sp stays unsaturated.",
          "Presence of a common ion drastically reduces solubility s (used in qualitative Group II vs Group IV sulfide precipitation via pH control!)."
        ],
        "formulas": [
          "AB (AgCl):  K_sp = s^2  |  AB2 (PbCl2, CaF2):  K_sp = 4*s^3  |  AB3 (Al(OH)3):  K_sp = 27*s^4  |  A2B3 (Ca3(PO4)2):  K_sp = 108*s^5",
          "Common Ion Solubility (AgCl in C molar NaCl):  s_new ≈ K_sp / C"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the molar solubility of AgCl (K_sp = 1.8 × 10⁻¹⁰) in 0.1 M NaCl solution.",
            "hint": "K_sp = s(0.1 + s) ≈ 0.1 s => s = 1.8 × 10⁻¹⁰ / 0.1 = 1.8 × 10⁻⁹ M."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-07-electrochemistry-notes",
    "slug": "jee-chem-redox-reactions-and-electrochemistry-notes",
    "chapterSlug": "redox-reactions-and-electrochemistry",
    "number": "07",
    "subject": "Chemistry",
    "unitId": "physical",
    "title": "Redox Reactions and Electrochemistry",
    "summary": "Oxidation numbers & redox n-factor, galvanic cells & E°, Nernst equation, molar conductance & Kohlrausch’s law, Faraday’s electrolysis laws, and batteries/corrosion.",
    "topics": [
      "Oxidation Number & Balancing Redox Reactions",
      "Galvanic Cells & Standard Electrode Potential (E°)",
      "Nernst Equation & Equilibrium Constant from E°cell",
      "Conductance, Molar Conductivity & Kohlrausch's Law",
      "Electrolysis & Faraday's Laws",
      "Batteries, Fuel Cells & Corrosion"
    ],
    "tags": [
      "Physical Chemistry",
      "Electrochemistry",
      "Nernst Equation",
      "Redox",
      "Kohlrausch"
    ],
    "notesTitle": "Redox Reactions and Electrochemistry Complete Notes",
    "notesDescription": "Complete JEE Chemistry notes covering oxidation states & redox equivalents, galvanic cells & electrochemical series, Nernst equation, Kohlrausch’s law, Faraday’s laws of electrolysis, and commercial batteries & fuel cells.",
    "notesDate": "2026-12-03T15:00:00.000Z",
    "sections": [
      {
        "heading": "1. Oxidation Number & Balancing Redox Reactions",
        "paragraphs": [
          "Oxidation is electron loss (increase in oxidation state); Reduction is electron gain (decrease in oxidation state). Disproportionation occurs when the SAME element simultaneously oxidizes and reduces (e.g., Cl₂ + cold dil. NaOH -> NaCl + NaClO).",
          "Watch out for peroxide-linkage traps when assigning oxidation states: CrO₅ has Cr = +6 (butterfly structure with two -O-O- bridges), H₂SO₅ (Caro’s acid) has S = +6, and H₂S₂O₈ (Marshall’s acid) has S = +6!"
        ],
        "formulas": [
          "Redox Titration Law:  Equivalents of Oxidant = Equivalents of Reductant  =>  N1*V1 = N2*V2",
          "KMnO4 n-factors:  Acidic (Mn^2+): n = 5  |  Neutral (MnO2): n = 3  |  Strong Alkaline (MnO4^2-): n = 1",
          "K2Cr2O7 (Acidic -> 2 Cr^3+):  n-factor = 6  |  FeC2O4 (Fe^2+ -> Fe^3+, C2O4^2- -> 2 CO2):  n-factor = 3"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "How many moles of KMnO₄ are required to oxidize 1 mole of ferrous oxalate (FeC₂O₄) completely in acidic medium?",
            "hint": "Equivalents match: n(KMnO₄) × 5 = 1 × 3 => n(KMnO₄) = 3/5 = 0.6 mol."
          }
        ]
      },
      {
        "heading": "2. Galvanic Cells & Standard Electrode Potential (E°)",
        "paragraphs": [
          "A Galvanic cell converts spontaneous chemical energy into electrical work: oxidation occurs at the ANODE (left, negative terminal — remember LOAN: Left Oxidation Anode Negative) and reduction at the CATHODE (right, positive terminal), joined by a KCl/KNO₃ salt bridge maintaining electrical neutrality.",
          "Because E° is an INTENSIVE property, multiplying a half-reaction NEVER multiplies E°! To combine two half-reactions into a third half-reaction, ALWAYS add extensive Delta G° = -n F E° values instead."
        ],
        "formulas": [
          "Standard Cell EMF:  E^o_cell = E^o_cathode(red) - E^o_anode(red)",
          "Combining Half-Cells:  n3 * E^o_3 = n1 * E^o_1 + n2 * E^o_2",
          "Gibbs Energy Link:  Delta G^o = -n * F * E^o_cell   (1 F = 96485 ≈ 96500 C/mol)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Given E°(Cu²⁺/Cu) = +0.34 V and E°(Cu⁺/Cu) = +0.52 V, calculate E°(Cu²⁺/Cu⁺).",
            "hint": "Use ΔG° additivity: 2(0.34) = 1(E°) + 1(0.52) => E° = 0.68 - 0.52 = +0.16 V."
          }
        ]
      },
      {
        "heading": "3. Nernst Equation & Equilibrium Constant from E°cell",
        "paragraphs": [
          "The Nernst Equation tracks cell potential at non-standard concentrations and temperatures: E_cell = E°_cell - (0.0591 / n) log10(Q) at 298 K. At chemical equilibrium, E_cell drops to zero and Q = K_eq.",
          "In concentration cells (identical electrodes at different concentrations), E°_cell = 0 and EMF arises purely from concentration difference (e.g., hydrogen electrode pH measurement: E(H⁺/H₂) = -0.0591 * pH at 1 bar H₂!)."
        ],
        "formulas": [
          "Nernst Equation (298 K):  E_cell = E^o_cell - (0.0591 / n) * log10(Q)",
          "Equilibrium Constant:  E^o_cell = (0.0591 / n) * log10(K_eq)",
          "Hydrogen Electrode (1 atm H2, 298 K):  E_red = -0.0591 * pH"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Calculate the EMF of Zn | Zn²⁺(0.01 M) || Cu²⁺(0.1 M) | Cu at 298 K given E°_cell = 1.10 V.",
            "hint": "n = 2, Q = [Zn²⁺]/[Cu²⁺] = 0.01/0.1 = 10⁻¹. E = 1.10 - (0.0591/2) log(10⁻¹) = 1.10 + 0.0296 ≈ 1.13 V."
          }
        ]
      },
      {
        "heading": "4. Conductance, Molar Conductivity & Kohlrausch's Law",
        "paragraphs": [
          "Specific conductivity kappa = (1/R) * (l/A) DECREASES on dilution (fewer ions per unit volume), whereas Molar Conductivity Lambda_m = 1000 * kappa / M INCREASES on dilution—gradually for strong electrolytes (Debye-Hückel-Onsager linear in sqrt(C)) and sharply for weak electrolytes (alpha increases rapidly!).",
          "Kohlrausch’s Law of Independent Migration states that at infinite dilution each ion contributes independently to Lambda°_m, unlocking Lambda°_m of weak electrolytes, degree of dissociation alpha, and K_sp of sparingly soluble salts."
        ],
        "formulas": [
          "Conductivity & Cell Constant:  kappa = G * G^* = (1/R)*(l/A),   Lambda_m = (1000 * kappa) / M",
          "Strong Electrolyte (DHO):  Lambda_m = Lambda_m^o - A * sqrt(C)",
          "Kohlrausch's Law:  Lambda_m^o(A_x B_y) = x * lambda^o(A^(y+)) + y * lambda^o(B^(x-))",
          "Weak Electrolyte Ionization:  alpha = Lambda_m / Lambda_m^o,   K_a = C * alpha^2 / (1 - alpha)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Given Λ°_m (S cm² mol⁻¹) for HCl = 426, NaCl = 126, and CH₃COONa = 91, find Λ°_m for CH₃COOH.",
            "hint": "Λ°(CH₃COOH) = Λ°(CH₃COONa) + Λ°(HCl) - Λ°(NaCl) = 91 + 426 - 126 = 391 S cm² mol⁻¹."
          }
        ]
      },
      {
        "heading": "5. Electrolysis & Faraday's Laws",
        "paragraphs": [
          "In electrolytic cells, an external battery drives non-spontaneous redox reactions (anode is positive, cathode is negative, yet oxidation STILL happens at the anode and reduction at the cathode!). In aqueous solutions, the species with HIGHER E°_red reduces at the cathode and LOWER E°_red oxidizes at the anode (with O₂ overpotential favoring Cl₂ evolution from brine!).",
          "Faraday’s First Law states mass deposited w = Z * I * t = (E_eq / 96500) * Q. Faraday’s Second Law states that passing the same charge Q through cells in series deposits masses proportional to equivalent weights (equal gram-equivalents everywhere!)."
        ],
        "formulas": [
          "Faraday's First Law:  w = (M / (n_f * F)) * I * t   (1 Faraday = 1 mole electrons = 96500 C)",
          "Faraday's Second Law (Series):  w1 / E1 = w2 / E2 = Q / F"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A current of 9.65 A is passed through molten Al₂O₃ for 1000 seconds. Find the mass of aluminium deposited (Al = 27 g/mol).",
            "hint": "Q = 9.65 × 1000 = 9650 C = 0.1 F. Since Al³⁺ + 3e⁻ → Al (n = 3), w = (27/3) × 0.1 = 0.9 g."
          }
        ]
      },
      {
        "heading": "6. Batteries, Fuel Cells & Corrosion",
        "paragraphs": [
          "Primary batteries (Leclanché dry cell, mercury cell — constant 1.35 V because no ions change concentration!) are non-rechargeable; Secondary batteries (Lead-acid storage battery using 38% H₂SO₄, Ni-Cd cell) reverse cell reactions during charging.",
          "H₂–O₂ fuel cells convert combustion energy directly into electricity at ~70% efficiency with water as the sole byproduct. Rusting of iron is an electrochemical galvanic process prevented by barrier coatings or sacrificial cathodic protection (Zn galvanization / Mg blocks)."
        ],
        "tables": [
          {
            "caption": "Key Commercial Cells (NCERT / JEE Main Facts)",
            "headers": [
              "Cell",
              "Anode",
              "Cathode",
              "Electrolyte / Key Fact"
            ],
            "rows": [
              [
                "Dry Cell (Leclanché)",
                "Zn container",
                "Graphite + MnO₂",
                "NH₄Cl + ZnCl₂ paste (~1.5 V)"
              ],
              [
                "Mercury Cell",
                "Zn–Hg amalgam",
                "HgO + C paste",
                "KOH + ZnO (constant 1.35 V)"
              ],
              [
                "Lead Storage (Discharging)",
                "Spongy Pb",
                "PbO₂ grid",
                "38% H₂SO₄ (PbSO₄ forms at BOTH electrodes!)"
              ],
              [
                "H₂–O₂ Fuel Cell",
                "Porous C + H₂",
                "Porous C + O₂",
                "Aqueous KOH (~70% efficient, Apollo mission)"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "What happens to the density of the H₂SO₄ electrolyte when a lead-acid car battery discharges?",
            "hint": "Overall reaction Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O consumes H₂SO₄ and generates water, so electrolyte density DECREASES during discharge."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-08-chemical-kinetics-notes",
    "slug": "jee-chem-chemical-kinetics-notes",
    "chapterSlug": "chemical-kinetics",
    "number": "08",
    "subject": "Chemistry",
    "unitId": "physical",
    "title": "Chemical Kinetics",
    "summary": "Reaction rates, order vs molecularity, zero & first-order integrated kinetics, half-lives, Arrhenius activation energy, and collision theory & catalysis.",
    "topics": [
      "Rate of Reaction, Rate Law & Molecularity vs Order",
      "Zero-Order & First-Order Integrated Rate Equations",
      "Half-Life & Pseudo First-Order Reactions",
      "Arrhenius Equation & Activation Energy",
      "Collision Theory & Effect of Catalyst"
    ],
    "tags": [
      "Physical Chemistry",
      "Chemical Kinetics",
      "First Order",
      "Arrhenius",
      "Catalyst"
    ],
    "notesTitle": "Chemical Kinetics Complete Notes",
    "notesDescription": "Complete JEE Physical Chemistry notes covering rate expressions, order vs molecularity, zero/first/nth-order integrated kinetics, pressure-based gas kinetics, Arrhenius equation, and collision theory.",
    "notesDate": "2026-12-03T16:00:00.000Z",
    "sections": [
      {
        "heading": "1. Rate of Reaction, Rate Law & Molecularity vs Order",
        "paragraphs": [
          "For aA + bB -> cC + dD, the unique reaction rate divides each species’ rate of change by its stoichiometric coefficient: Rate = -(1/a)d[A]/dt = +(1/c)d[C]/dt. Rate law Rate = k [A]^x [B]^y is purely EXPERIMENTAL and rarely matches overall stoichiometry unless the reaction is elementary.",
          "Order (x + y) can be zero, integer, fractional, or negative; Molecularity is strictly a positive integer (1, 2, or 3) defined ONLY for a single elementary step."
        ],
        "formulas": [
          "Units of Rate Constant (nth order):  mol^(1-n) * L^(n-1) * s^-1",
          "Zero Order: mol L^-1 s^-1  |  First Order: s^-1  |  Second Order: L mol^-1 s^-1"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "For 2N₂O₅ → 4NO₂ + O₂, if NO₂ forms at 2.4 × 10⁻³ mol L⁻¹ s⁻¹, find the rate of disappearance of N₂O₅.",
            "hint": "-(1/2)d[N₂O₅]/dt = +(1/4)d[NO₂]/dt => -d[N₂O₅]/dt = ½ × 2.4 × 10⁻³ = 1.2 × 10⁻³ mol L⁻¹ s⁻¹."
          }
        ]
      },
      {
        "heading": "2. Zero-Order & First-Order Integrated Rate Equations",
        "paragraphs": [
          "Zero-order reactions (e.g., enzyme saturation, NH₃ decomposition on hot Pt) proceed at constant rate independent of [A] and finish completely in finite time t_100% = [A]_0 / k.",
          "First-order reactions (radioactive decay, N₂O₅ decomposition, sucrose inversion) decay exponentially with constant fractional progress per equal time interval—never reaching absolute zero in finite time."
        ],
        "formulas": [
          "Zero Order:  [A]_t = [A]_0 - k*t,   t_half = [A]_0 / (2*k),   t_complete = [A]_0 / k",
          "First Order:  k = (2.303 / t) * log10([A]_0 / [A]_t),   [A]_t = [A]_0 * e^(-k*t)",
          "Gas Phase First Order (A(g) -> B(g) + C(g)):  k = (2.303 / t) * log10(P_i / (2*P_i - P_t))",
          "First-Order Milestones:  t_75% = 2 * t_half  |  t_87.5% = 3 * t_half  |  t_99.9% ≈ 10 * t_half"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A first-order reaction is 75% complete in 60 minutes. How long does it take to reach 87.5% completion?",
            "hint": "75% completion = 2 half-lives => t_1/2 = 30 min. 87.5% completion = 3 half-lives = 90 minutes!"
          }
        ]
      },
      {
        "heading": "3. Half-Life & Pseudo First-Order Reactions",
        "paragraphs": [
          "For general nth-order kinetics, half-life scales with initial concentration as t_1/2 propto [A]_0^(1 - n). Thus comparing two half-lives at different initial concentrations determines order n in one line!",
          "Pseudo first-order reactions (acid hydrolysis of ethyl acetate or inversion of cane sugar in excess water) are intrinsically bimolecular (molecularity = 2) yet follow first-order kinetics because the solvent concentration remains practically constant."
        ],
        "formulas": [
          "General Half-Life Scaling:  t_half propto [A]_0^(1 - n)   (First order n = 1 => independent of [A]_0!)",
          "Parallel First-Order Decay (k1, k2):  k_eff = k1 + k2,   % Yield of B = [k1 / (k1 + k2)] * 100%"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "When initial reactant concentration is doubled, the half-life of a reaction halves. Determine the order of the reaction.",
            "hint": "t_1/2 ∝ [A]_0^(1-n). Doubling [A]_0 gives (1/2) = 2^(1-n) => 1 - n = -1 => n = 2 (second order)."
          }
        ]
      },
      {
        "heading": "4. Arrhenius Equation & Activation Energy",
        "paragraphs": [
          "The Arrhenius equation k = A * exp(-E_a / (R T)) quantifies the exponential sensitivity of reaction rates to temperature (roughly doubling per 10°C rise, temperature coefficient mu ≈ 2–3). Plotting ln(k) versus 1/T yields a straight line with slope -E_a / R and y-intercept ln(A).",
          "Activation energy E_a is the minimum excess energy colliding molecules must possess over average reactant energy to cross the transition state. For any reaction, Delta H = E_a(forward) - E_a(backward)."
        ],
        "formulas": [
          "Arrhenius Equation:  k = A * e^(-E_a / (R*T))",
          "Two-Temperature Form:  log10(k2 / k1) = (E_a / (2.303*R)) * (1/T1 - 1/T2)",
          "Enthalpy Link:  Delta H = E_a,forward - E_a,backward"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "The slope of a plot of log10(k) versus 1/T for a reaction is -4000 K. Find its activation energy E_a (R = 8.314 J/mol·K).",
            "hint": "Slope = -E_a / (2.303 R) = -4000 => E_a = 4000 × 2.303 × 8.314 ≈ 76.59 kJ/mol."
          }
        ]
      },
      {
        "heading": "5. Collision Theory & Effect of Catalyst",
        "paragraphs": [
          "According to Collision Theory, rate = P * Z_AB * exp(-E_a / (R T)), where Z_AB is collision frequency, exp(-E_a / RT) is the Boltzmann fraction of sufficiently energetic collisions, and P is the steric/orientation probability factor.",
          "A positive catalyst opens an alternate pathway with LOWER activation energy E_a, accelerating BOTH forward and reverse rates by the EXACT same factor—it reaches equilibrium faster while leaving Delta H, Delta G, and K_eq strictly UNCHANGED!"
        ],
        "formulas": [
          "Catalyst Rate Boost (Constant T):  k_cat / k_uncat = exp((E_a,uncat - E_a,cat) / (R*T))"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "What a Catalyst Does and Does NOT Change",
            "body": "Changes: E_a (both forward & reverse equally), k_f and k_b, time to reach equilibrium. NEVER changes: ΔH, ΔS, ΔG, equilibrium constant K_eq, or final equilibrium yield!"
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A catalyst lowers activation energy by 5.75 kJ/mol at 300 K. By what factor does the reaction rate constant increase?",
            "hint": "log10(k_cat/k) = ΔE_a / (2.303 RT) = 5750 / (2.303 × 8.314 × 300) ≈ 1.0 => k_cat / k ≈ 10 times faster."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-09-periodicity-notes",
    "slug": "jee-chem-classification-of-elements-and-periodicity-notes",
    "chapterSlug": "classification-of-elements-and-periodicity",
    "number": "09",
    "subject": "Chemistry",
    "unitId": "inorganic",
    "title": "Classification of Elements and Periodicity",
    "summary": "Modern periodic table & blocks, atomic/ionic radii & isoelectronic series, ionization enthalpy exceptions, electron gain enthalpy & electronegativity, and diagonal relationships & oxide nature.",
    "topics": [
      "Modern Periodic Table & s, p, d, f Block Classification",
      "Atomic & Ionic Radii (Isoelectronic Series)",
      "Ionization Enthalpy & Exceptions",
      "Electron Gain Enthalpy & Electronegativity",
      "Periodic Trends in Valency, Diagonal Relationship & Oxides"
    ],
    "tags": [
      "Inorganic Chemistry",
      "Periodicity",
      "Ionization Enthalpy",
      "Electron Affinity",
      "Oxides"
    ],
    "notesTitle": "Classification of Elements and Periodicity Complete Notes",
    "notesDescription": "Complete JEE Inorganic Chemistry notes covering modern periodic classification, atomic & isoelectronic radii, ionization enthalpy anomalies, electron gain enthalpy & Mulliken/Pauling electronegativity, and oxide acidity trends.",
    "notesDate": "2026-12-03T17:00:00.000Z",
    "sections": [
      {
        "heading": "1. Modern Periodic Table & s, p, d, f Block Classification",
        "paragraphs": [
          "Moseley’s X-ray work established atomic number Z (not atomic mass) as the fundamental basis of periodicity. The long-form periodic table spans 7 periods and 18 groups partitioned into s-block (Groups 1–2), p-block (Groups 13–18), d-block (Groups 3–12, transition elements), and f-block (Lanthanoids 4f, Z = 58–71; Actinoids 5f, Z = 90–103).",
          "For superheavy elements (Z > 100), IUPAC systematic naming maps digits 0–9 to roots (nil, un, bi, tri, quad, pent, hex, sept, oct, enn) ending in -ium (e.g., Z = 119 -> Ununennium, Uue)."
        ],
        "bulletPoints": [
          "Effective Nuclear Charge Z_eff = Z - sigma (Slater’s shielding rule explains why poor d/f shielding causes contractions).",
          "Zn, Cd, Hg (d¹⁰) are d-block elements but NOT transition elements because neither their atoms nor common cations have incomplete d-subshells."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Predict the period, group, and block of the element with atomic number Z = 117.",
            "hint": "Next noble gas is Z = 118 (Period 7, Group 18). Hence Z = 117 lies in Period 7, Group 17 (halogens), p-block (Tennessine / Ununseptium)."
          }
        ]
      },
      {
        "heading": "2. Atomic & Ionic Radii (Isoelectronic Series)",
        "paragraphs": [
          "Across a period (left -> right), increasing Z_eff pulls valence electrons inward, shrinking atomic radius (note: noble gases have larger van der Waals radii than halogens’ covalent radii!). Down a group, adding new principal shells increases radius—with two crucial JEE exceptions: Ga < Al (poor 3d shielding) and Zr ≈ Hf (4f lanthanoid contraction).",
          "In an isoelectronic series (identical electron count, e.g., N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺), ionic radius strictly DECREASES as nuclear charge Z increases: r(N³⁻) > r(O²⁻) > r(F⁻) > r(Na⁺) > r(Mg²⁺) > r(Al³⁺)."
        ],
        "formulas": [
          "Radii Comparison:  r_van-der-Waals > r_metallic > r_covalent  |  r_anion > r_atom > r_cation",
          "Key Anomalies:  r(Ga) < r(Al)  |  r(Zr) ≈ r(Hf)  |  r(Nb) ≈ r(Ta)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Arrange O²⁻, F⁻, Mg²⁺, Na⁺, and Al³⁺ in decreasing order of ionic radius.",
            "hint": "All have 10 electrons. Smaller Z = larger radius: O²⁻ (Z=8) > F⁻ (9) > Na⁺ (11) > Mg²⁺ (12) > Al³⁺ (13)."
          }
        ]
      },
      {
        "heading": "3. Ionization Enthalpy & Exceptions",
        "paragraphs": [
          "First Ionization Enthalpy (IE₁) increases across a period and decreases down a group, punctuated by high-yield subshell penetration and half-filled stability inversions: Be > B (2s² penetrates better than 2p¹) and N > O (half-filled 2p³ stability vs paired repulsion in 2p⁴).",
          "Down Group 13, poor 3d/4f shielding scrambles IE₁ into the famous non-monotonic sequence: B > Tl > Ga > Al > In!"
        ],
        "formulas": [
          "Period 2 IE1 Order:  Li < B < Be < C < O < N < F < Ne",
          "Period 3 IE1 Order:  Na < Al < Mg < Si < S < P < Cl < Ar",
          "Group 13 IE1 Order:  B > Tl > Ga > Al > In"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why is the SECOND ionization enthalpy of oxygen greater than that of nitrogen, even though IE₁(N) > IE₁(O)?",
            "hint": "After removing one electron, O⁺ attains the half-filled 2p³ configuration while N⁺ is 2p²! Hence removing a second electron from O⁺ requires far more energy."
          }
        ]
      },
      {
        "heading": "4. Electron Gain Enthalpy & Electronegativity",
        "paragraphs": [
          "Electron Gain Enthalpy (Delta_eg H) is exothermic (negative) for halogens and chalcogens, while Noble gases, Be, Mg, and N have POSITIVE Delta_eg H. Crucially, Period 3 elements (Cl, S, P) have MORE negative electron gain enthalpy than Period 2 (F, O, N) because compact 2p orbitals suffer intense inter-electronic repulsion!",
          "Electronegativity (tendency to attract shared bonding electrons) peaks at Fluorine (4.0 on Pauling scale) and increases with higher oxidation state and higher s-character (sp > sp² > sp³)."
        ],
        "formulas": [
          "Halogen |Delta_eg H| Order:  Cl > F > Br > I   (Cl has the highest electron affinity in the entire periodic table!)",
          "Chalcogen |Delta_eg H| Order:  S > Se > Te > Po > O   (O is the LEAST negative in Group 16!)",
          "Mulliken-Pauling Link:  EN_Pauling = EN_Mulliken / 2.8 = (IE + EA) / (5.6 eV)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why is the second electron gain enthalpy (O⁻(g) + e⁻ → O²⁻(g)) always endothermic (positive)?",
            "hint": "Adding a second electron to an already negatively charged anion requires work to overcome strong electrostatic electron-anion repulsion."
          }
        ]
      },
      {
        "heading": "5. Periodic Trends in Valency, Diagonal Relationship & Oxides",
        "paragraphs": [
          "Period 2 elements show a Diagonal Relationship with Period 3 elements to their bottom-right (Li–Mg, Be–Al, B–Si) because opposing size and charge trends keep their charge-to-radius ratio (polarizing power) nearly identical.",
          "Oxide acid-base character shifts smoothly from strongly BASIC on the left (Na₂O, BaO) to AMPHOTERIC near the metalloid boundary to strongly ACIDIC on the right (SO₃, Cl₂O₇). For the same element, higher oxidation state means more acidic oxide (MnO basic < MnO₂ amphoteric < Mn₂O₇ strongly acidic!)."
        ],
        "tables": [
          {
            "caption": "Classification of Oxides (Guaranteed JEE Main Matching Question)",
            "headers": [
              "Category",
              "Key Oxides to Memorize"
            ],
            "rows": [
              [
                "Neutral Oxides (Only 3!)",
                "CO, NO, N₂O  (plus H₂O)"
              ],
              [
                "Amphoteric Oxides",
                "Al₂O₃, ZnO, BeO, SnO, SnO₂, PbO, PbO₂, Ga₂O₃, Cr₂O₃, V₂O₅, As₂O₃, Sb₂O₃"
              ],
              [
                "Basic Oxides",
                "Na₂O, K₂O, CaO, MgO, BaO, FeO, MnO, CrO"
              ],
              [
                "Acidic Oxides",
                "CO₂, SO₂, SO₃, N₂O₅, P₄O₁₀, Cl₂O₇, CrO₃, Mn₂O₇"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Identify the neutral oxide and amphoteric oxide among: N₂O, Cl₂O₇, Na₂O, and ZnO.",
            "hint": "N₂O is neutral, ZnO is amphoteric, Na₂O is basic, and Cl₂O₇ is strongly acidic."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-10-p-block-notes",
    "slug": "jee-chem-p-block-elements-notes",
    "chapterSlug": "p-block-elements",
    "number": "10",
    "subject": "Chemistry",
    "unitId": "inorganic",
    "title": "p-Block Elements",
    "summary": "Complete trends, hydrides, oxides, oxoacids, allotropes, and special structures across Groups 13, 14, 15, 16, 17, and 18.",
    "topics": [
      "Group 13 (Boron Family) — Borax, Diborane & Inert Pair Effect",
      "Group 14 (Carbon Family) — Allotropes, Silicones & Silicates",
      "Group 15 (Nitrogen Family) — Hydrides, Oxides & Oxoacids",
      "Group 16 (Oxygen Family) — Ozone, Sulphur Oxoacids & Contact Process",
      "Group 17 (Halogens) — Interhalogens, Oxoacids & Reactivity",
      "Group 18 (Noble Gases) — Xenon Fluorides & Oxides Structures"
    ],
    "tags": [
      "Inorganic Chemistry",
      "p-Block",
      "Diborane",
      "Oxoacids",
      "Noble Gases",
      "Inert Pair Effect"
    ],
    "notesTitle": "p-Block Elements Complete Notes (Groups 13–18)",
    "notesDescription": "Complete JEE Inorganic Chemistry notes covering all 6 p-Block groups: inert pair effect, diborane & borax, carbon allotropes & silicates, nitrogen/phosphorus oxoacids, sulphur oxoacids, halogen interhalogens, and xenon compounds.",
    "notesDate": "2026-12-03T18:00:00.000Z",
    "sections": [
      {
        "heading": "1. Group 13 (Boron Family) — Borax, Diborane & Inert Pair Effect",
        "paragraphs": [
          "Due to the Inert Pair Effect (reluctance of poorly shielded 6s² electrons to participate in bonding), lower oxidation state (+1) stability increases sharply down Group 13: Tl⁺ is far more stable than Tl³⁺ (making TlCl₃ a strong oxidant, while TlI₃ is actually Tl⁺(I₃⁻)!).",
          "Boron forms electron-deficient compounds: Orthoboric acid H₃BO₃ is a weak MONOBASIC Lewis acid (accepts OH⁻ from water, never donates its own H⁺!), and Diborane (B₂H₆) features 4 terminal 2c-2e B–H bonds plus 2 banana-shaped 3c-2e B–H–B bridging bonds with sp³ boron."
        ],
        "formulas": [
          "Lewis Acidity of Boron Halides:  BI3 > BBr3 > BCl3 > BF3   (2p-2p pi back-bonding weakens BF3 acidity!)",
          "Borax True Formula:  Na2[B4O5(OH)4]·8H2O  (two sp2 trigonal + two sp3 tetrahedral borons)",
          "Inorganic Benzene (Borazine):  3 B2H6 + 6 NH3 -> 2 B3N3H6 + 12 H2"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why is BF₃ a weaker Lewis acid than BCl₃ despite fluorine being more electronegative than chlorine?",
            "hint": "Compact 2p orbitals of F overlap strongly with empty 2p orbital of B (pπ–pπ back-bonding), reducing electron deficiency on B far more effectively than larger 3p orbitals of Cl."
          }
        ]
      },
      {
        "heading": "2. Group 14 (Carbon Family) — Allotropes, Silicones & Silicates",
        "paragraphs": [
          "Down Group 14, catenation falls steeply (C >> Si > Ge ≈ Sn >> Pb) and inert pair effect makes Pb²⁺ stable and PbO₂ a potent oxidizing agent. Carbon forms diamond (sp³, hardest insulator), graphite (sp², layered lubricant & conductor, thermodynamically most stable), and Buckminsterfullerene C₆₀ (20 six-membered + 12 five-membered rings, sp²).",
          "Silicates build from SiO₄⁴⁻ tetrahedra sharing corners; Silicones (R₂SiO)_n are water-repellent heat-stable polymers prepared by hydrolyzing R₂SiCl₂; Zeolites (ZSM-5) convert alcohols directly into gasoline."
        ],
        "bulletPoints": [
          "CO₂ is a discrete linear gas (strong C=O pπ–pπ), whereas SiO₂ is a 3D covalent network solid (Si–O single bonds).",
          "Water gas = CO + H₂; Producer gas = CO + N₂.",
          "GeX₄ and SiX₄ hydrolyze rapidly (available d-orbitals), whereas CCl₄ does NOT hydrolyze in water."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "How many 5-membered and 6-membered rings are present in Buckminsterfullerene (C₆₀)?",
            "hint": "C₆₀ contains 12 pentagons (5-membered, never touching each other) and 20 hexagons (6-membered)."
          }
        ]
      },
      {
        "heading": "3. Group 15 (Nitrogen Family) — Hydrides, Oxides & Oxoacids",
        "paragraphs": [
          "Nitrogen’s small size and strong N≡N triple bond make N₂ inert, while white phosphorus (P₄) is strained (60° angles), waxy, pyrophoric, and glows in the dark—far more reactive than polymeric red P or layered black P.",
          "For Group 15 hydrides (NH₃ to BiH₃): basicity and thermal stability DECREASE down the group, whereas reducing power INCREASES (BiH₃ is the strongest reducing agent!). Boiling point jumps at NH₃ due to H-bonding: PH₃ < AsH₃ < NH₃ < SbH₃ < BiH₃."
        ],
        "tables": [
          {
            "caption": "Phosphorus Oxoacids — Basicity & P–H Bonds (Ultra High-Yield!)",
            "headers": [
              "Acid",
              "Formula",
              "P Ox. State",
              "Basicity (P–OH)",
              "P–H Bonds (Reducing)"
            ],
            "rows": [
              [
                "Hypophosphorous",
                "H₃PO₂",
                "+1",
                "1 (monobasic)",
                "2 (strongest reducer)"
              ],
              [
                "Phosphorous",
                "H₃PO₃",
                "+3",
                "2 (dibasic)",
                "1 (reduces AgNO₃ → Ag)"
              ],
              [
                "Orthophosphoric",
                "H₃PO₄",
                "+5",
                "3 (tribasic)",
                "0 (non-reducing)"
              ],
              [
                "Pyrophosphoric",
                "H₄P₂O₇",
                "+5",
                "4 (tetrabasic)",
                "0 (1 P–O–P link)"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Arrange NH₃, PH₃, AsH₃, and SbH₃ in increasing order of boiling point and reducing character.",
            "hint": "Boiling point: PH₃ < AsH₃ < NH₃ < SbH₃ (NH₃ H-bonding beats PH₃/AsH₃, but SbH₃ heavier dispersion wins). Reducing power: NH₃ < PH₃ < AsH₃ < SbH₃."
          }
        ]
      },
      {
        "heading": "4. Group 16 (Oxygen Family) — Ozone, Sulphur Oxoacids & Contact Process",
        "paragraphs": [
          "Oxygen is a paramagnetic gas (O=O), while sulphur forms puckered S₈ crown rings (rhombic α-S stable below 369 K, monoclinic β-S above 369 K; S₂ vapour at 1000 K is paramagnetic like O₂!). Ozone (O₃) is bent (117°, sp²) with equal O–O bonds and oxidizes KI to I₂ and black PbS to white PbSO₄.",
          "Sulphuric acid is manufactured by the Contact Process (V₂O₅ catalyst converting SO₂ + O₂ -> SO₃). Watch sulphur oxoacid linkages carefully: H₂S₂O₇ (Oleum) has an S–O–S bridge, H₂S₂O₈ (Marshall’s acid) has an S–O–O–S peroxide bridge, and H₂S₂O₆ (Dithionic acid) has a direct S–S bond!"
        ],
        "formulas": [
          "Group 16 Hydride Acidity & Reducing Power:  H2O < H2S < H2Se < H2Te",
          "Hydride Boiling Point:  H2S < H2Se < H2Te < H2O"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Which sulphur oxoacids contain a peroxide (–O–O–) linkage?",
            "hint": "Peroxomonosulphuric acid (H₂SO₅, Caro’s acid) and Peroxodisulphuric acid (H₂S₂O₈, Marshall’s acid)."
          }
        ]
      },
      {
        "heading": "5. Group 17 (Halogens) — Interhalogens, Oxoacids & Reactivity",
        "paragraphs": [
          "Bond dissociation enthalpy of halogens follows the famous anomaly Cl₂ > Br₂ > F₂ > I₂ because tiny F atoms experience intense lone-pair repulsions! Despite lower electron affinity than Cl, F₂ is the STRONGEST oxidizing agent in aqueous medium owing to its low bond energy and huge hydration enthalpy of F⁻.",
          "Halogen oxoacids (HOCl < HClO₂ < HClO₃ < HClO₄) increase sharply in acidic strength and thermal stability as oxygen count rises (more resonance stabilization of conjugate base), while oxidizing power runs in the REVERSE order (HOCl > HClO₄)!"
        ],
        "formulas": [
          "Hydrohalic Acid Strength:  HF < HCl < HBr < HI   (weaker H-X bond = stronger acid)",
          "Chlorine Oxoacid Acidity:  HClO < HClO2 < HClO3 < HClO4",
          "Disproportionation of Cl2 with NaOH:  Cold dil. -> NaCl + NaClO  |  Hot conc. -> NaCl + NaClO3"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why are interhalogen compounds (XX', XX'₃, XX'₅, XX'₇) generally more reactive than pure diatomic halogens (except F₂)?",
            "hint": "The polar X–X' bond between two different halogens is weaker than homonuclear X–X bonds (except ultra-weak F–F)."
          }
        ]
      },
      {
        "heading": "6. Group 18 (Noble Gases) — Xenon Fluorides & Oxides Structures",
        "paragraphs": [
          "Neil Bartlett synthesized the first noble gas compound Xe⁺[PtF₆]⁻ after noticing that O₂ (1175 kJ/mol) and Xe (1170 kJ/mol) have nearly identical first ionization enthalpies. Direct fluorination of Xe under controlled Xe : F₂ ratios yields XeF₂ (2:1), XeF₄ (1:5), and XeF₆ (1:20).",
          "Hydrolysis of Xenon fluorides is a classic JEE inorganic question: XeF₂ hydrolyzes completely to Xe + HF + O₂; XeF₄ disproportionates to Xe + XeO₃ + HF + O₂; XeF₆ undergoes partial hydrolysis to XeOF₄ and XeO₂F₂, and complete hydrolysis to explosive XeO₃."
        ],
        "formulas": [
          "Complete Hydrolysis of XeF6:  XeF6 + 3 H2O -> XeO3 (pyramidal) + 6 HF",
          "Partial Hydrolysis of XeF6:  XeF6 + H2O -> XeOF4 (sq. pyramidal) + 2 HF",
          "XeF4 Hydrolysis:  6 XeF4 + 12 H2O -> 4 Xe + 2 XeO3 + 24 HF + 3 O2"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "State the hybridization, number of lone pairs on Xe, and molecular shape of XeF₄ and XeO₂F₂.",
            "hint": "XeF₄: sp³d², 2 lone pairs, square planar. XeO₂F₂: sp³d, 1 lone pair (equatorial), see-saw shape."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-11-d-f-block-notes",
    "slug": "jee-chem-d-and-f-block-elements-notes",
    "chapterSlug": "d-and-f-block-elements",
    "number": "11",
    "subject": "Chemistry",
    "unitId": "inorganic",
    "title": "d- and f-Block Elements",
    "summary": "3d transition trends & electrode potentials, oxidation states & color/magnetism, alloys & catalysts, K₂Cr₂O₇ & KMnO₄ reactions, and lanthanoid/actinoid contraction.",
    "topics": [
      "Electronic Configuration & General Trends of Transition Metals",
      "Variable Oxidation States, Magnetic Moment & Colored Ions",
      "Catalytic Activity, Interstitial Compounds & Alloys",
      "Potassium Dichromate (K₂Cr₂O₇) & Potassium Permanganate (KMnO₄)",
      "Lanthanoids, Actinoids & Lanthanoid Contraction"
    ],
    "tags": [
      "Inorganic Chemistry",
      "d-Block",
      "f-Block",
      "KMnO4",
      "K2Cr2O7",
      "Lanthanoids"
    ],
    "notesTitle": "d- and f-Block Elements Complete Notes",
    "notesDescription": "Complete JEE Inorganic Chemistry notes covering 3d transition trends & E° anomalies, oxidation states & d–d color, catalysts & alloys, K₂Cr₂O₇ & KMnO₄ redox chemistry, and lanthanoid contraction & actinoids.",
    "notesDate": "2026-12-03T19:00:00.000Z",
    "sections": [
      {
        "heading": "1. Electronic Configuration & General Trends of Transition Metals",
        "paragraphs": [
          "Transition metals possess partially filled (n - 1)d orbitals. Strong metallic bonding (unpaired d-electrons + ns electrons) produces high melting points, high atomization enthalpies (peaking near Cr/Mo/W; dipping sharply at Mn and Zn due to stable d⁵/d¹⁰ shells), and high densities.",
          "Look closely at the 3d E°(M²⁺/M) anomaly: Copper is the ONLY 3d metal with a POSITIVE E°(Cu²⁺/Cu) = +0.34 V because its high atomization + ionization enthalpy is NOT compensated by hydration enthalpy (so Cu cannot liberate H₂ from dilute acids!)."
        ],
        "bulletPoints": [
          "Cu⁺ disproportionates in water (2 Cu⁺ → Cu²⁺ + Cu) because Cu²⁺ has much higher hydration enthalpy.",
          "E°(Mn³⁺/Mn²⁺) = +1.57 V is unusually high (Mn³⁺ is a strong oxidant) because Mn²⁺ attains stable 3d⁵; Cr²⁺ is a strong reductant because Cr³⁺ has stable half-filled t₂g³!"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why is Cr²⁺ a strong reducing agent while Mn³⁺ is a strong oxidizing agent, even though both have the exact same d⁴ configuration?",
            "hint": "Cr²⁺ (d⁴) oxidizes to Cr³⁺ (d³, stable half-filled t₂g³ in aqueous octahedral complex). Mn³⁺ (d⁴) reduces to Mn²⁺ (d⁵, extra-stable half-filled d-subshell)."
          }
        ]
      },
      {
        "heading": "2. Variable Oxidation States, Magnetic Moment & Colored Ions",
        "paragraphs": [
          "Comparable energies of (n - 1)d and ns orbitals allow transition metals to exhibit variable oxidation states—peaking at +7 for Mn in 3d (and +8 for Os, Ru in 4d/5d). Oxygen stabilizes higher oxidation states better than fluorine because oxygen can form multiple pπ–dπ bonds (e.g., Mn₂O₇ exists, while MnF₇ does not!).",
          "Color arises either from d–d transitions (requires 1 to 9 d-electrons; d⁰ like Sc³⁺, Ti⁴⁺ and d¹⁰ like Cu⁺, Zn²⁺ are colorless) or Ligand-to-Metal Charge Transfer (LMCT), which gives intense purple MnO₄⁻ (Mn⁷⁺, d⁰) and orange Cr₂O₇²⁻ (Cr⁶⁺, d⁰) despite having ZERO d-electrons!"
        ],
        "formulas": [
          "Spin-Only Magnetic Moment:  mu = sqrt(n*(n + 2)) BM   (n = 1 -> 1.73, 2 -> 2.83, 3 -> 3.87, 4 -> 4.90, 5 -> 5.92 BM)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Why is KMnO₄ intensely purple even though Mn(VII) has a 3d⁰ configuration?",
            "hint": "Its intense color comes from Ligand-to-Metal Charge Transfer (LMCT: O²⁻ → Mn⁷⁺), not d–d electronic transitions."
          }
        ]
      },
      {
        "heading": "3. Catalytic Activity, Interstitial Compounds & Alloys",
        "paragraphs": [
          "Transition metals and their oxides excel as catalysts (Fe in Haber, V₂O₅ in Contact, Ni in hydrogenation, TiCl₄ + Al(C₂H₅)₃ Ziegler-Natta) because they adopt multiple oxidation states and provide vacant d-orbitals for surface adsorption.",
          "Small non-metal atoms (H, C, N, B) trap inside metallic lattice voids to form non-stoichiometric Interstitial Compounds (TiC, Fe₃H, Mn₄N) that retain electrical conductivity while becoming much harder and higher-melting than pure metals."
        ],
        "bulletPoints": [
          "Similar atomic radii (within ~15%) allow transition metals to form substitutional Alloys readily (Brass = Cu + Zn; Bronze = Cu + Sn; Stainless Steel = Fe + Cr + Ni)."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "State two physical properties of interstitial compounds compared to their parent transition metals.",
            "hint": "Interstitial compounds have higher melting points and greater hardness (approaching diamond in some carbides), while retaining metallic conductivity and becoming chemically inert."
          }
        ]
      },
      {
        "heading": "4. Potassium Dichromate (K₂Cr₂O₇) & Potassium Permanganate (KMnO₄)",
        "paragraphs": [
          "Chromate (CrO₄²⁻, yellow, tetrahedral) and Dichromate (Cr₂O₇²⁻, orange, two corner-sharing tetrahedra with Cr–O–Cr angle 126°) interconvert reversibly with pH: adding acid turns yellow chromate orange; adding alkali turns orange dichromate yellow!",
          "KMnO₄ (dark purple, prepared via alkaline oxidative fusion of pyrolusite MnO₂ followed by electrolytic/acidic disproportionation) is a versatile oxidant whose reduction product depends sharply on pH—notice in neutral/faintly alkaline medium, KMnO₄ oxidizes I⁻ to IODATE (IO₃⁻), whereas in acidic medium it oxidizes I⁻ to I₂!"
        ],
        "formulas": [
          "Chromate-Dichromate pH Switch:  2 CrO4^2- (yellow) + 2 H^+ <=> Cr2O7^2- (orange) + H2O",
          "Acidic K2Cr2O7:  Cr2O7^2- + 14 H^+ + 6 e^- -> 2 Cr^3+ (green) + 7 H2O",
          "Acidic KMnO4:  MnO4^- + 8 H^+ + 5 e^- -> Mn^2+ (colorless) + 4 H2O",
          "Neutral/Faintly Alkaline KMnO4 with I^-:  2 MnO4^- + H2O + I^- -> 2 MnO2 + 2 OH^- + IO3^-"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "What are the products when H₂O₂ reacts with acidified K₂Cr₂O₇ in ether, and what color is observed?",
            "hint": "Deep blue chromium(VI) peroxide CrO₅ forms (butterfly structure with two peroxo linkages; Cr is in +6 state), which stabilizes in ether."
          }
        ]
      },
      {
        "heading": "5. Lanthanoids, Actinoids & Lanthanoid Contraction",
        "paragraphs": [
          "Across the 4f Lanthanoid series (Ce to Lu), poor mutual shielding by diffuse 4f electrons causes a steady decrease in atomic and M³⁺ ionic radii—Lanthanoid Contraction. This makes 4d and 5d transition pairs (Zr/Hf, Nb/Ta, Mo/W) almost identical in size and steadily reduces basicity of Ln(OH)₃ from La(OH)₃ (most basic) to Lu(OH)₃ (least basic).",
          "Common oxidation state is +3 for all lanthanoids; notable exceptions driven by f⁰/f⁷/f¹⁴ stability are Ce⁴⁺ (4f⁰, strong oxidant), Eu²⁺ (4f⁷, strong reductant), Yb²⁺ (4f¹⁴, reductant), and Tb⁴⁺ (4f⁷). Actinoids show wider oxidation states (+3 to +7) due to comparable 5f, 6d, and 7s energies."
        ],
        "bulletPoints": [
          "Mischmetall (~95% Lanthanoid + ~5% Fe + traces of S, C, Ca, Al) is used in Mg-based alloys for bullets and lighter flints.",
          "Gd³⁺ (4f⁷) and Lu³⁺ (4f¹⁴) are colorless; Ce⁴⁺ (4f⁰) is used in volumetric analytical chemistry."
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why does Eu²⁺ act as a strong reducing agent whereas Ce⁴⁺ acts as a strong oxidizing agent?",
            "hint": "Both prefer the stable +3 lanthanoid oxidation state: Eu²⁺ readily loses an electron to become Eu³⁺ (reducing agent), while Ce⁴⁺ readily gains an electron to become Ce³⁺ (oxidizing agent)."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-12-coordination-compounds-notes",
    "slug": "jee-chem-coordination-compounds-notes",
    "chapterSlug": "coordination-compounds",
    "number": "12",
    "subject": "Chemistry",
    "unitId": "inorganic",
    "title": "Coordination Compounds",
    "summary": "Werner’s theory & IUPAC naming, structural & stereoisomerism, VBT inner/outer complexes, Crystal Field Theory & CFSE, color/magnetism/Jahn-Teller, and metal carbonyls.",
    "topics": [
      "Werner's Theory & IUPAC Nomenclature",
      "Structural & Stereoisomerism in Coordination Complexes",
      "Valence Bond Theory (VBT) — Inner vs Outer Orbital Complexes",
      "Crystal Field Theory (CFT), CFSE & Spectrochemical Series",
      "Colour, Magnetism & Jahn-Teller Distortion",
      "Metal Carbonyls, Synergic Bonding & Stability Constants"
    ],
    "tags": [
      "Inorganic Chemistry",
      "Coordination Compounds",
      "CFT",
      "CFSE",
      "Isomerism",
      "Metal Carbonyls"
    ],
    "notesTitle": "Coordination Compounds Complete Notes",
    "notesDescription": "Complete JEE Inorganic Chemistry notes covering Werner’s theory & IUPAC rules, coordination isomerism, VBT hybridization, Crystal Field Splitting (Δo, Δt, CFSE), Jahn-Teller distortion, and metal carbonyl synergic bonding.",
    "notesDate": "2026-12-03T20:00:00.000Z",
    "sections": [
      {
        "heading": "1. Werner's Theory & IUPAC Nomenclature",
        "paragraphs": [
          "Werner distinguished two valencies in transition metal complexes: ionizable Primary Valency (oxidation state, satisfied by negative counter-ions outside [ ]) and non-ionizable directional Secondary Valency (Coordination Number, satisfied by ligands inside [ ] determining 3D geometry).",
          "IUPAC naming puts cation first, then ligands in ALPHABETICAL order (ignoring Greek prefixes di-/tri-; using bis-/tris- for ligands already containing di/tri like en or EDTA), followed by the metal (ending in -ate if complex is anionic!) and Roman oxidation state."
        ],
        "bulletPoints": [
          "Polydentate ligands form Chelate rings (5- and 6-membered rings are most stable — Chelate Effect increases entropy ΔS > 0!).",
          "Ambidentate ligands have two alternative donor atoms: CN⁻/NC⁻, NO₂⁻/ONO⁻, SCN⁻/NCS⁻.",
          "EDTA⁴⁻ is a hexadentate ligand forming 5 chelate rings around Ca²⁺/Mg²⁺."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "How many moles of AgCl precipitate when excess AgNO₃ is added to 1 mole of [Co(NH₃)₅Cl]Cl₂?",
            "hint": "Only the 2 chloride counter-ions OUTSIDE the coordination bracket are ionizable => 2 moles of AgCl precipitate."
          }
        ]
      },
      {
        "heading": "2. Structural & Stereoisomerism in Coordination Complexes",
        "paragraphs": [
          "Structural isomers include Ionization ([Co(NH₃)₅Br]SO₄ vs [Co(NH₃)₅SO₄]Br), Solvate/Hydrate, Linkage (ambidentate ligands like -NO₂ vs -ONO), and Coordination isomerism (ligand swap between cationic and anionic complexes).",
          "Stereoisomers divide into Geometrical (cis/trans or fac/mer in [Ma₃b₃]; NEVER in tetrahedral complexes!) and Optical isomers (chiral non-superimposable mirror images lacking Plane of Symmetry and Center of Inversion, e.g., cis-[Co(en)₂Cl₂]⁺ and [Co(en)₃]³⁺)."
        ],
        "tables": [
          {
            "caption": "Stereoisomer Counts for Common Complex Types (JEE Quick Check)",
            "headers": [
              "Complex Type",
              "Geometrical (GI)",
              "Optical (Enantiomer Pairs)",
              "Total Stereoisomers"
            ],
            "rows": [
              [
                "Square Planar [Ma₂b₂]",
                "2 (cis, trans)",
                "0 (planar = POS)",
                "2"
              ],
              [
                "Square Planar [Mabcd]",
                "3",
                "0",
                "3"
              ],
              [
                "Octahedral [Ma₄b₂]",
                "2 (cis, trans)",
                "0",
                "2"
              ],
              [
                "Octahedral [Ma₃b₃]",
                "2 (fac, mer)",
                "0",
                "2"
              ],
              [
                "Octahedral [M(AA)₂b₂]",
                "2 (cis, trans)",
                "1 (cis is optically active!)",
                "3"
              ],
              [
                "Octahedral [M(AA)₃]",
                "0",
                "1 (d, l pair)",
                "2"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Between cis-[Co(en)₂Cl₂]⁺ and trans-[Co(en)₂Cl₂]⁺, which isomer is optically active and why?",
            "hint": "The trans isomer has a plane of symmetry and center of inversion (optically inactive). The cis isomer lacks both POS and COS, existing as a chiral d/l pair."
          }
        ]
      },
      {
        "heading": "3. Valence Bond Theory (VBT) — Inner vs Outer Orbital Complexes",
        "paragraphs": [
          "VBT predicts hybridization and magnetic behavior from metal d-orbital occupancy and ligand strength. Strong-field ligands (CN⁻, CO, en, NH₃ for Co³⁺) force electron pairing to vacate inner (n - 1)d orbitals, forming Inner-Orbital low-spin d²sp³ octahedral or dsp² square-planar complexes.",
          "Weak-field ligands (F⁻, Cl⁻, H₂O) leave d-electrons unpaired, using outer nd orbitals to form Outer-Orbital high-spin sp³d² octahedral or sp³ tetrahedral complexes."
        ],
        "tables": [
          {
            "caption": "Classic VBT Benchmark Complexes (Memorize for Instant Marks!)",
            "headers": [
              "Complex",
              "Metal State",
              "Hybridization & Shape",
              "Unpaired e⁻ (Magnetism)"
            ],
            "rows": [
              [
                "[Ni(CO)₄]",
                "Ni(0) 3d¹⁰",
                "sp³ (Tetrahedral)",
                "0 (Diamagnetic)"
              ],
              [
                "[Ni(CN)₄]²⁻",
                "Ni²⁺ 3d⁸",
                "dsp² (Square Planar)",
                "0 (Diamagnetic)"
              ],
              [
                "[NiCl₄]²⁻",
                "Ni²⁺ 3d⁸",
                "sp³ (Tetrahedral)",
                "2 (Paramagnetic, 2.83 BM)"
              ],
              [
                "[Fe(CN)₆]⁴⁻ / [Fe(CN)₆]³⁻",
                "Fe²⁺ d⁶ / Fe³⁺ d⁵",
                "d²sp³ (Inner Octahedral)",
                "0 (Dia) / 1 (Para, 1.73 BM)"
              ],
              [
                "[CoF₆]³⁻ vs [Co(NH₃)₆]³⁺",
                "Co³⁺ 3d⁶",
                "sp³d² (High) vs d²sp³ (Low)",
                "4 (Para) vs 0 (Dia)"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Compare the geometry and magnetic moment of [Ni(CN)₄]²⁻ and [NiCl₄]²⁻.",
            "hint": "Strong CN⁻ pairs Ni²⁺ (3d⁸) electrons => dsp² square planar, diamagnetic (0 BM). Weak Cl⁻ does not pair => sp³ tetrahedral, 2 unpaired e⁻ (2.83 BM)."
          }
        ]
      },
      {
        "heading": "4. Crystal Field Theory (CFT), CFSE & Spectrochemical Series",
        "paragraphs": [
          "In CFT, electrostatic repulsion from approaching ligands splits the five degenerate d-orbitals: in Octahedral complexes, axial e_g (d_x²-y², d_z²) rises by +0.6 Δ_o while inter-axial t_2g (d_xy, d_yz, d_xz) drops by -0.4 Δ_o. In Tetrahedral complexes, the splitting inverts (e below t₂) with smaller gap Δ_t = (4/9) Δ_o—almost ALWAYS high-spin!",
          "Spectrochemical Series (increasing Δ_o): I⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < EDTA⁴⁻ < NH₃ < en < CN⁻ < CO. When Δ_o > Pairing Energy P, low-spin pairing occurs (d⁴–d⁷)."
        ],
        "formulas": [
          "Octahedral CFSE:  CFSE = (-0.4 * n_t2g + 0.6 * n_eg) * Delta_o + n_extra_pairs * P",
          "Tetrahedral CFSE:  CFSE = (-0.6 * n_e + 0.4 * n_t2) * Delta_t   where  Delta_t = (4/9) * Delta_o",
          "4d/5d Metal Rule:  Almost ALWAYS low-spin (large Delta_o) even with weak ligands like Cl^-!"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Calculate the CFSE (in units of Δ_o) for high-spin and low-spin octahedral d⁶ complexes (neglecting P).",
            "hint": "High-spin d⁶ (t₂g⁴ e_g²): -0.4(4) + 0.6(2) = -0.4 Δ_o. Low-spin d⁶ (t₂g⁶ e_g⁰): -0.4(6) + 0 = -2.4 Δ_o."
          }
        ]
      },
      {
        "heading": "5. Colour, Magnetism & Jahn-Teller Distortion",
        "paragraphs": [
          "A coordination complex absorbs photons of energy h c / lambda_abs = Delta_o to promote an electron from t_2g to e_g, displaying the COMPLEMENTARY color to the eye! Stronger ligands increase Δ_o, shifting absorption toward shorter wavelengths (violet/blue) and changing transmitted color.",
          "Jahn-Teller Distortion occurs when degenerate orbitals are asymmetrically occupied—most strongly for unsymmetrical e_g configurations such as octahedral d⁹ (Cu²⁺), high-spin d⁴ (Cr²⁺), and low-spin d⁷ (Co²⁺), causing axial bond elongation (z-out)."
        ],
        "bulletPoints": [
          "Anhydrous CuSO₄ is white (no ligands -> no splitting); hydrated [Cu(H₂O)₆]²⁺ is blue.",
          "Stronger ligand order [Ti(H₂O)₆]³⁺ < [Ti(NH₃)₆]³⁺ < [Ti(CN)₆]³⁻ gives higher Δ_o and shorter absorbed λ."
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "Why do aqueous solutions of [Cu(H₂O)₆]²⁺ have two axial Cu–O bonds significantly longer than the four equatorial Cu–O bonds?",
            "hint": "Cu²⁺ is d⁹ (t₂g⁶ e_g³). Unequal occupancy of e_g (d_z²² d_x²-y²¹) causes strong Jahn-Teller tetragonal elongation along the z-axis."
          }
        ]
      },
      {
        "heading": "6. Metal Carbonyls, Synergic Bonding & Stability Constants",
        "paragraphs": [
          "In low-valent metal carbonyls (Ni(CO)₄, Fe(CO)₅, Cr(CO)₆, Mn₂(CO)₁₀, Co₂(CO)₈), CO forms a Synergic Bond: σ-donation from carbon lone pair to empty metal orbital PLUS π-back-donation from filled metal d-orbitals into empty π* antibonding orbitals of CO.",
          "Crucial JEE consequence of π back-bonding: increasing electron density on the metal (negative complex charge, e.g., [V(CO)₆]⁻ vs Cr(CO)₆ vs [Mn(CO)₆]⁺) STRENGTHENS the M–C bond (shorter M–C) and WEAKENS the C–O bond (longer C–O, lower IR stretching frequency)!"
        ],
        "formulas": [
          "C-O Bond Length Order:  [V(CO)6]^- > Cr(CO)6 > [Mn(CO)6]^+ > free CO",
          "M-C Bond Strength Order:  [V(CO)6]^- > Cr(CO)6 > [Mn(CO)6]^+",
          "Effective Atomic Number (18-e^- Rule):  EAN = Z - Ox.State + 2*(CN)   (36 for Kr, 54 for Xe, 86 for Rn)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Which complex has the LONGEST C–O bond length: [Fe(CO)₄]²⁻, [Co(CO)₄]⁻, or Ni(CO)₄?",
            "hint": "All are isoelectronic (3d¹⁰, 18 e⁻). Greater negative charge on Fe(-2) maximizes π back-donation into CO π* orbitals, making C–O longest in [Fe(CO)₄]²⁻!"
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-13-practical-chemistry-notes",
    "slug": "jee-chem-principles-related-to-practical-chemistry-notes",
    "chapterSlug": "principles-related-to-practical-chemistry",
    "number": "13",
    "subject": "Chemistry",
    "unitId": "inorganic",
    "title": "Principles Related to Practical Chemistry",
    "summary": "Lassaigne’s extract & organic functional group tests, inorganic anion analysis, cation group separation (Groups 0–VI), and volumetric titrations.",
    "topics": [
      "Qualitative Detection of Extra Elements (Lassaigne's Test) & Functional Groups",
      "Systematic Inorganic Salt Analysis — Acidic Radicals (Anions)",
      "Systematic Inorganic Salt Analysis — Basic Radicals (Cation Groups 0–VI)",
      "Volumetric Titration & Enthalpy/Preparation Practicals"
    ],
    "tags": [
      "Practical Chemistry",
      "Salt Analysis",
      "Lassaigne Test",
      "Titration",
      "Inorganic Chemistry"
    ],
    "notesTitle": "Principles Related to Practical Chemistry Complete Notes",
    "notesDescription": "Complete JEE Practical Chemistry notes covering Lassaigne’s test & organic functional group tests, dilute/conc. H₂SO₄ anion tests, cation Groups 0–VI reagents & precipitate colors, and Mohr’s salt / oxalic acid titrations.",
    "notesDate": "2026-12-03T21:00:00.000Z",
    "sections": [
      {
        "heading": "1. Qualitative Detection of Extra Elements (Lassaigne's Test) & Functional Groups",
        "paragraphs": [
          "Fusing an organic compound with sodium metal converts covalent N, S, and X into water-soluble ionic NaCN, Na₂S, and NaX (Lassaigne’s extract). Remember two classic JEE traps: diazonium salts/hydrazine (no C) fail Lassaigne’s N-test, and when BOTH N and S are present, NaSCN forms—giving a BLOOD-RED [Fe(SCN)]²⁺ complex with FeCl₃!",
          "Always boil Lassaigne’s extract with conc. HNO₃ before adding AgNO₃ for halogens so interfering NaCN and Na₂S decompose as HCN and H₂S."
        ],
        "tables": [
          {
            "caption": "Lassaigne’s Extract Confirmatory Tests",
            "headers": [
              "Element",
              "Reagent Added",
              "Positive Observation & Species"
            ],
            "rows": [
              [
                "Nitrogen (N)",
                "FeSO₄ + boil + conc. H₂SO₄",
                "Prussian Blue Fe₄[Fe(CN)₆]₃·xH₂O"
              ],
              [
                "Sulphur (S)",
                "Sodium nitroprusside",
                "Violet color Na₄[Fe(CN)₅NOS] (or black PbS with Pb(OAc)₂)"
              ],
              [
                "Both N & S",
                "Neutral FeCl₃",
                "Blood-red color [Fe(SCN)]²⁺ (excess Na breaks SCN⁻ to CN⁻ + S²⁻)"
              ],
              [
                "Halogens (Cl/Br/I)",
                "HNO₃ + AgNO₃",
                "AgCl white (sol. NH₄OH), AgBr pale yellow (sparing), AgI yellow (insol.)"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Which compound gives a blood-red color in Lassaigne’s test with FeCl₃: aniline, thiourea (NH₂CSNH₂), or hydrazine?",
            "hint": "Thiourea contains C, N, and S, forming NaSCN during sodium fusion which reacts with Fe³⁺ to give blood-red [Fe(SCN)]²⁺."
          }
        ]
      },
      {
        "heading": "2. Systematic Inorganic Salt Analysis — Acidic Radicals (Anions)",
        "paragraphs": [
          "Acidic radicals split into three analytical classes: Dilute H₂SO₄ group (CO₃²⁻, S²⁻, SO₃²⁻, NO₂⁻), Concentrated H₂SO₄ group (Cl⁻, Br⁻, I⁻, NO₃⁻, C₂O₄²⁻, CH₃COO⁻), and Independent group (SO₄²⁻, PO₄³⁻).",
          "Master the flagship confirmatory reactions: Brown Ring Test for NO₃⁻ ([Fe(H₂O)₅(NO)]²⁺), Chromyl Chloride Test for ionic Cl⁻ (red CrO₂Cl₂ vapours; HgCl₂/AgCl/PbCl₂ covalent chlorides do NOT give this test!), and white BaSO₄ (insoluble in HCl) for SO₄²⁻."
        ],
        "formulas": [
          "Brown Ring Complex:  [Fe(H2O)5(NO)]^2+   (Fe is in +1 oxidation state with NO^+!)",
          "Chromyl Chloride Test:  4 Cl^- + Cr2O7^2- + 6 H^+ -> 2 CrO2Cl2 (red vapours) + 3 H2O"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why does AgCl fail the chromyl chloride test while NaCl gives red CrO₂Cl₂ vapours?",
            "hint": "Chromyl chloride test succeeds only for ionic chlorides (NaCl, KCl, NH₄Cl). Covalent/sparingly soluble chlorides like AgCl, HgCl₂, PbCl₂, and SnCl₂ do not respond."
          }
        ]
      },
      {
        "heading": "3. Systematic Inorganic Salt Analysis — Basic Radicals (Cation Groups 0–VI)",
        "paragraphs": [
          "Basic radicals precipitate sequentially by tightly controlling reagent pH and common-ion suppression of [S²⁻] or [OH⁻]. Group II sulfides (very low K_sp) precipitate in acidic HCl + H₂S, whereas Group IV sulfides (higher K_sp) require alkaline NH₄OH + H₂S.",
          "Also memorize Nessler’s reagent (alkaline K₂[HgI₄]) giving brown precipitate (iodide of Millon’s base) for Group 0 NH₄⁺, and Dimethylglyoxime (DMG) giving rosy-red precipitate with Ni²⁺!"
        ],
        "tables": [
          {
            "caption": "Cation Qualitative Analysis Group Reagents & Precipitates",
            "headers": [
              "Group",
              "Group Reagent",
              "Cations & Characteristic Precipitates"
            ],
            "rows": [
              [
                "Group 0",
                "NaOH + heat / Nessler",
                "NH₄⁺ (brown ppt with Nessler’s reagent)"
              ],
              [
                "Group I",
                "Dilute HCl",
                "Pb²⁺, Ag⁺, Hg₂²⁺ (white chlorides; PbCl₂ soluble in hot water)"
              ],
              [
                "Group II",
                "H₂S in dil. HCl",
                "Cu²⁺, Pb²⁺, Bi³⁺, Hg²⁺ (black), Cd²⁺ (yellow), As³⁺ (yellow), Sb³⁺ (orange)"
              ],
              [
                "Group III",
                "NH₄OH + excess NH₄Cl",
                "Fe³⁺ (red-brown), Al³⁺ (gelatinous white), Cr³⁺ (green) hydroxides"
              ],
              [
                "Group IV",
                "H₂S in NH₄OH + NH₄Cl",
                "Co²⁺, Ni²⁺ (black), Mn²⁺ (buff/flesh), Zn²⁺ (dirty white) sulfides"
              ],
              [
                "Group V",
                "(NH₄)₂CO₃ + NH₄OH/Cl",
                "Ba²⁺, Sr²⁺, Ca²⁺ (white carbonates; flame: apple-green, crimson, brick-red)"
              ],
              [
                "Group VI",
                "Na₂HPO₄ in NH₄OH",
                "Mg²⁺ (white crystalline MgNH₄PO₄)"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why is NH₄Cl added BEFORE NH₄OH in Group III cation analysis?",
            "hint": "NH₄Cl suppresses ionization of weak base NH₄OH via the Common Ion Effect (NH₄⁺), keeping [OH⁻] low enough to precipitate only low-K_sp Group III hydroxides without precipitating Mg(OH)₂ or Zn(OH)₂."
          }
        ]
      },
      {
        "heading": "4. Volumetric Titration & Enthalpy/Preparation Practicals",
        "paragraphs": [
          "Acid-base titrations match indicator pH range to the steep equivalence jump: Phenolphthalein (pH 8.3–10) works for Weak Acid vs Strong Base, Methyl Orange (pH 3.1–4.4) works for Strong Acid vs Weak Base, and BOTH work for Strong Acid vs Strong Base.",
          "In redox titrations using KMnO₄ as self-indicator, ALWAYS acidify with dilute H₂SO₄—never HCl (KMnO₄ oxidizes Cl⁻ to Cl₂!) and never HNO₃ (itself an oxidizing agent!). Heat oxalic acid titration to 60–70°C to speed up the slow autocatalytic initiation."
        ],
        "bulletPoints": [
          "Mohr’s Salt formula: FeSO₄·(NH₄)₂SO₄·6H₂O (primary standard; resists aerial oxidation of Fe²⁺).",
          "Potash Alum formula: K₂SO₄·Al₂(SO₄)₃·24H₂O (double salt that dissociates completely into K⁺, Al³⁺, SO₄²⁻ in water)."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Why is dilute H₂SO₄ preferred over dilute HCl when titrating Mohr’s salt against KMnO₄?",
            "hint": "KMnO₄ oxidizes Cl⁻ ions from HCl into Cl₂ gas, causing excess KMnO₄ consumption and erroneous titer values."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-14-goc-notes",
    "slug": "jee-chem-general-organic-chemistry-notes",
    "chapterSlug": "general-organic-chemistry",
    "number": "14",
    "subject": "Chemistry",
    "unitId": "organic",
    "title": "Purification and General Organic Chemistry (GOC)",
    "summary": "Purification & Dumas/Kjeldahl/Carius estimation, IUPAC naming, structural & stereoisomerism, electronic effects, aromaticity, reaction intermediates, and acidity/basicity.",
    "topics": [
      "Purification Methods & Quantitative Analysis (Dumas, Kjeldahl, Carius)",
      "IUPAC Nomenclature of Organic Compounds",
      "Structural Isomerism & Stereoisomerism (Geometrical & Optical)",
      "Electronic Effects — Inductive, Resonance, Mesomeric & Hyperconjugation",
      "Aromaticity & Hückel's Rule",
      "Reaction Intermediates — Carbocations, Carbanions & Free Radicals",
      "Acidity & Basicity Comparisons (Ortho Effect & SIR)"
    ],
    "tags": [
      "Organic Chemistry",
      "GOC",
      "Isomerism",
      "Aromaticity",
      "Acidity",
      "Carbocations"
    ],
    "notesTitle": "Purification and General Organic Chemistry (GOC) Complete Notes",
    "notesDescription": "Complete JEE Organic Chemistry foundation notes covering purification & Dumas/Kjeldahl estimation, IUPAC rules, geometrical & optical isomerism, I/M/H electronic effects, Hückel aromaticity, intermediates, and acidity/basicity.",
    "notesDate": "2026-12-04T09:00:00.000Z",
    "sections": [
      {
        "heading": "1. Purification Methods & Quantitative Analysis (Dumas, Kjeldahl, Carius)",
        "paragraphs": [
          "Select the right purification technique by physical contrast: Steam Distillation separates steam-volatile water-immiscible liquids (o-nitrophenol from p-nitrophenol, aniline); Vacuum Distillation purifies high-boiling liquids that decompose below their normal boiling point (glycerol from spent lye); Chromatography separates trace mixtures by differential adsorption/partition (R_f = distance of solute / distance of solvent).",
          "For Nitrogen estimation, Kjeldahl’s method fails for nitro (-NO₂), azo (-N=N-), and ring-nitrogen (pyridine) compounds because they do NOT convert to (NH₄)₂SO₄—use Dumas method instead!"
        ],
        "formulas": [
          "Liebig C & H:  %C = (12/44)*(w_CO2/w)*100,   %H = (2/18)*(w_H2O/w)*100",
          "Kjeldahl Nitrogen:  %N = (1.4 * M_acid * V_used * basicity) / w_organic",
          "Carius Halogen & Sulphur:  %Cl = (35.5/143.5)*(w_AgCl/w)*100,   %S = (32/233)*(w_BaSO4/w)*100"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Which compound CANNOT be estimated for nitrogen by Kjeldahl’s method: urea, aniline, or pyridine?",
            "hint": "Pyridine has nitrogen locked inside an aromatic ring and fails Kjeldahl’s method (just like nitrobenzene and azobenzene)."
          }
        ]
      },
      {
        "heading": "2. IUPAC Nomenclature of Organic Compounds",
        "paragraphs": [
          "Systematic IUPAC naming follows a strict hierarchy: (1) identify the Principal Functional Group (suffix), (2) select the longest chain containing the principal group and maximum multiple bonds, (3) number to give the principal group—then double/triple bonds, then substituents—the lowest locant set, and (4) list prefixes alphabetically.",
          "Memorize the priority order from top to bottom: -COOH > -SO₃H > -COOR > -COCl > -CONH₂ > -CN > -CHO > >C=O > -OH > -NH₂ > C=C ≈ C≡C > -R, -OR, -X, -NO₂."
        ],
        "bulletPoints": [
          "When -CHO, -CN, or -COOH carbon is NOT part of a ring chain, use special ring suffixes: -carbaldehyde, -carbonitrile, -carboxylic acid.",
          "When a double bond and triple bond tie in locants from opposite ends, give the LOWER number to the DOUBLE bond (-ene before -yne!)."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Write the IUPAC name of CH₂=CH–CH₂–C≡CH and HO–CH₂–CH₂–CHO.",
            "hint": "Pent-1-en-4-yne (double bond wins tie over triple bond) and 3-hydroxypropanal (-CHO outranks -OH)."
          }
        ]
      },
      {
        "heading": "3. Structural Isomerism & Stereoisomerism (Geometrical & Optical)",
        "paragraphs": [
          "Calculate Degree of Unsaturation (DU / IHD) immediately to enumerate isomers: DU = C + 1 - (H + X - N)/2 (each ring or π bond adds 1 DU). Structural isomers differ in connectivity (chain, position, functional, metamerism, tautomerism).",
          "Geometrical isomerism (cis/trans or CIP E/Z) requires restricted rotation (C=C, C=N, cycloalkane) with two DIFFERENT groups on each end. Optical activity requires molecular chirality (absence of POS, COS, and alternating axis S_n). Enantiomers are non-superimposable mirror images; Diastereomers are non-mirror stereoisomers; Meso compounds have chiral centers yet are achiral due to internal symmetry!"
        ],
        "formulas": [
          "Degree of Unsaturation:  DU = (2*C + 2 + N - H - X) / 2",
          "Unsymmetrical Molecule (n chiral centers):  2^n optically active isomers",
          "Symmetrical Molecule (even n):  Active = 2^(n-1),  Meso = 2^(n/2 - 1)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "How many total stereoisomers exist for tartaric acid (HOOC–CH(OH)–CH(OH)–COOH), and how many are optically active?",
            "hint": "Symmetrical with n = 2 chiral centers: 2^(2-1) = 2 optically active (d, l enantiomer pair) + 1 meso isomer = 3 total stereoisomers."
          }
        ]
      },
      {
        "heading": "4. Electronic Effects — Inductive, Resonance, Mesomeric & Hyperconjugation",
        "paragraphs": [
          "Four electronic effects govern organic reactivity: Inductive (permanent σ-bond polarization fading sharply after 3 carbons), Resonance/Mesomeric (permanent π-electron delocalization across conjugated systems, independent of distance), Hyperconjugation (\"no-bond resonance\" delocalizing α C–H σ electrons into adjacent empty p or π* orbitals), and temporary Electromeric effect.",
          "General dominating priority: Aromaticity > Mesomeric (Resonance) > Hyperconjugation > Inductive Effect—with ONE giant exception: HALOGENS on benzene rings (-F, -Cl, -Br, -I) have -I > +M overall (ring deactivating), yet direct electrophiles to ortho/para via +M!"
        ],
        "bulletPoints": [
          "+M Order (activating): -O⁻ > -NH₂ > -NHR > -OH > -OR > -NHCOR > -OCOR > -Ph.",
          "-M Order (deactivating): -NO₂ > -CN > -SO₃H > -CHO > -COR > -COOH > -COOR > -CONH₂.",
          "Hyperconjugation stabilizes alkenes, carbocations, and free radicals in proportion to the number of α-hydrogens!"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Arrange propene, 2-methylpropene, and 2,3-dimethylbut-2-ene in decreasing order of thermodynamic stability (and heat of hydrogenation).",
            "hint": "Count α-H: 2,3-dimethylbut-2-ene (12 α-H) > 2-methylpropene (6 α-H) > propene (3 α-H). More stable alkene releases LESS heat of hydrogenation!"
          }
        ]
      },
      {
        "heading": "5. Aromaticity & Hückel's Rule",
        "paragraphs": [
          "A cyclic, planar, completely conjugated molecule/ion is AROMATIC (exceptionally stabilized) if it possesses (4n + 2) delocalized π electrons (2, 6, 10, 14...), and ANTI-AROMATIC (exceptionally unstable, often puckers out of plane!) if it possesses 4n π electrons (4, 8, 12...). Non-planar or non-conjugated rings are Non-Aromatic.",
          "Stability order is strictly: Aromatic > Non-Aromatic > Anti-Aromatic. Remember that a lone pair on a heteroatom (pyrrole, furan, thiophene) counts toward the π sextet ONLY if it lies in a p-orbital perpendicular to the ring—pyridine’s lone pair lies in an sp² orbital in-plane and is NOT part of the 6π sextet (making pyridine basic)!"
        ],
        "tables": [
          {
            "caption": "High-Yield Aromatic vs Anti-Aromatic vs Non-Aromatic Species",
            "headers": [
              "Classification",
              "π Electron Count",
              "Classic JEE Examples"
            ],
            "rows": [
              [
                "Aromatic",
                "(4n + 2) π, planar",
                "Benzene (6), Cyclopropenyl cation (2), Cyclopentadienyl anion (6), Tropylium cation (6), Pyrrole, Furan, Pyridine, Azulene (10)"
              ],
              [
                "Anti-Aromatic",
                "4n π, planar",
                "Cyclobutadiene (4), Cyclopentadienyl cation (4), Cyclopropenyl anion (4)"
              ],
              [
                "Non-Aromatic",
                "Broken conj. / non-planar",
                "Cyclooctatetraene (tub-shaped!), Cyclohexadiene, [10]-annulene"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why is cyclopentadiene (pK_a ≈ 16) unusually acidic for a hydrocarbon—even more acidic than terminal alkynes?",
            "hint": "Deprotonation of cyclopentadiene yields the cyclopentadienyl anion (6π electrons, planar, cyclic)—which is strongly AROMATIC!"
          }
        ]
      },
      {
        "heading": "6. Reaction Intermediates — Carbocations, Carbanions & Free Radicals",
        "paragraphs": [
          "Carbocations (sp², 6e⁻, empty p-orbital) and Free Radicals (sp², 7e⁻) are electron-deficient and stabilized by electron-donating groups (+M, hyperconjugation, +I); Carbanions (sp³ pyramidal, 8e⁻) are electron-rich and stabilized by electron-withdrawing groups (-M, -I, higher s-character).",
          "Always watch for 1,2-Hydride, 1,2-Alkyl, or Ring-Expansion shifts whenever a less stable carbocation can rearrange into a more stable (3°, allylic, benzylic, or 5->6 ring) carbocation!"
        ],
        "formulas": [
          "Carbocation Stability:  Cyclopropylmethyl > Tropylium > Ph3C^+ > Ph2CH^+ > 3° > Benzyl ~ Allyl > 2° > 1° > CH3^+ > Vinyl",
          "Carbanion Stability:  Ph3C^- > HC≡C^- > Benzyl > Allyl > CH3^- > 1° > 2° > 3°",
          "Singlet Carbene: sp2 bent (diamagnetic, stereospecific)  |  Triplet Carbene: sp/sp2 (biradical, more stable)"
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "Why is the cyclopropylmethyl carbocation exceptionally stable—even more stable than the benzyl carbocation?",
            "hint": "Bent \"banana\" C–C σ bonds of the strained 3-membered ring overlap directly with the empty p-orbital of the adjacent carbocation (\"dancing resonance\")."
          }
        ]
      },
      {
        "heading": "7. Acidity & Basicity Comparisons (Ortho Effect & SIR)",
        "paragraphs": [
          "Acid strength increases as the conjugate base becomes more stable (lower pK_a = stronger acid). In substituted phenols, -M/-I groups (-NO₂, -CN) at ortho/para boost acidity dramatically, whereas +M groups (-OCH₃, -CH₃) reduce acidity (note: m-methoxyphenol is MORE acidic than phenol because only -I operates at meta!).",
          "Two iconic steric effects dominate JEE Advanced: the ORTHO EFFECT makes nearly EVERY ortho-substituted benzoic acid stronger than benzoic acid (steric twisting prevents ring +M donation into -COOH!), and Steric Inhibition of Protonation (SIP) makes nearly every ortho-substituted aniline WEAKER than aniline!"
        ],
        "formulas": [
          "Classic Acidity Order:  Picric Acid > R-SO3H > HCOOH > Ph-COOH > R-COOH > H2CO3 > Phenol > H2O > ROH > RC≡CH > NH3 > RH",
          "Ortho Benzoic Acids:  o-Nitro > o-Chloro > o-Methyl > Benzoic Acid  (o-Hydroxy/Salicylic acid is extra strong via H-bond stabilization of anion!)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Arrange phenol, p-nitrophenol, m-nitrophenol, and p-methoxyphenol in decreasing order of acidic strength.",
            "hint": "p-Nitrophenol (-M & -I) > m-Nitrophenol (-I only) > Phenol > p-Methoxyphenol (+M destabilizes phenoxide)."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-15-hydrocarbons-notes",
    "slug": "jee-chem-hydrocarbons-notes",
    "chapterSlug": "hydrocarbons",
    "number": "15",
    "subject": "Chemistry",
    "unitId": "organic",
    "title": "Hydrocarbons",
    "summary": "Alkanes & conformations/halogenation, alkenes & Markovnikov/anti-Markovnikov addition, ozonolysis/hydroboration/oxymercuration, alkynes & Lindlar/Birch, and benzene EAS.",
    "topics": [
      "Alkanes — Preparation, Conformations & Free Radical Halogenation",
      "Alkenes — Elimination (Saytzeff vs Hofmann) & Electrophilic Addition",
      "Ozonolysis, Hydroboration-Oxidation & Oxymercuration",
      "Alkynes — Acidity, Reduction (Lindlar vs Birch) & Hydration",
      "Benzene & Electrophilic Aromatic Substitution (EAS)"
    ],
    "tags": [
      "Organic Chemistry",
      "Hydrocarbons",
      "Alkenes",
      "Alkynes",
      "Benzene",
      "Ozonolysis"
    ],
    "notesTitle": "Hydrocarbons Complete Notes: Alkanes, Alkenes, Alkynes & Benzene",
    "notesDescription": "Complete JEE Organic Chemistry notes covering alkane conformations & halogenation selectivity, alkene additions, ozonolysis, hydroboration vs oxymercuration, alkyne Lindlar/Birch reductions, and benzene electrophilic substitution.",
    "notesDate": "2026-12-04T10:00:00.000Z",
    "sections": [
      {
        "heading": "1. Alkanes — Preparation, Conformations & Free Radical Halogenation",
        "paragraphs": [
          "Alkanes are prepared via catalytic hydrogenation, Wurtz reaction (2 R–X + 2 Na/dry ether -> R–R, best for symmetrical even-carbon alkanes), Corey-House synthesis (R₂CuLi + R'–X -> unsymmetrical alkanes!), Kolbe electrolysis (free radical coupling at anode), and Soda-lime decarboxylation (NaOH + CaO, drops 1 carbon).",
          "In Newman projections of n-butane, conformer stability runs Anti > Gauche > Partially Eclipsed > Fully Eclipsed—EXCEPT when intramolecular H-bonding stabilizes the Gauche conformer (e.g., ethylene glycol HO–CH₂–CH₂–OH!)."
        ],
        "formulas": [
          "Free Radical Halogenation Reactivity:  F2 > Cl2 > Br2 > I2  |  Selectivity:  Br2 (1 : 82 : 1600) >> Cl2 (1 : 3.8 : 5)",
          "Alkane Boiling Point Rule:  More branching => smaller surface area => LOWER boiling point (n-pentane > isopentane > neopentane)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Which conformer of ethylene glycol (HO–CH₂–CH₂–OH) is the most stable and why?",
            "hint": "The Gauche conformer is most stable because the adjacent -OH groups at 60° form an intramolecular hydrogen bond that outweighs minor steric repulsion."
          }
        ]
      },
      {
        "heading": "2. Alkenes — Elimination (Saytzeff vs Hofmann) & Electrophilic Addition",
        "paragraphs": [
          "Dehydrohalogenation of R–X with alc. KOH yields the more substituted Saytzeff alkene (unless a bulky base like t-BuO⁻ or poor leaving group -F / -NR₃⁺ forces the less substituted Hofmann alkene).",
          "Electrophilic addition of HX follows Markovnikov’s rule via the most stable carbocation (WATCH FOR REARRANGEMENTS!). Adding HBr (ONLY HBr — NOT HCl or HI!) in the presence of peroxides (ROOR) switches to a Free Radical Anti-Markovnikov mechanism (Kharasch effect)."
        ],
        "formulas": [
          "Alkene + Cold Dil. Alkaline KMnO4 (Baeyer Reagent) or OsO4:  SYN-dihydroxylation (cis-diol)",
          "Alkene + Br2 / CCl4 (Anti-Addition):  Cyclic bromonium ion -> ANTI-dibromide (no rearrangement!)",
          "CAR / TAC Stereochemistry Rule:  Cis + Anti -> Racemic (+/-)  |  Trans + Anti -> Meso"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Predict the major product when 3-methylbut-1-ene reacts with HBr (a) without peroxide and (b) with benzoyl peroxide.",
            "hint": "(a) Ionic Markovnikov with 1,2-hydride shift gives 2-bromo-2-methylbutane! (b) Radical Anti-Markovnikov (no rearrangement) gives 1-bromo-3-methylbutane."
          }
        ]
      },
      {
        "heading": "3. Ozonolysis, Hydroboration-Oxidation & Oxymercuration",
        "paragraphs": [
          "Reductive ozonolysis (1. O₃, 2. Zn/H₂O or Me₂S) cleanly cleaves every C=C double bond and caps each carbon with =O (aldehydes/ketones); oxidative ozonolysis (H₂O₂) further oxidizes aldehydes to carboxylic acids and =CH₂ to CO₂.",
          "Three hydration routes let you control Markovnikov vs Anti-Markovnikov AND avoid carbocation rearrangements with surgical precision!"
        ],
        "tables": [
          {
            "caption": "Master Comparison of Alkene Hydration Methods (Ultra High-Yield!)",
            "headers": [
              "Method",
              "Reagents",
              "Orientation",
              "Rearrangement? & Stereo"
            ],
            "rows": [
              [
                "Acid-Catalyzed Hydration",
                "dil. H₂SO₄ / H₂O",
                "Markovnikov",
                "YES (carbocation)"
              ],
              [
                "Oxymercuration-Demercuration",
                "1. Hg(OAc)₂, H₂O  2. NaBH₄",
                "Markovnikov",
                "NO rearrangement! (Anti)"
              ],
              [
                "Hydroboration-Oxidation",
                "1. B₂H₆/THF  2. H₂O₂/OH⁻",
                "Anti-Markovnikov",
                "NO rearrangement! (SYN)"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "An alkene C₆H₁₂ on reductive ozonolysis yields ONLY acetone (CH₃COCH₃). Identify the alkene.",
            "hint": "Join two acetone carbonyl carbons back with C=C: (CH₃)₂C=C(CH₃)₂ => 2,3-dimethylbut-2-ene."
          }
        ]
      },
      {
        "heading": "4. Alkynes — Acidity, Reduction (Lindlar vs Birch) & Hydration",
        "paragraphs": [
          "Terminal alkynes (R–C≡C–H) have sp-hybridized carbon (50% s-character), making the terminal proton acidic enough to react with Na, NaNH₂, ammoniacal AgNO₃ (white ppt), and ammoniacal Cu₂Cl₂ (red ppt)—distinguishing terminal alkynes from internal alkynes and alkenes!",
          "Partial reduction is cleanly stereoselective: Lindlar’s catalyst (Pd/CaCO₃ poisoned with Pb(OAc)₂/quinoline) gives CIS-alkene (syn addition), whereas Birch reduction (Na / liquid NH₃) gives TRANS-alkene (anti addition)!"
        ],
        "formulas": [
          "Kucherov Hydration (HgSO4 / dil. H2SO4):  HC≡CH -> CH3CHO  |  R-C≡CH -> R-CO-CH3 (ketone via enol tautomerism)",
          "Cyclic Trimerization (Red-hot Fe tube, 873 K):  3 HC≡CH -> C6H6 (Benzene)  |  3 CH3-C≡CH -> Mesitylene"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "How do you convert but-2-yne selectively into (a) cis-but-2-ene and (b) trans-but-2-ene?",
            "hint": "(a) H₂ with Lindlar’s catalyst (Pd/BaSO₄ or Pd/CaCO₃ + quinoline). (b) Na in liquid NH₃ (Birch reduction)."
          }
        ]
      },
      {
        "heading": "5. Benzene & Electrophilic Aromatic Substitution (EAS)",
        "paragraphs": [
          "Benzene resists addition to preserve its 152 kJ/mol aromatic stabilization, undergoing Electrophilic Aromatic Substitution (EAS) via a resonance-stabilized Wheland σ-complex (arenium ion). Five flagship reactions dominate JEE: Nitration (NO₂⁺), Sulphonation (SO₃ — REVERSIBLE & shows kinetic isotope effect!), Halogenation (FeBr₃), Friedel-Crafts Alkylation (watch carbocation rearrangement!), and Friedel-Crafts Acylation (no rearrangement!).",
          "Remember Friedel-Crafts FAILS completely on strongly deactivated rings (-NO₂, -CN, -CF₃, -COOH) AND on aniline/phenol (basic -NH₂ complexes with Lewis acid AlCl₃ to form deactivating -NH₂⁺AlCl₃⁻!)."
        ],
        "formulas": [
          "Nitrating Mixture:  conc. HNO3 + conc. H2SO4 -> NO2^+ (electrophile)",
          "Directing Effects:  o/p-activating (-OH, -NH2, -OR, -R)  |  o/p-deactivating (-F, -Cl, -Br, -I)  |  meta-deactivating (-NO2, -CHO, -COOH, -CN)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "What is the major product when benzene reacts with 1-chloropropane in the presence of anhydrous AlCl₃?",
            "hint": "The 1° propyl carbocation rearranges via 1,2-hydride shift into the 2° isopropyl carbocation, yielding ISOPROPYLBENZENE (cumene) as the major product!"
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-16-halogens-notes",
    "slug": "jee-chem-organic-compounds-containing-halogens-notes",
    "chapterSlug": "organic-compounds-containing-halogens",
    "number": "16",
    "subject": "Chemistry",
    "unitId": "organic",
    "title": "Organic Compounds Containing Halogens",
    "summary": "Haloalkane synthesis & C–X polarity, SN1 vs SN2 mechanisms & stereochemistry, E1/E2 competition, haloarene deactivation & SNAr/benzyne, and Grignard/polyhalogens.",
    "topics": [
      "Preparation & Nature of C–X Bond in Haloalkanes",
      "Nucleophilic Substitution — SN1 vs SN2 Mechanisms",
      "Elimination Reactions — E1, E2 & SN vs E Competition",
      "Haloarenes — Resonance Deactivation & Benzyne/SNAr Pathways",
      "Polyhalogen Compounds, Grignard Reagents & Stereochemistry"
    ],
    "tags": [
      "Organic Chemistry",
      "Haloalkanes",
      "SN1",
      "SN2",
      "Elimination",
      "Haloarenes"
    ],
    "notesTitle": "Organic Compounds Containing Halogens Complete Notes",
    "notesDescription": "Complete JEE Organic Chemistry notes covering haloalkane preparations (Darzen, Finkelstein, Swarts, Hunsdiecker), SN1 vs SN2 mechanisms, E1/E2 competition, haloarene SNAr/benzyne pathways, and Grignard reagents.",
    "notesDate": "2026-12-04T11:00:00.000Z",
    "sections": [
      {
        "heading": "1. Preparation & Nature of C–X Bond in Haloalkanes",
        "paragraphs": [
          "Darzen’s method (R–OH + SOCl₂ -> R–Cl + SO₂↑ + HCl↑) is the cleanest route to alkyl chlorides because both byproducts escape as gases. Halogen exchange reactions synthesize iodides (Finkelstein: R–Cl/Br + NaI in dry acetone -> R–I + NaCl↓) and fluorides (Swarts: R–Br + AgF/Hg₂F₂/SbF₃ -> R–F).",
          "Watch the dipole moment trap: although F is more electronegative than Cl, the longer C–Cl bond makes CH₃Cl (1.86 D) have a slightly HIGHER dipole moment than CH₃F (1.85 D): CH₃Cl > CH₃F > CH₃Br > CH₃I!"
        ],
        "formulas": [
          "Hunsdiecker Reaction (1 Carbon Loss):  R-COOAg + Br2 / CCl4 -> R-Br + CO2 + AgBr",
          "Leaving Group Ability:  I^- > Br^- > Cl^- >> F^-  (weaker base = better leaving group)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Why is dry acetone used as the solvent in the Finkelstein reaction (R–Cl + NaI → R–I + NaCl)?",
            "hint": "NaI dissolves in dry acetone, whereas NaCl and NaBr precipitate out—driving the equilibrium completely forward by Le Chatelier’s principle!"
          }
        ]
      },
      {
        "heading": "2. Nucleophilic Substitution — SN1 vs SN2 Mechanisms",
        "paragraphs": [
          "SN2 proceeds in ONE concerted step via backside nucleophilic attack (Rate = k[RX][Nu⁻]), producing 100% Walden Inversion and favoring unhindered Methyl > 1° > 2° >> 3° substrates in polar APROTIC solvents (DMSO, DMF, acetone).",
          "SN1 proceeds in TWO steps through a planar carbocation intermediate (Rate = k[RX]), producing racemization (slight net inversion via ion-pairing), carbocation rearrangements, and favoring 3° > Benzylic/Allylic > 2° >> 1° substrates in polar PROTIC solvents (H₂O, EtOH)."
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Ambident Nucleophiles (KCN vs AgCN, KNO₂ vs AgNO₂)",
            "body": "Ionic KCN attacks via carbon to give cyanides (R–CN), whereas covalent AgCN attacks via nitrogen lone pair to give isocyanides (R–NC). Similarly, KNO₂ yields alkyl nitrites (R–ONO) while AgNO₂ yields nitroalkanes (R–NO₂)!"
          }
        ],
        "tables": [
          {
            "caption": "SN1 vs SN2 Master Comparison Table",
            "headers": [
              "Feature",
              "SN1 Mechanism",
              "SN2 Mechanism"
            ],
            "rows": [
              [
                "Kinetics & Steps",
                "1st order, Rate = k[RX] (2 steps)",
                "2nd order, Rate = k[RX][Nu⁻] (1 step)"
              ],
              [
                "Substrate Order",
                "3° > 2° > 1° > CH₃X (carbocation)",
                "CH₃X > 1° > 2° >> 3° (steric hindrance)"
              ],
              [
                "Stereochemistry",
                "Racemization (+ rearrangements)",
                "100% Walden Inversion (no rearrangement)"
              ],
              [
                "Best Solvent",
                "Polar protic (H₂O, R–OH, HCOOH)",
                "Polar aprotic (DMSO, DMF, Acetone)"
              ],
              [
                "Nucleophile",
                "Weak / neutral (rate-independent)",
                "Strong, unhindered anionic Nu⁻"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Between (CH₃)₃C–Br and CH₃CH₂–Br, which reacts faster with (a) aqueous AgNO₃ and (b) NaI in acetone?",
            "hint": "(a) AgNO₃ promotes SN1 carbocation formation => 3° (CH₃)₃C–Br is much faster. (b) NaI/acetone is SN2 => 1° CH₃CH₂–Br is much faster."
          }
        ]
      },
      {
        "heading": "3. Elimination Reactions — E1, E2 & SN vs E Competition",
        "paragraphs": [
          "E2 elimination is a single-step bimolecular reaction (Rate = k[RX][Base]) requiring strict ANTI-PERIPLANAR geometry (H and X at 180° dihedral angle!). High temperature, bulky strong bases (t-BuOK, alc. KOH), and 3° substrates strongly shift the balance from substitution to elimination.",
          "E1 shares the exact same carbocation intermediate as SN1, favoring 3° substrates, weak bases, and high temperatures while producing Saytzeff alkenes with possible rearrangements."
        ],
        "bulletPoints": [
          "3° R–X + Strong Base (EtO⁻ / OH⁻) => Almost 100% E2 elimination (zero SN2!).",
          "1° R–X + Small Strong Base (EtO⁻) => Major SN2; 1° R–X + Bulky Base (t-BuO⁻) => Major E2 (Hofmann alkene).",
          "Anti-periplanar E2 on cyclohexanes requires BOTH H and leaving group X to be DIAXIAL!"
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "Why does cis-1-bromo-4-tert-butylcyclohexane undergo E2 elimination much faster than the trans isomer?",
            "hint": "The bulky tert-butyl group locks equatorially. Only in the cis isomer can Br occupy the AXIAL position needed for anti-periplanar E2 elimination!"
          }
        ]
      },
      {
        "heading": "4. Haloarenes — Resonance Deactivation & Benzyne/SNAr Pathways",
        "paragraphs": [
          "Chlorobenzene resists ordinary SN1 and SN2 reactions for four reasons: partial double-bond C–Cl resonance character, shorter stronger sp² C–Cl bond, unstable phenyl cation, and π-cloud repulsion against backside attack.",
          "Nucleophilic aromatic substitution occurs ONLY under drastic conditions (Dow’s process: 623 K, 300 atm NaOH via Benzyne) OR smoothly via Addition-Elimination (SNAr) when strong -M groups (-NO₂) occupy ORTHO/PARA positions (e.g., 2,4,6-trinitrochlorobenzene hydrolyzes in warm water alone!)."
        ],
        "formulas": [
          "Wurtz-Fittig:  Ar-X + R-X + 2 Na / ether -> Ar-R  |  Fittig:  2 Ar-X + 2 Na -> Biphenyl",
          "SNAr Reactivity:  Ar-F >> Ar-Cl > Ar-Br > Ar-I   (opposite of SN1/SN2 because Meisenheimer intermediate formation is RDS!)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why is 1-fluoro-2,4-dinitrobenzene far more reactive toward nucleophilic substitution (SNAr) than 1-iodo-2,4-dinitrobenzene?",
            "hint": "In SNAr, nucleophilic attack to form the carbanionic Meisenheimer complex is the rate-determining step; strongly electronegative -F stabilizes the negative charge best."
          }
        ]
      },
      {
        "heading": "5. Polyhalogen Compounds, Grignard Reagents & Stereochemistry",
        "paragraphs": [
          "Chloroform (CHCl₃) oxidizes slowly in air and sunlight into toxic Phosgene gas (COCl₂), so it is stored in dark amber bottles filled to the brim with 1% ethanol (which traps any phosgene as harmless diethyl carbonate).",
          "Grignard reagents (R–MgX, prepared in strictly ANHYDROUS ether) are both potent nucleophiles and super-strong bases—any acidic proton source (H₂O, ROH, RCOOH, NH₃, terminal alkyne) instantaneously protonates R–MgX into alkane R–H!"
        ],
        "bulletPoints": [
          "DDT (p,p'-dichlorodiphenyltrichloroethane): prepared from chloral (CCl₃CHO) + 2 chlorobenzene with conc. H₂SO₄.",
          "Freon-12 (CCl₂F₂): ozone-depleting chlorofluorocarbon prepared from CCl₄ via Swarts reaction."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "How many moles of methane gas are liberated when excess CH₃MgBr reacts with 1 mole of HO–CH₂–CH₂–COOH?",
            "hint": "Two active acidic protons (-OH and -COOH) react instantaneously with CH₃MgBr => 2 moles of CH₄."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-17-alcohols-phenols-ethers-notes",
    "slug": "jee-chem-alcohols-phenols-and-ethers-notes",
    "chapterSlug": "alcohols-phenols-and-ethers",
    "number": "17",
    "subject": "Chemistry",
    "unitId": "organic",
    "title": "Alcohols, Phenols and Ethers",
    "summary": "Alcohol reactions & oxidation/dehydration, phenol acidity & EAS, Kolbe/Reimer-Tiemann reactions, Williamson ether synthesis & HI cleavage, and Lucas/Iodoform tests.",
    "topics": [
      "Preparation & Chemical Reactions of Alcohols (Lucas, Oxidation, Dehydration)",
      "Phenols — Acidity & Electrophilic Substitution",
      "Named Reactions of Phenols (Kolbe, Reimer-Tiemann, Riemer Coupling)",
      "Ethers — Williamson Synthesis & Cleavage with HI",
      "Distinction Tests (Lucas, Victor Meyer, FeCl₃ & Iodoform)"
    ],
    "tags": [
      "Organic Chemistry",
      "Alcohols",
      "Phenols",
      "Ethers",
      "Reimer-Tiemann",
      "Williamson"
    ],
    "notesTitle": "Alcohols, Phenols and Ethers Complete Notes",
    "notesDescription": "Complete JEE Organic Chemistry notes covering alcohol synthesis, oxidation (PCC/Jones/Cu), acid dehydration, phenol acidity & EAS, Kolbe & Reimer-Tiemann mechanisms, Williamson ether synthesis & HI cleavage, and chemical distinction tests.",
    "notesDate": "2026-12-04T12:00:00.000Z",
    "sections": [
      {
        "heading": "1. Preparation & Chemical Reactions of Alcohols (Lucas, Oxidation, Dehydration)",
        "paragraphs": [
          "Grignard addition builds alcohols cleanly: HCHO -> 1° alcohol, RCHO -> 2° alcohol, RCOR' or esters (2 eq) -> 3° alcohol. Selective oxidation stops at aldehydes using PCC / PDC / CrO₃ in CH₂Cl₂ or Cu at 573 K (3° alcohols dehydrate over hot Cu to alkenes!), while KMnO₄ / Jones reagent oxidizes 1° alcohols straight to carboxylic acids.",
          "Acid-catalyzed dehydration (conc. H₂SO₄, 443 K) proceeds via carbocations (3° > 2° > 1° ease of dehydration, WATCH FOR REARRANGEMENTS!), whereas at lower temperature (413 K) ethanol forms diethyl ether via SN2!"
        ],
        "formulas": [
          "Dehydration Ease:  3° > 2° > 1° alcohol  (follows carbocation stability)",
          "Pinacol-Pinacolone Rearrangement:  Vicinal diol + H^+ -> migratory aptitude: H > Ph > 3° > 2° > 1°"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "What product is obtained when 1° alcohol CH₃CH₂CH₂OH is treated with (a) PCC in CH₂Cl₂ and (b) acidified K₂Cr₂O₇?",
            "hint": "(a) Stops cleanly at propanal (CH₃CH₂CHO). (b) Oxidizes completely to propanoic acid (CH₃CH₂COOH)."
          }
        ]
      },
      {
        "heading": "2. Phenols — Acidity & Electrophilic Substitution",
        "paragraphs": [
          "Phenol (pK_a ≈ 10) is a million times more acidic than alcohols (pK_a ≈ 16) due to resonance delocalization of negative charge on the phenoxide ion—reacting with NaOH, yet NOT acidic enough to liberate CO₂ from NaHCO₃ (unlike carboxylic acids and picric acid!).",
          "Because -OH is a powerfully activating o/p-director, solvent polarity dramatically tunes electrophilic substitution: Br₂ in H₂O yields white 2,4,6-tribromophenol instantly, whereas Br₂ in non-polar CS₂/CHCl₃ at 273 K stops at monobromination (major p-bromophenol)!"
        ],
        "formulas": [
          "Cumene Industrial Route:  Cumene + O2 -> Cumene Hydroperoxide --(H^+/H2O)--> Phenol + Acetone",
          "Phenol + Zn Dust (Heat):  Reduces directly to Benzene (C6H6 + ZnO)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Why does phenol give 2,4,6-tribromophenol with bromine water, but mainly p-bromophenol with Br₂ in CS₂?",
            "hint": "In polar water, phenol partially ionizes into strongly activating phenoxide ion (PhO⁻), causing instant trisubstitution; in non-polar CS₂, ionization is suppressed."
          }
        ]
      },
      {
        "heading": "3. Named Reactions of Phenols (Kolbe, Reimer-Tiemann, Riemer Coupling)",
        "paragraphs": [
          "Kolbe’s Reaction heats sodium phenoxide with CO₂ (400 K, 4–7 atm) followed by acidification to yield Salicylic Acid (o-hydroxybenzoic acid — acetylated with Ac₂O to make Aspirin!).",
          "Reimer-Tiemann Reaction treats phenol with CHCl₃ + aq. NaOH to introduce an ortho -CHO group (Salicylaldehyde) via the neutral electrophile DICHLOROCARBENE (:CCl₂)! Replacing CHCl₃ with CCl₄ yields Salicylic Acid instead."
        ],
        "formulas": [
          "Reimer-Tiemann Intermediate:  Dichlorocarbene (:CCl2) generated from CHCl3 + OH^-",
          "Azo Coupling (pH 9–10, 273 K):  Ph-N2^+ Cl^- + Phenol -> p-Hydroxyazobenzene (Orange dye)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Identify the attacking electrophile in both Kolbe’s reaction and the Reimer-Tiemann reaction.",
            "hint": "In Kolbe’s reaction, weak electrophile CO₂ attacks phenoxide; in Reimer-Tiemann, neutral dichlorocarbene (:CCl₂) attacks phenoxide."
          }
        ]
      },
      {
        "heading": "4. Ethers — Williamson Synthesis & Cleavage with HI",
        "paragraphs": [
          "Williamson Ether Synthesis (R–O⁻Na⁺ + R'–X -> R–O–R') is a classic SN2 reaction: ALWAYS pick the 1° / Methyl halide and the 3° alkoxide! Using a 3° alkyl halide with a small alkoxide gives 100% E2 alkene elimination instead of an ether.",
          "Cleavage of unsymmetrical ethers with cold concentrated HI follows two sharp rules: (1) if both groups are 1°/2°, SN2 puts I⁻ on the SMALLER alkyl group; (2) if EITHER group forms a stable carbocation (3°, benzyl, allyl), SN1 puts I⁻ on the 3°/benzylic group! Phenyl-alkyl ethers (anisole) ALWAYS cleave to Phenol + R–I (never iodobenzene!)."
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "HI Cleavage of tert-Butyl Methyl Ether vs Anisole",
            "body": "(CH₃)₃C–O–CH₃ + HI (cold) → (CH₃)₃C–I + CH₃OH (SN1 via stable 3° carbocation!). C₆H₅–O–CH₃ + HI → C₆H₅OH + CH₃I (strong sp² C–O bond never breaks!)."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "How should you prepare tert-butyl methyl ether via Williamson synthesis?",
            "hint": "React sodium tert-butoxide (CH₃)₃C–O⁻Na⁺ with methyl iodide (CH₃I). Never use (CH₃)₃C–Br + CH₃O⁻Na⁺ (which yields 2-methylpropene!)."
          }
        ]
      },
      {
        "heading": "5. Distinction Tests (Lucas, Victor Meyer, FeCl₃ & Iodoform)",
        "paragraphs": [
          "Rapid chemical tests appear in almost every JEE Organic practical/structure-elucidation question. Lucas Reagent (anhydrous ZnCl₂ + conc. HCl) separates alcohols by SN1 carbocation speed: 3° (instant turbidity), 2° (turbidity in 5 min), 1° (no turbidity at room temperature).",
          "Iodoform Test (I₂ + NaOH -> yellow CHI₃ ppt) is positive for ethanol and ALL methyl secondary alcohols (CH₃–CH(OH)–R), while Neutral FeCl₃ produces violet/purple coloration with phenols and enols."
        ],
        "tables": [
          {
            "caption": "Victor Meyer Test Colors for 1°, 2°, 3° Alcohols (RBC Trick)",
            "headers": [
              "Alcohol Class",
              "Final Color after P/I₂ → AgNO₂ → HNO₂ → NaOH"
            ],
            "rows": [
              [
                "Primary (1°)",
                "Blood RED (nitrolic acid salt)"
              ],
              [
                "Secondary (2°)",
                "BLUE (pseudonitrole)"
              ],
              [
                "Tertiary (3°)",
                "COLORLESS (no α-H to react with HNO₂)"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Which of the following gives a positive iodoform test: methanol, ethanol, propan-1-ol, or propan-2-ol?",
            "hint": "Ethanol (CH₃CH₂OH) and propan-2-ol (CH₃CH(OH)CH₃) both contain the CH₃–CH(OH)– unit and give yellow CHI₃ precipitate."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-18-carbonyls-acids-notes",
    "slug": "jee-chem-aldehydes-ketones-and-carboxylic-acids-notes",
    "chapterSlug": "aldehydes-ketones-and-carboxylic-acids",
    "number": "18",
    "subject": "Chemistry",
    "unitId": "organic",
    "title": "Aldehydes, Ketones and Carboxylic Acids",
    "summary": "Carbonyl preparations (Rosenmund, Stephen, Etard, Gattermann-Koch), nucleophilic addition, Aldol/Cannizzaro/Haloform, Tollens/Fehling/Clemmensen/Wolff-Kishner, carboxylic acidity & HVZ, and acid derivatives.",
    "topics": [
      "Preparation of Aldehydes & Ketones (Rosenmund, Stephen, Etard, Gattermann-Koch)",
      "Nucleophilic Addition Reactions & Reactivity Order",
      "Aldol Condensation, Cannizzaro & Haloform Reactions",
      "Oxidation & Reduction (Tollens, Fehling, Clemmensen, Wolff-Kishner)",
      "Carboxylic Acids — Preparation, Acidity & HVZ Reaction",
      "Carboxylic Acid Derivatives & Decarboxylation"
    ],
    "tags": [
      "Organic Chemistry",
      "Aldehydes",
      "Ketones",
      "Carboxylic Acids",
      "Aldol",
      "Cannizzaro"
    ],
    "notesTitle": "Aldehydes, Ketones and Carboxylic Acids Complete Notes",
    "notesDescription": "Complete JEE Organic Chemistry notes covering carbonyl named preparations, nucleophilic addition reactivity, Aldol/Cannizzaro/Haloform mechanisms, Tollens/Fehling/Clemmensen/Wolff-Kishner, carboxylic acids, HVZ, and acid derivatives.",
    "notesDate": "2026-12-04T13:00:00.000Z",
    "sections": [
      {
        "heading": "1. Preparation of Aldehydes & Ketones (Rosenmund, Stephen, Etard, Gattermann-Koch)",
        "paragraphs": [
          "Targeted reductions stop cleanly at the aldehyde stage without over-reducing to alcohols: Rosenmund (R–COCl + H₂ / Pd-BaSO₄ poisoned with S/quinoline), Stephen (R–CN + SnCl₂/HCl then H₃O⁺), and DIBAL-H at -78°C (reduces both nitriles and esters to aldehydes!).",
          "Aromatic aldehydes arise directly from toluene via Etard’s reaction (CrO₂Cl₂ in CS₂ -> benzaldehyde) or from benzene via Gattermann-Koch (CO + HCl / anhyd. AlCl₃, CuCl -> benzaldehyde)."
        ],
        "formulas": [
          "Ketones from Acid Chlorides:  2 R-COCl + R2'Cd -> 2 R-CO-R' + CdCl2   (dialkylcadmium does NOT react further with ketones!)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Name the reagent that converts toluene directly to benzaldehyde via a brown chromium complex.",
            "hint": "Chromyl chloride (CrO₂Cl₂) in CS₂ followed by hydrolysis — Etard’s Reaction."
          }
        ]
      },
      {
        "heading": "2. Nucleophilic Addition Reactions & Reactivity Order",
        "paragraphs": [
          "Carbonyl reactivity toward nucleophilic addition increases with LESS steric hindrance and MORE positive partial charge on the carbonyl carbon: Aldehydes are always more reactive than ketones, and aliphatic aldehydes are more reactive than aromatic aldehydes (benzene +M lowers electrophilicity!).",
          "Addition of ammonia derivatives (H₂N–Z: hydroxylamine, hydrazine, 2,4-DNP Brady’s reagent giving yellow-orange crystalline hydrazones!) requires mild acid (pH ~ 3.5–4.5): too acidic protonates the nucleophile, too basic prevents protonation of C=O."
        ],
        "formulas": [
          "Nucleophilic Addition Order:  HCHO > CH3CHO > Ph-CHO > CH3COCH3 > Ph-CO-CH3 > Ph-CO-Ph",
          "Stable Hydrate (Gem-Diol) Exceptions:  Chloral CCl3CH(OH)2 and Ninhydrin (stabilized by -I and H-bonding!)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Which carbonyl compound reacts fastest with HCN: HCHO, CH₃CHO, CH₃COCH₃, or PhCHO?",
            "hint": "Formaldehyde (HCHO) has zero steric bulk and zero +I/+M electron-donating groups, making it the most reactive."
          }
        ]
      },
      {
        "heading": "3. Aldol Condensation, Cannizzaro & Haloform Reactions",
        "paragraphs": [
          "Aldol Condensation requires at least ONE α-hydrogen + dilute base (NaOH), forming a β-hydroxy aldehyde/ketone that dehydrates on heating to an α,β-unsaturated carbonyl. Intramolecular Aldol readily closes 5- and 6-membered rings!",
          "Cannizzaro Reaction occurs ONLY in aldehydes with NO α-hydrogen (HCHO, PhCHO, (CH₃)₃C–CHO) using CONCENTRATED NaOH (50%), disproportionating via rate-determining hydride transfer into 1 mole alcohol + 1 mole carboxylate salt (in crossed Cannizzaro with HCHO, HCHO ALWAYS oxidizes to HCOO⁻!)."
        ],
        "formulas": [
          "Aldol Shortcut (2 molecules):  Remove H2O from C=O of one and alpha-CH2 of the other -> C=C-C=O",
          "Haloform Test (X2 + NaOH):  Positive for CH3-CO-R, CH3CHO, CH3-CH(OH)-R, and Ethanol"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Predict the products when a mixture of benzaldehyde (PhCHO) and formaldehyde (HCHO) is heated with 50% NaOH.",
            "hint": "Crossed Cannizzaro: more reactive HCHO gets attacked by OH⁻ and oxidizes to HCOONa, while PhCHO reduces to benzyl alcohol (PhCH₂OH)."
          }
        ]
      },
      {
        "heading": "4. Oxidation & Reduction (Tollens, Fehling, Clemmensen, Wolff-Kishner)",
        "paragraphs": [
          "Tollens’ reagent ([Ag(NH₃)₂]⁺, silver mirror) oxidizes ALL aldehydes (aliphatic & aromatic, plus α-hydroxy ketones and HCOOH!), whereas Fehling’s / Benedict’s solution (Cu²⁺ -> brick-red Cu₂O) oxidizes ONLY ALIPHATIC aldehydes (benzaldehyde does NOT respond to Fehling’s test!).",
          "To reduce >C=O cleanly to >CH₂, pick the reagent matching other acid/base-sensitive groups on the molecule: Clemmensen (Zn-Hg / conc. HCl — acidic, avoid with -OH or alkenes!), Wolff-Kishner (NH₂NH₂ / KOH, glycol — basic, avoid with esters or -X!), or Red P + HI (strongest, reduces almost everything to alkanes)."
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "How do you reduce 4-hydroxybutan-2-one cleanly to butan-2-ol vs butan-1-ol? Which reagent converts the ketone to CH₂ without touching the -OH group?",
            "hint": "Use Wolff-Kishner (NH₂NH₂/KOH, glycol) to convert C=O → CH₂ cleanly without dehydrating/substituting the acid-sensitive -OH group (Clemmensen HCl would convert -OH to -Cl!)."
          }
        ]
      },
      {
        "heading": "5. Carboxylic Acids — Preparation, Acidity & HVZ Reaction",
        "paragraphs": [
          "Carboxylic acids form dimeric H-bonded pairs (high boiling points; i ≈ 0.5 in benzene!) and react with NaHCO₃ releasing brisk CO₂ effervescence. Electron-withdrawing groups (-F, -Cl, -NO₂, -CN) sharply boost acidity (CF₃COOH > CCl₃COOH > CHCl₂COOH > CH₂ClCOOH > HCOOH > PhCOOH > CH₃COOH).",
          "Hell-Volhard-Zelinsky (HVZ) reaction selectively halogenates the α-carbon of carboxylic acids possessing an α-H using X₂ (Cl₂/Br₂) + catalytic Red Phosphorus followed by water."
        ],
        "formulas": [
          "Dicarboxylic Acid Acidity:  Oxalic (pKa1 1.2) > Malonic > Succinic > Glutaric > Adipic (OMSGA mnemonic!)",
          "HVZ Reaction:  R-CH2-COOH + Br2 / Red P (cat.) -> R-CH(Br)-COOH"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Why does formic acid (HCOOH) reduce Tollens’ reagent while acetic acid (CH₃COOH) does not?",
            "hint": "Formic acid structurally contains an aldehydic H–C(=O)– unit alongside its -OH group, allowing oxidation to CO₂ + H₂O."
          }
        ]
      },
      {
        "heading": "6. Carboxylic Acid Derivatives & Decarboxylation",
        "paragraphs": [
          "Nucleophilic acyl substitution reactivity follows leaving-group ability (reverse of basicity): Acid Chlorides (RCOCl) > Acid Anhydrides ((RCO)₂O) > Esters (RCOOR') > Amides (RCONH₂). Remember Fischer Esterification (RCOOH + R'OH + H⁺) drops the -OH from the ACID and -H from the ALCOHOL (proved by ¹⁸O isotopic labelling!).",
          "β-Keto acids and gem-dicarboxylic acids (malonic acid) decarboxylate effortlessly on gentle heating via a 6-membered cyclic transition state, whereas heating dicarboxylic acids obeys Blanc’s Rule (Oxalic/Malonic -> decarboxylate; Succinic/Glutaric -> cyclic anhydrides; Adipic/Pimelic -> cyclic ketones!)."
        ],
        "formulas": [
          "Acyl Reactivity Order:  R-COCl > (R-CO)2O > R-COOR' > R-CONH2",
          "Soda-Lime Decarboxylation:  R-COONa + NaOH / CaO (heat) -> R-H + Na2CO3  (via carbanion intermediate!)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "What major organic product forms on strongly heating (a) succinic acid (4C) and (b) adipic acid (6C)?",
            "hint": "By Blanc’s Rule: (a) Succinic acid loses H₂O to give cyclic succinic anhydride (5-ring); (b) Adipic acid loses H₂O + CO₂ to give cyclopentanone (5-ring ketone)!"
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-19-nitrogen-compounds-notes",
    "slug": "jee-chem-organic-compounds-containing-nitrogen-notes",
    "chapterSlug": "organic-compounds-containing-nitrogen",
    "number": "19",
    "subject": "Chemistry",
    "unitId": "organic",
    "title": "Organic Compounds Containing Nitrogen",
    "summary": "Amine preparations (Gabriel, Hofmann bromamide), gas vs aqueous basicity order, Hinsberg distinction, carbylamine & azo coupling, and benzene diazonium chloride reactions.",
    "topics": [
      "Preparation of Amines (Gabriel Phthalimide, Hofmann Bromamide)",
      "Basicity of Aliphatic & Aromatic Amines (Gas vs Aqueous Phase)",
      "Reactions of Amines & Hinsberg Test",
      "Carbylamine Reaction & Coupling of Diazonium Salts",
      "Benzene Diazonium Chloride — Sandmeyer, Gattermann & Synthetic Map"
    ],
    "tags": [
      "Organic Chemistry",
      "Amines",
      "Diazonium Salts",
      "Basicity",
      "Hofmann Bromamide"
    ],
    "notesTitle": "Organic Compounds Containing Nitrogen Complete Notes",
    "notesDescription": "Complete JEE Organic Chemistry notes covering Gabriel & Hofmann bromamide synthesis, gas vs aqueous amine basicity, Hinsberg & carbylamine tests, aniline protection during EAS, and complete benzene diazonium chloride conversions.",
    "notesDate": "2026-12-04T14:00:00.000Z",
    "sections": [
      {
        "heading": "1. Preparation of Amines (Gabriel Phthalimide, Hofmann Bromamide)",
        "paragraphs": [
          "Gabriel Phthalimide Synthesis prepares PURE 1° aliphatic amines cleanly without 2°/3°/4° over-alkylation—it CANNOT prepare aniline because aryl halides resist SN2 attack by potassium phthalimide!",
          "Hofmann Bromamide Degradation (R–CONH₂ + Br₂ + 4 NaOH -> R–NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O) steps down the carbon chain by ONE carbon via an alkyl isocyanate (R–N=C=O) intermediate with complete RETENTION of configuration at a migrating chiral carbon!"
        ],
        "formulas": [
          "Hofmann Bromamide Step-Down:  R-CONH2 + Br2 + 4 NaOH -> R-NH2  (1 carbon fewer; retention of chirality)",
          "Reduction of Nitrobenzene:  Fe / HCl is preferred industrially because FeCl2 hydrolyzes to regenerate HCl!"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Why can Gabriel phthalimide synthesis NOT be used to prepare aniline (C₆H₅NH₂)?",
            "hint": "The key step requires SN2 nucleophilic attack of phthalimide anion on an alkyl halide; aryl halides like chlorobenzene do not undergo SN2 substitution."
          }
        ]
      },
      {
        "heading": "2. Basicity of Aliphatic & Aromatic Amines (Gas vs Aqueous Phase)",
        "paragraphs": [
          "In the GAS PHASE, only +I inductive stabilization operates, so basicity strictly follows 3° > 2° > 1° > NH₃. In AQUEOUS SOLUTION, competition among +I effect, steric hindrance, and H-bond hydration of the ammonium cation scrambles the order—making 2° amines the STRONGEST in both methyl and ethyl series!",
          "Aniline (pK_b = 9.38) is vastly weaker than aliphatic amines (pK_b ~ 3–4) because its nitrogen lone pair delocalizes into the benzene ring."
        ],
        "formulas": [
          "Gas Phase Basicity:  R3N > R2NH > RNH2 > NH3",
          "Aqueous Methyl Series (213):  (CH3)2NH > CH3NH2 > (CH3)3N > NH3",
          "Aqueous Ethyl Series (231):  (C2H5)2NH > (C2H5)3N > C2H5NH2 > NH3"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "213 vs 231 Mnemonic (Guaranteed JEE Main Question)",
            "body": "In water: Methyl amines follow 2° > 1° > 3° > NH₃ (\"213\"), whereas Ethyl amines follow 2° > 3° > 1° > NH₃ (\"231\")!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Arrange NH₃, C₂H₅NH₂, (C₂H₅)₂NH, (C₂H₅)₃N, and C₆H₅NH₂ in decreasing order of basic strength in aqueous solution.",
            "hint": "Apply 231 rule for ethyl amines, then NH₃, then weakly basic aniline: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃ > C₆H₅NH₂."
          }
        ]
      },
      {
        "heading": "3. Reactions of Amines & Hinsberg Test",
        "paragraphs": [
          "Hinsberg’s Reagent (Benzenesulphonyl chloride, C₆H₅SO₂Cl) separates 1°, 2°, and 3° amines cleanly: 1° amines form sulphonamide soluble in KOH (retains acidic N–H); 2° amines form sulphonamide INSOLUBLE in KOH (no N–H); 3° amines do NOT react!",
          "Direct nitration of aniline with HNO₃/H₂SO₄ unexpectedly produces ~47% META-nitroaniline because strong acid protonates aniline into meta-directing anilinium ion (-NH₃⁺)! Protect -NH₂ first by acetylation (Ac₂O -> acetanilide) to obtain clean para-nitroaniline or monobromoaniline."
        ],
        "bulletPoints": [
          "Aniline + HNO₂ (273–278 K) -> Benzene diazonium chloride; 1° aliphatic amine + HNO₂ -> unstable diazonium -> alcohol + N₂↑ (with rearrangements!).",
          "2° amines + HNO₂ -> yellow oily N-nitrosamines (Liebermann nitroso test)."
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why does direct nitration of aniline yield a surprisingly large 47% amount of meta-nitroaniline?",
            "hint": "In strongly acidic nitrating mixture, aniline protonates to the anilinium ion (C₆H₅NH₃⁺), which is a powerful -I meta-directing group."
          }
        ]
      },
      {
        "heading": "4. Carbylamine Reaction & Coupling of Diazonium Salts",
        "paragraphs": [
          "Carbylamine (Isocyanide) Test is strictly specific to PRIMARY amines (both 1° aliphatic and 1° aromatic — 2° and 3° amines do NOT react!): heating R–NH₂ with CHCl₃ + alc. KOH generates foul-smelling isocyanides (R–NC) via dichlorocarbene (:CCl₂).",
          "Benzene diazonium chloride couples at the para position with activated aromatic rings as a weak electrophile: Phenol in mildly ALKALINE medium (pH 9–10) gives ORANGE dye (p-hydroxyazobenzene), while Aniline in mildly ACIDIC medium (pH 4–5) gives YELLOW dye (p-aminoazobenzene)!"
        ],
        "formulas": [
          "Carbylamine Test (1° Amine ONLY):  R-NH2 + CHCl3 + 3 KOH (heat) -> R-NC (foul smell) + 3 KCl + 3 H2O"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "What is the optimum pH condition for coupling benzene diazonium chloride with (a) phenol and (b) aniline?",
            "hint": "(a) Weakly alkaline (pH 9–10) to generate reactive phenoxide ion. (b) Weakly acidic (pH 4–5) so aniline stays free without protonating completely."
          }
        ]
      },
      {
        "heading": "5. Benzene Diazonium Chloride — Sandmeyer, Gattermann & Synthetic Map",
        "paragraphs": [
          "Prepared by diazotization of aniline with NaNO₂ + HCl at 0–5°C (273–278 K), Benzene Diazonium Chloride (Ph–N₂⁺Cl⁻) is the ultimate master hub of aromatic synthesis because N₂ is an unbeatable neutral leaving group!",
          "Memorize every replacement arrow from Ph–N₂⁺Cl⁻ to unlock multi-step JEE synthesis roadmaps effortlessly."
        ],
        "tables": [
          {
            "caption": "Master Synthetic Conversions of Benzene Diazonium Chloride (Ph–N₂⁺Cl⁻)",
            "headers": [
              "Reagent",
              "Product Formed",
              "Named Reaction"
            ],
            "rows": [
              [
                "CuCl/HCl, CuBr/HBr, CuCN/KCN",
                "Ph–Cl, Ph–Br, Ph–CN",
                "Sandmeyer Reaction"
              ],
              [
                "Cu powder / HCl or HBr",
                "Ph–Cl, Ph–Br",
                "Gattermann Reaction"
              ],
              [
                "KI (warm)",
                "Ph–I (iodobenzene)",
                "Direct displacement"
              ],
              [
                "HBF₄ then heat",
                "Ph–F (fluorobenzene)",
                "Balz-Schiemann Reaction"
              ],
              [
                "H₃PO₂ + H₂O (or CH₃CH₂OH)",
                "C₆H₆ (Benzene!)",
                "Deamination"
              ],
              [
                "Warm H₂O (283 K)",
                "Ph–OH (Phenol)",
                "Hydrolysis"
              ],
              [
                "HBF₄ + NaNO₂ / Cu, heat",
                "Ph–NO₂ (Nitrobenzene)",
                "Nitration via diazonium"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "How do you synthesize 1,3,5-tribromobenzene cleanly starting from aniline?",
            "hint": "1. Aniline + Br₂/H₂O → 2,4,6-tribromoaniline. 2. NaNO₂/HCl (0–5°C) → diazonium salt. 3. H₃PO₂/H₂O → removes -N₂⁺ cleanly to give 1,3,5-tribromobenzene!"
          }
        ]
      }
    ]
  },
  {
    "id": "jee-chem-20-biomolecules-notes",
    "slug": "jee-chem-biomolecules-notes",
    "chapterSlug": "biomolecules",
    "number": "20",
    "subject": "Chemistry",
    "unitId": "organic",
    "title": "Biomolecules",
    "summary": "Carbohydrates, anomers & reducing sugars, amino acids & zwitterion/isoelectric point, proteins/enzymes/vitamins, and DNA vs RNA nucleic acids.",
    "topics": [
      "Carbohydrates — Glucose, Fructose, Mutarotation & Disaccharides",
      "Amino Acids, Zwitterions, Isoelectric Point & Peptides",
      "Proteins, Enzymes & Vitamins",
      "Nucleic Acids (DNA vs RNA) & Hormones"
    ],
    "tags": [
      "Organic Chemistry",
      "Biomolecules",
      "Carbohydrates",
      "Amino Acids",
      "Proteins",
      "DNA"
    ],
    "notesTitle": "Biomolecules Complete Notes",
    "notesDescription": "Complete JEE Chemistry notes covering carbohydrates, glucose reactions & anomers, reducing vs non-reducing sugars, amino acids & isoelectric point, protein structures, vitamins, and DNA/RNA nucleic acids.",
    "notesDate": "2026-12-04T15:00:00.000Z",
    "sections": [
      {
        "heading": "1. Carbohydrates — Glucose, Fructose, Mutarotation & Disaccharides",
        "paragraphs": [
          "D-Glucose (aldohexose) exists predominantly as cyclic 6-membered pyranose hemiacetals: α-D-(+)-glucose ([α] = +112°) and β-D-(+)-glucose ([α] = +19°), which differ ONLY at the C1 anomeric carbon (Anomers!) and equilibrate in water to +52.5° (Mutarotation).",
          "All monosaccharides AND disaccharides with a free hemiacetal group (Maltose, Lactose) are REDUCING sugars (positive Tollens/Fehling!). SUCROSE (α-D-glucose C1–O–C2 β-D-fructose) locks BOTH anomeric carbons in the glycosidic bond, making it the ONLY common NON-REDUCING disaccharide (and showing Inversion of Cane Sugar on hydrolysis!)."
        ],
        "tables": [
          {
            "caption": "Key Glucose Reactions & Disaccharide Linkages (NCERT / JEE Main Gold)",
            "headers": [
              "Species / Reaction",
              "Result / Linkage",
              "Structural Proof / Reducing?"
            ],
            "rows": [
              [
                "Glucose + HI (heat)",
                "n-Hexane",
                "Proves straight 6-carbon chain"
              ],
              [
                "Glucose + Br₂ water",
                "Gluconic acid",
                "Proves -CHO (mild oxidation)"
              ],
              [
                "Glucose + conc. HNO₃",
                "Saccharic acid (diacid)",
                "Proves primary -CH₂OH at C6"
              ],
              [
                "Glucose + 5 Ac₂O",
                "Glucose pentaacetate",
                "Proves 5 -OH groups (no NH₂OH rxn => cyclic!)"
              ],
              [
                "Sucrose",
                "α-D-Glucose (C1) – β-D-Fructose (C2)",
                "NON-REDUCING; no mutarotation"
              ],
              [
                "Maltose / Lactose",
                "α-Glu(C1–C4)Glu / β-Gal(C1–C4)Glu",
                "REDUCING; exhibit mutarotation"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Why does D-fructose (a ketose) still give positive Tollens’ and Fehling’s tests?",
            "hint": "In alkaline medium (Lobry de Bruyn–van Ekenstein rearrangement), fructose tautomerizes via an enediol intermediate into glucose and mannose, which reduce Tollens’/Fehling’s reagents."
          }
        ]
      },
      {
        "heading": "2. Amino Acids, Zwitterions, Isoelectric Point & Peptides",
        "paragraphs": [
          "Naturally occurring proteinogenic α-amino acids are all L-configuration and optically active EXCEPT GLYCINE (NH₂–CH₂–COOH, achiral!). In aqueous solution they exist as dipolar Zwitterions (⁺H₃N–CHR–COO⁻), accounting for their high melting points and salt-like water solubility.",
          "At the Isoelectric Point (pI), an amino acid carries zero net electrical charge and does NOT migrate in an electric field (minimum solubility!). Compute pI by averaging the two pK_a values bracketing the neutral zwitterion."
        ],
        "formulas": [
          "Neutral Amino Acid pI:  pI = (pK_a1 + pK_a2) / 2   (Acidic: avg of two lowest pKa; Basic: avg of two highest pKa)",
          "Peptide Bonds in n-Amino-Acid Polypeptide:  (n - 1) peptide (-CO-NH-) linkages"
        ],
        "bulletPoints": [
          "Essential Amino Acids (must come from diet, 10 total — PVT TIM HALL): Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys.",
          "Acidic: Aspartic, Glutamic; Basic: Lysine, Arginine, Histidine."
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Name the only naturally occurring α-amino acid that is optically inactive, and state how many peptide bonds exist in a tetrapeptide.",
            "hint": "Glycine (no chiral center) is optically inactive. A tetrapeptide has 4 amino acid residues joined by 4 - 1 = 3 peptide bonds."
          }
        ]
      },
      {
        "heading": "3. Proteins, Enzymes & Vitamins",
        "paragraphs": [
          "Protein architecture spans four levels: Primary (covalent amino acid sequence), Secondary (α-helix intramolecular H-bonds & β-pleated sheet intermolecular H-bonds), Tertiary (overall 3D folding via H-bonds, disulphide S–S bridges, salt bridges, van der Waals), and Quaternary (multi-subunit assembly like haemoglobin).",
          "Denaturation (heat, pH shift, heavy metals) destroys 2° and 3° structure (curdling milk, boiling egg white) while leaving 1° peptide sequence completely intact! Vitamins split into Water-Soluble (B-complex, C — excreted in urine, except B₁₂ which stores in liver!) and Fat-Soluble (A, D, E, K — stored in liver/adipose tissue)."
        ],
        "tables": [
          {
            "caption": "Essential Vitamins & Deficiency Diseases (Guaranteed JEE Main Match)",
            "headers": [
              "Vitamin",
              "Chemical Name",
              "Deficiency Disease"
            ],
            "rows": [
              [
                "Vitamin A",
                "Retinol",
                "Xerophthalmia / Night blindness"
              ],
              [
                "Vitamin B₁ / B₂ / B₆ / B₁₂",
                "Thiamine / Riboflavin / Pyridoxine / Cyanocobalamin",
                "Beriberi / Cheilosis / Convulsions / Pernicious anaemia (contains Co!)"
              ],
              [
                "Vitamin C",
                "Ascorbic acid",
                "Scurvy (bleeding gums)"
              ],
              [
                "Vitamin D / E / K",
                "Calciferol / Tocopherol / Phylloquinone",
                "Rickets / Muscular weakness / Delayed blood clotting"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Which structural level of a protein remains unaffected during thermal denaturation?",
            "hint": "Only the Primary structure (covalent peptide bond sequence) remains intact; 2°, 3°, and 4° structures unfold."
          }
        ]
      },
      {
        "heading": "4. Nucleic Acids (DNA vs RNA) & Hormones",
        "paragraphs": [
          "Nucleic acids are polynucleotides built from Nucleotides = Pentose Sugar + Nitrogenous Base + Phosphate group (Nucleoside = Sugar + Base only, NO phosphate!), linked via 3'–5' phosphodiester bridges.",
          "DNA contains β-D-2-deoxyribose and bases A, G, C, T (double helix with Watson-Crick H-bonding: A=T via 2 H-bonds, G≡C via 3 H-bonds; Chargaff’s rule A = T and G = C). RNA contains β-D-ribose and replaces Thymine with Uracil (A, G, C, U)."
        ],
        "bulletPoints": [
          "Purines (2-ring): Adenine (A), Guanine (G). Pyrimidines (1-ring): Cytosine (C), Thymine (T), Uracil (U).",
          "Hormones: Peptide (Insulin, Glucagon — regulate blood glucose), Steroid (Testosterone, Estradiol, Cortisone), Amino-acid derived (Epinephrine/Adrenaline, Thyroxine — iodine-containing!)."
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "How do the sugar moiety and pyrimidine bases of DNA differ from those of RNA?",
            "hint": "DNA has β-D-2-deoxyribose and pyrimidines Cytosine + Thymine; RNA has β-D-ribose and pyrimidines Cytosine + Uracil."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-01-sets-relations-functions-notes",
    "slug": "jee-math-sets-relations-and-functions-notes",
    "chapterSlug": "sets-relations-and-functions",
    "number": "01",
    "subject": "Mathematics",
    "unitId": "algebra",
    "title": "Sets, Relations and Functions",
    "summary": "Set operations & De Morgan laws, types of relations & equivalence classes, domain & range methods, injective/surjective mappings, and periodic/even-odd functional equations.",
    "topics": [
      "Set Algebra, Venn Diagrams & Cardinality Identities",
      "Relations: Equivalence Classes, Reflexive, Symmetric & Transitive Counts",
      "Domain, Range & Algebraic Classification of Functions",
      "One-One, Onto, Composite & Inverse Functions",
      "Even/Odd Symmetry, Periodicity & Functional Equations"
    ],
    "tags": [
      "Algebra",
      "Sets",
      "Relations",
      "Functions",
      "Functional Equations"
    ],
    "notesTitle": "Sets, Relations and Functions Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering set cardinality formulas, counting reflexive/symmetric/equivalence relations, domain-range algorithms, bijection tests, and functional equations.",
    "notesDate": "2026-12-03T09:00:00.000Z",
    "sections": [
      {
        "heading": "1. Set Algebra, Venn Diagrams & Cardinality Identities",
        "paragraphs": [
          "A finite set A of cardinality n has exactly 2^n subsets in its power set P(A). Inclusion-exclusion governs multi-set union counting and is one of the highest-frequency single-step openers in JEE Main.",
          "Symmetric difference A Δ B = (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B) is associative and commutative, representing elements belonging to strictly one of the two sets."
        ],
        "formulas": [
          "Two-Set Union:  n(A ∪ B) = n(A) + n(B) − n(A ∩ B)",
          "Three-Set Union:  n(A ∪ B ∪ C) = Σn(A) − Σn(A ∩ B) + n(A ∩ B ∩ C)",
          "De Morgan Laws:  (A ∪ B)' = A' ∩ B',   (A ∩ B)' = A' ∪ B'",
          "Subsets Count:  n(P(A)) = 2^n   |   Non-empty proper subsets = 2^n − 2"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Two finite sets have m and n elements. Total subsets of the first set exceed those of the second by 56. Find m and n.",
            "hint": "2^m − 2^n = 56 = 8 × 7 = 2^3(2^3 − 1) => n = 3 and m − n = 3 => m = 6, n = 3."
          }
        ]
      },
      {
        "heading": "2. Relations: Equivalence Classes, Reflexive, Symmetric & Transitive Counts",
        "paragraphs": [
          "A binary relation R on set A (|A| = n) is a subset of A × A, giving 2^(n^2) total relations. Visualizing R as an n × n Boolean adjacency matrix makes counting reflexive, symmetric, and antisymmetric relations mechanical.",
          "An equivalence relation simultaneously satisfies Reflexive ((a, a) ∈ R ∀ a), Symmetric ((a, b) ∈ R ⇒ (b, a) ∈ R), and Transitive ((a, b), (b, c) ∈ R ⇒ (a, c) ∈ R) conditions, partitioning A into mutually disjoint equivalence classes."
        ],
        "formulas": [
          "Total Relations on n elements:  2^(n^2)",
          "Reflexive Relations:  2^(n^2 − n)   |   Symmetric Relations:  2^(n(n+1)/2)",
          "Both Reflexive & Symmetric:  2^(n(n−1)/2)   |   Antisymmetric:  2^n * 3^(n(n−1)/2)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Vacuous Truth in Transitivity & Symmetry",
            "body": "The empty relation Φ on a non-empty set is symmetric and transitive (vacuously, since no counterexample pair exists), but NOT reflexive."
          }
        ],
        "tables": [
          {
            "caption": "Number of Equivalence Relations on Set of Size n (Bell Numbers Bₙ)",
            "headers": [
              "Set Size n",
              "1",
              "2",
              "3",
              "4",
              "5"
            ],
            "rows": [
              [
                "Bell Number Bₙ",
                "1",
                "2",
                "5",
                "15",
                "52"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If |A| = 4, how many relations on A are reflexive and symmetric simultaneously?",
            "hint": "Diagonal entries are fixed as 1 (4 cells). Upper triangle has 4×3/2 = 6 independent pairs => 2^6 = 64."
          }
        ]
      },
      {
        "heading": "3. Domain, Range & Algebraic Classification of Functions",
        "paragraphs": [
          "The domain of a real-valued function f(x) is the intersection of constraints across every constituent piece: non-zero denominators, non-negative even roots, strictly positive log arguments (base > 0, ≠ 1), and [−1, 1] arguments for sin⁻¹/cos⁻¹.",
          "To determine range accurately without missing boundary points, combine monotonicity (sign of f'(x)), AM-GM inequalities, discriminant bounds for rational quadratics y = (ax² + bx + c)/(px² + qx + r), and piecewise floor {x} = x − [x] decompositions."
        ],
        "formulas": [
          "Greatest Integer Identities:  [x + n] = [x] + n (n ∈ Z)  |  [x] + [−x] = 0 (x ∈ Z), −1 (x ∉ Z)",
          "Hermite Identity:  Sum_{k=0 to n-1} [x + k/n] = [n*x]",
          "Signum & Fractional Part:  x = [x] + {x},   0 <= {x} < 1"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the domain of f(x) = log₁₀(1 − log₁₀(x² − 5x + 16)).",
            "hint": "Require x² − 5x + 16 > 0 (always true, D < 0) and 1 − log₁₀(x² − 5x + 16) > 0 => x² − 5x + 16 < 10 => (x − 2)(x − 3) < 0 => (2, 3)."
          }
        ]
      },
      {
        "heading": "4. One-One, Onto, Composite & Inverse Functions",
        "paragraphs": [
          "A continuous function on an interval is One-One (injective) if and only if it is strictly monotonic (either f'(x) ≥ 0 or f'(x) ≤ 0 everywhere, without vanishing on any open sub-interval). A polynomial of even degree from ℝ → ℝ can never be one-one or onto.",
          "A function f: A → B is invertible if and only if it is bijective (both one-one and onto B). Graphically, y = f⁻¹(x) is the mirror reflection of y = f(x) in the line y = x, so intersections of f(x) and f⁻¹(x) often—though not exclusively when f is decreasing!—lie on y = x."
        ],
        "formulas": [
          "Counting Functions (|A| = m, |B| = n):  Total = n^m",
          "Injective Count (m <= n):  n! / (n − m)!   |   Bijective (m = n):  n!",
          "Surjective Count (m >= n):  Sum_{r=0 to n} (−1)^r * C(n, r) * (n − r)^m",
          "Composite Domain Rule:  Domain(f o g) = { x ∈ Dom(g) : g(x) ∈ Dom(f) }"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Solving f(x) = f⁻¹(x) When f Is Strictly Decreasing",
            "body": "If f is strictly increasing, f(x) = f⁻¹(x) ⇔ f(x) = x. If f is strictly decreasing, additional symmetric root pairs (α, β) with f(α) = β and f(β) = α can satisfy f(x) = f⁻¹(x) outside y = x."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the number of onto functions from a set of 4 elements onto a set of 3 elements.",
            "hint": "3⁴ − C(3,1)·2⁴ + C(3,2)·1⁴ = 81 − 48 + 3 = 36."
          }
        ]
      },
      {
        "heading": "5. Even/Odd Symmetry, Periodicity & Functional Equations",
        "paragraphs": [
          "Every function defined on a symmetric domain can be uniquely decomposed into an even part f_even(x) = [f(x) + f(−x)]/2 and an odd part f_odd(x) = [f(x) − f(−x)]/2. Notice that f(x) = 0 is the only function that is simultaneously even and odd.",
          "For periodic combinations f(x) ± g(x) of periods T₁ and T₂, the fundamental period is LCM(T₁, T₂) if the ratio T₁/T₂ is rational—provided cancellation or symmetry (such as |sin x| + |cos x| having period π/2 instead of π) does not create a smaller period."
        ],
        "formulas": [
          "Cauchy Functional Identities (continuous f):  f(x+y) = f(x)+f(y) => f(x) = kx",
          "Multiplicative Cauchy:  f(x+y) = f(x)f(y) => f(x) = a^x   |   f(xy) = f(x)+f(y) => k*ln(x)",
          "Polynomial Functional Identity:  f(x)*f(1/x) = f(x) + f(1/x) => f(x) = 1 +/- x^n"
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "A non-constant differentiable function satisfies f(x + y) = f(x) + f(y) + 2xy − 1 and f'(0) = 3. Find f(x).",
            "hint": "Set x = y = 0 => f(0) = 1. Use definition of derivative f'(x) = lim_{h→0} [f(h)−1+2xh]/h = f'(0) + 2x = 2x + 3 => f(x) = x² + 3x + 1."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-02-complex-numbers-notes",
    "slug": "jee-math-complex-numbers-notes",
    "chapterSlug": "complex-numbers",
    "number": "02",
    "subject": "Mathematics",
    "unitId": "algebra",
    "title": "Complex Numbers",
    "summary": "Algebra & Argand plane modulus/argument inequalities, polar & Euler forms, De Moivre theorem & nth roots of unity, Coni rotation theorem, and standard complex loci.",
    "topics": [
      "Algebra of Complex Numbers, Conjugate & Modulus Inequalities",
      "Principal Argument, Polar & Euler Exponential Forms",
      "De Moivre Theorem & nth Roots of Unity",
      "Rotation Theorem (Coni Formula) & Triangle Geometry",
      "Standard Loci in the Argand Plane"
    ],
    "tags": [
      "Algebra",
      "Complex Numbers",
      "Argand Plane",
      "Roots of Unity",
      "Rotation Theorem"
    ],
    "notesTitle": "Complex Numbers Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering conjugate/modulus properties, principal argument quadrants, De Moivre & roots of unity sums, Coni rotation theorem, and Argand circle/ellipse/line loci.",
    "notesDate": "2026-12-03T11:00:00.000Z",
    "sections": [
      {
        "heading": "1. Algebra of Complex Numbers, Conjugate & Modulus Inequalities",
        "paragraphs": [
          "A complex number z = x + iy identifies uniquely with point (x, y) in the Argand plane, where |z|² = z·z̄ = x² + y². Many algebraic problems dissolve instantly once z̄ is substituted via z̄ = |z|² / z or solved directly without splitting into real and imaginary parts.",
          "Remember that ordering (< or >) is undefined on ℂ; inequalities always act on real parts, imaginary parts, or moduli. The triangle inequality and parallelogram identity govern extremum problems of |z − z₁| ± |z − z₂|."
        ],
        "formulas": [
          "Triangle Inequalities:  ||z1| − |z2|| <= |z1 +/- z2| <= |z1| + |z2|",
          "Parallelogram Law:  |z1 + z2|^2 + |z1 − z2|^2 = 2(|z1|^2 + |z2|^2)",
          "Purely Real / Imaginary:  z = z_bar (Real)  |  z + z_bar = 0 (Purely Imaginary)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If |z − 4/z| = 2, determine the maximum and minimum possible values of |z|.",
            "hint": "||z| − 4/|z|| ≤ |z − 4/z| = 2 ⇒ r² − 2r − 4 ≤ 0 ⇒ |z|_max = √5 + 1, |z|_min = √5 − 1."
          }
        ]
      },
      {
        "heading": "2. Principal Argument, Polar & Euler Exponential Forms",
        "paragraphs": [
          "The Principal Argument Arg(z) lies strictly in (−π, π]. Never compute arg(x + iy) blindly as tan⁻¹(y/x)—always inspect the quadrant first: Quadrant II uses π − tan⁻¹|y/x|, Quadrant III uses −(π − tan⁻¹|y/x|), and Quadrant IV uses −tan⁻¹|y/x|.",
          "Euler’s identity e^(iθ) = cos θ + i sin θ converts products, powers, and rotations into linear phase arithmetic: Arg(z₁z₂) = arg(z₁) + arg(z₂) + 2kπ and Arg(z₁/z₂) = arg(z₁) − arg(z₂) + 2kπ."
        ],
        "formulas": [
          "Euler Identity:  z = r(cos(theta) + i*sin(theta)) = r * e^(i*theta)",
          "Exponential Trig Forms:  cos(theta) = (e^(i*theta) + e^(-i*theta))/2,   sin(theta) = (e^(i*theta) − e^(-i*theta))/(2i)",
          "Unimodular Inverse:  |z| = 1  =>  z^(-1) = z_bar"
        ],
        "callouts": [
          {
            "kind": "tip",
            "title": "1 ± cos θ + i sin θ Half-Angle Factoring",
            "body": "Whenever 1 + e^(iθ) or 1 − e^(iθ) appears, factor out e^(iθ/2) immediately: 1 + e^(iθ) = 2 cos(θ/2) e^(iθ/2) and 1 − e^(iθ) = −2i sin(θ/2) e^(iθ/2)."
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Express (1 + i√3)^6 in Cartesian form using polar modulus-argument form.",
            "hint": "1 + i√3 = 2 e^(iπ/3) => 2⁶ e^(i·2π) = 64."
          }
        ]
      },
      {
        "heading": "3. De Moivre Theorem & nth Roots of Unity",
        "paragraphs": [
          "For any rational exponent, (cos θ + i sin θ)^n has cos(nθ) + i sin(nθ) as one of its values (unique when n ∈ ℤ). In particular, the roots of z^n = 1 are α_k = e^(i·2πk/n) for k = 0, 1, …, n − 1, forming a regular n-gon inscribed in the unit circle.",
          "Symmetric polynomial sums of nth roots of unity obey strict vanishing rules: Σ α_k^m equals n whenever m is a multiple of n, and equals 0 otherwise. For cube roots of unity (1, ω, ω²), 1 + ω + ω² = 0 and ω³ = 1."
        ],
        "formulas": [
          "Cube Roots Identities:  1 + omega + omega^2 = 0,   omega^3 = 1",
          "Power Sum Rule (nth roots):  Sum_{k=0 to n-1} alpha_k^m = n (if n | m) else 0",
          "Factorization:  z^n − 1 = Product_{k=0 to n-1} (z − e^(i*2*pi*k/n))",
          "Product of Chords from 1:  Product_{k=1 to n-1} (1 − alpha_k) = n"
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "If 1, α₁, α₂, …, α₆ are 7th roots of unity, evaluate Π_{k=1 to 6} |1 − α_k|.",
            "hint": "Evaluate (z⁷ − 1)/(z − 1) = 1 + z + … + z⁶ = Π_{k=1 to 6}(z − α_k) at z = 1 ⇒ 7."
          }
        ]
      },
      {
        "heading": "4. Rotation Theorem (Coni Formula) & Triangle Geometry",
        "paragraphs": [
          "Rotating vector z₂ − z₁ counterclockwise around vertex z₁ by angle α scales its length to |z₃ − z₁| while shifting its argument by α: (z₃ − z₁)/(z₂ − z₁) = (|z₃ − z₁| / |z₂ − z₁|) e^(iα).",
          "Setting α = ±π/3 with equal lengths yields the famous algebraic condition for triangle z₁z₂z₃ to be equilateral: z₁² + z₂² + z₃² = z₁z₂ + z₂z₃ + z₃z₁."
        ],
        "formulas": [
          "Coni Rotation:  (z3 − z1)/|z3 − z1| = [(z2 − z1)/|z2 − z1|] * e^(i*alpha)",
          "Equilateral Triangle:  z1^2 + z2^2 + z3^2 = z1*z2 + z2*z3 + z3*z1",
          "Collinearity Condition:  (z3 − z1) / (z2 − z1) ∈ ℝ   |   Perpendicularity:  Re[(z3 − z1)/(z2 − z1)] = 0"
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "Two vertices of a square in the Argand plane are z₁ = 1 + 2i and z₂ = −2 + i taken in order. Find the remaining two vertices.",
            "hint": "Vector z₂ − z₁ = −3 − i. Rotate by −π/2 (multiply by −i) or +π/2 depending on orientation: z₄ = z₁ ± i(z₂ − z₁) ⇒ (2 − i, −1 − 2i) or (0 + 5i, −3 + 4i)."
          }
        ]
      },
      {
        "heading": "5. Standard Loci in the Argand Plane",
        "paragraphs": [
          "Geometric locus equations in complex form generalize straight lines, circles, perpendicular bisectors, rays, arcs, ellipses, and hyperbolas without introducing cumbersome (x, y) coordinates.",
          "Always verify the constant RHS against the focal distance |z₁ − z₂|: for |z − z₁| + |z − z₂| = 2a, the locus is an ellipse when 2a > |z₁ − z₂|, degenerates to the line segment z₁z₂ when 2a = |z₁ − z₂|, and is empty when 2a < |z₁ − z₂|."
        ],
        "tables": [
          {
            "caption": "Argand Plane Standard Locus Dictionary",
            "headers": [
              "Complex Equation",
              "Geometric Locus"
            ],
            "rows": [
              [
                "|z − z₀| = r",
                "Circle centered at z₀ with radius r"
              ],
              [
                "|z − z₁| = |z − z₂|",
                "Perpendicular bisector of segment z₁z₂"
              ],
              [
                "Re(ā z) + c = 0 (c ∈ ℝ)",
                "General straight line in Argand plane"
              ],
              [
                "|z − z₁| = k |z − z₂| (k ≠ 1)",
                "Apollonius Circle dividing z₁z₂ internally & externally in ratio k : 1"
              ],
              [
                "Arg((z − z₁)/(z − z₂)) = α (0 < α < π)",
                "Major or minor circular arc joining z₁ and z₂ (excluding endpoints)"
              ],
              [
                "|z − z₁| + |z − z₂| = 2a (> |z₁−z₂|)",
                "Ellipse with foci z₁, z₂ and major axis 2a"
              ],
              [
                "||z − z₁| − |z − z₂|| = 2a (< |z₁−z₂|)",
                "Hyperbola with foci z₁, z₂ and transverse axis 2a"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Describe the locus of z satisfying Arg((z − 1)/(z + 1)) = π/2.",
            "hint": "Semicircle on diameter joining (−1, 0) and (1, 0) lying strictly in the upper half-plane Im(z) > 0."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-03-quadratic-equations-notes",
    "slug": "jee-math-quadratic-equations-notes",
    "chapterSlug": "quadratic-equations",
    "number": "03",
    "subject": "Mathematics",
    "unitId": "algebra",
    "title": "Quadratic Equations",
    "summary": "Nature of roots & Vieta symmetric relations, Newton sums for higher powers, graph of ax² + bx + c & rational range, and complete Location of Roots conditions.",
    "topics": [
      "Roots, Discriminant & Vieta Symmetric Relations",
      "Common Roots, Transformation of Equations & Newton Sums",
      "Parabolic Graph, Sign of Quadratic & Rational Range",
      "Location of Roots & Wavy Curve Inequalities"
    ],
    "tags": [
      "Algebra",
      "Quadratic Equations",
      "Location of Roots",
      "Newton Sums",
      "Inequalities"
    ],
    "notesTitle": "Quadratic Equations Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering discriminant criteria, Vieta relations & Newton power sums, common root conditions, quadratic extrema, and all 6 Location of Roots theorems.",
    "notesDate": "2026-12-03T14:00:00.000Z",
    "sections": [
      {
        "heading": "1. Roots, Discriminant & Vieta Symmetric Relations",
        "paragraphs": [
          "For ax² + bx + c = 0 (a ≠ 0) over ℝ, the discriminant D = b² − 4ac classifies roots completely: real and distinct (D > 0), real and equal (D = 0), or complex conjugates (D < 0). With rational coefficients, irrational roots a + √b occur in conjugate pairs; with real coefficients, complex roots p + iq occur in conjugate pairs.",
          "Symmetric root expressions like αⁿ + βⁿ or 1/(aα + b) + 1/(aβ + b) are solved fastest via Vieta’s sum/product formulas and identity aα² + bα + c = 0."
        ],
        "formulas": [
          "Quadratic Formula & Discriminant:  x = (−b +/- sqrt(D)) / (2a),   D = b^2 − 4ac",
          "Vieta (Quadratic):  alpha + beta = −b/a,   alpha*beta = c/a",
          "Vieta (Cubic ax^3+bx^2+cx+d=0):  Sum(alpha) = −b/a,   Sum(alpha*beta) = c/a,   alpha*beta*gamma = −d/a",
          "Identity Equation (a != 0):  a*x^2 + b*x + c = 0 has >2 roots  =>  a = b = c = 0"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "If α, β are roots of x² − 6x + 2 = 0, form the quadratic whose roots are α² and β².",
            "hint": "S = α² + β² = 36 − 4 = 32; P = (αβ)² = 4 ⇒ x² − 32x + 4 = 0."
          }
        ]
      },
      {
        "heading": "2. Common Roots, Transformation of Equations & Newton Sums",
        "paragraphs": [
          "If two quadratics a₁x² + b₁x + c₁ = 0 and a₂x² + b₂x + c₂ = 0 share BOTH roots, their coefficients are strictly proportional (a₁/a₂ = b₁/b₂ = c₁/c₂). If they share ONE common root α, eliminate α² by cross-multiplication or direct subtraction.",
          "Newton’s Sum recurrence evaluates Sₙ = αⁿ + βⁿ effortlessly for large n (such as n = 10 or 12 in JEE Main!): substitute x = α and x = β into ax² + bx + c = 0, multiply by αⁿ⁻² and βⁿ⁻², and add to obtain aSₙ + bSₙ₋₁ + cSₙ₋₂ = 0."
        ],
        "formulas": [
          "Single Common Root Condition:  (c1*a2 − c2*a1)^2 = (b1*c2 − b2*c1)(a1*b2 − a2*b1)",
          "Newton Power Recurrence:  a*S_n + b*S_(n-1) + c*S_(n-2) = 0   where S_n = alpha^n + beta^n",
          "Reciprocal Roots (1/alpha, 1/beta):  Reverse coefficients => c*x^2 + b*x + a = 0"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Let α, β be roots of x² − x − 1 = 0 and Sₙ = αⁿ + βⁿ. Evaluate (S₁₀ − S₈) / S₉.",
            "hint": "By Newton recurrence S₁₀ − S₉ − S₈ = 0 ⇒ S₁₀ − S₈ = S₉ ⇒ ratio = 1."
          }
        ]
      },
      {
        "heading": "3. Parabolic Graph, Sign of Quadratic & Rational Range",
        "paragraphs": [
          "The parabola y = ax² + bx + c opens upward (a > 0) with global minimum −D/(4a) at x = −b/(2a), and opens downward (a < 0) with global maximum −D/(4a) at x = −b/(2a).",
          "Consequently, ax² + bx + c > 0 for all x ∈ ℝ if and only if a > 0 AND D < 0. For finding the range of rational functions y = (a₁x² + b₁x + c₁)/(a₂x² + b₂x + c₂), cross-multiply to form a quadratic in x and enforce D_x ≥ 0—always checking separately whether any common factor cancels a point hole!"
        ],
        "formulas": [
          "Vertex Coordinates:  V = ( −b/(2a),  −D/(4a) )",
          "Always Positive Quadratic:  f(x) > 0 ∀ x ∈ ℝ  <=>  a > 0  AND  D < 0",
          "Always Negative Quadratic:  f(x) < 0 ∀ x ∈ ℝ  <=>  a < 0  AND  D < 0"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Cancelable Factors & Leading Coefficient Zero",
            "body": "Before claiming D_x ≥ 0 gives the full range of a rational quadratic, test both (1) whether the numerator and denominator share a root, and (2) whether a₁ − y·a₂ = 0 produces a valid single linear root x."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find all real k for which (k − 1)x² − (k − 1)x + 1 > 0 for every real x.",
            "hint": "Case 1: k = 1 gives 1 > 0 (valid!). Case 2: k − 1 > 0 and D = (k − 1)² − 4(k − 1) < 0 ⇒ 1 < k < 5. Combined: k ∈ [1, 5)."
          }
        ]
      },
      {
        "heading": "4. Location of Roots & Wavy Curve Inequalities",
        "paragraphs": [
          "Rather than memorizing isolated inequalities, derive every Location of Roots case by sketching the parabola f(x) = ax² + bx + c against key points k₁, k₂ using only three tools: sign of a·f(k), discriminant D, and vertex x-coordinate −b/(2a).",
          "Whenever both roots must straddle a threshold k (one root < k and the other > k), no vertex or discriminant check is even required—simply enforcing a·f(k) < 0 guarantees that the parabola crosses the horizontal axis on both sides of k."
        ],
        "tables": [
          {
            "caption": "Master Summary of Location of Roots for f(x) = ax² + bx + c",
            "headers": [
              "Required Condition on Roots (α ≤ β)",
              "Necessary & Sufficient Conditions"
            ],
            "rows": [
              [
                "Both roots > k",
                "D ≥ 0,  a·f(k) > 0,  and  −b/(2a) > k"
              ],
              [
                "Both roots < k",
                "D ≥ 0,  a·f(k) > 0,  and  −b/(2a) < k"
              ],
              [
                "Exactly one root on either side (α < k < β)",
                "a·f(k) < 0  (automatically ensures D > 0)"
              ],
              [
                "Both roots strictly inside (k₁, k₂)",
                "D ≥ 0,  a·f(k₁) > 0,  a·f(k₂) > 0,  and  k₁ < −b/(2a) < k₂"
              ],
              [
                "Exactly one root in (k₁, k₂)",
                "f(k₁)·f(k₂) < 0  (check boundary k₁, k₂ separately if ≤)"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "Find values of m for which one root of x² − (m + 1)x + m² + m − 8 = 0 is greater than 2 and the other root is less than 2.",
            "hint": "Here k = 2 is between the roots and a = 1 > 0 ⇒ f(2) < 0 ⇒ 4 − 2(m + 1) + m² + m − 8 < 0 ⇒ m² − m − 6 < 0 ⇒ m ∈ (−2, 3)."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-04-matrices-determinants-notes",
    "slug": "jee-math-matrices-and-determinants-notes",
    "chapterSlug": "matrices-and-determinants",
    "number": "04",
    "subject": "Mathematics",
    "unitId": "algebra",
    "title": "Matrices and Determinants",
    "summary": "Matrix algebra, transpose, symmetric/skew-symmetric decompositions, determinant properties, cofactor & adjoint identities, inverse matrices, Cayley-Hamilton theorem, and Cramer/system consistency.",
    "topics": [
      "Matrix Operations, Transpose, Symmetric & Orthogonal Matrices",
      "Determinants, Row/Column Operations & Factor Theorems",
      "Adjoint Matrix Identities & Multiplicative Inverse",
      "Characteristic Equation & Cayley-Hamilton Theorem",
      "System of Linear Equations: Cramer Rule & Consistency"
    ],
    "tags": [
      "Algebra",
      "Matrices",
      "Determinants",
      "Adjoint",
      "Linear Systems"
    ],
    "notesTitle": "Matrices and Determinants Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering symmetric/skew-symmetric/orthogonal matrices, cyclic determinants, every high-yield |adj A| & adj(adj A) identity, Cayley-Hamilton powers, and Rouché/Cramer consistency.",
    "notesDate": "2026-12-04T09:00:00.000Z",
    "sections": [
      {
        "heading": "1. Matrix Operations, Transpose, Symmetric & Orthogonal Matrices",
        "paragraphs": [
          "Matrix multiplication AB is generally non-commutative (AB ≠ BA) and permits zero divisors (AB = 0 even when A ≠ 0 and B ≠ 0). Only square diagonal or scalar multiples commute universally with other square matrices.",
          "Every square matrix A splits uniquely into symmetric P = (A + A^T)/2 and skew-symmetric Q = (A − A^T)/2 parts. Any odd-order skew-symmetric matrix has zero determinant because |A| = |A^T| = |(−1)^n A| = (−1)^n |A| = −|A|."
        ],
        "formulas": [
          "Reversal Laws:  (AB)^T = B^T * A^T,   (AB)^(-1) = B^(-1) * A^(-1)",
          "Trace Linearity:  Tr(A + B) = Tr(A) + Tr(B),   Tr(AB) = Tr(BA)",
          "Special Square Matrices:  Idempotent (A^2 = A)  |  Involutory (A^2 = I)  |  Nilpotent (A^k = O)",
          "Orthogonal Matrix:  A * A^T = A^T * A = I  =>  |A| = +/- 1"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "If A is a 3 × 3 skew-symmetric matrix and B is symmetric, prove whether A² is symmetric or skew-symmetric.",
            "hint": "(A²)^T = (A^T)² = (−A)² = A², so even powers of a skew-symmetric matrix are symmetric."
          }
        ]
      },
      {
        "heading": "2. Determinants, Row/Column Operations & Factor Theorems",
        "paragraphs": [
          "Applying R_i → R_i + k R_j leaves |A| invariant, whereas scaling a single row by k multiplies |A| by k and swapping two rows reverses its sign. For an n × n matrix, |kA| = k^n |A|—never forget the exponent n!",
          "Symmetric cyclic determinants can be evaluated in seconds using the Factor Theorem: if substituting b = c causes two columns/rows to match, (b − c) divides the determinant. Match total homogeneous degree with a single known leading coefficient."
        ],
        "formulas": [
          "Scalar Scaling:  |k * A| = k^n * |A|   (for n x n matrix)",
          "Product Determinant:  |AB| = |A| * |B|   |   |A^T| = |A|",
          "Vandermonde (3x3):  |[1, 1, 1; a, b, c; a^2, b^2, c^2]| = (a−b)(b−c)(c−a)",
          "Cyclic Determinant:  |[a, b, c; b, c, a; c, a, b]| = −(a + b + c)(a^2 + b^2 + c^2 − ab − bc − ca)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If A is a 3 × 3 matrix with |A| = 4, evaluate |2A⁻¹|.",
            "hint": "|2A⁻¹| = 2³ · |A⁻¹| = 8 / |A| = 8/4 = 2."
          }
        ]
      },
      {
        "heading": "3. Adjoint Matrix Identities & Multiplicative Inverse",
        "paragraphs": [
          "Adjoint identities account for nearly half of all JEE Main Matrix-Determinant questions. Every formula derives recursively from the single fundamental relation A · adj(A) = adj(A) · A = |A| Iₙ.",
          "Whenever an identity involves adj(adj(A)) or |adj(adj(A))|, carefully check whether n = 3 and whether A is non-singular (|A| ≠ 0) before applying powers of (n − 1)."
        ],
        "tables": [
          {
            "caption": "Essential Adjoint & Inverse Identities (for n × n Non-Singular Matrix A)",
            "headers": [
              "Expression",
              "Exact Identity"
            ],
            "rows": [
              [
                "A · adj(A)",
                "|A| Iₙ"
              ],
              [
                "|adj(A)|",
                "|A|^(n−1)"
              ],
              [
                "adj(adj(A))",
                "|A|^(n−2) A"
              ],
              [
                "|adj(adj(A))|",
                "|A|^((n−1)^2)"
              ],
              [
                "adj(kA)",
                "k^(n−1) adj(A)"
              ],
              [
                "adj(AB)",
                "adj(B) adj(A)"
              ],
              [
                "(adj(A))⁻¹",
                "adj(A⁻¹) = A / |A|"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Let A be a 3 × 3 matrix such that |adj(2 adj(A))| = 2⁹. Find all possible values of |A|.",
            "hint": "|adj(2 adj(A))| = |2 adj(A)|² = (2³ · |adj(A)|)² = 2⁶ · |A|⁴ = 2⁹ ⇒ |A|⁴ = 8 ⇒ |A| = ±2^(3/4)."
          }
        ]
      },
      {
        "heading": "4. Characteristic Equation & Cayley-Hamilton Theorem",
        "paragraphs": [
          "The characteristic polynomial of square matrix A is p(λ) = |A − λI|. By the Cayley-Hamilton theorem, every square matrix satisfies its own characteristic equation: p(A) = O.",
          "For any 2 × 2 matrix A = [a b; c d], p(A) simplifies cleanly to A² − Tr(A) A + |A| I = O. For 3 × 3 matrices, use A³ − Tr(A) A² + (sum of principal minors) A − |A| I = O to collapse high powers Aⁿ and compute A⁻¹ linearly."
        ],
        "formulas": [
          "2x2 Cayley-Hamilton:  A^2 − Tr(A)*A + |A|*I = O",
          "3x3 Characteristic Eq:  |A − lambda*I| = 0  =>  lambda^3 − Tr(A)*lambda^2 + (C_11+C_22+C_33)*lambda − |A| = 0"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If A = [[1, 2], [3, 4]], express A⁴ in terms of A and I.",
            "hint": "Tr(A) = 5, |A| = −2 ⇒ A² = 5A + 2I ⇒ A³ = 5A² + 2A = 27A + 10I ⇒ A⁴ = 27A² + 10A = 145A + 54I."
          }
        ]
      },
      {
        "heading": "5. System of Linear Equations: Cramer Rule & Consistency",
        "paragraphs": [
          "For a 3 × 3 linear system AX = B, compute Δ = |A| and column-replaced determinants Δ₁, Δ₂, Δ₃. If Δ ≠ 0, Cramer’s rule yields the unique solution x = Δ₁/Δ, y = Δ₂/Δ, z = Δ₃/Δ.",
          "When Δ = 0, a non-homogeneous system (B ≠ 0) can still have infinitely many solutions (all Δᵢ = 0, provided planes are not mutually parallel!) or zero solutions. Always inspect the actual plane equations when Δ = Δ₁ = Δ₂ = Δ₃ = 0, because parallel distinct planes yield NO solution despite zero determinants."
        ],
        "formulas": [
          "Unique Solution:  Delta != 0  =>  x = Delta_1 / Delta,  y = Delta_2 / Delta,  z = Delta_3 / Delta",
          "Homogeneous AX = O:  Non-trivial solutions exist  <=>  Delta = 0",
          "Rank Consistency (Rouché-Capelli):  Consistent <=> rank(A) = rank([A | B])"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Δ = Δ₁ = Δ₂ = Δ₃ = 0 Does NOT Always Mean Infinite Solutions",
            "body": "Two parallel distinct planes with a third plane parallel to them have Δ = Δ₁ = Δ₂ = Δ₃ = 0, yet zero common points (inconsistent). Always check rank / direct elimination!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find k if x + y + z = 2, 2x + y − z = 3, 3x + 2y + kz = 4 has a unique solution.",
            "hint": "Δ = |[1,1,1],[2,1,−1],[3,2,k]| = 1(k+2) − 1(2k+3) + 1(4−3) = −k. Unique solution exists for all k ≠ 0."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-05-permutations-combinations-notes",
    "slug": "jee-math-permutations-and-combinations-notes",
    "chapterSlug": "permutations-and-combinations",
    "number": "05",
    "subject": "Mathematics",
    "unitId": "algebra",
    "title": "Permutations and Combinations",
    "summary": "Fundamental counting principle, dictionary rank & permutation with repetitions, circular & necklace arrangements, multinomial stars-and-bars distribution, and derangements.",
    "topics": [
      "Fundamental Principle of Counting & Linear Permutations",
      "Permutations with Repetition & Dictionary Rank Shortcuts",
      "Circular Permutations & Necklace Symmetry",
      "Combinations, Grouping, Division & Integral Solutions",
      "Exponent of Prime in n!, Inclusion-Exclusion & Derangements"
    ],
    "tags": [
      "Algebra",
      "Permutations",
      "Combinations",
      "Stars and Bars",
      "Derangements"
    ],
    "notesTitle": "Permutations and Combinations Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering string/gap methods, dictionary rank shortcut, circular & necklace permutations, identical/distinct distribution & stars-and-bars, Legendre prime exponent formula, and derangements.",
    "notesDate": "2026-12-04T12:00:00.000Z",
    "sections": [
      {
        "heading": "1. Fundamental Principle of Counting & Linear Permutations",
        "paragraphs": [
          "Permutations count ordered selections: P(n, r) = n! / (n − r)!. Two workhorse techniques solve almost every constrained linear arrangement: the String/Tie method (treat objects that must stay together as one super-block) and the Gap method (arrange unconstrained items first, then place restricted items into the (k + 1) gaps so no two are adjacent).",
          "For digit formation problems, always handle zero-in-the-leading-place and divisibility rules (sum of digits divisible by 3 or 9; last 2 digits divisible by 4) before counting remaining positions."
        ],
        "formulas": [
          "Linear Permutation:  ^n P_r = n! / (n − r)!",
          "Permutation Allowing Repetition:  n^r",
          "Gap Method:  Place m separated items in (k + 1) gaps around k items => C(k+1, m) * m! * k!"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "In how many ways can 5 boys and 3 girls sit in a row so that no two girls sit together?",
            "hint": "Seat 5 boys in 5! ways, creating 6 gaps. Choose 3 gaps for girls in P(6, 3) ways ⇒ 5! × 6 × 5 × 4 = 14,400."
          }
        ]
      },
      {
        "heading": "2. Permutations with Repetition & Dictionary Rank Shortcuts",
        "paragraphs": [
          "The number of distinct permutations of n objects where p₁ are of one kind, p₂ of a second, …, p_k of a kth is n! / (p₁! p₂! … p_k!).",
          "To compute the dictionary rank of a word rapidly, count for each letter from left to right how many unused letters smaller than it appear to its right, multiply by (remaining positions)! divided by duplicate factorials of remaining letters (including the current letter itself), sum them, and add 1."
        ],
        "formulas": [
          "Multiset Permutations:  n! / (p1! * p2! * ... * pk!)",
          "Divisor Count of N = p1^a * p2^b:  Tau(N) = (a + 1)(b + 1)",
          "Sum of Divisors:  Sigma(N) = [(p1^(a+1) − 1)/(p1 − 1)] * [(p2^(b+1) − 1)/(p2 − 1)]"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the dictionary rank of the word SMALL among all distinct permutations of its letters.",
            "hint": "Alphabetical letters: A, L, L, M, S. Letters before S: 4 (rank contribution 4 × 4!/2! = 48). Letters before M in {A,L,L,M}: 3 (3 × 3!/2! = 9). Before A: 0. Before L in {L,L}: 0. Total = 48 + 9 + 1 = 58."
          }
        ]
      },
      {
        "heading": "3. Circular Permutations & Necklace Symmetry",
        "paragraphs": [
          "Around a table without fixed seats, only relative cyclic order matters, reducing n! linear arrangements by a factor of n to (n − 1)!. Selecting r out of n objects and arranging them around a circle gives P(n, r) / r.",
          "When clockwise and anticlockwise orientations are indistinguishable—such as beads on a reversible necklace or garland—divide by 2 to obtain (n − 1)! / 2 (for n ≥ 3)."
        ],
        "formulas": [
          "Circular Arrangements (Distinct Orientations):  (n − 1)!",
          "Necklace / Garland (Flip Equivalent, n >= 3):  (n − 1)! / 2",
          "r-Item Circular Arrangement from n:  ^n P_r / r"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "In how many ways can 6 persons sit at a round table such that two particular persons never sit next to each other?",
            "hint": "Total (6 − 1)! = 120. Together: (5 − 1)! × 2! = 48. Apart = 120 − 48 = 72."
          }
        ]
      },
      {
        "heading": "4. Combinations, Grouping, Division & Integral Solutions",
        "paragraphs": [
          "When dividing (m + n + p) distinct items into groups of distinct sizes m, n, p, the count is (m + n + p)! / (m! n! p!). However, if k groups have EQUAL size s and are unlabeled, divide further by k! to remove overcounting—yet if assigning them distinctly to k labeled persons, multiply back by k!.",
          "For distributing n IDENTICAL items among r distinct recipients (non-negative integral solutions x₁ + … + x_r = n), Stars-and-Bars gives C(n + r − 1, r − 1). If every box receives at least 1 item (x_i ≥ 1), pre-assign 1 to each box, giving C(n − 1, r − 1)."
        ],
        "formulas": [
          "Equal Unlabeled Groups (k groups of size s):  (ks)! / [ (s!)^k * k! ]",
          "Identical Items to r Boxes (x_i >= 0):  ^(n + r − 1) C_(r − 1)",
          "Positive Integral Solutions (x_i >= 1):  ^(n − 1) C_(r − 1)",
          "Triangles from n Points (k collinear):  ^n C_3 − ^k C_3"
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Identical vs Distinct Distribution Matrix",
            "body": "Always ask two questions first: (1) Are the objects identical or distinct? (2) Are the boxes identical or distinct? Distinct objects to distinct boxes uses powers/surjections; identical objects to distinct boxes uses Stars-and-Bars."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the number of non-negative integral solutions of x + y + z + w ≤ 10.",
            "hint": "Introduce slack variable t ≥ 0 so x + y + z + w + t = 10 ⇒ C(10 + 5 − 1, 5 − 1) = C(14, 4) = 1001."
          }
        ]
      },
      {
        "heading": "5. Exponent of Prime in n!, Inclusion-Exclusion & Derangements",
        "paragraphs": [
          "Legendre’s formula yields the exact power of any prime p dividing n!: E_p(n!) = [n/p] + [n/p²] + [n/p³] + …. For a composite divisor such as 12 = 2² × 3, check limiting factor min(⌊E₂(n!)/2⌋, E₃(n!)). Trailing zeros equal E₅(n!).",
          "A Derangement Dₙ is a permutation of n elements leaving ZERO elements in their home position. Computed via inclusion-exclusion, Dₙ grows approximately as n! / e."
        ],
        "formulas": [
          "Legendre Prime Exponent:  E_p(n!) = Sum_{k >= 1} [n / p^k]",
          "Derangement Formula:  D_n = n! * (1 − 1/1! + 1/2! − 1/3! + ... + (−1)^n / n!)",
          "Small Derangements:  D_1 = 0,  D_2 = 1,  D_3 = 2,  D_4 = 9,  D_5 = 44,  D_6 = 265"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Five letters are placed into five addressed envelopes. In how many ways can at least two letters go into the right envelopes?",
            "hint": "Total = 5! = 120. Zero right: D₅ = 44. Exactly one right: C(5, 1)·D₄ = 5 × 9 = 45. Answer = 120 − 44 − 45 = 31."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-06-binomial-theorem-notes",
    "slug": "jee-math-binomial-theorem-notes",
    "chapterSlug": "binomial-theorem",
    "number": "06",
    "subject": "Mathematics",
    "unitId": "algebra",
    "title": "Binomial Theorem",
    "summary": "General & middle terms, numerically/algebraically greatest terms, properties & weighted sums of binomial coefficients, multinomial theorem, and remainder/divisibility problems.",
    "topics": [
      "Binomial Expansion, General Term & Middle Terms",
      "Numerically Greatest Term & Negative/Fractional Index",
      "Properties & Sums of Binomial Coefficients (Series Methods)",
      "Multinomial Theorem, Divisibility & Remainder Applications"
    ],
    "tags": [
      "Algebra",
      "Binomial Theorem",
      "Multinomial",
      "Remainders"
    ],
    "notesTitle": "Binomial Theorem Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering general & greatest term algorithms, differentiation/integration & product coefficient series, multinomial expansion, and modular remainder shortcuts.",
    "notesDate": "2026-12-04T15:00:00.000Z",
    "sections": [
      {
        "heading": "1. Binomial Expansion, General Term & Middle Terms",
        "paragraphs": [
          "For positive integer n, (x + y)^n = Σ_{r=0 to n} C(n, r) x^(n−r) y^r has (n + 1) terms. Its general (r + 1)th term T_(r+1) = C(n, r) x^(n−r) y^r gives rapid extraction of coefficients of x^k or terms independent of x by equating exponents of x to k or 0.",
          "The binomial coefficient C(n, r) attains its maximum at the middle term(s): T_(n/2 + 1) when n is even, and both T_((n+1)/2) and T_((n+3)/2) when n is odd."
        ],
        "formulas": [
          "General Term:  T_(r+1) = ^n C_r * x^(n−r) * y^r",
          "Ratio of Consecutive Terms:  T_(r+1) / T_r = [(n − r + 1) / r] * (y / x)",
          "Pascal & Absorption Identities:  ^n C_r + ^n C_(r-1) = ^(n+1) C_r,   r * ^n C_r = n * ^(n-1) C_(r-1)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find the term independent of x in (2x² − 1/x)⁹.",
            "hint": "Exponent of x in T_(r+1) is 2(9 − r) − r = 18 − 3r = 0 ⇒ r = 6. T₇ = C(9, 6)·2³·(−1)⁶ = 84 × 8 = 672."
          }
        ]
      },
      {
        "heading": "2. Numerically Greatest Term & Negative/Fractional Index",
        "paragraphs": [
          "Unlike the greatest binomial coefficient, the Numerically Greatest Term (NGT) depends on the values of x and y. Write |T_(r+1)| ≥ |T_r|, reducing directly to r ≤ (n + 1)|y| / (|x| + |y|). Let this bound be p: if p is an integer, both T_p and T_(p+1) tie as greatest; otherwise T_([p]+1) is uniquely largest.",
          "For any rational/negative index n when |x| < 1, (1 + x)^n expands as an infinite series 1 + nx + n(n − 1)x²/2! + …. Memorize (1 − x)⁻² = Σ (r + 1)x^r and (1 − x)⁻³ = Σ C(r + 2, 2)x^r for generating-function counting."
        ],
        "formulas": [
          "NGT Threshold:  m = (n + 1) / (1 + |x/y|)  (greatest term is T_([m]+1), or tie T_m, T_(m+1) if m ∈ ℤ)",
          "Negative Index Series (|x| < 1):  (1 − x)^(-n) = Sum_{r=0 to inf} ^(n+r-1) C_r * x^r"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the numerically greatest term in the expansion of (3 − 5x)^15 when x = 1/5.",
            "hint": "Here |x_term| = 3, |y_term| = 5·(1/5) = 1. m = (15 + 1)/(1 + 3/1) = 4 (integer) ⇒ T₄ and T₅ are equal and numerically greatest."
          }
        ]
      },
      {
        "heading": "3. Properties & Sums of Binomial Coefficients (Series Methods)",
        "paragraphs": [
          "Sums involving binomial coefficients fall into four clean archetypes: (1) Substitution (x = 1, −1, ω), (2) Differentiation (creates r · C(n, r)), (3) Integration (creates C(n, r)/(r + 1)), and (4) Vandermonde product comparison of (1 + x)^n (1 + x)^n = (1 + x)^(2n).",
          "When indices vary symmetrically in a double sum ΣΣ_{i<j}, write [(Σ aᵢ)² − Σ aᵢ²] / 2 instead of expanding pair by pair."
        ],
        "formulas": [
          "Sum of Coefficients:  Sum ^n C_r = 2^n   |   Even Sum = Odd Sum = 2^(n-1)",
          "Linear Weight Sum:  Sum r * ^n C_r = n * 2^(n-1)",
          "Squared Coefficients (Vandermonde):  Sum (^n C_r)^2 = ^(2n) C_n",
          "Hockey-Stick Identity:  Sum_{k=r to n} ^k C_r = ^(n+1) C_(r+1)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate Σ_{r=0 to n} (−1)^r · C(n, r) / (r + 1).",
            "hint": "Integrate (1 − x)^n from 0 to 1 ⇒ [−(1 − x)^(n+1)/(n + 1)]₀¹ = 1/(n + 1)."
          }
        ]
      },
      {
        "heading": "4. Multinomial Theorem, Divisibility & Remainder Applications",
        "paragraphs": [
          "In (x₁ + x₂ + … + x_k)^n, the general term is [n! / (r₁! r₂! … r_k!)] x₁^(r₁) … x_k^(r_k) summed over non-negative tuples r₁ + … + r_k = n. Total distinct terms equal C(n + k − 1, k − 1).",
          "To find the remainder of a^N divided by d, express a^k as (m·d ± 1) or (m·d ± r) so every term in the binomial expansion except the constant ±1 is visibly divisible by d."
        ],
        "formulas": [
          "Multinomial Terms Count:  ^(n + k − 1) C_(k − 1)",
          "Standard Remainder Split:  (k*d + 1)^n ≡ 1 (mod d)  |  (k*d − 1)^n ≡ (−1)^n (mod d)",
          "Fractional Part Trick (JEE Special):  (sqrt(a) + b)^n + (sqrt(a) − b)^n = Even Integer when a − b^2 = 1"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the remainder when 3^2022 is divided by 5.",
            "hint": "3^2022 = (3²)¹⁰¹¹ = (10 − 1)¹⁰¹¹ ≡ (−1)¹⁰¹¹ = −1 ≡ 4 (mod 5)."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-07-sequences-series-notes",
    "slug": "jee-math-sequences-and-series-notes",
    "chapterSlug": "sequences-and-series",
    "number": "07",
    "subject": "Mathematics",
    "unitId": "algebra",
    "title": "Sequences and Series",
    "summary": "Arithmetic, Geometric, and Harmonic Progressions, Arithmetic-Geometric Progression (AGP), Method of Differences & Vₙ telescoping, and AM ≥ GM ≥ HM extremum inequalities.",
    "topics": [
      "Arithmetic Progression (AP) & Properties of Means",
      "Geometric Progression (GP) & Infinite Series",
      "Harmonic Progression (HP) & AM–GM–HM Inequalities",
      "Arithmetico-Geometric Progression (AGP) & Special Summations",
      "Method of Differences & Telescoping Vₙ Series"
    ],
    "tags": [
      "Algebra",
      "Sequences and Series",
      "AP GP HP",
      "AGP",
      "Telescoping Series"
    ],
    "notesTitle": "Sequences and Series Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering AP/GP/HP properties, weighted AM ≥ GM ≥ HM inequalities for optimization, AGP summation, power sums Σk..Σk³, and Vₙ telescoping tricks.",
    "notesDate": "2026-12-04T18:00:00.000Z",
    "sections": [
      {
        "heading": "1. Arithmetic Progression (AP) & Properties of Means",
        "paragraphs": [
          "An AP satisfies a_n = a + (n − 1)d with general nth term linear in n (a_n = An + B) and sum S_n quadratic in n with zero constant term (S_n = Pn² + Qn, where d = 2P). Always extract a_n from S_n via a_n = S_n − S_(n−1) for n ≥ 2 (and a₁ = S₁).",
          "Adding/subtracting a constant or multiplying/dividing by a non-zero constant preserves an AP. The sum of terms equidistant from beginning and end is constant (a_1 + a_n = a_k + a_(n−k+1))."
        ],
        "formulas": [
          "AP nth Term & Sum:  T_n = a + (n−1)d,   S_n = (n/2)[2a + (n−1)d] = (n/2)(a + l)",
          "Insert n AMs between a, b:  d = (b − a) / (n + 1),   Sum of n AMs = n * (a + b) / 2",
          "Common Terms of Two APs:  Form an AP with common difference LCM(d1, d2)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "The ratio of sums of n terms of two APs is (7n + 1) : (4n + 27). Find the ratio of their 9th terms.",
            "hint": "S_n / S'_n at n = 2m − 1 gives T_m / T'_m. Set n = 2(9) − 1 = 17 ⇒ (119 + 1) : (68 + 27) = 120 : 95 = 24 : 19."
          }
        ]
      },
      {
        "heading": "2. Geometric Progression (GP) & Infinite Series",
        "paragraphs": [
          "A GP has constant non-zero ratio r = T_(n+1)/T_n. An infinite GP converges if and only if |r| < 1, summing to a / (1 − r). Inserting n GMs between positive numbers a, b gives common ratio r = (b/a)^(1/(n+1)).",
          "Logarithms of positive terms in a GP always form an AP! Symmetric selection uses a/r, a, ar for 3 terms or a/r³, a/r, ar, ar³ for 4 terms whenever product is given."
        ],
        "formulas": [
          "GP nth Term & Finite Sum:  T_n = a * r^(n-1),   S_n = a(1 − r^n)/(1 − r)  (r != 1)",
          "Infinite GP (|r| < 1):  S_inf = a / (1 − r)",
          "Product of n GMs between a, b:  (sqrt(a*b))^n"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "In an infinite GP, each term equals twice the sum of all terms following it. Find the common ratio r.",
            "hint": "ar^k = 2 · ar^(k+1)/(1 − r) ⇒ 1 − r = 2r ⇒ r = 1/3."
          }
        ]
      },
      {
        "heading": "3. Harmonic Progression (HP) & AM–GM–HM Inequalities",
        "paragraphs": [
          "Non-zero numbers form an HP if and only if their reciprocals form an AP. There is NO closed-form algebraic sum formula for a general HP—convert reciprocals into AP first to solve terms or means.",
          "For positive real numbers a₁, …, a_n, AM ≥ GM ≥ HM with equality if and only if all aᵢ are equal. Weighted AM ≥ GM allows minimizing polynomial sums like 2x + 3/x² by splitting 2x into x + x so the exponents cancel cleanly in the product!"
        ],
        "formulas": [
          "Two-Number Means Relation:  A * H = G^2   (A >= G >= H > 0)",
          "RMS-AM-GM-HM Chain:  sqrt(Sum(a_i^2)/n) >= Sum(a_i)/n >= (Prod a_i)^(1/n) >= n / Sum(1/a_i)",
          "Harmonic Mean:  H = n / (1/a1 + 1/a2 + ... + 1/an)"
        ],
        "callouts": [
          {
            "kind": "tip",
            "title": "AM-GM Term Splitting Rule",
            "body": "To minimize A x^p + B / x^q (x > 0), split A x^p into q equal parts and B / x^q into p equal parts so x vanishes inside GM, forcing equality at the true minimum."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the minimum value of f(x) = 3x + 4/x³ for x > 0.",
            "hint": "Split 3x into three x terms: (x + x + x + 4/x³)/4 ≥ (x·x·x·4/x³)^(1/4) = √2 ⇒ min = 4√2."
          }
        ]
      },
      {
        "heading": "4. Arithmetico-Geometric Progression (AGP) & Special Summations",
        "paragraphs": [
          "An AGP multiplies corresponding terms of an AP and a GP: T_k = [a + (k − 1)d] r^(k−1). Never memorize the long final formula blindly—instead apply the universal shift-and-subtract method: write S, compute rS, and evaluate (1 − r)S.",
          "Polynomial summations rely on exact closed forms for Σk, Σk², and Σk³, plus standard odd/even groupings."
        ],
        "formulas": [
          "Infinite AGP (|r| < 1):  S_inf = a/(1 − r) + d*r/(1 − r)^2",
          "Sum of Natural Numbers:  Sum k = n(n+1)/2   |   Sum k^2 = n(n+1)(2n+1)/6",
          "Sum of Cubes:  Sum k^3 = [n(n+1)/2]^2 = (Sum k)^2"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate the infinite sum S = 1 + 4/5 + 7/5² + 10/5³ + …",
            "hint": "AP (a = 1, d = 3), GP (r = 1/5) ⇒ S = 1/(4/5) + 3(1/5)/(4/5)² = 5/4 + 15/16 = 35/16."
          }
        ]
      },
      {
        "heading": "5. Method of Differences & Telescoping Vₙ Series",
        "paragraphs": [
          "When consecutive differences (ΔT) or second-order differences (Δ²T) form an AP or GP, write S = Σ T_k, shift by 1 index to subtract, and integrate the resulting difference AP/GP to recover T_n (or directly fit a polynomial of degree d + 1 for constant d-th differences).",
          "In rational telescoping series, rewrite the general term T_r as V_r − V_(r−1) (by adding and subtracting the missing linear factor in the denominator or rationalizing surds). Nearly all interior terms cancel, leaving only the boundary tail."
        ],
        "formulas": [
          "Telescoping Principle:  Sum_{r=1 to n} (V_r − V_(r-1)) = V_n − V_0",
          "Product AP Trick:  T_r = (a + r*d)...(a + (r+k)*d)  =>  multiply by next term minus previous term",
          "Reciprocal Product Trick:  1 / [r(r+1)...(r+k)] = [V_r − V_(r+1)] / k"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the sum to n terms of 1/(1·2·3) + 1/(2·3·4) + 1/(3·4·5) + …",
            "hint": "Write T_r = (1/2)[1/(r(r+1)) − 1/((r+1)(r+2))]. Sum = (1/2)[1/2 − 1/((n+1)(n+2))]."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-08-trigonometric-functions-notes",
    "slug": "jee-math-trigonometric-functions-and-equations-notes",
    "chapterSlug": "trigonometric-functions-and-equations",
    "number": "08",
    "subject": "Mathematics",
    "unitId": "trigonometry",
    "title": "Trigonometric Functions and Equations",
    "summary": "Allied & compound angles, product-to-sum & multiple/sub-multiple identities, trigonometric bounds, general solutions, and conditional/triangle identities.",
    "topics": [
      "Radian Measure, Allied Angles & Compound Angle Identities",
      "Transformation Formulas, Multiple & Sub-Multiple Angles",
      "Range, Maximum-Minimum Values & Trigonometric Series",
      "Trigonometric Equations & General Solutions",
      "Properties of Triangles & Conditional Identities"
    ],
    "tags": [
      "Trigonometry",
      "Trigonometric Equations",
      "Identities",
      "Solution of Triangles"
    ],
    "notesTitle": "Trigonometric Functions and Equations Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering compound/multiple angle formulas, cos θ cos 2θ… chains, a cos θ + b sin θ bounds, principal & general solutions, and sine/cosine triangle laws.",
    "notesDate": "2026-12-05T09:00:00.000Z",
    "sections": [
      {
        "heading": "1. Radian Measure, Allied Angles & Compound Angle Identities",
        "paragraphs": [
          "Trigonometric functions on the unit circle take real radian arguments (π rad = 180°). Allied angle reductions follow two quick checks: (1) horizontal axis multiples (nπ ± θ) preserve function name, while vertical axis multiples ((2n + 1)π/2 ± θ) switch sin ↔ cos, tan ↔ cot, sec ↔ csc; (2) assign the sign of the original function in that quadrant (ASTC).",
          "Exact irrational values at 15°, 18°, 22.5°, 36°, and 75° recur frequently inside JEE algebra and calculus simplifications."
        ],
        "formulas": [
          "Sin/Cos Compound:  sin(A +/- B) = sinA cosB +/- cosA sinB,   cos(A +/- B) = cosA cosB -/+ sinA sinB",
          "Tan Compound:  tan(A +/- B) = (tanA +/- tanB) / (1 -/+ tanA tanB)",
          "Useful Special Values:  sin 18° = (sqrt(5) − 1)/4,   cos 36° = (sqrt(5) + 1)/4,   tan 15° = 2 − sqrt(3)",
          "Product Difference:  sin(A+B)sin(A−B) = sin^2(A) − sin^2(B),   cos(A+B)cos(A−B) = cos^2(A) − sin^2(B)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Evaluate (1 + tan 20°)(1 + tan 25°).",
            "hint": "For A + B = 45°, (1 + tan A)(1 + tan B) = 2 (since tan(A + B) = 1 ⇒ tan A + tan B = 1 − tan A tan B)."
          }
        ]
      },
      {
        "heading": "2. Transformation Formulas, Multiple & Sub-Multiple Angles",
        "paragraphs": [
          "Converting sums to products (C–D formulas) factors equations cleanly for root extraction, while double/triple-angle identities reduce degree. Note especially 1 − cos 2θ = 2 sin² θ and 1 + cos 2θ = 2 cos² θ—used across integration and limits.",
          "The cosine doubling product chain cos θ cos 2θ cos 4θ … cos(2^(n−1) θ) telescopes instantaneously by multiplying and dividing by 2 sin θ."
        ],
        "formulas": [
          "C-D Sums:  sin C + sin D = 2 sin((C+D)/2) cos((C-D)/2),   cos C − cos D = −2 sin((C+D)/2) sin((C-D)/2)",
          "Triple Angles:  sin 3A = 3 sin A − 4 sin^3 A,   cos 3A = 4 cos^3 A − 3 cos A",
          "Cosine Doubling Chain:  cos(A) * cos(2A) * ... * cos(2^(n-1) A) = sin(2^n A) / (2^n sin A)",
          "Three-Way Sine Product:  sin A * sin(60° − A) * sin(60° + A) = (1/4) sin(3A)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate cos(π/15) cos(2π/15) cos(4π/15) cos(8π/15).",
            "hint": "By doubling chain with n = 4, A = π/15: sin(16π/15) / (16 sin(π/15)) = −sin(π/15)/(16 sin(π/15)) = −1/16."
          }
        ]
      },
      {
        "heading": "3. Range, Maximum-Minimum Values & Trigonometric Series",
        "paragraphs": [
          "Any linear combination y = a cos θ + b sin θ equals √(a² + b²) cos(θ − α), bounding its values strictly within [−√(a² + b²), +√(a² + b²)]. For quadratic forms like a cos²θ + b sin θ cos θ + c sin²θ, convert everything to cos 2θ and sin 2θ first!",
          "Angles in arithmetic progression inside Σ sin(α + (k − 1)β) or Σ cos(α + (k − 1)β) sum cleanly after multiplying through by 2 sin(β/2) and telescoping."
        ],
        "formulas": [
          "Linear Harmonic Bound:  −sqrt(a^2 + b^2) <= a*cos(theta) + b*sin(theta) <= sqrt(a^2 + b^2)",
          "Sine AP Series:  Sum_{k=0 to n-1} sin(a + k*d) = [sin(n*d/2) / sin(d/2)] * sin(a + (n-1)d/2)",
          "Cosine AP Series:  Sum_{k=0 to n-1} cos(a + k*d) = [sin(n*d/2) / sin(d/2)] * cos(a + (n-1)d/2)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the maximum and minimum value of 3 sin²θ + 4 sin θ cos θ + 5 cos²θ.",
            "hint": "Rewrite as 4 + cos 2θ + 2 sin 2θ. Amplitude of cos 2θ + 2 sin 2θ is √(1 + 4) = √5 ⇒ Range is [4 − √5, 4 + √5]."
          }
        ]
      },
      {
        "heading": "4. Trigonometric Equations & General Solutions",
        "paragraphs": [
          "Never cancel a trigonometric factor such as sin x or cos x from both sides of an equation—canceling drops an entire family of valid roots! Always factor to zero. Conversely, never multiply by an expression that introduces extraneous roots outside the original domain (check denominators like cos x ≠ 0 whenever tan x or sec x appears).",
          "Squaring an equation (e.g., √3 cos x + sin x = 1) can introduce false roots of opposite sign, so substitute every candidate general branch back into the unsquared original equation."
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Domain Filtering on tan θ, sec θ, cot θ",
            "body": "Always intersect final solutions against domain exclusions: tan x & sec x forbid cos x = 0 (odd π/2), while cot x & csc x forbid sin x = 0 (nπ)."
          }
        ],
        "tables": [
          {
            "caption": "Standard Trigonometric General Solutions (n ∈ ℤ)",
            "headers": [
              "Equation",
              "General Solution"
            ],
            "rows": [
              [
                "sin θ = sin α (α ∈ [−π/2, π/2])",
                "θ = nπ + (−1)^n α"
              ],
              [
                "cos θ = cos α (α ∈ [0, π])",
                "θ = 2nπ ± α"
              ],
              [
                "tan θ = tan α (α ∈ (−π/2, π/2))",
                "θ = nπ + α"
              ],
              [
                "sin²θ = sin²α (or cos², tan²)",
                "θ = nπ ± α"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the number of solutions of sin 5x + sin 3x + sin x = 0 in [0, π].",
            "hint": "Group (sin 5x + sin x) + sin 3x = 2 sin 3x cos 2x + sin 3x = sin 3x(2 cos 2x + 1) = 0 ⇒ x ∈ {0, π/3, 2π/3, π} from sin 3x = 0 and {π/3, 2π/3} from cos 2x = −1/2. Distinct solutions = 4."
          }
        ]
      },
      {
        "heading": "5. Properties of Triangles & Conditional Identities",
        "paragraphs": [
          "In any triangle ABC (A + B + C = π), side lengths a, b, c opposite angles A, B, C satisfy the Sine Rule, Cosine Rule, and Tangent/Projection laws. The circumradius R links every side directly to the sine of its opposite angle: a = 2R sin A.",
          "Whenever an identity holds under condition A + B + C = π, substitute C = π − (A + B) and reduce double/triple terms cleanly; memorize tan A + tan B + tan C = tan A tan B tan C for non-right triangles."
        ],
        "formulas": [
          "Sine Rule:  a / sin A = b / sin B = c / sin C = 2R",
          "Cosine Rule:  cos A = (b^2 + c^2 − a^2) / (2*b*c)",
          "Triangle Tangent Identity (A+B+C = pi):  tan A + tan B + tan C = tan A * tan B * tan C",
          "Area & Inradius:  Delta = (1/2)ab sin C = sqrt(s(s−a)(s−b)(s−c)),   r = Delta / s"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "In triangle ABC, sides are 5, 7, and 8. Find the angle opposite side 7 and the circumradius R.",
            "hint": "cos B = (25 + 64 − 49)/(2·5·8) = 40/80 = 1/2 ⇒ B = 60°. Then 2R = 7 / sin 60° ⇒ R = 7 / √3."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-09-inverse-trigonometric-notes",
    "slug": "jee-math-inverse-trigonometric-functions-notes",
    "chapterSlug": "inverse-trigonometric-functions",
    "number": "09",
    "subject": "Mathematics",
    "unitId": "trigonometry",
    "title": "Inverse Trigonometric Functions",
    "summary": "Principal value branches, graphs & self-inverse compositions f⁻¹(f(θ)), complementary & negative-argument identities, and tan⁻¹(x) ± tan⁻¹(y) piecewise corrections + telescoping series.",
    "topics": [
      "Principal Value Branches, Domain, Range & Graphs",
      "Self-Inverse Compositions f⁻¹(f(θ)) & Sign Identities",
      "Sum, Difference & Double-Angle Inverse Identities",
      "Inverse Trigonometric Equations & Telescoping Series"
    ],
    "tags": [
      "Trigonometry",
      "Inverse Trigonometry",
      "Principal Value",
      "ITF Series"
    ],
    "notesTitle": "Inverse Trigonometric Functions Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering all 6 principal value branches, saw-tooth graphs of sin⁻¹(sin x) and cos⁻¹(cos x), piecewise xy > 1 corrections in tan⁻¹x + tan⁻¹y, and telescoping sums.",
    "notesDate": "2026-12-05T12:00:00.000Z",
    "sections": [
      {
        "heading": "1. Principal Value Branches, Domain, Range & Graphs",
        "paragraphs": [
          "Because trigonometric functions are periodic, they become bijective—and thus invertible—only when restricted to a principal domain containing one complete monotonic sweep through their range.",
          "Crucially, inverse outputs ALWAYS sit strictly inside their Principal Value Branch: sin⁻¹(x), tan⁻¹(x), csc⁻¹(x) live in Quadrants I & IV (−π/2 to +π/2), whereas cos⁻¹(x), cot⁻¹(x), sec⁻¹(x) live in Quadrants I & II (0 to π)."
        ],
        "tables": [
          {
            "caption": "Domain & Principal Value Range of All 6 Inverse Trigonometric Functions",
            "headers": [
              "Function",
              "Domain",
              "Principal Range (Output)"
            ],
            "rows": [
              [
                "sin⁻¹(x)",
                "[−1, 1]",
                "[−π/2, π/2]"
              ],
              [
                "cos⁻¹(x)",
                "[−1, 1]",
                "[0, π]"
              ],
              [
                "tan⁻¹(x)",
                "ℝ = (−∞, ∞)",
                "(−π/2, π/2)"
              ],
              [
                "cot⁻¹(x)",
                "ℝ = (−∞, ∞)",
                "(0, π)"
              ],
              [
                "sec⁻¹(x)",
                "(−∞, −1] ∪ [1, ∞)",
                "[0, π] − {π/2}"
              ],
              [
                "csc⁻¹(x)",
                "(−∞, −1] ∪ [1, ∞)",
                "[−π/2, π/2] − {0}"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Evaluate sin⁻¹(−1/2) + cos⁻¹(−1/2) + tan⁻¹(−√3).",
            "hint": "(−π/6) + (2π/3) + (−π/3) = π/6."
          }
        ]
      },
      {
        "heading": "2. Self-Inverse Compositions f⁻¹(f(θ)) & Sign Identities",
        "paragraphs": [
          "While sin(sin⁻¹(x)) = x holds identically on [−1, 1], the reverse composition sin⁻¹(sin θ) does NOT equal θ outside [−π/2, π/2]! Instead, sin⁻¹(sin θ) forms a continuous periodic saw-tooth wave of period 2π: evaluate sin⁻¹(sin θ) by shifting θ by multiples of π into [−π/2, π/2].",
          "For example, sin⁻¹(sin 5) = 5 − 2π (since 5 − 2π ≈ −1.28 ∈ [−π/2, π/2]), whereas cos⁻¹(cos 5) = 2π − 5 (since cos⁻¹(cos θ) is even and stays in [0, π])."
        ],
        "formulas": [
          "Odd Functions:  sin^-1(-x) = -sin^-1(x),   tan^-1(-x) = -tan^-1(x),   csc^-1(-x) = -csc^-1(x)",
          "Pi-Complement:  cos^-1(-x) = pi - cos^-1(x),   cot^-1(-x) = pi - cot^-1(x),   sec^-1(-x) = pi - sec^-1(x)",
          "Complementary Pairs:  sin^-1(x) + cos^-1(x) = pi/2  (|x|<=1)  |  tan^-1(x) + cot^-1(x) = pi/2  (x ∈ ℝ)",
          "Reciprocal (x > 0):  sin^-1(1/x) = csc^-1(x),   cos^-1(1/x) = sec^-1(x),   tan^-1(1/x) = cot^-1(x)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Negative Argument Reciprocal for cot⁻¹(x)",
            "body": "Because cot⁻¹(x) takes values in (0, π) while tan⁻¹(x) takes values in (−π/2, π/2), for x < 0 we have tan⁻¹(1/x) = cot⁻¹(x) − π (not cot⁻¹(x)!)."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate sin⁻¹(sin 3) + cos⁻¹(cos 4) + tan⁻¹(tan 5).",
            "hint": "sin⁻¹(sin 3) = π − 3; cos⁻¹(cos 4) = 2π − 4; tan⁻¹(tan 5) = 5 − 2π. Sum = (π − 3) + (2π − 4) + (5 − 2π) = π − 2."
          }
        ]
      },
      {
        "heading": "3. Sum, Difference & Double-Angle Inverse Identities",
        "paragraphs": [
          "The sum formula tan⁻¹(x) + tan⁻¹(y) changes branches whenever xy crosses 1! If x > 0, y > 0, and xy > 1, the sum of two positive acute angles exceeds π/2, so you MUST add π to tan⁻¹((x + y)/(1 − xy)) to shift the obtuse angle from Quadrant IV back into Quadrant II.",
          "Similarly, 2 tan⁻¹(x) = sin⁻¹(2x/(1 + x²)) ONLY for |x| ≤ 1; for x > 1 it equals π − sin⁻¹(2x/(1 + x²)). Draw right triangles or check monotonicity derivatives whenever verifying piecewise branches."
        ],
        "formulas": [
          "tan^-1(x) + tan^-1(y)  (x>0, y>0):  tan^-1((x+y)/(1-xy)) if xy < 1;   pi + tan^-1((x+y)/(1-xy)) if xy > 1",
          "tan^-1(x) - tan^-1(y)  (x>0, y>0):  tan^-1((x-y)/(1+xy))",
          "Double Inverse (|x| <= 1):  2*tan^-1(x) = sin^-1(2x/(1+x^2)) = cos^-1((1-x^2)/(1+x^2)) = tan^-1(2x/(1-x^2))",
          "Sine Addition:  sin^-1(x) + sin^-1(y) = sin^-1(x*sqrt(1-y^2) + y*sqrt(1-x^2))   for x^2+y^2 <= 1"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Compute tan⁻¹(1) + tan⁻¹(2) + tan⁻¹(3).",
            "hint": "Here x = 2, y = 3 ⇒ xy = 6 > 1. tan⁻¹(2) + tan⁻¹(3) = π + tan⁻¹((2+3)/(1−6)) = π + tan⁻¹(−1) = 3π/4. Adding tan⁻¹(1) = π/4 yields π."
          }
        ]
      },
      {
        "heading": "4. Inverse Trigonometric Equations & Telescoping Series",
        "paragraphs": [
          "After solving any inverse trigonometric equation algebraically (say by taking tan or sin of both sides), ALWAYS verify every candidate root in the original equation—taking sin or tan collapses π-shifts and introduces extraneous solutions that violate Principal Range bounds!",
          "Inverse tangent series telescope via tan⁻¹((a − b)/(1 + ab)) = tan⁻¹(a) − tan⁻¹(b). Always factor the denominator as 1 + f(r)·f(r + 1) and check that the numerator matches f(r + 1) − f(r)."
        ],
        "formulas": [
          "Telescoping Pattern:  tan^-1((x_(r+1) − x_r) / (1 + x_(r+1)*x_r)) = tan^-1(x_(r+1)) − tan^-1(x_r)",
          "Infinite Euler Series:  Sum_{r=1 to inf} tan^-1(1 / (1 + r + r^2)) = pi/4"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate the sum S = tan⁻¹(1/3) + tan⁻¹(1/7) + tan⁻¹(1/13) + … to n terms.",
            "hint": "General term denominator is 1 + r(r + 1): tan⁻¹(1/(1 + r(r+1))) = tan⁻¹(r + 1) − tan⁻¹(r). Sum = tan⁻¹(n + 1) − tan⁻¹(1) = tan⁻¹(n / (n + 2))."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-10-straight-lines-notes",
    "slug": "jee-math-straight-lines-notes",
    "chapterSlug": "straight-lines",
    "number": "10",
    "subject": "Mathematics",
    "unitId": "coordinate-geometry",
    "title": "Straight Lines",
    "summary": "Triangle centers (centroid, circumcenter, orthocenter, incenter) & Shoelace area, all forms of line equations including parametric & normal form, point-line distance & mirror image, angle bisectors & family of lines, and pair of lines.",
    "topics": [
      "Cartesian Coordinates, Triangle Centers & Locus Basics",
      "Slope, Intercept, Normal & Symmetric Parametric Forms of Lines",
      "Angle Between Lines, Perpendicular Distance, Foot & Mirror Image",
      "Angle Bisectors & Family of Concurrent Lines",
      "Homogeneous & General Second-Degree Pair of Straight Lines"
    ],
    "tags": [
      "Coordinate Geometry",
      "Straight Lines",
      "Triangle Centers",
      "Angle Bisectors",
      "Pair of Lines"
    ],
    "notesTitle": "Straight Lines Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering Euler line O–G–H ratio 2:1, parametric distance form of a line, fast foot & reflection formulas, acute/obtuse bisector signs, family L₁ + λL₂ = 0, and pair-of-lines homogenization.",
    "notesDate": "2026-12-05T15:00:00.000Z",
    "sections": [
      {
        "heading": "1. Cartesian Coordinates, Triangle Centers & Locus Basics",
        "paragraphs": [
          "In any non-equilateral triangle, Orthocenter (H), Centroid (G), and Circumcenter (O) are collinear on the Euler line, with Centroid G dividing HO internally in ratio 2 : 1 (HG = 2 GO). In an equilateral triangle, H = G = O = I coincide identically.",
          "Use the Shoelace determinant for rapid polygon area: Δ = (1/2)|Σ (x_i y_(i+1) − x_(i+1) y_i)|. Notice that a triangle with integer (lattice) vertices can NEVER be equilateral because its area √3 a²/4 is irrational whereas Shoelace yields a rational half-integer!"
        ],
        "formulas": [
          "Section Formula:  P = ( (m*x2 + n*x1)/(m+n),  (m*y2 + n*y1)/(m+n) )",
          "Centroid & Incenter:  G = ((x1+x2+x3)/3, (y1+y2+y3)/3)  |  I = ((ax1+bx2+cx3)/(a+b+c), ...)",
          "Euler Line Relation:  G = (H + 2*O) / 3"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find the orthocenter of a triangle whose circumcenter is (2, 3) and centroid is (4, 5).",
            "hint": "H = 3G − 2O = (12 − 4, 15 − 6) = (8, 9)."
          }
        ]
      },
      {
        "heading": "2. Slope, Intercept, Normal & Symmetric Parametric Forms of Lines",
        "paragraphs": [
          "Besides standard slope-intercept (y = mx + c), intercept (x/a + y/b = 1), and normal form (x cos α + y sin α = p, p ≥ 0), the Symmetric Parametric Form (x − x₁)/cos θ = (y − y₁)/sin θ = r is indispensable in JEE for chord lengths along a slanted line through (x₁, y₁)!",
          "Substituting x = x₁ + r cos θ, y = y₁ + r sin θ into any curve (line, circle, or conic) converts geometric distances directly into the signed roots r₁, r₂ of a quadratic in r."
        ],
        "formulas": [
          "General Line & Slope:  Ax + By + C = 0  =>  m = −A/B",
          "Symmetric Parametric Form:  x = x1 + r*cos(theta),   y = y1 + r*sin(theta)   (directed distance r)",
          "Normal Form:  x*cos(alpha) + y*sin(alpha) = p   (p >= 0 is perpendicular distance from origin)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A line through (1, 2) inclined at 45° meets line x + 2y = 7 at P. Find distance PQ.",
            "hint": "Write P = (1 + r/√2, 2 + r/√2). Substitute: (1 + r/√2) + 2(2 + r/√2) = 7 ⇒ 5 + 3r/√2 = 7 ⇒ |r| = 2√2/3."
          }
        ]
      },
      {
        "heading": "3. Angle Between Lines, Perpendicular Distance, Foot & Mirror Image",
        "paragraphs": [
          "The perpendicular distance from P(x₁, y₁) to ax + by + c = 0 is |ax₁ + by₁ + c| / √(a² + b²), and the distance between parallel lines ax + by + c₁ = 0 and ax + by + c₂ = 0 (having identical x, y coefficients!) is |c₁ − c₂| / √(a² + b²).",
          "Memorize the universal single-ratio shortcut for both the Foot of the Perpendicular (k = 1) and Mirror Image (k = 2): (x − x₁)/a = (y − y₁)/b = −k(ax₁ + by₁ + c)/(a² + b²)."
        ],
        "formulas": [
          "Acute Angle:  tan(theta) = | (m1 − m2) / (1 + m1*m2) |",
          "Parallel Distance:  d = |c1 − c2| / sqrt(a^2 + b^2)",
          "Foot (k=1) & Image (k=2):  (x − x1)/a = (y − y1)/b = −k * (a*x1 + b*y1 + c) / (a^2 + b^2)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find the mirror image of point (3, 4) across the line x + y − 5 = 0.",
            "hint": "(x − 3)/1 = (y − 4)/1 = −2(3 + 4 − 5)/(1 + 1) = −2 ⇒ (x, y) = (1, 2)."
          }
        ]
      },
      {
        "heading": "4. Angle Bisectors & Family of Concurrent Lines",
        "paragraphs": [
          "The two angle bisectors of a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 are (a₁x + b₁y + c₁)/√(a₁² + b₁²) = ±(a₂x + b₂y + c₂)/√(a₂² + b₂²). To distinguish acute vs obtuse bisectors quickly: first adjust signs so c₁ > 0 and c₂ > 0; then check the sign of a₁a₂ + b₁b₂—if POSITIVE, (+) gives the obtuse bisector and (−) gives the acute bisector; if NEGATIVE, (+) gives acute and (−) gives obtuse.",
          "Any line passing through the intersection of L₁ = 0 and L₂ = 0 takes the form L₁ + λL₂ = 0. Three lines are concurrent if their 3 × 3 coefficient determinant vanishes."
        ],
        "callouts": [
          {
            "kind": "key",
            "title": "Bisector of the Region Containing the Origin",
            "body": "Once both equations are written with constant terms c₁ > 0 and c₂ > 0, the “+” sign bisector ALWAYS bisects the angle containing the origin (0, 0)."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If a + 2b + 3c = 0, show that the variable line ax + by + c = 0 always passes through a fixed point.",
            "hint": "Divide condition by 3: (1/3)a + (2/3)b + c = 0 ⇒ (x, y) = (1/3, 2/3) satisfies the line for every a, b, c."
          }
        ]
      },
      {
        "heading": "5. Homogeneous & General Second-Degree Pair of Straight Lines",
        "paragraphs": [
          "A homogeneous quadratic ax² + 2hxy + by² = 0 represents two straight lines through the origin (real and distinct if h² > ab, coincident if h² = ab). Comparing with y = m₁x and y = m₂x yields m₁ + m₂ = −2h/b and m₁m₂ = a/b.",
          "To obtain the pair of lines joining the origin to the intersections of curve ax² + 2hxy + by² + 2gx + 2fy + c = 0 with line lx + my = n, HOMOGENIZE the curve by multiplying linear terms by (lx + my)/n and constant c by ((lx + my)/n)²!"
        ],
        "formulas": [
          "Angle Between Lines:  tan(theta) = 2 * sqrt(h^2 − a*b) / |a + b|",
          "Perpendicular Pair Condition:  a + b = 0  (Coefficient of x^2 + Coefficient of y^2 = 0)",
          "Combined Bisector Pair:  (x^2 − y^2) / (a − b) = x*y / h",
          "General Pair Degeneracy:  Delta = abc + 2fgh − af^2 − bg^2 − ch^2 = 0"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find λ so that the lines joining the origin to intersections of x² + y² = 4 and y = x + λ are perpendicular.",
            "hint": "Homogenize using (y − x)/λ = 1: x² + y² − 4[(y − x)/λ]² = 0. Enforce coeff(x²) + coeff(y²) = 0 ⇒ (1 − 4/λ²) + (1 − 4/λ²) = 0 ⇒ λ = ±2."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-11-circles-notes",
    "slug": "jee-math-circles-notes",
    "chapterSlug": "circles",
    "number": "11",
    "subject": "Mathematics",
    "unitId": "coordinate-geometry",
    "title": "Circles",
    "summary": "Standard, diameter & intercept circle equations, point power & parametric coordinates, tangents (T = 0, slope & point forms) & director circle, chord of contact & chord at midpoint (T = S₁), and family of circles & radical axis.",
    "topics": [
      "Standard, General, Intercept & Diametric Forms of a Circle",
      "Position of Point, Line Intersection & Parametric Equations",
      "Tangents, Normals, Director Circle & Length of Tangent",
      "Chord of Contact, Chord with Given Midpoint (T = S₁) & Polar",
      "Family of Circles, Orthogonal Circles & Radical Axis"
    ],
    "tags": [
      "Coordinate Geometry",
      "Circles",
      "Tangents",
      "Orthogonal Circles",
      "Radical Axis"
    ],
    "notesTitle": "Circles Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering circle equations, diametric & parametric forms, tangent conditions, director circle, T = 0 / T = S₁ chord shortcuts, orthogonal condition 2g₁g₂ + 2f₁f₂ = c₁ + c₂, and coaxial radical axes.",
    "notesDate": "2026-12-05T18:00:00.000Z",
    "sections": [
      {
        "heading": "1. Standard, General, Intercept & Diametric Forms of a Circle",
        "paragraphs": [
          "The general equation S ≡ x² + y² + 2gx + 2fy + c = 0 represents a circle with center (−g, −f) and radius r = √(g² + f² − c) (requiring coeff(x²) = coeff(y²) ≠ 0 and zero xy term). Real circles require g² + f² − c > 0.",
          "Whenever endpoints (x₁, y₁) and (x₂, y₂) of a diameter are known—such as the chord of intersection of a line and circle—write the Diametric Form (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0 directly without computing center or radius first!"
        ],
        "formulas": [
          "General Circle:  x^2 + y^2 + 2gx + 2fy + c = 0   =>   Center (−g, −f),  r = sqrt(g^2 + f^2 − c)",
          "Intercepts on Axes:  X-intercept = 2*sqrt(g^2 − c),   Y-intercept = 2*sqrt(f^2 − c)",
          "Diametric Form:  (x − x1)(x − x2) + (y − y1)(y − y2) = 0"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find the equation of the circle concentric with x² + y² − 6x + 4y − 3 = 0 and having radius 5.",
            "hint": "Same center (3, −2), new r = 5 ⇒ (x − 3)² + (y + 2)² = 25 ⇒ x² + y² − 6x + 4y − 12 = 0."
          }
        ]
      },
      {
        "heading": "2. Position of Point, Line Intersection & Parametric Equations",
        "paragraphs": [
          "Evaluate S₁ = x₁² + y₁² + 2gx₁ + 2fy₁ + c to test point P(x₁, y₁): P lies OUTSIDE if S₁ > 0, ON the circle if S₁ = 0, and INSIDE if S₁ < 0. Minimum and maximum distances from P to the circle equal ||PC| − r| and |PC| + r respectively.",
          "Compare perpendicular distance p from center C to line L against radius r: p < r yields secant chord length 2√(r² − p²), p = r yields tangency, and p > r means non-intersection."
        ],
        "formulas": [
          "Parametric Circle (center (h,k), radius r):  x = h + r*cos(theta),   y = k + r*sin(theta)",
          "Chord Subtending Angle 2*alpha at Center:  Length = 2*r*sin(alpha),   Distance from center = r*cos(alpha)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the shortest and longest distance from point (10, 7) to the circle x² + y² − 4x − 2y − 20 = 0.",
            "hint": "Center C = (2, 1), r = √(4 + 1 + 20) = 5. |PC| = √(8² + 6²) = 10 ⇒ Shortest = 10 − 5 = 5, Longest = 10 + 5 = 15."
          }
        ]
      },
      {
        "heading": "3. Tangents, Normals, Director Circle & Length of Tangent",
        "paragraphs": [
          "At any point (x₁, y₁) on the circle S = 0, tangent equation is T = 0, obtained cleanly by replacing x² → x x₁, y² → y y₁, 2x → x + x₁, 2y → y + y₁. Every normal to a circle passes strictly through its center!",
          "From an exterior point P(x₁, y₁), the length of each tangent is L = √S₁, the angle 2θ between tangents satisfies tan θ = r / L, the circumcircle of ΔPAB (where A, B are points of contact) has PC as diameter, and the locus of perpendicular tangents (Director Circle) is concentric with radius √2 r."
        ],
        "formulas": [
          "Tangent in Slope Form (x^2+y^2 = r^2):  y = m*x +/- r*sqrt(1 + m^2)",
          "Length of Tangent:  L = sqrt(S_1)   |   Area of Quad PACB = r * L",
          "Director Circle:  (x − h)^2 + (y − k)^2 = 2 * r^2",
          "Common Tangents Count (C1C2 = d):  d > r1+r2 (4),  d = r1+r2 (3),  |r1−r2| < d < r1+r2 (2),  d = |r1−r2| (1),  d < |r1−r2| (0)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the number of common tangents to circles x² + y² = 4 and (x − 3)² + (y − 4)² = 9.",
            "hint": "Centers (0,0) and (3,4) ⇒ d = 5. Radii r₁ = 2, r₂ = 3 ⇒ d = r₁ + r₂ (touch externally) ⇒ 3 common tangents."
          }
        ]
      },
      {
        "heading": "4. Chord of Contact, Chord with Given Midpoint (T = S₁) & Polar",
        "paragraphs": [
          "From an external point P(x₁, y₁), the straight line joining the two tangent contact points A and B (Chord of Contact) has equation T = 0. Meanwhile, the chord whose midpoint is M(x₁, y₁) inside the circle has equation T = S₁.",
          "Remember the chord-of-contact length shortcut: AB = 2 L r / √(L² + r²), derived easily from right triangle geometry where M is the midpoint of AB and L = √S₁."
        ],
        "formulas": [
          "Chord of Contact from (x1, y1):  T = 0",
          "Chord Bisected at (x1, y1):  T = S_1",
          "Pair of Tangents from (x1, y1):  S * S_1 = T^2"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the midpoint of the chord cut off by x² + y² = 25 on the line 2x + y = 5.",
            "hint": "Equate T = S₁ for midpoint (h, k): hx + ky − 25 = h² + k² − 25 ⇒ hx + ky = h² + k². Comparing with 2x + y = 5 gives (h, k) = (2, 1) (check: foot of perpendicular from (0,0)!)."
          }
        ]
      },
      {
        "heading": "5. Family of Circles, Orthogonal Circles & Radical Axis",
        "paragraphs": [
          "Use S₁ + λS₂ = 0 (λ ≠ −1) for all circles through the intersection of circles S₁ and S₂, or S + λL = 0 for all circles through the intersection of circle S and line L. A circle tangent to line L = 0 at point (x₁, y₁) is simply (x − x₁)² + (y − y₁)² + λL = 0—requiring only ONE parameter λ!",
          "Two circles cut orthogonally (90° between tangents at intersection) iff 2g₁g₂ + 2f₁f₂ = c₁ + c₂ (equivalently r₁² + r₂² = d²). The Radical Axis S₁ − S₂ = 0 is the locus of points with equal tangent lengths to both circles and is always perpendicular to the line joining centers."
        ],
        "formulas": [
          "Family Through S=0 and L=0:  S + lambda * L = 0",
          "Radical Axis (x^2, y^2 coeff = 1):  S_1 − S_2 = 0  =>  2(g1 − g2)x + 2(f1 − f2)y + (c1 − c2) = 0",
          "Orthogonality Condition:  2*g1*g2 + 2*f1*f2 = c1 + c2"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the equation of the circle touching the line x + y = 2 at (1, 1) and passing through (0, 2).",
            "hint": "Use (x − 1)² + (y − 1)² + λ(x + y − 2) = 0. Wait: (0, 2) also satisfies x + y − 2 = 0? Let test point be (0, 3): 1 + 4 + λ(1) = 0 ⇒ λ = −5."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-12-parabola-notes",
    "slug": "jee-math-parabola-notes",
    "chapterSlug": "parabola",
    "number": "12",
    "subject": "Mathematics",
    "unitId": "coordinate-geometry",
    "title": "Parabola",
    "summary": "Conic section eccentricity & standard parabolas, parametric coordinates (at², 2at) & focal chord properties, tangent/normal slope & parametric forms, and conormal point cubic relations.",
    "topics": [
      "Conic Definition, Standard Parabolas & Shifted Vertices",
      "Parametric Form, Focal Chord & Subtangent/Subnormal Properties",
      "Tangents to Parabola & Point-of-Intersection Reflection Properties",
      "Normals to Parabola, Co-Normal Points & Shortest Distance"
    ],
    "tags": [
      "Coordinate Geometry",
      "Conic Sections",
      "Parabola",
      "Focal Chord",
      "Normals"
    ],
    "notesTitle": "Parabola Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering standard/shifted parabolas, focal chord t₁t₂ = −1, harmonic focal segments, tangents y = mx + a/m, optical reflection, normal cubic t³ + (2−h/a)t − k/a = 0, and conormal centroid.",
    "notesDate": "2026-12-06T09:00:00.000Z",
    "sections": [
      {
        "heading": "1. Conic Definition, Standard Parabolas & Shifted Vertices",
        "paragraphs": [
          "A conic section is the locus of point P moving so its distance SP from focus S equals e times its perpendicular distance PM to directrix L (SP = e · PM). Parabola corresponds strictly to eccentricity e = 1.",
          "Always distinguish vertex (where tangent is perpendicular to axis) and focus before using latus rectum = 4a. For shifted parabolas like (y − k)² = 4a(x − h), translate axes mentally via Y = y − k, X = x − h rather than rotating."
        ],
        "tables": [
          {
            "caption": "Four Standard Parabolas Reference Chart (a > 0)",
            "headers": [
              "Equation",
              "Vertex & Focus",
              "Directrix",
              "Latus Rectum"
            ],
            "rows": [
              [
                "y² = 4ax",
                "V(0,0), S(a, 0)",
                "x = −a",
                "4a"
              ],
              [
                "y² = −4ax",
                "V(0,0), S(−a, 0)",
                "x = a",
                "4a"
              ],
              [
                "x² = 4ay",
                "V(0,0), S(0, a)",
                "y = −a",
                "4a"
              ],
              [
                "x² = −4ay",
                "V(0,0), S(0, −a)",
                "y = a",
                "4a"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find the vertex, focus, and length of latus rectum of y² − 4y − 8x + 20 = 0.",
            "hint": "(y − 2)² = 8(x − 2) ⇒ 4a = 8 (a = 2). Vertex (2, 2), Focus (4, 2), Directrix x = 0."
          }
        ]
      },
      {
        "heading": "2. Parametric Form, Focal Chord & Subtangent/Subnormal Properties",
        "paragraphs": [
          "On y² = 4ax, every point takes parametric coordinates P(t) = (at², 2at), where focal distance SP = a(1 + t²) = x + a. Chord joining P(t₁) and Q(t₂) is (t₁ + t₂)y = 2x + 2at₁t₂, which passes through focus (a, 0) if and only if t₁t₂ = −1.",
          "Because t₁t₂ = −1 on any focal chord PQ, the semi-latus rectum 2a is ALWAYS the Harmonic Mean of the focal segments SP and SQ: 1/SP + 1/SQ = 1/a, and chord length PQ = a(t + 1/t)² ≥ 4a!"
        ],
        "formulas": [
          "Focal Chord Endpoints:  t1 * t2 = −1   =>   Length PQ = a * (t1 − t2)^2 = 4a * csc^2(theta)",
          "Harmonic Mean Focal Property:  1/SP + 1/SQ = 1/a",
          "Circle on Focal Chord as Diameter:  Touches the directrix x = −a",
          "Circle on Focal Radius SP as Diameter:  Touches the tangent at vertex (y-axis)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If focal chord PQ of y² = 8x has segment SP = 6, find the length SQ and total chord length PQ.",
            "hint": "4a = 8 ⇒ a = 2. Using 1/SP + 1/SQ = 1/a: 1/6 + 1/SQ = 1/2 ⇒ 1/SQ = 1/3 ⇒ SQ = 3, PQ = 9."
          }
        ]
      },
      {
        "heading": "3. Tangents to Parabola & Point-of-Intersection Reflection Properties",
        "paragraphs": [
          "Line y = mx + c touches y² = 4ax iff c = a/m (point of contact (a/m², 2a/m)). Tangents at P(t₁) and Q(t₂) intersect cleanly at the arithmetic/geometric mean point (a t₁ t₂, a(t₁ + t₂))!",
          "Two focal tangents (t₁t₂ = −1) therefore ALWAYS meet perpendicularly right on the directrix x = −a—making the directrix itself the Director Circle of a parabola. Furthermore, every tangent bisects the angle between focal vector SP and the line parallel to the axis (optical parabolic mirror property)."
        ],
        "formulas": [
          "Slope Form Tangent (y^2 = 4ax):  y = m*x + a/m   at (a/m^2, 2a/m)",
          "Parametric Tangent at t:  t*y = x + a*t^2",
          "Intersection of Tangents at t1, t2:  ( a*t1*t2,  a*(t1 + t2) )",
          "Foot of Perpendicular from Focus on Any Tangent:  Lies on the tangent at vertex (x = 0)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the equation of common tangent to x² = 4y and y² = 4x.",
            "hint": "Tangent to y² = 4x is y = mx + 1/m. Substitute into x² = 4(mx + 1/m): x² − 4mx − 4/m = 0. Set D = 0: 16m² + 16/m = 0 ⇒ m = −1 ⇒ x + y + 1 = 0."
          }
        ]
      },
      {
        "heading": "4. Normals to Parabola, Co-Normal Points & Shortest Distance",
        "paragraphs": [
          "The normal to y² = 4ax at P(t) has slope m = −t, giving equation y = mx − 2am − am³ (in parametric form: y + tx = 2at + at³). Setting this through a given point (h, k) produces the cubic a t³ + (2a − h)t − k = 0, so at most 3 distinct normals pass through any point.",
          "Because the t² coefficient in the normal cubic vanishes identically, the ordinates of the three co-normal feet ALWAYS sum to zero (t₁ + t₂ + t₃ = 0, y₁ + y₂ + y₃ = 0), placing their centroid on the axis of the parabola!"
        ],
        "formulas": [
          "Normal Slope Form (y^2=4ax):  y = m*x − 2*a*m − a*m^3   at (a*m^2, −2*a*m)",
          "Co-Normal Roots (t1, t2, t3):  t1 + t2 + t3 = 0,   t1*t2 + t2*t3 + t3*t1 = (2a − h)/a",
          "Normal at t1 Re-meets Curve at t2:  t2 = −t1 − 2/t1   (minimum length when t1^2 = 2)"
        ],
        "callouts": [
          {
            "kind": "tip",
            "title": "Shortest Distance Between Two Non-Intersecting Curves",
            "body": "Shortest distance between a parabola and any circle or line ALWAYS occurs along their COMMON NORMAL! Find the parabola normal at t whose slope matches the line normal or passes through the circle center."
          }
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "If a normal to y² = 4ax at parameter t₁ meets the parabola again at t₂, find the minimum value of |t₂|.",
            "hint": "|t₂| = |t₁ + 2/t₁| ≥ 2√2 by AM ≥ GM (attained at t₁ = ±√2, when normal subtends a right angle at the vertex!)."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-13-ellipse-notes",
    "slug": "jee-math-ellipse-notes",
    "chapterSlug": "ellipse",
    "number": "13",
    "subject": "Mathematics",
    "unitId": "coordinate-geometry",
    "title": "Ellipse",
    "summary": "Standard equations, focal distances SP + S'P = 2a, auxiliary circle & eccentric angle θ, tangents, director circle x² + y² = a² + b², and reflection/subtangent properties.",
    "topics": [
      "Standard Equations, Eccentricity & Focal Properties",
      "Auxiliary Circle, Eccentric Angle & Point Position",
      "Tangents, Director Circle & Optical Reflection Property",
      "Normals, Chords (T = S₁) & Diameter Conjugates"
    ],
    "tags": [
      "Coordinate Geometry",
      "Conic Sections",
      "Ellipse",
      "Eccentricity",
      "Director Circle"
    ],
    "notesTitle": "Ellipse Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering focal property PS + PS' = 2a, eccentricity e = √(1 − b²/a²), eccentric angle parametric coordinates, tangents y = mx ± √(a²m² + b²), director circle, and pedal properties.",
    "notesDate": "2026-12-06T12:00:00.000Z",
    "sections": [
      {
        "heading": "1. Standard Equations, Eccentricity & Focal Properties",
        "paragraphs": [
          "An ellipse is a conic with 0 < e < 1, equivalently the locus where the sum of distances to two fixed foci equals the constant major axis: PS + PS' = 2a. For x²/a² + y²/b² = 1 (a > b), b² = a²(1 − e²), foci sit at (±ae, 0), directrices at x = ±a/e, and latus rectum = 2b²/a.",
          "Always check whether a > b (horizontal major axis) or b > a (vertical major axis, where a² = b²(1 − e²), foci (0, ±be), and latus rectum 2a²/b)!"
        ],
        "formulas": [
          "Eccentricity (a > b):  e = sqrt(1 − b^2 / a^2),   Latus Rectum = 2*b^2 / a",
          "Focal Radii at (x1, y1):  PS = a − e*x1,   PS' = a + e*x1   =>   PS + PS' = 2a",
          "Max Angle Subtended by Foci:  Occurs at ends of minor axis (0, +/- b)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "If the latus rectum of an ellipse equals half its minor axis, find its eccentricity.",
            "hint": "2b²/a = b ⇒ 2b = a ⇒ e² = 1 − b²/a² = 1 − 1/4 = 3/4 ⇒ e = √3 / 2."
          }
        ]
      },
      {
        "heading": "2. Auxiliary Circle, Eccentric Angle & Point Position",
        "paragraphs": [
          "The Auxiliary Circle x² + y² = a² sits on the major axis as diameter. Any point P(a cos θ, b sin θ) on the ellipse shares its abscissa with Q(a cos θ, a sin θ) on the auxiliary circle; θ is called the Eccentric Angle (NOT the polar angle made by OP with the x-axis!).",
          "Notice that scaling y by a/b stretches the ellipse cleanly into its auxiliary circle while scaling every enclosed area uniformly by a/b—letting you find maximum inscribed triangle/rectangle areas in seconds!"
        ],
        "formulas": [
          "Parametric Point:  P(theta) = (a*cos(theta), b*sin(theta))",
          "Chord Joining theta1, theta2:  (x/a)*cos((theta1+theta2)/2) + (y/b)*sin((theta1+theta2)/2) = cos((theta1-theta2)/2)",
          "Max Inscribed Rectangle Area:  2*a*b   |   Max Inscribed Triangle Area:  (3*sqrt(3)/4)*a*b"
        ],
        "callouts": [
          {
            "kind": "tip",
            "title": "Affinity Scaling Shortcut for Inscribed Polygons",
            "body": "Because linear transformation (x, y) → (x, (a/b)y) maps the ellipse to circle x² + y² = a² while preserving collinearity and multiplying areas by a/b, max inscribed n-gon area is simply (b/a) times the regular n-gon area in the auxiliary circle!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the area of the largest rectangle that can be inscribed inside x²/16 + y²/9 = 1.",
            "hint": "a = 4, b = 3 ⇒ Max inscribed rectangle has vertices at θ = π/4 ⇒ Area = 2ab = 2(4)(3) = 24."
          }
        ]
      },
      {
        "heading": "3. Tangents, Director Circle & Optical Reflection Property",
        "paragraphs": [
          "Line y = mx + c touches x²/a² + y²/b² = 1 iff c² = a²m² + b². Perpendicular tangents intersect on the concentric Director Circle x² + y² = a² + b².",
          "The product of perpendicular distances from BOTH foci onto ANY tangent to an ellipse equals b² identically (p₁·p₂ = b²), and feet of these perpendiculars ALWAYS lie on the Auxiliary Circle x² + y² = a²!"
        ],
        "formulas": [
          "Slope Form Tangent:  y = m*x +/- sqrt(a^2*m^2 + b^2)",
          "Parametric Tangent at theta:  (x*cos(theta))/a + (y*sin(theta))/b = 1",
          "Director Circle:  x^2 + y^2 = a^2 + b^2",
          "Focal Pedal Property:  p1 * p2 = b^2   (and feet lie on Auxiliary Circle x^2 + y^2 = a^2)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the locus of the point from which two perpendicular tangents can be drawn to x²/9 + y²/4 = 1.",
            "hint": "Director circle: x² + y² = a² + b² = 9 + 4 = 13."
          }
        ]
      },
      {
        "heading": "4. Normals, Chords (T = S₁) & Diameter Conjugates",
        "paragraphs": [
          "At point (x₁, y₁) on the ellipse, the normal is a²x / x₁ − b²y / y₁ = a² − b² = a²e², or in eccentric angle form ax sec θ − by csc θ = a² − b². Up to 4 normals pass through a general point in the plane, with Σ θᵢ = (2k + 1)π.",
          "Just like a circle, chord with given midpoint (x₁, y₁) is T = S₁, and Chord of Contact from exterior point (x₁, y₁) is T = 0. Notice also the Optical Property: tangent and normal bisect the external and internal angles between focal radii SP and S'P!"
        ],
        "formulas": [
          "Point Form Normal:  a^2*x / x1 − b^2*y / y1 = a^2 − b^2",
          "Parametric Normal:  a*x*sec(theta) − b*y*csc(theta) = a^2 − b^2",
          "Tangent Intercept Between Axes Minimum Length:  a + b   (at tan(theta) = sqrt(a/b))"
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "If the normal at an end of a latus rectum of x²/a² + y²/b² = 1 passes through an extremity of the minor axis, prove that e⁴ + e² − 1 = 0.",
            "hint": "Latus rectum end is (ae, b²/a); normal is a²x/(ae) − b²y/(b²/a) = a²e² ⇒ x/e − y = ae². Pass through (0, −b): b = ae² ⇒ b² = a²e⁴ ⇒ 1 − e² = e⁴."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-14-hyperbola-notes",
    "slug": "jee-math-hyperbola-notes",
    "chapterSlug": "hyperbola",
    "number": "14",
    "subject": "Mathematics",
    "unitId": "coordinate-geometry",
    "title": "Hyperbola",
    "summary": "Standard & conjugate hyperbolas, focal difference |PS − PS'| = 2a, tangents, normals & director circle x² + y² = a² − b², asymptotes, and rectangular hyperbola xy = c².",
    "topics": [
      "Standard & Conjugate Hyperbolas, Eccentricity & Focal Difference",
      "Tangents, Normals & Director Circle of Hyperbola",
      "Asymptotes & Geometric Invariants",
      "Rectangular Hyperbola (x² − y² = a² and xy = c²)"
    ],
    "tags": [
      "Coordinate Geometry",
      "Conic Sections",
      "Hyperbola",
      "Asymptotes",
      "Rectangular Hyperbola"
    ],
    "notesTitle": "Hyperbola Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering standard vs conjugate hyperbola eccentricities (1/e₁² + 1/e₂² = 1), tangent/normal forms, director circle existence when a > b, asymptote triangle area ab, and parametric xy = c².",
    "notesDate": "2026-12-06T15:00:00.000Z",
    "sections": [
      {
        "heading": "1. Standard & Conjugate Hyperbolas, Eccentricity & Focal Difference",
        "paragraphs": [
          "A hyperbola has e > 1 and satisfies |PS − PS'| = 2a. Switching b² → −b² in ellipse formulas yields almost every hyperbola equation immediately: b² = a²(e² − 1), foci (±ae, 0), directrices x = ±a/e, and latus rectum = 2b²/a.",
          "The Conjugate Hyperbola −x²/a² + y²/b² = 1 shares the SAME asymptotes and has eccentricity e₂ satisfying 1/e₁² + 1/e₂² = 1. Remember that ellipse + hyperbola sharing the SAME foci are ALWAYS orthogonal (intersect at 90° everywhere)!"
        ],
        "formulas": [
          "Standard Hyperbola (x^2/a^2 − y^2/b^2 = 1):  b^2 = a^2(e^2 − 1),   e = sqrt(1 + b^2/a^2)",
          "Focal Radii Difference:  |PS − PS'| = 2*a   (with PS = |e*x1 − a|, PS' = |e*x1 + a|)",
          "Conjugate Relation:  1/e_1^2 + 1/e_2^2 = 1",
          "Parametric Coordinates:  (a*sec(theta), b*tan(theta))"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find the foci and eccentricity of 9x² − 16y² = 144.",
            "hint": "x²/16 − y²/9 = 1 ⇒ a = 4, b = 3 ⇒ e = √(1 + 9/16) = 5/4 ⇒ Foci (±ae, 0) = (±5, 0)."
          }
        ]
      },
      {
        "heading": "2. Tangents, Normals & Director Circle of Hyperbola",
        "paragraphs": [
          "Line y = mx + c touches x²/a² − y²/b² = 1 iff c² = a²m² − b². Notice the crucial condition a²m² − b² ≥ 0: no real tangent exists with slope |m| < b/a (between the asymptotes).",
          "Perpendicular tangents lie on the Director Circle x² + y² = a² − b², which exists as a real circle ONLY when a > b (degenerates to origin for a = b, and vanishes when a < b). Meanwhile, tangent and normal at P bisect the internal and external angles between focal radii PS and PS'—opposite to the ellipse!"
        ],
        "formulas": [
          "Slope Form Tangent:  y = m*x +/- sqrt(a^2*m^2 − b^2)   (|m| > b/a)",
          "Point Tangent (x1, y1):  x*x1/a^2 − y*y1/b^2 = 1",
          "Point Normal (x1, y1):  a^2*x/x1 + b^2*y/y1 = a^2 + b^2 = a^2*e^2",
          "Director Circle (a > b):  x^2 + y^2 = a^2 − b^2"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the equation of the common tangent to parabola y² = 8x and hyperbola 3x² − y² = 3.",
            "hint": "Tangent to y² = 8x is y = mx + 2/m. Condition for x²/1 − y²/3 = 1: (2/m)² = 1·m² − 3 ⇒ m⁴ − 3m² − 4 = 0 ⇒ m² = 4 ⇒ m = ±2 ⇒ y = ±(2x + 1)."
          }
        ]
      },
      {
        "heading": "3. Asymptotes & Geometric Invariants",
        "paragraphs": [
          "Asymptotes x/a ± y/b = 0 are tangents to the hyperbola at infinity. Notice how H, A (combined asymptotes x²/a² − y²/b² = 0), and C (conjugate hyperbola) satisfy the symmetric arithmetic relation A = (H + C) / 2 (meaning H = A − 1, C = A + 1)!",
          "Every tangent to x²/a² − y²/b² = 1 is bisected at its point of contact by the two asymptotes, and encloses a triangle of FIXED constant area ab with the asymptotes regardless of where the tangent is drawn!"
        ],
        "formulas": [
          "Combined Asymptotes:  x^2/a^2 − y^2/b^2 = 0   (y = +/- (b/a)x)",
          "Angle Between Asymptotes:  2 * tan^-1(b/a) = 2 * sec^-1(e)",
          "Constant Area With Asymptotes:  Area(Triangle formed by any tangent & asymptotes) = a * b",
          "Secant Intercept Equality:  Segments of any line between hyperbola & asymptotes are equal (PQ = RS)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "A hyperbola passes through (3, 2) and has asymptotes 3x − 4y = 0 and 3x + 4y = 0. Find its equation.",
            "hint": "H = 9x² − 16y² = λ. Substitute (3, 2): 81 − 64 = 17 ⇒ 9x² − 16y² = 17."
          }
        ]
      },
      {
        "heading": "4. Rectangular Hyperbola (x² − y² = a² and xy = c²)",
        "paragraphs": [
          "When transverse and conjugate axes are equal (b = a), the asymptotes meet at 90° and eccentricity equals √2—forming a Rectangular Hyperbola. Rotating axes by 45° transforms x² − y² = a² into the ubiquitous rational form xy = c² (where a² = 2c²).",
          "Every point on xy = c² takes parametric form P(t) = (ct, c/t). Notice the remarkable orthocenter property: if a triangle is inscribed in xy = c², its orthocenter ALSO lies on xy = c²!"
        ],
        "formulas": [
          "Eccentricity (Rectangular Hyperbola):  e = sqrt(2)",
          "Parametric Form on xy = c^2:  (c*t, c/t)   (Chord joining t1, t2: x + t1*t2*y = c(t1 + t2))",
          "Tangent & Normal on xy = c^2 at t:  x + t^2*y = 2*c*t   |   t^3*x − t*y = c(t^4 − 1)",
          "Four-Point Concyclic Rule on xy = c^2:  t1 * t2 * t3 * t4 = 1"
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "Normal to rectangular hyperbola xy = c² at parameter t₁ meets the curve again at t₂. Express t₂ in terms of t₁.",
            "hint": "Substitute (ct₂, c/t₂) into t₁³x − t₁y = c(t₁⁴ − 1) ⇒ t₁³ t₂ − t₁/t₂ = t₁⁴ − 1 ⇒ (t₂ − t₁)(t₁³ + 1/t₂) = 0 ⇒ t₂ = −1 / t₁³."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-15-limits-continuity-notes",
    "slug": "jee-math-limits-continuity-and-differentiability-notes",
    "chapterSlug": "limits-continuity-and-differentiability",
    "number": "15",
    "subject": "Mathematics",
    "unitId": "calculus",
    "title": "Limits, Continuity and Differentiability",
    "summary": "7 indeterminate forms & Maclaurin series expansions, 1^∞ exponential limits, continuity & Intermediate Value Theorem, differentiability vs sharp corners, and functional derivative identities.",
    "topics": [
      "Indeterminate Forms, Standard Limits & Taylor Expansions",
      "Exponential 1^∞ Form, L’Hôpital Rule & Sandwich Theorem",
      "Continuity, Types of Discontinuity & Intermediate Value Theorem",
      "Differentiability, Sharp Corners & Piecewise Checkpoints",
      "Methods of Differentiation: Chain, Implicit & Parametric"
    ],
    "tags": [
      "Calculus",
      "Limits",
      "Continuity",
      "Differentiability",
      "Taylor Series"
    ],
    "notesTitle": "Limits, Continuity and Differentiability Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering all 7 indeterminate forms, high-speed Maclaurin expansions, 1^∞ limits, Sandwich theorem, piecewise differentiability without false derivative shortcuts, and parametric differentiation.",
    "notesDate": "2026-12-07T09:00:00.000Z",
    "sections": [
      {
        "heading": "1. Indeterminate Forms, Standard Limits & Taylor Expansions",
        "paragraphs": [
          "Out of all algebraic expressions, only 7 indeterminate forms require limit analysis: 0/0, ∞/∞, 0 × ∞, ∞ − ∞, 0⁰, ∞⁰, and 1^∞. Whenever you encounter sin x − x, tan x − sin x, or e^x − 1 − x, Maclaurin power series expansions collapse 3–4 rounds of L’Hôpital algebra into ONE single line!",
          "Always verify that a limit exists ONLY when Left-Hand Limit (LHL) equals Right-Hand Limit (RHL)—crucial for greatest integer [x], signum, and |x| expressions."
        ],
        "formulas": [
          "Fundamental Trig & Exp Limits (x -> 0):  sin(x)/x -> 1,   (tan x)/x -> 1,   (1 − cos x)/x^2 -> 1/2",
          "Log & Power Limits:  (a^x − 1)/x -> ln(a),   ln(1 + x)/x -> 1,   (x^n − a^n)/(x − a) -> n*a^(n-1)",
          "Maclaurin Series (up to x^3/x^4):  sin x = x − x^3/6 + ...,   cos x = 1 − x^2/2 + x^4/24,   tan x = x + x^3/3 + ...",
          "Exp & Log Series:  e^x = 1 + x + x^2/2! + x^3/3!,   ln(1+x) = x − x^2/2 + x^3/3"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate lim_{x→0} (tan x − sin x) / x³.",
            "hint": "(x + x³/3) − (x − x³/6) = x³/2 ⇒ limit is 1/2 immediately via Maclaurin series!"
          }
        ]
      },
      {
        "heading": "2. Exponential 1^∞ Form, L’Hôpital Rule & Sandwich Theorem",
        "paragraphs": [
          "For lim [f(x)]^g(x) of the 1^∞ indeterminate form (where f(x) → 1 and g(x) → ∞), rewrite as e^[lim (f(x) − 1)·g(x)]. Carefully distinguish exact 1^∞ from 1^(finite) = 1 or from limits where f(x) approaches 1 from below (say (cos x) vs |cos x|).",
          "Squeeze (Sandwich) Theorem resolves oscillating or floor-function limits: if g(x) ≤ f(x) ≤ h(x) and both outer limits equal L, f(x) must also converge to L."
        ],
        "formulas": [
          "1^inf Exponential Shortcut:  lim f(x)^g(x) = e^( lim (f(x) − 1)*g(x) )",
          "Euler Limits:  lim_{x->0} (1 + k*x)^(1/x) = e^k,   lim_{n->inf} (1 + a/n)^n = e^a",
          "Floor Inequality for Sandwich:  x − 1 < [x] <= x   =>   lim_{n->inf} Sum_{k=1 to n} [k*x]/n^2 = x / 2"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate lim_{x→0} [(a^x + b^x + c^x) / 3]^(2/x) for positive constants a, b, c.",
            "hint": "1^∞ form ⇒ exponent = lim (2/x)[((a^x−1) + (b^x−1) + (c^x−1))/3] = (2/3) ln(abc) ⇒ limit = (abc)^(2/3)."
          }
        ]
      },
      {
        "heading": "3. Continuity, Types of Discontinuity & Intermediate Value Theorem",
        "paragraphs": [
          "A function f is continuous at x = a iff lim_{x→a⁻} f(x) = lim_{x→a⁺} f(x) = f(a) (all finite). Discontinuities divide into Removable (LHL = RHL ≠ f(a) or missing value) and Non-Removable (Jump LHL ≠ RHL, Infinite, or Oscillatory like sin(1/x)).",
          "By the Intermediate Value Theorem (IVT), any continuous function on closed [a, b] attains EVERY value between f(a) and f(b)—so f(a)·f(b) < 0 guarantees at least one root inside (a, b). Remember also: if f is continuous and g is discontinuous at a, f ± g is guaranteed discontinuous, whereas f·g can become continuous if f(a) = 0!"
        ],
        "formulas": [
          "Continuity Criterion at a:  LHL = RHL = f(a)   (finite)",
          "Composition Rule:  g continuous at a AND f continuous at g(a)  =>  f(g(x)) continuous at a"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find k so f(x) = (1 − cos 4x) / (8x²) for x ≠ 0 and f(0) = k is continuous at x = 0.",
            "hint": "lim_{x→0} 2 sin²(2x) / (8x²) = (2·4)/8 = 1 ⇒ k = 1."
          }
        ]
      },
      {
        "heading": "4. Differentiability, Sharp Corners & Piecewise Checkpoints",
        "paragraphs": [
          "Differentiability at x = a requires BOTH continuity at a AND matching finite directional slopes: LHD = lim_{h→0⁻} [f(a+h)−f(a)]/h equals RHD = lim_{h→0⁺} [f(a+h)−f(a)]/h. Every differentiable function is continuous, whereas continuous functions like |x| or x^(2/3) can fail differentiability at sharp corners or vertical tangents.",
          "NEVER evaluate LHD and RHD merely by computing lim_{x→a±} f'(x) unless you FIRST verify that f is continuous at a! A jump-discontinuous function like signum(x) has derivative 0 on both sides yet is non-differentiable at x = 0."
        ],
        "formulas": [
          "First-Principles Derivative:  f'(a) = lim_{h->0} (f(a + h) − f(a)) / h",
          "Symmetric Existence Caveat:  lim [f(a+h) − f(a−h)]/(2h) can exist even when f is NOT differentiable (e.g. |x| at 0)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "|g(x)| Corner Rule & Multiplicative Smoothing",
            "body": "If g(a) = 0, then |g(x)| is differentiable at a IF AND ONLY IF g'(a) = 0 as well! Likewise, for f(x) = (x − a) |x − a|, the linear factor (x − a) squares the corner slope from ±1 to 0, making f differentiable at a!"
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "At how many real points is f(x) = |x − 1| + |x² − 4| continuous everywhere yet non-differentiable?",
            "hint": "Inside expressions vanish at x = 1, 2, −2 (all simple roots with non-zero derivatives) ⇒ 3 non-differentiable points."
          }
        ]
      },
      {
        "heading": "5. Methods of Differentiation: Chain, Implicit & Parametric",
        "paragraphs": [
          "Master logarithmic differentiation for variable-base/variable-exponent functions y = u(x)^v(x), inverse function derivatives (f⁻¹)'(y) = 1 / f'(x), and determinant differentiation (differentiate row-by-row or column-by-column and sum the resulting determinants).",
          "For second-order parametric derivatives y'' = d²y/dx², NEVER take (d²y/dt²)/(d²x/dt²)—apply the chain rule correctly: d/dt(dy/dx) divided by dx/dt!"
        ],
        "formulas": [
          "Parametric Second Derivative:  d^2y/dx^2 = [ d/dt(dy/dx) ] / (dx/dt)",
          "Inverse Derivative (First & Second):  dx/dy = 1/(dy/dx),   d^2x/dy^2 = −(d^2y/dx^2) / (dy/dx)^3",
          "Logarithmic Rule:  d/dx[u(x)^v(x)] = u^v * [ v'*ln(u) + v*u'/u ]"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If f(x) = x³ + 3x + 2 and g = f⁻¹, find g'(6).",
            "hint": "Solve f(x) = 6 ⇒ x³ + 3x − 4 = 0 ⇒ x = 1. f'(1) = 3(1)² + 3 = 6 ⇒ g'(6) = 1/6."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-16-applications-derivatives-notes",
    "slug": "jee-math-applications-of-derivatives-notes",
    "chapterSlug": "applications-of-derivatives",
    "number": "16",
    "subject": "Mathematics",
    "unitId": "calculus",
    "title": "Applications of Derivatives",
    "summary": "Tangents, normals & angle of intersection of curves, Rolle & Lagrange Mean Value Theorems, monotonicity & inequalities, local/global maxima-minima, and concavity & curve sketching.",
    "topics": [
      "Tangents, Normals, Subtangent/Subnormal & Angle of Intersection",
      "Rolle Theorem & Lagrange Mean Value Theorem (LMVT)",
      "Monotonicity & Proving Functional Inequalities",
      "Local Extrema, Global Maxima-Minima & Higher Derivative Test",
      "Concavity, Inflection Points & Curve Sketching for Roots"
    ],
    "tags": [
      "Calculus",
      "AOD",
      "Tangents and Normals",
      "Mean Value Theorem",
      "Maxima Minima"
    ],
    "notesTitle": "Applications of Derivatives Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering orthogonal curves, Rolle & Lagrange MVT theorems, strict monotonicity tests, global boundary optimization, concavity & inflection points, and root counting via extrema.",
    "notesDate": "2026-12-07T12:00:00.000Z",
    "sections": [
      {
        "heading": "1. Tangents, Normals, Subtangent/Subnormal & Angle of Intersection",
        "paragraphs": [
          "The slope of the tangent to y = f(x) at (x₁, y₁) is m = dy/dx. Two curves intersect at angle θ given by tan θ = |(m₁ − m₂)/(1 + m₁m₂)|; they cut ORTHOGONALLY if m₁m₂ = −1 (verify both intersection coordinates AND perpendicular slopes!).",
          "For any external point (h, k), find the tangent/normal point(s) on the curve by parametrizing the contact point (x₁, f(x₁)) first and then demanding the line pass through (h, k)—avoid solving raw derivatives at (h, k)!"
        ],
        "formulas": [
          "Length of Subtangent & Subnormal:  ST = |y1 / m|,   SN = |y1 * m|",
          "Length of Tangent & Normal:  T = |y1*sqrt(1 + m^2)/m|,   N = |y1*sqrt(1 + m^2)|",
          "Orthogonal Curves Condition:  (dy/dx)_1 * (dy/dx)_2 = −1 at intersection"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find k if curves y = x² + k and y² = x intersect orthogonally at a point.",
            "hint": "Slopes: m₁ = 2x, m₂ = 1/(2y). Orthogonality m₁m₂ = −1 ⇒ x/y = −1 ⇒ y = −x. With y² = x, x = 1, y = −1 (since x > 0 on y²=x? Wait: x² = x ⇒ x = 1, y = −1 ⇒ −1 = 1 + k ⇒ k = −2, wait no: m₂ at (1,−1) is −1/2, m₁ = 2 ⇒ m₁m₂ = −1! Check k = −2 gives (−1) = 1 − 2, valid!)."
          }
        ]
      },
      {
        "heading": "2. Rolle Theorem & Lagrange Mean Value Theorem (LMVT)",
        "paragraphs": [
          "Rolle Theorem states that if f is (1) continuous on [a, b], (2) differentiable on (a, b), and (3) f(a) = f(b), then at least one c ∈ (a, b) satisfies f'(c) = 0. Consequently, between ANY two roots of f(x) = 0 there lies at least one root of f'(x) = 0.",
          "Lagrange Mean Value Theorem (LMVT) drops f(a) = f(b), guaranteeing c ∈ (a, b) where instantaneous slope equals average secant slope: f'(c) = [f(b) − f(a)] / (b − a). Bounds on f'(x) across an interval immediately yield tight bounds on |f(b) − f(a)|!"
        ],
        "formulas": [
          "Lagrange MVT:  f'(c) = [f(b) − f(a)] / (b − a)   for some c ∈ (a, b)",
          "Cauchy MVT (g'(x) != 0):  f'(c) / g'(c) = [f(b) − f(a)] / [g(b) − g(a)]",
          "Antiderivative Construction for Rolle:  To show a*f'(c) + b*f(c) = 0, test g(x) = e^((b/a)x) * f(x)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If f(0) = 1 and f'(x) ≤ 3 for all x ∈ [0, 4], find the maximum possible value of f(4).",
            "hint": "By LMVT, (f(4) − f(0))/(4 − 0) = f'(c) ≤ 3 ⇒ f(4) ≤ 1 + 12 = 13."
          }
        ]
      },
      {
        "heading": "3. Monotonicity & Proving Functional Inequalities",
        "paragraphs": [
          "A differentiable function f is strictly increasing on [a, b] if f'(x) ≥ 0 everywhere and f'(x) = 0 occurs ONLY at discrete isolated points (never on an entire open sub-interval!).",
          "Calculus inequalities such as e^x ≥ 1 + x or sin x > x − x³/6 for x > 0 are proved in two lines by defining difference function h(x) = LHS − RHS, verifying h(0) = 0, and showing h'(x) > 0 for all x > 0."
        ],
        "formulas": [
          "Classic Calculus Bounds (x > 0):  sin x < x < tan x,   e^x > 1 + x,   x/(1+x) < ln(1+x) < x",
          "Comparison of x^(1/x):  e^pi > pi^e  (since ln(x)/x peaks strictly at x = e)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the intervals where f(x) = x³ − 6x² + 9x + 15 is strictly increasing.",
            "hint": "f'(x) = 3(x² − 4x + 3) = 3(x − 1)(x − 3) ≥ 0 ⇒ (−∞, 1] ∪ [3, ∞)."
          }
        ]
      },
      {
        "heading": "4. Local Extrema, Global Maxima-Minima & Higher Derivative Test",
        "paragraphs": [
          "Critical points include BOTH stationary points (f'(x) = 0) AND non-differentiable points (corners/vertical tangents). A point can ONLY be a local extremum if f' changes sign across it (First Derivative Test): (+) → (−) gives Local Maximum; (−) → (+) gives Local Minimum.",
          "When finding GLOBAL extrema on a closed interval [a, b], always evaluate f at ALL critical points inside (a, b) PLUS both endpoints f(a) and f(b)—never rely solely on the second derivative test alone when boundaries exist."
        ],
        "formulas": [
          "Higher Derivative Test (at f'(c)=0):  First non-zero f^(n)(c): odd n => inflection (no extremum); even n => min if >0, max if <0",
          "Global Max on [a, b]:  max{ f(a), f(b), f(c_1), ..., f(c_k) }"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the absolute maximum and minimum values of f(x) = x³ − 3x + 1 on [−2, 3].",
            "hint": "f'(x) = 3(x² − 1) = 0 ⇒ x = −1, 1. Compare f(−2) = −1, f(−1) = 3, f(1) = −1, f(3) = 19 ⇒ Global Min = −1, Global Max = 19."
          }
        ]
      },
      {
        "heading": "5. Concavity, Inflection Points & Curve Sketching for Roots",
        "paragraphs": [
          "Where f''(x) > 0, the graph is concave UPWARD (holds water, tangent lies below the curve, and midpoint chord lies above: f((a+b)/2) < [f(a)+f(b)]/2—Jensen’s Inequality!). Where f''(x) < 0, the graph is concave DOWNWARD.",
          "A Point of Inflection is where concavity reverses sign (f'' changes sign across c, even if f''(c) = 0 is undefined or continuous). Counting real roots of polynomial/transcendental equations f(x) = k reduces cleanly to sketching critical values against horizontal line y = k."
        ],
        "formulas": [
          "Jensen Inequality (Convex, f'' >= 0):  Sum w_i f(x_i) >= f(Sum w_i x_i)   (with Sum w_i = 1)",
          "Cubic Roots Criterion (x^3 + px + q = 0):  3 distinct real roots <=> 4p^3 + 27q^2 < 0"
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "Find the values of k for which x³ − 3x + k = 0 has three distinct real roots.",
            "hint": "Local max at x = −1 is 2 + k; local min at x = 1 is −2 + k. Need (2 + k)(−2 + k) < 0 ⇒ k ∈ (−2, 2)."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-17-indefinite-integrals-notes",
    "slug": "jee-math-indefinite-integrals-notes",
    "chapterSlug": "indefinite-integrals",
    "number": "17",
    "subject": "Mathematics",
    "unitId": "calculus",
    "title": "Indefinite Integrals",
    "summary": "Standard antiderivatives & substitution patterns, algebraic twins & rational Weierstrass substitutions, integration by parts & classic e^x[f(x) + f'(x)], and irrational quadratic/Euler-power forms.",
    "topics": [
      "Fundamental Antiderivatives & Method of Substitution",
      "Integration by Parts, ILATE & e^x[f(x) + f'(x)] Identity",
      "Partial Fractions, Quadratic Forms & Trigonometric Twins",
      "Irrational Integrals & Euler/Chebyshev Reduction Substitutions"
    ],
    "tags": [
      "Calculus",
      "Indefinite Integrals",
      "Integration by Parts",
      "Substitution"
    ],
    "notesTitle": "Indefinite Integrals Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering substitution & highest-power factoring, integration by parts & e^x[f+f'] cancellation, algebraic twins (1±x²)/(1+x⁴), Weierstrass tan(x/2) substitution, and irrational reduction forms.",
    "notesDate": "2026-12-07T15:00:00.000Z",
    "sections": [
      {
        "heading": "1. Fundamental Antiderivatives & Method of Substitution",
        "paragraphs": [
          "Integration reverses differentiation up to an arbitrary constant C on each connected interval of the domain. Notice immediately that ∫ (f'(x)/f(x)) dx = ln|f(x)| + C, and whenever fractional powers or nested high-degree polynomials appear, factor out the highest power inside the radical first!",
          "In ∫ dx / [x^(n+1)(1 + x^(-n))^p] or ∫ (x² − 1)/(x⁴ + x² + 1) dx, dividing numerator and denominator by x² converts the expression into d(x ± 1/x) over (x ∓ 1/x)² ± c instantly."
        ],
        "formulas": [
          "Standard Log-Trig Pair:  Integral tan(x) dx = ln|sec x| + C,   Integral sec(x) dx = ln|sec x + tan x| + C",
          "Inverse Hyperbolic / Quad Forms:  Integral dx/sqrt(x^2 +/- a^2) = ln|x + sqrt(x^2 +/- a^2)| + C",
          "Algebraic Twin Divide Rule:  (x^2 +/- 1) / (x^4 + k*x^2 + 1) => divide top & bottom by x^2"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate ∫ [(x² + 1) / (x⁴ + 1)] dx.",
            "hint": "Divide by x²: ∫ (1 + 1/x²) / [(x − 1/x)² + 2] dx = (1/√2) tan⁻¹((x − 1/x)/√2) + C."
          }
        ]
      },
      {
        "heading": "2. Integration by Parts, ILATE & e^x[f(x) + f'(x)] Identity",
        "paragraphs": [
          "Integration by parts ∫ u dv = u v − ∫ v du chooses the first function u to differentiate following the ILATE priority order: Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential. When integrating ln x or tan⁻¹ x alone, take v' = 1 as the second function!",
          "The two highest-yield JEE cancellation patterns—requiring zero manual IBP if spotted early—are ∫ e^x [f(x) + f'(x)] dx = e^x f(x) + C and ∫ [f(x) + x f'(x)] dx = x f(x) + C."
        ],
        "formulas": [
          "IBP Formula:  Integral u*v dx = u * Integral v dx − Integral (u' * Integral v dx) dx",
          "Exponential Cancellation:  Integral e^(k*x) * [k*f(x) + f'(x)] dx = e^(k*x) * f(x) + C",
          "Quadratic Surd Master:  Integral sqrt(a^2 − x^2) dx = (x/2)sqrt(a^2 − x^2) + (a^2/2)sin^-1(x/a) + C"
        ],
        "callouts": [
          {
            "kind": "tip",
            "title": "Two-Part Splitting Inside e^x Integrals",
            "body": "Whenever e^x multiplies a messy rational expression like (x² + 1)/(x + 1)², rewrite numerator in powers of (x + 1) or split as f(x) + f'(x) before differentiating."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate ∫ e^x · [(x + 2) / (x + 4)²] dx.",
            "hint": "Rewrite (x + 2)/(x + 4)² = 1/(x + 4) − 2/(x + 4)², which is f(x) + f'(x) with f(x) = 1/(x + 4) ⇒ e^x / (x + 4) + C."
          }
        ]
      },
      {
        "heading": "3. Partial Fractions, Quadratic Forms & Trigonometric Twins",
        "paragraphs": [
          "Always ensure degree(P) < degree(Q) by polynomial long division before partial-fraction decomposition. For denominator factors containing ONLY even powers of x (like x²/(x² + 1)(x² + 4)), temporarily treat x² as y during coefficient decomposition, then restore x² before integrating!",
          "Rational functions of sin x and cos x fall into two clean groups: linear denominators a + b sin x + c cos x use the half-angle substitution t = tan(x/2), while pure quadratic denominators a sin²x + b cos²x + c use division by cos²x with t = tan x."
        ],
        "formulas": [
          "Half-Angle Weierstrass (t = tan(x/2)):  sin x = 2t/(1+t^2),  cos x = (1−t^2)/(1+t^2),  dx = 2*dt/(1+t^2)",
          "Trig Quadratic Substitution (t = tan x):  Divide N and D by cos^2(x), replace sec^2(x) dx = dt",
          "Cover-Up Shortcut:  Coefficient of 1/(x − r) = P(r) / Q'(r)  (for non-repeated root r)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Evaluate ∫ dx / (4 sin²x + 9 cos²x).",
            "hint": "Divide by cos²x: ∫ sec²x dx / (4 tan²x + 9) = (1/6) tan⁻¹((2 tan x)/3) + C."
          }
        ]
      },
      {
        "heading": "4. Irrational Integrals & Euler/Chebyshev Reduction Substitutions",
        "paragraphs": [
          "Integrals involving (Linear) / √(Quadratic) split the linear numerator as A · d/dx(Quadratic) + B. Meanwhile, the four classic reciprocal linear-quadratic radicals fall into uniform x = 1/t transformations!",
          "For binomial differentials ∫ x^m (a + b x^n)^p dx, Chebyshev’s theorem tells when an elementary closed form exists: either p is integer, (m + 1)/n is integer (substitute a + bx^n = t^s), or (m + 1)/n + p is integer (factor x^n out of the bracket first!)."
        ],
        "tables": [
          {
            "caption": "Standard Irrational Substitution Dictionary",
            "headers": [
              "Integrand Form",
              "Optimal Substitution"
            ],
            "rows": [
              [
                "∫ dx / ((ax + b) √(cx + d))",
                "cx + d = t²"
              ],
              [
                "∫ dx / ((ax + b) √(px² + qx + r))",
                "ax + b = 1 / t"
              ],
              [
                "∫ dx / ((ax² + b) √(px² + q))",
                "x = 1 / t  (then substitute √(p + qt²) = u)"
              ],
              [
                "∫ dx / (√(x − a) + √(x − b))",
                "Rationalize conjugate numerator & denominator"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate ∫ dx / [(x + 1) √(x² − 1)].",
            "hint": "Put x + 1 = 1/t ⇒ x = 1/t − 1, dx = −dt/t². Simplifies cleanly to −√((x − 1)/(x + 1)) + C."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-18-definite-integrals-notes",
    "slug": "jee-math-definite-integrals-and-area-notes",
    "chapterSlug": "definite-integrals-and-area",
    "number": "18",
    "subject": "Mathematics",
    "unitId": "calculus",
    "title": "Definite Integrals and Area Under Curves",
    "summary": "Fundamental theorem & piecewise modulus/floor splitting, King/Queen/even-odd & periodic properties, Riemann Limit-as-a-Sum, Newton-Leibnitz differentiation & integral bounds, and area bounded by curves.",
    "topics": [
      "Fundamental Theorem, Piecewise Splitting & King/Queen Properties",
      "Even-Odd, Periodic Properties & Wallis Reduction Formula",
      "Limit of a Sum (Riemann Integrals) & Integral Inequalities",
      "Newton-Leibnitz Rule & Differential Integral Equations",
      "Area Bounded by Curves, Symmetry & Shifting Shortcuts"
    ],
    "tags": [
      "Calculus",
      "Definite Integration",
      "King Property",
      "Leibnitz Rule",
      "Area Under Curves"
    ],
    "notesTitle": "Definite Integrals and Area Under Curves Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering King & Queen reflection identities, Wallis power reductions, Limit-as-a-Sum conversion, Newton-Leibnitz differentiation under the integral sign, and parabola/ellipse area shortcuts.",
    "notesDate": "2026-12-08T09:00:00.000Z",
    "sections": [
      {
        "heading": "1. Fundamental Theorem, Piecewise Splitting & King/Queen Properties",
        "paragraphs": [
          "The King Property ∫_a^b f(x) dx = ∫_a^b f(a + b − x) dx is the single strongest tool in JEE definite integration. Whenever you add I + I after substituting x → a + b − x, awkward trigonometric or rational weights collapse to 1 (or eliminate x linearly)!",
          "For discontinuous or non-smooth integrands involving |g(x)|, [x], {x}, or max/min, ALWAYS split the interval strictly at every point of sign change or integer jump before integrating piece by piece."
        ],
        "formulas": [
          "King Property:  Integral[a to b] f(x) dx = Integral[a to b] f(a + b − x) dx",
          "Zero-to-a Reflection:  Integral[0 to a] f(x) dx = Integral[0 to a] f(a − x) dx",
          "Queen Property (0 to 2a):  Integral[0 to 2a] f(x) dx = Integral[0 to a] [f(x) + f(2a − x)] dx"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate I = ∫_{π/6}^{π/3} dx / (1 + √(cot x)).",
            "hint": "Notice π/6 + π/3 = π/2. Apply King: cot(π/2 − x) = tan x. Adding I + I makes integrand 1 ⇒ 2I = π/3 − π/6 = π/6 ⇒ I = π/12."
          }
        ]
      },
      {
        "heading": "2. Even-Odd, Periodic Properties & Wallis Reduction Formula",
        "paragraphs": [
          "On a symmetric interval [−a, a], odd functions integrate to 0 immediately—even when multiplied by an even term! Always split ∫_{-a}^a (Even + Odd) into 2 ∫_0^a (Even) + 0 before doing any antiderivative work.",
          "For periodic functions with period T, ∫_{mT}^{nT} f(x) dx = (n − m) ∫_0^T f(x) dx. Remember also Wallis’ Formula for ∫_0^{π/2} sin^m(x) cos^n(x) dx, saving huge calculation time on high-power trig integrals."
        ],
        "formulas": [
          "Symmetric Odd Elimination:  Integral[-a to a] f(x) dx = 0 (if f(-x) = -f(x));  2*Integral[0 to a] f(x) dx (if even)",
          "Periodic Shift:  Integral[a to a + nT] f(x) dx = n * Integral[0 to T] f(x) dx",
          "Wallis Formula:  Integral[0 to pi/2] sin^m(x)*cos^n(x) dx = [(m−1)(m−3)... * (n−1)(n−3)...] / [(m+n)(m+n−2)...] * K",
          "Wallis Factor K:  K = pi/2 when BOTH m, n are even;  K = 1 otherwise"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Evaluate ∫_0^{π/2} sin⁶(x) cos⁴(x) dx.",
            "hint": "Both m = 6, n = 4 are even ⇒ K = π/2. Result = [(5·3·1)·(3·1)] / [10·8·6·4·2] · (π/2) = 3π / 512."
          }
        ]
      },
      {
        "heading": "3. Limit of a Sum (Riemann Integrals) & Integral Inequalities",
        "paragraphs": [
          "Convert infinite Riemann sums into definite integrals by factoring out (1/n) outside the sum and expressing the summand cleanly as a function of (r/n): substitute r/n → x, 1/n → dx, lower limit a = lim (lower r/n), and upper limit b = lim (upper r/n).",
          "Whenever an exact integral cannot be evaluated in closed form, bound it using monotonicity (m(b − a) ≤ ∫_a^b f ≤ M(b − a)) or Cauchy-Schwarz: [∫_a^b f(x)g(x) dx]² ≤ (∫_a^b f² dx)(∫_a^b g² dx)."
        ],
        "formulas": [
          "Riemann Conversion:  lim_{n->inf} (1/n) * Sum_{r=a*n}^{b*n} f(r/n) = Integral[a to b] f(x) dx",
          "Inverse Integrals Identity:  Integral[a to b] f(x) dx + Integral[f(a) to f(b)] f^-1(y) dy = b*f(b) − a*f(a)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate lim_{n→∞} [ (n + 1)(n + 2)…(2n) / n^n ]^(1/n).",
            "hint": "Take ln L = lim (1/n) Σ_{r=1}^n ln(1 + r/n) = ∫_0^1 ln(1 + x) dx = [x ln(1+x)]₀¹ − ∫_0^1 x/(1+x) dx = 2 ln 2 − 1 ⇒ L = 4 / e."
          }
        ]
      },
      {
        "heading": "4. Newton-Leibnitz Rule & Differential Integral Equations",
        "paragraphs": [
          "To differentiate a variable-limit definite integral G(x) = ∫_{g(x)}^{h(x)} f(t) dt, apply the Newton-Leibnitz chain rule: G'(x) = f(h(x))·h'(x) − f(g(x))·g'(x). Remember that the dummy variable t CANNOT depend on x; if x appears inside the integrand linearly (say (x − t) f(t)), expand or substitute u = x − t FIRST before differentiating!",
          "This rule pairs constantly with L’Hôpital’s rule on 0/0 limits involving integrals."
        ],
        "formulas": [
          "Newton-Leibnitz Formula:  d/dx Integral[g(x) to h(x)] f(t) dt = f(h(x))*h'(x) − f(g(x))*g'(x)"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "x Inside the Integrand Before Differentiating",
            "body": "Never apply basic Newton-Leibnitz directly to ∫_0^x x f(t) dt or ∫_0^x f(x − t) dt! Pull x outside first (or substitute u = x − t) before taking d/dx."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Evaluate lim_{x→0} [ ∫_0^{x²} cos(√t) dt ] / x².",
            "hint": "0/0 form ⇒ Apply L’Hôpital + Leibnitz: [cos(x) · 2x] / (2x) = cos(x) → 1."
          }
        ]
      },
      {
        "heading": "5. Area Bounded by Curves, Symmetry & Shifting Shortcuts",
        "paragraphs": [
          "Total geometric Area is ALWAYS positive, so evaluate ∫_a^b |f(x) − g(x)| dx—never let regions above and below the axis cancel algebraically! When curves invert more cleanly horizontally (x = f(y)), integrate along dy instead of splitting multiple vertical branches.",
          "Keep three parabola area formulas memorized for 5-second checks in MCQ problems: enclosed area between y² = 4ax and x² = 4by is (16ab)/3, and parabolic segment bounded by y² = 4ax and x = c is (2/3) × circumscribing rectangle."
        ],
        "formulas": [
          "Two Intersecting Parabolas (y^2=4ax, x^2=4by):  Area = 16*a*b / 3",
          "Parabola y^2 = 4ax and Line y = m*x:  Area = 8*a^2 / (3*m^3)",
          "Whole Ellipse (x^2/a^2 + y^2/b^2 = 1):  Area = pi * a * b"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find the area enclosed between parabola y² = 4x and line y = 2x − 4.",
            "hint": "Solve (y + 4)/2 = y²/4 ⇒ y² − 2y − 8 = 0 ⇒ y = −2, 4. Integrate along dy: ∫_{-2}^4 [(y+4)/2 − y²/4] dy = 9 sq units."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-19-differential-equations-notes",
    "slug": "jee-math-differential-equations-notes",
    "chapterSlug": "differential-equations",
    "number": "19",
    "subject": "Mathematics",
    "unitId": "calculus",
    "title": "Differential Equations",
    "summary": "Order vs degree definitions, formation by eliminating arbitrary constants, variable separable & homogeneous equations, linear differential equations (Integrating Factor) & Bernoulli form, and orthogonal trajectories.",
    "topics": [
      "Order, Degree & Formation of Differential Equations",
      "Variable Separable & Homogeneous Differential Equations",
      "Linear Differential Equations (Integrating Factor) & Bernoulli Form",
      "Exact Differential Groupings & Orthogonal Trajectories"
    ],
    "tags": [
      "Calculus",
      "Differential Equations",
      "Integrating Factor",
      "Orthogonal Trajectories"
    ],
    "notesTitle": "Differential Equations Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering order vs degree polynomial criteria, homogeneous y = vx reduction, Integrating Factor e^(∫ P dx) & Bernoulli linearization, exact d(xy), d(y/x), d(tan⁻¹(y/x)) forms, and orthogonal trajectories.",
    "notesDate": "2026-12-08T12:00:00.000Z",
    "sections": [
      {
        "heading": "1. Order, Degree & Formation of Differential Equations",
        "paragraphs": [
          "Order is the highest derivative present in the differential equation (always defined!). Degree is the highest positive integer power of that highest-order derivative ONLY AFTER clearing all radicals, fractional exponents, and ensuring derivatives appear strictly as a polynomial—if sin(dy/dx) or e^(dy/dx) appears, degree is NOT DEFINED.",
          "Forming a differential equation from a family containing n independent arbitrary constants requires differentiating n times and eliminating all n constants (merge combined constants like C₁e^(x + C₂) = K e^x into 1 independent constant BEFORE counting!)."
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Undefined Degree with Transcendental Derivatives",
            "body": "In (y'')² + cos(y') = x, order = 2, and degree is NOT DEFINED because y' appears inside cosine—stopping the whole equation from being a polynomial in derivatives!"
          }
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find the order and degree of [1 + (dy/dx)²]^(3/2) = k (d²y/dx²).",
            "hint": "Square both sides to clear fractional power 3/2: [1 + (y')²]³ = k² (y'')² ⇒ Order = 2, Degree = 2."
          }
        ]
      },
      {
        "heading": "2. Variable Separable & Homogeneous Differential Equations",
        "paragraphs": [
          "First test pure Variable Separation f(x)dx + g(y)dy = 0, or substitution ax + by + c = t whenever dy/dx = F(ax + by + c). Never discard constant singular solutions where g(y) = 0 was divided out without checking whether they satisfy the original ODE!",
          "If dy/dx = f(x, y)/g(x, y) is homogeneous of degree 0 (i.e., depends solely on y/x), substitute y = vx (dy/dx = v + x dv/dx) to convert directly into separable form dv / [F(v) − v] = dx / x."
        ],
        "formulas": [
          "Linear Shift Reducible:  dy/dx = F(ax + by + c)   =>   substitute t = ax + by + c",
          "Homogeneous Substitution:  y = v*x  =>  x*(dv/dx) = F(v) − v"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Solve dy/dx = cos(x + y + 1), given y(0) = −1.",
            "hint": "Let t = x + y + 1 ⇒ dt/dx = 1 + cos t ⇒ ∫ sec²(t/2)/2 dt = x + C ⇒ tan((x+y+1)/2) = x + C. At (0, −1), t = 0 ⇒ C = 0."
          }
        ]
      },
      {
        "heading": "3. Linear Differential Equations (Integrating Factor) & Bernoulli Form",
        "paragraphs": [
          "First-order Linear ODE dy/dx + P(x)y = Q(x) solves immediately via Integrating Factor IF = e^(∫ P(x) dx), yielding y · IF = ∫ Q(x) · IF dx + C. If the equation is NOT linear in y (such as dx/dy + P(y)x = Q(y) or f'(y) dy/dx + P(x) f(y) = Q(x)), test linearity in x or substitute u = f(y)!",
          "Bernoulli’s equation dy/dx + P(x)y = Q(x) y^n reduces to a standard linear ODE upon dividing by y^n and substituting u = y^(1−n)."
        ],
        "formulas": [
          "Standard Linear (in y):  dy/dx + P(x)y = Q(x)   =>   IF = e^(Integral P(x) dx),   y * IF = Integral Q(x) * IF dx + C",
          "Bernoulli Linearization:  Divide by y^n, set v = y^(1−n)",
          "Log Identity Reminder:  e^(k*ln(g(x))) = [g(x)]^k   (Drop C in IF calculation)"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Solve (1 + x²) dy/dx + 2xy = cos x, given y(0) = 1.",
            "hint": "Notice LHS is exact d/dx[(1 + x²)y]! Integrating directly: (1 + x²)y = sin x + C. At (0, 1), C = 1 ⇒ y = (sin x + 1)/(1 + x²)."
          }
        ]
      },
      {
        "heading": "4. Exact Differential Groupings & Orthogonal Trajectories",
        "paragraphs": [
          "Recognizing exact total differentials solves 90% of messy non-linear first-order JEE ODEs without tedious substitutions. Always look for pairs like x dy + y dx = d(xy) or (x dy − y dx)/x² = d(y/x).",
          "An Orthogonal Trajectory cuts every member of a one-parameter curve family at 90°. Algorithm: (1) differentiate the family and eliminate the parameter C to get F(x, y, dy/dx) = 0; (2) replace dy/dx with −dx/dy; (3) integrate the new ODE!"
        ],
        "tables": [
          {
            "caption": "High-Speed Exact Differential Inspection Patterns",
            "headers": [
              "Observed Expression",
              "Exact Total Differential"
            ],
            "rows": [
              [
                "x dy + y dx",
                "d(xy)"
              ],
              [
                "(x dy − y dx) / x²",
                "d(y / x)"
              ],
              [
                "(x dy − y dx) / xy",
                "d(ln(y / x))"
              ],
              [
                "(x dy − y dx) / (x² + y²)",
                "d(tan⁻¹(y / x))"
              ],
              [
                "(x dx + y dy) / (x² + y²)",
                "(1/2) d(ln(x² + y²))"
              ]
            ]
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the orthogonal trajectories of the family of rectangular hyperbolas xy = c.",
            "hint": "Diff: x y' + y = 0 ⇒ y' = −y/x. Replace y' by −1/y': −1/y' = −y/x ⇒ y dy = x dx ⇒ y² − x² = k."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-20-vector-algebra-notes",
    "slug": "jee-math-vector-algebra-notes",
    "chapterSlug": "vector-algebra",
    "number": "20",
    "subject": "Mathematics",
    "unitId": "vectors-3d",
    "title": "Vector Algebra",
    "summary": "Position vectors, collinearity & coplanarity tests, dot & cross products with triangle/parallelogram areas, Scalar Triple Product (STP) parallelepiped volume, and Lagrange Vector Triple Product (VTP) + vector equations.",
    "topics": [
      "Position Vectors, Section Formula, Collinearity & Coplanarity",
      "Scalar (Dot) & Vector (Cross) Products with Geometric Areas",
      "Scalar Triple Product (STP) & Tetrahedron / Parallelepiped Volume",
      "Vector Triple Product (VTP), Reciprocal Vectors & Vector Equations"
    ],
    "tags": [
      "Vectors and 3D",
      "Vector Algebra",
      "Scalar Triple Product",
      "Vector Triple Product"
    ],
    "notesTitle": "Vector Algebra Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering linear independence, dot/cross product Lagrange identity |a×b|² + (a·b)² = |a|²|b|², STP determinant & tetrahedron volume V/6, VTP back-cab expansion, and solving vector equations.",
    "notesDate": "2026-12-09T09:00:00.000Z",
    "sections": [
      {
        "heading": "1. Position Vectors, Section Formula, Collinearity & Coplanarity",
        "paragraphs": [
          "Three points A(a), B(b), C(c) are collinear iff there exist scalars x, y, z NOT all zero such that xa + yb + zc = 0 AND x + y + z = 0. Similarly, four points with position vectors a, b, c, d are coplanar iff xa + yb + zc + wd = 0 with x + y + z + w = 0 (not all zero).",
          "The internal angle bisector vector of the angle between non-zero vectors a and b is simply a/|a| + b/|b| (add their unit vectors to form a rhombus diagonal!)."
        ],
        "formulas": [
          "Internal Angle Bisector Vector:  r = lambda * (a/|a| + b/|b|)",
          "Coplanarity of Vectors a, b, c:  [a b c] = 0   <=>   c = lambda*a + mu*b (when a, b non-collinear)",
          "Projection of a along b:  (a . b) / |b|   |   Vector Component along b:  [(a . b)/|b|^2] * b"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "If vectors 2i − j + k, i + 2j − 3k, and 3i + λj + 5k are coplanar, find λ.",
            "hint": "Set 3×3 determinant = 0: 2(10 + 3λ) + 1(5 + 9) + 1(λ − 6) = 0 ⇒ 7λ + 28 = 0 ⇒ λ = −4."
          }
        ]
      },
      {
        "heading": "2. Scalar (Dot) & Vector (Cross) Products with Geometric Areas",
        "paragraphs": [
          "Dot product a · b = |a||b| cos θ measures alignment (a · b = 0 for perpendicular non-zero vectors), while cross product |a × b| = |a||b| sin θ equals the area of the parallelogram spanned by a and b. They link identically via Lagrange’s identity: |a × b|² + (a · b)² = |a|²|b|².",
          "For any three vectors summing to zero (say a + b + c = 0 around a closed triangle), cross-multiplying with a, b, c proves instantaneously that a × b = b × c = c × a."
        ],
        "formulas": [
          "Lagrange Identity:  |a x b|^2 + (a . b)^2 = |a|^2 * |b|^2",
          "Triangle Area (vertices A, B, C):  (1/2)|AB x AC| = (1/2)|a x b + b x c + c x a|",
          "Parallelogram Area (diagonals d1, d2):  (1/2)|d1 x d2|"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If |a| = 3, |b| = 4, and |a + b| = 5, find |a − b| and |a × b|.",
            "hint": "|a + b|² + |a − b|² = 2(|a|² + |b|²) ⇒ 25 + |a − b|² = 50 ⇒ |a − b| = 5 (and a · b = 0 ⇒ |a × b| = 12)."
          }
        ]
      },
      {
        "heading": "3. Scalar Triple Product (STP) & Tetrahedron / Parallelepiped Volume",
        "paragraphs": [
          "The Scalar Triple Product [a b c] = a · (b × c) gives the signed volume of the parallelepiped with coterminous edges a, b, c, invariant under cyclic permutation ([a b c] = [b c a] = [c a b]) and reversing sign under any adjacent swap.",
          "The volume of a tetrahedron with coterminous edges a, b, c is exactly (1/6) |[a b c]|. Notice also the cross-pair identity [a × b, b × c, c × a] = [a b c]²!"
        ],
        "formulas": [
          "STP of Sums:  [a + b, b + c, c + a] = 2 * [a b c]",
          "Cross-Pair STP:  [a x b, b x c, c x a] = [a b c]^2",
          "Tetrahedron Volume:  V = (1/6) * |[a b c]|",
          "Gram Determinant:  [a b c]^2 = |[a.a, a.b, a.c; b.a, b.b, b.c; c.a, c.b, c.c]|"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "If [a b c] = 5, evaluate [a − b, b − c, c − a] and [a + b, b + c, c + a].",
            "hint": "First determinant: (a−b)+(b−c)+(c−a) = 0 (linearly dependent!) ⇒ 0. Second: 2[a b c] = 10."
          }
        ]
      },
      {
        "heading": "4. Vector Triple Product (VTP), Reciprocal Vectors & Vector Equations",
        "paragraphs": [
          "The Vector Triple Product a × (b × c) lies strictly in the plane of b and c (the bracketed vectors!). Expand it rapidly with the BAC − CAB rule: a × (b × c) = (a · c)b − (a · b)c. Note that VTP is NOT associative: (a × b) × c = (a · c)b − (b · c)a lies in the plane of a and b instead!",
          "To solve vector equations like r × a = b (where a · b = 0) or α r + r × a = c, take dot product with a first to find r · a, then cross with a and apply BAC − CAB!"
        ],
        "formulas": [
          "VTP Expansion (BAC-CAB):  a x (b x c) = (a . c)*b − (a . b)*c",
          "Cross-Vector Equation (r x a = b, a.b = 0):  r = lambda*a + (a x b) / |a|^2",
          "Four-Vector Identity:  (a x b) . (c x d) = (a.c)(b.d) − (a.d)(b.c)"
        ],
        "questions": [
          {
            "level": "JEE Advanced",
            "q": "If a, b, c are unit vectors with b, c non-parallel and a × (b × c) = (1/2)b, find the angle between a and b and between a and c.",
            "hint": "(a · c)b − (a · b)c = (1/2)b ⇒ linear independence gives a · b = 0 (angle 90°) and a · c = 1/2 (angle 60°)."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-21-3d-geometry-notes",
    "slug": "jee-math-three-dimensional-geometry-notes",
    "chapterSlug": "three-dimensional-geometry",
    "number": "21",
    "subject": "Mathematics",
    "unitId": "vectors-3d",
    "title": "Three-Dimensional Geometry",
    "summary": "Direction cosines & cube diagonal angles, straight lines in 3D, shortest distance between skew lines & reflection of a point in a line, and plane equations, line-plane angles & intersection families.",
    "topics": [
      "Direction Cosines, Direction Ratios & Projections",
      "Straight Lines in Space, Foot of Perpendicular & Mirror Image",
      "Shortest Distance Between Skew & Parallel Lines",
      "Planes, Line-Plane Angle, Bisectors & Coplanar Lines"
    ],
    "tags": [
      "Vectors and 3D",
      "3D Geometry",
      "Skew Lines",
      "Planes",
      "Direction Cosines"
    ],
    "notesTitle": "Three-Dimensional Geometry Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering direction cosines (l² + m² + n² = 1), 3D line symmetric/vector forms, foot & image across a line, skew-line shortest distance formula, and plane distance, image & coplanarity.",
    "notesDate": "2026-12-09T12:00:00.000Z",
    "sections": [
      {
        "heading": "1. Direction Cosines, Direction Ratios & Projections",
        "paragraphs": [
          "If a directed line makes angles α, β, γ with the positive x, y, z axes, its Direction Cosines l = cos α, m = cos β, n = cos γ satisfy l² + m² + n² = 1 (and sin²α + sin²β + sin²γ = 2). Any proportional triple (a, b, c) is a set of Direction Ratios, normalized back to direction cosines via ±(a, b, c)/√(a² + b² + c²).",
          "For a regular cube, the four main diagonals make equal angles cos⁻¹(1/√3) with all axes; any line making angles α, β, γ with the axes projects a segment of length d along them with ∑ dᵢ² = d²."
        ],
        "formulas": [
          "DC Normalization:  l^2 + m^2 + n^2 = 1,   cos(theta) = l1*l2 + m1*m2 + n1*n2",
          "Angle Between Two Lines (DRs a1,b1,c1 and a2,b2,c2):  cos(theta) = |a1*a2 + b1*b2 + c1*c2| / [sqrt(Sum a1^2) * sqrt(Sum a2^2)]",
          "Cube Main Diagonals Angle:  cos(theta) = 1/3 (acute angle cos^-1(1/3))"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A line makes angles 45° and 60° with the positive x and y axes respectively. What acute angle can it make with the z-axis?",
            "hint": "cos²45° + cos²60° + cos²γ = 1 ⇒ 1/2 + 1/4 + cos²γ = 1 ⇒ cos γ = ±1/2 ⇒ acute angle γ = 60°."
          }
        ]
      },
      {
        "heading": "2. Straight Lines in Space, Foot of Perpendicular & Mirror Image",
        "paragraphs": [
          "A line through (x₁, y₁, z₁) along direction (a, b, c) writes in vector form r = a₁ + λb and Cartesian symmetric form (x − x₁)/a = (y − y₁)/b = (z − z₁)/c = λ. Before reading direction ratios directly, ALWAYS verify coefficients of x, y, z in all three numerators are strictly +1!",
          "To find the Foot of Perpendicular M and Mirror Image P' of point P(α, β, γ) across a 3D line: parametrize M = (x₁ + aλ, y₁ + bλ, z₁ + cλ), set dot product PM · (a, b, c) = 0 to solve λ uniquely, compute M, and recover P' = 2M − P."
        ],
        "formulas": [
          "Vector & Cartesian Line:  r = a1 + lambda*b   <=>   (x − x1)/a = (y − y1)/b = (z − z1)/c",
          "Intersection of Two Lines:  Equate general points M1(lambda) = M2(mu) in x, y; check consistency in z"
        ],
        "callouts": [
          {
            "kind": "trap",
            "title": "Non-Standard Coefficients Like (2 − x)/3 or y = 4",
            "body": "Rewrite (2 − x)/3 = (x − 2)/(−3) and y = 4 as (y − 4)/0 before reading direction ratios! Setting z = k corresponds to direction component 0."
          }
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the foot of perpendicular from (1, 6, 3) to the line x/1 = (y − 1)/2 = (z − 2)/3.",
            "hint": "General point M = (λ, 2λ + 1, 3λ + 2). Vector PM = (λ − 1, 2λ − 5, 3λ − 1). Enforce PM · (1, 2, 3) = 0 ⇒ 14λ − 14 = 0 ⇒ λ = 1 ⇒ M = (1, 3, 5)."
          }
        ]
      },
      {
        "heading": "3. Shortest Distance Between Skew & Parallel Lines",
        "paragraphs": [
          "Two non-coplanar lines in 3D space (skew lines r = a₁ + λb₁ and r = a₂ + μb₂ with b₁ × b₂ ≠ 0) share a unique common perpendicular whose length is the projection of (a₂ − a₁) onto b₁ × b₂: d = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|. Two lines INTERSECT if and only if they are non-parallel AND this shortest distance vanishes!",
          "If b₁ and b₂ are parallel (b₁ = k b₂), NEVER divide by |b₁ × b₂| = 0! Use the parallel-line formula d = |(a₂ − a₁) × b| / |b| instead."
        ],
        "formulas": [
          "Shortest Distance (Skew Lines):  d = |[a2 − a1, b1, b2]| / |b1 x b2|",
          "Shortest Distance (Parallel Lines):  d = |(a2 − a1) x b| / |b|",
          "Coplanarity Condition:  (a2 − a1) . (b1 x b2) = 0"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the shortest distance between r = (i + j) + λ(2i − j + k) and r = (2i + j − k) + μ(3i − 5j + 2k).",
            "hint": "a₂ − a₁ = (1, 0, −1); b₁ × b₂ = (3, −1, −7) with norm √59. Numerator = |3 + 0 + 7| = 10 ⇒ d = 10 / √59."
          }
        ]
      },
      {
        "heading": "4. Planes, Line-Plane Angle, Bisectors & Coplanar Lines",
        "paragraphs": [
          "A plane with normal vector n = (a, b, c) satisfies r · n = d (or ax + by + cz + d = 0). Just like 2D lines, the Foot (k = 1) and Mirror Image (k = 2) of P(x₁, y₁, z₁) across plane ax + by + cz + d = 0 obey (x − x₁)/a = (y − y₁)/b = (z − z₁)/c = −k(ax₁ + by₁ + cz₁ + d)/(a² + b² + c²).",
          "Note carefully: the angle θ between a LINE (direction b) and a PLANE (normal n) uses SIN θ = |b · n| / (|b||n|), complementary to the cosine formula between two lines or two planes!"
        ],
        "formulas": [
          "Plane Intercept Form:  x/a + y/b + z/c = 1   (tetrahedron volume with axes = |abc|/6)",
          "Parallel Planes Distance:  d = |d1 − d2| / sqrt(a^2 + b^2 + c^2)",
          "Angle Between Line b & Plane Normal n:  sin(theta) = |b . n| / (|b| * |n|)",
          "Plane Containing Two Intersecting Lines:  (r − a1) . (b1 x b2) = 0"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the distance between parallel planes 2x − y + 2z + 3 = 0 and 4x − 2y + 4z + 5 = 0.",
            "hint": "Match coefficients first: 4x − 2y + 4z + 6 = 0 vs 4x − 2y + 4z + 5 = 0 ⇒ |6 − 5| / √(16 + 4 + 16) = 1 / 6."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-22-statistics-notes",
    "slug": "jee-math-statistics-notes",
    "chapterSlug": "statistics",
    "number": "22",
    "subject": "Mathematics",
    "unitId": "statistics-probability",
    "title": "Statistics",
    "summary": "Measures of central tendency (Mean, Median, Mode), Mean Deviation vs Variance & Standard Deviation identities, and pooled/combined mean & variance shifts.",
    "topics": [
      "Mean, Median, Mode & Empirical Relationship",
      "Mean Deviation, Variance & Standard Deviation Identities",
      "Scaling, Shifting & Combined Variance Formulas"
    ],
    "tags": [
      "Statistics and Probability",
      "Statistics",
      "Variance",
      "Standard Deviation"
    ],
    "notesTitle": "Statistics Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering central tendency measures, fast computational variance σ² = (Σxᵢ²)/n − x̄², linear transform rules (Var(aX+b) = a² Var(X)), and combined two-group variance formulas.",
    "notesDate": "2026-12-09T15:00:00.000Z",
    "sections": [
      {
        "heading": "1. Mean, Median, Mode & Empirical Relationship",
        "paragraphs": [
          "For n observations, Arithmetic Mean x̄ = (1/n) Σ xᵢ minimizes Σ(xᵢ − a)², whereas Median M (the middle value after sorting) minimizes the sum of absolute deviations Σ|xᵢ − a|! Mode is the most frequent observation (empirical relation for moderately skewed data: Mode ≈ 3 Median − 2 Mean).",
          "For grouped frequency distributions, Median = L + [(N/2 − cf)/f] × h and Mode = L + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h."
        ],
        "formulas": [
          "Grouped Mean:  x_bar = Sum(f_i * x_i) / Sum(f_i)",
          "Empirical Relation:  Mode = 3*Median − 2*Mean",
          "Minimization Principle:  Sum |x_i − a| is minimum at a = Median;  Sum (x_i − a)^2 is minimum at a = Mean"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "Find the minimum value of f(x) = |x − 1| + |x − 3| + |x − 7| + |x − 10|.",
            "hint": "By median property (4 points), min occurs for any x ∈ [3, 7]: value = (10 − 1) + (7 − 3) = 13."
          }
        ]
      },
      {
        "heading": "2. Mean Deviation, Variance & Standard Deviation Identities",
        "paragraphs": [
          "Mean Deviation about a point A is MD(A) = (1/n) Σ |xᵢ − A| (always smallest about the Median!). Variance σ² = (1/n) Σ(xᵢ − x̄)² evaluates fastest in JEE integer problems via the computational shortcut σ² = (Σxᵢ²)/n − (x̄)².",
          "Memorize exact closed forms for first n natural numbers: Mean = (n + 1)/2 and Variance = (n² − 1)/12."
        ],
        "formulas": [
          "Computational Variance:  sigma^2 = (Sum x_i^2)/n − (x_bar)^2",
          "Standard Deviation:  sigma = sqrt(sigma^2),   Coefficient of Variation (CV) = (sigma / x_bar) * 100",
          "First n Natural Numbers (1..n):  x_bar = (n + 1)/2,   sigma^2 = (n^2 − 1)/12",
          "First n Odd Positive Integers:  x_bar = n,   sigma^2 = (n^2 − 1)/3"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Find the variance of the first 10 positive multiples of 3 (i.e. 3, 6, …, 30).",
            "hint": "First 10 naturals have variance (10² − 1)/12 = 99/12 = 33/4. Multiplying every term by 3 multiplies variance by 3² = 9 ⇒ 297/4 = 74.25."
          }
        ]
      },
      {
        "heading": "3. Scaling, Shifting & Combined Variance Formulas",
        "paragraphs": [
          "Adding or subtracting a constant b to every observation shifts the Mean by b while leaving Variance and Standard Deviation UNCHANGED (σ² depends only on spread, not origin!). Multiplying every observation by a scales Mean by a, SD by |a|, and Variance by a².",
          "When merging two samples of sizes n₁, n₂ with means x̄₁, x̄₂ and variances σ₁², σ₂², combined variance includes both internal variances AND the between-group mean offsets dᵢ = x̄ᵢ − x̄_combined."
        ],
        "formulas": [
          "Linear Transform Y = a*X + b:  y_bar = a*x_bar + b,   sigma_Y = |a|*sigma_X,   Var(Y) = a^2 * Var(X)",
          "Combined Mean:  x_bar_c = (n1*x_bar1 + n2*x_bar2) / (n1 + n2)",
          "Combined Variance:  sigma_c^2 = [ n1*(sigma1^2 + d1^2) + n2*(sigma2^2 + d2^2) ] / (n1 + n2),   where d_i = x_bar_i − x_bar_c"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Mean and variance of 5 observations are 4 and 5.2. If three of them are 1, 2, 6, find the remaining two observations.",
            "hint": "Σx = 20 ⇒ a + b = 11. Σx² = 5(5.2 + 16) = 106 ⇒ a² + b² = 106 − (1 + 4 + 36) = 65 ⇒ ab = (121 − 65)/2 = 28 ⇒ {4, 7}."
          }
        ]
      }
    ]
  },
  {
    "id": "jee-math-23-probability-notes",
    "slug": "jee-math-probability-notes",
    "chapterSlug": "probability",
    "number": "23",
    "subject": "Mathematics",
    "unitId": "statistics-probability",
    "title": "Probability",
    "summary": "Classical probability & set-event laws, conditional probability, multiplication rule & independent events, Total Probability & Bayes Theorem, and random variables, mean/variance & Binomial Distribution.",
    "topics": [
      "Sample Space, Set-Event Algebra & Geometric Probability",
      "Conditional Probability, Multiplication Rule & Independence",
      "Total Probability & Bayes Theorem",
      "Random Variables, Expectation/Variance & Binomial Distribution"
    ],
    "tags": [
      "Statistics and Probability",
      "Probability",
      "Bayes Theorem",
      "Binomial Distribution"
    ],
    "notesTitle": "Probability Complete Notes",
    "notesDescription": "Complete JEE Mathematics notes covering conditional probability, pairwise vs mutual independence, Total Probability & Bayes posterior inversion, probability distribution tables, and Binomial distribution np / npq.",
    "notesDate": "2026-12-09T18:00:00.000Z",
    "sections": [
      {
        "heading": "1. Sample Space, Set-Event Algebra & Geometric Probability",
        "paragraphs": [
          "For equally likely finite outcomes, P(A) = n(A)/n(S). Always track whether “at least one” complements cleanly via 1 − P(none), and apply inclusion-exclusion P(A ∪ B) = P(A) + P(B) − P(A ∩ B) without double-counting.",
          "For continuous variables chosen uniformly over an interval or 2D region, use Geometric Probability: ratio of favorable measure (length/area/volume) to total sample-space measure."
        ],
        "formulas": [
          "Exactly One of A or B:  P(A) + P(B) − 2*P(A ∩ B)",
          "At Least One of Independent Events:  1 − P(A1')*P(A2')*...*P(An')",
          "Odds in Favor / Against:  m : n  =>  P(E) = m / (m + n)"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "A problem is given to 3 students whose chances of solving independently are 1/2, 1/3, and 1/4. What is the probability the problem is solved?",
            "hint": "1 − P(none solves) = 1 − (1/2)(2/3)(3/4) = 1 − 1/4 = 3/4."
          }
        ]
      },
      {
        "heading": "2. Conditional Probability, Multiplication Rule & Independence",
        "paragraphs": [
          "Conditional probability P(A | B) = P(A ∩ B) / P(B) (for P(B) > 0) restricts the sample space strictly to event B. Events A and B are Independent iff P(A ∩ B) = P(A)·P(B)—never confuse Independent (multiplicative) with Mutually Exclusive (disjoint, P(A ∩ B) = 0)! Two positive-probability mutually exclusive events can NEVER be independent.",
          "For three events A, B, C to be Mutually Independent, pairwise independence P(A∩B)=P(A)P(B), P(B∩C)=P(B)P(C), P(C∩A)=P(C)P(A) is NOT enough—you must ALSO verify P(A∩B∩C) = P(A)P(B)P(C)!"
        ],
        "formulas": [
          "Conditional Probability:  P(A | B) = P(A ∩ B) / P(B)",
          "Complement Under Condition:  P(A' | B) = 1 − P(A | B)",
          "Independent Implies Complements Independent:  P(A' ∩ B') = P(A') * P(B')"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Two fair dice are rolled and the sum is observed to be at least 10. Find the probability that a 5 appeared on at least one die.",
            "hint": "B (sum ≥ 10) = {(4,6),(5,5),(6,4),(5,6),(6,5),(6,6)} (6 outcomes). Outcomes with ≥1 five: (5,5),(5,6),(6,5) (3 outcomes) ⇒ 3/6 = 1/2."
          }
        ]
      },
      {
        "heading": "3. Total Probability & Bayes Theorem",
        "paragraphs": [
          "When an outcome E depends on which mutually exclusive, exhaustive cause B₁, …, B_n occurred first, the Law of Total Probability computes forward likelihood: P(E) = Σ P(Bᵢ) P(E | Bᵢ). Draw a clear probability tree before plugging numbers!",
          "Bayes Theorem reverses the conditioning: given E actually happened, the posterior probability that cause B_k triggered it is simply (branch k contribution) / (sum of all branch contributions to E)."
        ],
        "formulas": [
          "Total Probability:  P(E) = Sum_{i=1 to n} P(B_i) * P(E | B_i)",
          "Bayes Formula:  P(B_k | E) = [ P(B_k)*P(E | B_k) ] / [ Sum_{i=1 to n} P(B_i)*P(E | B_i) ]"
        ],
        "questions": [
          {
            "level": "JEE Main",
            "q": "Bag I contains 3 red, 4 black balls; Bag II contains 4 red, 5 black balls. One ball is drawn from a randomly chosen bag and found to be red. Find the probability it came from Bag II.",
            "hint": "P(R|I) = 3/7, P(R|II) = 4/9. With P(I) = P(II) = 1/2: P(II|R) = (4/9) / (3/7 + 4/9) = 28 / (27 + 28) = 28 / 55."
          }
        ]
      },
      {
        "heading": "4. Random Variables, Expectation/Variance & Binomial Distribution",
        "paragraphs": [
          "For a discrete random variable X taking values xᵢ with probabilities pᵢ (Σ pᵢ = 1), Expected Value is E(X) = μ = Σ xᵢpᵢ and Variance is Var(X) = E(X²) − [E(X)]² = Σ xᵢ² pᵢ − μ².",
          "In n independent Bernoulli trials each with fixed success probability p (and failure q = 1 − p), the number of successes X ~ Bin(n, p) has probability P(X = r) = C(n, r) p^r q^(n−r), Mean np, and Variance npq (note Var < Mean always!)."
        ],
        "formulas": [
          "Expectation & Variance:  E(X) = Sum x_i*p_i,   Var(X) = E(X^2) − [E(X)]^2",
          "Linear Expectation/Var:  E(aX + b) = a*E(X) + b,   Var(aX + b) = a^2 * Var(X)",
          "Binomial Distribution:  P(X = r) = ^n C_r * p^r * q^(n−r),   Mean = n*p,   Variance = n*p*q"
        ],
        "questions": [
          {
            "level": "Foundation",
            "q": "For a Binomial distribution X ~ Bin(n, p), Mean = 4 and Variance = 3. Find n and p.",
            "hint": "npq / np = q = 3/4 ⇒ p = 1/4. Since np = 4, n = 16."
          }
        ]
      }
    ]
  }
];
