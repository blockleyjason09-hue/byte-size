# Content of formulas.html: key formulas and facts, by level. Used by tools/pages.py.
# Each sheet: (id, title, note, [ (box title, [ (label, LaTeX or HTML) ]) ])

GCSE = ("gcse", "GCSE and International GCSE", "Higher tier. Your exam may give you some of these on a formula sheet: check which, and learn the rest.", [
 (r"Number", [
  (r"Index laws", r"\(a^m \times a^n = a^{m+n}\), \(a^m \div a^n = a^{m-n}\), \((a^m)^n = a^{mn}\)"),
  (r"Negative and fractional powers", r"\(a^{-n} = \dfrac{1}{a^n}\), \(a^{\frac{1}{n}} = \sqrt[n]{a}\), \(a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m\), \(a^0 = 1\)"),
  (r"Standard form", r"\(A \times 10^n\) where \(1 \le A < 10\) and \(n\) is an integer"),
  (r"Surds", r"\(\sqrt{ab} = \sqrt{a}\sqrt{b}\), \(\dfrac{1}{\sqrt{a}} = \dfrac{\sqrt{a}}{a}\)"),
  (r"Percentage change", r"\(\dfrac{\text{change}}{\text{original}} \times 100\)"),
  (r"Compound growth or decay", r"\(\text{amount} = P\left(1 + \dfrac{r}{100}\right)^n\)"),
 ]),
 (r"Algebra", [
  (r"Difference of two squares", r"\(a^2 - b^2 = (a + b)(a - b)\)"),
  (r"Quadratic formula", r"\(ax^2 + bx + c = 0 \Rightarrow x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}\)"),
  (r"Completing the square", r"\(x^2 + bx + c = \left(x + \tfrac{b}{2}\right)^2 - \left(\tfrac{b}{2}\right)^2 + c\)"),
  (r"Arithmetic sequence", r"\(n\)th term \(= a + (n - 1)d\)"),
  (r"Straight line", r"\(y = mx + c\), gradient \(m = \dfrac{y_2 - y_1}{x_2 - x_1}\)"),
  (r"Perpendicular lines", r"gradients multiply to \(-1\): \(m_1 m_2 = -1\)"),
  (r"Circle, centre the origin", r"\(x^2 + y^2 = r^2\)"),
 ]),
 (r"Shape and space", [
  (r"Pythagoras", r"\(a^2 + b^2 = c^2\)"),
  (r"Right-angled triangles", r"\(\sin\theta = \dfrac{\text{opp}}{\text{hyp}}\), \(\cos\theta = \dfrac{\text{adj}}{\text{hyp}}\), \(\tan\theta = \dfrac{\text{opp}}{\text{adj}}\)"),
  (r"Sine rule", r"\(\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}\)"),
  (r"Cosine rule", r"\(a^2 = b^2 + c^2 - 2bc\cos A\)"),
  (r"Area of a triangle", r"\(\tfrac{1}{2}ab\sin C\)"),
  (r"Trapezium", r"area \(= \tfrac{1}{2}(a + b)h\)"),
  (r"Circle", r"circumference \(= 2\pi r\), area \(= \pi r^2\)"),
  (r"Arc and sector", r"arc \(= \dfrac{\theta}{360} \times 2\pi r\), sector \(= \dfrac{\theta}{360} \times \pi r^2\)"),
 ]),
 (r"Volume and surface area", [
  (r"Prism", r"volume \(=\) area of cross-section \(\times\) length"),
  (r"Cylinder", r"\(V = \pi r^2 h\), curved surface \(= 2\pi r h\)"),
  (r"Pyramid", r"\(V = \tfrac{1}{3} \times\) base area \(\times\) height"),
  (r"Cone", r"\(V = \tfrac{1}{3}\pi r^2 h\), curved surface \(= \pi r l\)"),
  (r"Sphere", r"\(V = \tfrac{4}{3}\pi r^3\), surface area \(= 4\pi r^2\)"),
  (r"Similar shapes, scale factor \(k\)", r"lengths \(\times k\), areas \(\times k^2\), volumes \(\times k^3\)"),
 ]),
 (r"Angles", [
  (r"Interior angles of a polygon", r"sum \(= (n - 2) \times 180^\circ\)"),
  (r"Exterior angles", r"sum \(= 360^\circ\); each is \(\dfrac{360^\circ}{n}\) for a regular polygon"),
 ]),
 (r"Compound measures", [
  (r"Speed", r"\(\text{speed} = \dfrac{\text{distance}}{\text{time}}\)"),
  (r"Density", r"\(\text{density} = \dfrac{\text{mass}}{\text{volume}}\)"),
  (r"Pressure", r"\(\text{pressure} = \dfrac{\text{force}}{\text{area}}\)"),
 ]),
 (r"Probability", [
  (r"Not happening", r"\(P(\text{not }A) = 1 - P(A)\)"),
  (r"Mutually exclusive", r"\(P(A \text{ or } B) = P(A) + P(B)\)"),
  (r"Any two events", r"\(P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)\)"),
  (r"Independent", r"\(P(A \text{ and } B) = P(A) \times P(B)\)"),
  (r"Conditional", r"\(P(B \mid A) = \dfrac{P(A \text{ and } B)}{P(A)}\)"),
 ]),
 (r"TRIG", []),
])

ALEVEL = ("alevel", "A level Maths", "Pure, Statistics and Mechanics. The formula booklet gives some of these: know which, and learn the rest so you can use them quickly.", [
 (r"Algebra and functions", [
  (r"Discriminant", r"\(b^2 - 4ac > 0\): two real roots; \(= 0\): one repeated root; \(< 0\): no real roots"),
  (r"Circle", r"\((x - a)^2 + (y - b)^2 = r^2\), centre \((a, b)\), radius \(r\)"),
  (r"Laws of logarithms", r"\(\log_a xy = \log_a x + \log_a y\), \(\log_a \dfrac{x}{y} = \log_a x - \log_a y\), \(\log_a x^k = k\log_a x\)"),
  (r"Logs and exponentials", r"\(a^x = b \Leftrightarrow x = \log_a b\); \(\ln x = \log_e x\), \(e^{\ln x} = x\)"),
  (r"Modulus graphs", r"\(y = |f(x)|\): reflect the parts below the \(x\)-axis; \(y = f(|x|)\): reflect the right-hand part in the \(y\)-axis"),
 ]),
 (r"Sequences and series", [
  (r"Arithmetic", r"\(u_n = a + (n - 1)d\), \(S_n = \tfrac{n}{2}\left(2a + (n - 1)d\right)\) \(= \tfrac{n}{2}(a + l)\), where \(l\) is the last term"),
  (r"Geometric", r"\(u_n = ar^{n-1}\), \(S_n = \dfrac{a(1 - r^n)}{1 - r}\), \(S_\infty = \dfrac{a}{1 - r}\) for \(|r| < 1\)"),
  (r"Binomial, \(n\) a positive integer", r"\((a + b)^n = \sum_{r=0}^{n} \binom{n}{r} a^{n-r} b^r\), \(\binom{n}{r} = \dfrac{n!}{r!(n - r)!}\)"),
  (r"Binomial, any \(n\)", r"\((1 + x)^n = 1 + nx + \dfrac{n(n - 1)}{2!}x^2 + \dfrac{n(n - 1)(n - 2)}{3!}x^3 + \dots\) for \(|x| < 1\)"),
 ]),
 (r"Trigonometry", [
  (r"Radians", r"\(\pi\) radians \(= 180^\circ\); arc \(= r\theta\), sector \(= \tfrac{1}{2}r^2\theta\)"),
  (r"Small angles (radians)", r"\(\sin\theta \approx \theta\), \(\tan\theta \approx \theta\), \(\cos\theta \approx 1 - \tfrac{1}{2}\theta^2\)"),
  (r"Identities", r"\(\sin^2\theta + \cos^2\theta = 1\), \(\tan\theta = \dfrac{\sin\theta}{\cos\theta}\)"),
  (r"Reciprocal identities", r"\(1 + \tan^2\theta = \sec^2\theta\), \(1 + \cot^2\theta = \operatorname{cosec}^2\theta\)"),
  (r"Addition formulae", r"\(\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B\), \(\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B\)"),
  (r"", r"\(\tan(A \pm B) = \dfrac{\tan A \pm \tan B}{1 \mp \tan A\tan B}\)"),
  (r"Double angles", r"\(\sin 2A = 2\sin A\cos A\), \(\cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A\), \(\tan 2A = \dfrac{2\tan A}{1 - \tan^2 A}\)"),
  (r"Harmonic form", r"\(a\sin\theta + b\cos\theta = R\sin(\theta + \alpha)\), \(R = \sqrt{a^2 + b^2}\), \(\tan\alpha = \dfrac{b}{a}\)"),
 ]),
 (r"Differentiation", [
  (r"Standard results", r"\(\dfrac{d}{dx}x^n = nx^{n-1}\), \(\dfrac{d}{dx}e^{kx} = ke^{kx}\), \(\dfrac{d}{dx}\ln x = \dfrac{1}{x}\)"),
  (r"Trig (radians)", r"\(\dfrac{d}{dx}\sin kx = k\cos kx\), \(\dfrac{d}{dx}\cos kx = -k\sin kx\), \(\dfrac{d}{dx}\tan kx = k\sec^2 kx\)"),
  (r"Exponentials", r"\(\dfrac{d}{dx}a^{x} = a^{x}\ln a\)"),
  (r"Chain rule", r"\(\dfrac{dy}{dx} = \dfrac{dy}{du} \times \dfrac{du}{dx}\)"),
  (r"Product rule", r"\(\dfrac{d}{dx}(uv) = u\dfrac{dv}{dx} + v\dfrac{du}{dx}\)"),
  (r"Quotient rule", r"\(\dfrac{d}{dx}\left(\dfrac{u}{v}\right) = \dfrac{v\frac{du}{dx} - u\frac{dv}{dx}}{v^2}\)"),
  (r"Parametric", r"\(\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}\)"),
  (r"Stationary points", r"\(\dfrac{dy}{dx} = 0\); \(\dfrac{d^2y}{dx^2} > 0\): minimum, \(< 0\): maximum"),
 ]),
 (r"Integration", [
  (r"Standard results", r"\(\int x^n\,dx = \dfrac{x^{n+1}}{n + 1} + c\) \((n \ne -1)\), \(\int \dfrac{1}{x}\,dx = \ln|x| + c\), \(\int e^{kx}\,dx = \dfrac{1}{k}e^{kx} + c\)"),
  (r"Trig", r"\(\int \cos kx\,dx = \dfrac{1}{k}\sin kx + c\), \(\int \sin kx\,dx = -\dfrac{1}{k}\cos kx + c\), \(\int \sec^2 kx\,dx = \dfrac{1}{k}\tan kx + c\)"),
  (r"Reverse chain rule", r"\(\int \dfrac{f'(x)}{f(x)}\,dx = \ln|f(x)| + c\)"),
  (r"By parts", r"\(\int u\dfrac{dv}{dx}\,dx = uv - \int v\dfrac{du}{dx}\,dx\)"),
  (r"Trapezium rule", r"\(\int_a^b y\,dx \approx \tfrac{1}{2}h\left[y_0 + y_n + 2(y_1 + \dots + y_{n-1})\right]\), where \(h = \dfrac{b - a}{n}\)"),
 ]),
 (r"Numerical methods and vectors", [
  (r"Newton–Raphson", r"\(x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}\)"),
  (r"Magnitude", r"\(|a\mathbf{i} + b\mathbf{j} + c\mathbf{k}| = \sqrt{a^2 + b^2 + c^2}\)"),
  (r"Unit vector", r"\(\hat{\mathbf{a}} = \dfrac{\mathbf{a}}{|\mathbf{a}|}\)"),
 ]),
 (r"Statistics", [
  (r"Mean and variance", r"\(\bar{x} = \dfrac{\sum x}{n}\), \(\sigma^2 = \dfrac{\sum x^2}{n} - \bar{x}^2\)"),
  (r"Coding", r"if \(y = \dfrac{x - a}{b}\) then \(\bar{x} = a + b\bar{y}\) and \(\sigma_x = b\,\sigma_y\)"),
  (r"Probability", r"\(P(A \cup B) = P(A) + P(B) - P(A \cap B)\), \(P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}\)"),
  (r"Independent events", r"\(P(A \cap B) = P(A)P(B)\)"),
  (r"Binomial \(B(n, p)\)", r"\(P(X = r) = \binom{n}{r}p^r(1 - p)^{n-r}\), mean \(np\), variance \(np(1 - p)\)"),
  (r"Normal \(N(\mu, \sigma^2)\)", r"\(Z = \dfrac{X - \mu}{\sigma}\); about 68%, 95% and 99.7% lie within 1, 2 and 3 standard deviations of the mean"),
  (r"Normal approximation to \(B(n, p)\)", r"\(N(np, np(1 - p))\), with a continuity correction"),
  (r"Outliers (one rule)", r"more than \(1.5 \times\) IQR beyond the quartiles"),
 ]),
 (r"Mechanics", [
  (r"Constant acceleration", r"\(v = u + at\), \(s = ut + \tfrac{1}{2}at^2\), \(s = vt - \tfrac{1}{2}at^2\), \(v^2 = u^2 + 2as\), \(s = \tfrac{1}{2}(u + v)t\)"),
  (r"Variable acceleration", r"\(v = \dfrac{ds}{dt}\), \(a = \dfrac{dv}{dt} = \dfrac{d^2s}{dt^2}\), \(s = \int v\,dt\), \(v = \int a\,dt\)"),
  (r"Newton’s second law", r"\(F = ma\); weight \(W = mg\), \(g = 9.8\text{ m s}^{-2}\)"),
  (r"Friction", r"\(F \le \mu R\), with \(F = \mu R\) when sliding or about to slide"),
  (r"Moments", r"moment \(= \) force \(\times\) perpendicular distance from the pivot"),
  (r"Projectiles", r"horizontal \(u\cos\theta\) (constant), vertical \(u\sin\theta\) (acceleration \(g\) downwards)"),
 ]),
])

FURTHER = ("further", "Further Maths: Core Pure", "A level Further Mathematics, Core Pure 1 and 2. Check the formula booklet for what is given.", [
 (r"Complex numbers", [
  (r"Modulus and argument", r"\(z = x + iy = r(\cos\theta + i\sin\theta) = re^{i\theta}\), \(r = |z| = \sqrt{x^2 + y^2}\)"),
  (r"Multiplying and dividing", r"\(|z_1z_2| = |z_1||z_2|\), \(\arg(z_1z_2) = \arg z_1 + \arg z_2\); \(\left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}\), \(\arg\dfrac{z_1}{z_2} = \arg z_1 - \arg z_2\)"),
  (r"Conjugate", r"\(z z^* = |z|^2\)"),
  (r"De Moivre", r"\(\left(r(\cos\theta + i\sin\theta)\right)^n = r^n(\cos n\theta + i\sin n\theta)\)"),
  (r"\(n\)th roots", r"\(z^n = re^{i\theta} \Rightarrow z = r^{\frac{1}{n}}e^{i\frac{\theta + 2k\pi}{n}}\), \(k = 0, 1, \dots, n - 1\)"),
  (r"Useful results", r"\(z + \dfrac{1}{z} = 2\cos\theta\), \(z^n + \dfrac{1}{z^n} = 2\cos n\theta\) when \(z = e^{i\theta}\)"),
 ]),
 (r"Roots of polynomials", [
  (r"Quadratic \(ax^2 + bx + c\)", r"\(\alpha + \beta = -\dfrac{b}{a}\), \(\alpha\beta = \dfrac{c}{a}\)"),
  (r"Cubic \(ax^3 + bx^2 + cx + d\)", r"\(\sum\alpha = -\dfrac{b}{a}\), \(\sum\alpha\beta = \dfrac{c}{a}\), \(\alpha\beta\gamma = -\dfrac{d}{a}\)"),
  (r"Quartic \(ax^4 + bx^3 + cx^2 + dx + e\)", r"\(\sum\alpha = -\dfrac{b}{a}\), \(\sum\alpha\beta = \dfrac{c}{a}\), \(\sum\alpha\beta\gamma = -\dfrac{d}{a}\), \(\alpha\beta\gamma\delta = \dfrac{e}{a}\)"),
  (r"Sum of squares", r"\(\sum\alpha^2 = \left(\sum\alpha\right)^2 - 2\sum\alpha\beta\)"),
 ]),
 (r"Matrices", [
  (r"\(2 \times 2\) determinant and inverse", r"\(\mathbf{A} = \begin{pmatrix} a & b \\ c & d \end{pmatrix}\): \(\det\mathbf{A} = ad - bc\), \(\mathbf{A}^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}\)"),
  (r"Products", r"\((\mathbf{AB})^{-1} = \mathbf{B}^{-1}\mathbf{A}^{-1}\), \(\det(\mathbf{AB}) = \det\mathbf{A}\det\mathbf{B}\)"),
  (r"Area and volume", r"area or volume scale factor \(= |\det\mathbf{A}|\); a negative determinant reverses orientation"),
  (r"Rotation by \(\theta\) anticlockwise", r"\(\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}\)"),
 ]),
 (r"Series", [
  (r"Sums of powers", r"\(\sum_{r=1}^{n} r = \tfrac{1}{2}n(n + 1)\), \(\sum_{r=1}^{n} r^2 = \tfrac{1}{6}n(n + 1)(2n + 1)\), \(\sum_{r=1}^{n} r^3 = \tfrac{1}{4}n^2(n + 1)^2\)"),
  (r"Maclaurin", r"\(f(x) = f(0) + xf'(0) + \dfrac{x^2}{2!}f''(0) + \dots + \dfrac{x^r}{r!}f^{(r)}(0) + \dots\)"),
  (r"Standard series", r"\(e^x = \sum \dfrac{x^r}{r!}\), \(\sin x = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \dots\), \(\cos x = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \dots\)"),
  (r"", r"\(\ln(1 + x) = x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \dots\) for \(-1 < x \le 1\)"),
 ]),
 (r"Vectors", [
  (r"Scalar product", r"\(\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta = a_1b_1 + a_2b_2 + a_3b_3\)"),
  (r"Line", r"\(\mathbf{r} = \mathbf{a} + \lambda\mathbf{b}\); Cartesian \(\dfrac{x - a_1}{b_1} = \dfrac{y - a_2}{b_2} = \dfrac{z - a_3}{b_3}\)"),
  (r"Plane", r"\(\mathbf{r}\cdot\mathbf{n} = \mathbf{a}\cdot\mathbf{n}\), or \(n_1x + n_2y + n_3z = d\)"),
  (r"Point to plane distance", r"\(\dfrac{|n_1x_1 + n_2y_1 + n_3z_1 - d|}{\sqrt{n_1^2 + n_2^2 + n_3^2}}\)"),
  (r"Angle between a line and a plane", r"\(\sin\theta = \dfrac{|\mathbf{b}\cdot\mathbf{n}|}{|\mathbf{b}||\mathbf{n}|}\)"),
 ]),
 (r"Calculus", [
  (r"Volume of revolution", r"about the \(x\)-axis \(V = \pi\int_a^b y^2\,dx\); about the \(y\)-axis \(V = \pi\int_c^d x^2\,dy\)"),
  (r"Mean value", r"\(\dfrac{1}{b - a}\int_a^b f(x)\,dx\)"),
  (r"Polar area", r"\(A = \tfrac{1}{2}\int_\alpha^\beta r^2\,d\theta\)"),
  (r"Inverse trig", r"\(\dfrac{d}{dx}\arcsin x = \dfrac{1}{\sqrt{1 - x^2}}\), \(\dfrac{d}{dx}\arctan x = \dfrac{1}{1 + x^2}\)"),
  (r"Standard integrals", r"\(\int \dfrac{1}{a^2 + x^2}\,dx = \dfrac{1}{a}\arctan\dfrac{x}{a} + c\), \(\int \dfrac{1}{\sqrt{a^2 - x^2}}\,dx = \arcsin\dfrac{x}{a} + c\)"),
 ]),
 (r"Hyperbolic functions", [
  (r"Definitions", r"\(\sinh x = \dfrac{e^x - e^{-x}}{2}\), \(\cosh x = \dfrac{e^x + e^{-x}}{2}\), \(\tanh x = \dfrac{\sinh x}{\cosh x}\)"),
  (r"Identity", r"\(\cosh^2 x - \sinh^2 x = 1\)"),
  (r"Derivatives", r"\(\dfrac{d}{dx}\sinh x = \cosh x\), \(\dfrac{d}{dx}\cosh x = \sinh x\)"),
  (r"Inverses", r"\(\operatorname{arsinh} x = \ln\left(x + \sqrt{x^2 + 1}\right)\), \(\operatorname{arcosh} x = \ln\left(x + \sqrt{x^2 - 1}\right)\) for \(x \ge 1\)"),
 ]),
 (r"Differential equations", [
  (r"Integrating factor", r"\(\dfrac{dy}{dx} + P(x)y = Q(x)\): multiply by \(e^{\int P\,dx}\)"),
  (r"Second order, auxiliary equation", r"\(ay'' + by' + cy = 0\): \(am^2 + bm + c = 0\)"),
  (r"", r"real roots \(m_1 \ne m_2\): \(y = Ae^{m_1x} + Be^{m_2x}\); repeated \(m\): \(y = (A + Bx)e^{mx}\); \(m = p \pm qi\): \(y = e^{px}(A\cos qx + B\sin qx)\)"),
  (r"Simple harmonic motion", r"\(\ddot{x} = -\omega^2 x\): \(x = A\cos\omega t + B\sin\omega t\)"),
 ]),
])

TRIG_TABLE = r'''<table class="fx-trig"><tr><th>\(\theta\)</th><th>\(0^\circ\)</th><th>\(30^\circ\)</th><th>\(45^\circ\)</th><th>\(60^\circ\)</th><th>\(90^\circ\)</th></tr>
<tr><th>\(\sin\theta\)</th><td>\(0\)</td><td>\(\tfrac{1}{2}\)</td><td>\(\tfrac{\sqrt{2}}{2}\)</td><td>\(\tfrac{\sqrt{3}}{2}\)</td><td>\(1\)</td></tr>
<tr><th>\(\cos\theta\)</th><td>\(1\)</td><td>\(\tfrac{\sqrt{3}}{2}\)</td><td>\(\tfrac{\sqrt{2}}{2}\)</td><td>\(\tfrac{1}{2}\)</td><td>\(0\)</td></tr>
<tr><th>\(\tan\theta\)</th><td>\(0\)</td><td>\(\tfrac{\sqrt{3}}{3}\)</td><td>\(1\)</td><td>\(\sqrt{3}\)</td><td>undefined</td></tr></table>'''

SHEETS = [GCSE, ALEVEL, FURTHER]
