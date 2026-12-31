# 4. Calculus

## 4.1 Limits and Continuity

### Limits

**Definitions**
- Let $f : I \to \mathbb{R}$ be a function defined on some open interval $I$ of $\mathbb{R}$ except possibly at the point $a \in I$. We say that:

1. $f(x)$ tends to $l$ as $x$ tends to $a$ from the *left* and write $$\lim_{ x \to a^- } f(x) = l$$
	- if, for *every* sequence $(x_n)$ in $I$ with $x_n \to a$ and $x_n < a$, for all $n$ we have $f(x_n) \to l$.

2. $f(x)$ tends to $l$ as $x$ tends to $a$ from the *right* and write $$\lim_{ x \to a+ } f(x) = l$$
	- if, for every sequence $(x_n)$ in $I$ with $x_n \to a$ and $x_n > a$, for all $n$ we have $f(x_n) \to l$

3. $f(x)$ tends to $l$ as $x$ tends to $a$ and write $$\lim_{ x \to a }  f(x) = l$$
	- if, for *every* sequence $(x_n)$ in $I$ with $x_n \to a$ and $x_n \ne a$, for all $n$ the sequence $(f(x_n))$ converges to $l$

**Theorem**
- The two-sided limit $\lim_{x \to a}f(x)$ exists and equals $l$ **if and only if** the left-sided limit $\lim_{x \to a^-} f(x)$ and  the right-sided limit $\lim_{x \to a+} f(x)$ both exist and equal $l$.

**Example - Floor and Ceiling Functions**

![Screenshot](../../../Images/Pasted_image_20250513214415.png)

- We have the following conclusions for any integer $k$:

$$\lim_{ x \to k^- }  \lfloor x \rfloor  = k-1$$
$$\lim_{ x \to k^+ } \lfloor x \rfloor  = k$$
$$\lim_{ x \to k^- }  \lceil x \rceil = k$$
$$\lim_{ x \to k^+ } \lceil x \rceil  = k+1$$

**Example - Prove that $\lim_{x \to 0}1/x$ does not exist
- We need to find *any* sequence $(x_n)$ with $x_n \to 0$ for which $(f(x_n))$ does not converge.
- Take $x_n = 1/n$, then $x_n \to 0$, but $f(x_n) = n$ and $(n)$ is an unbounded sequence, so does not converge
- Hence $\lim_{x \to 0}1/x$ does not exist

### Rules for Limits

**Combination Rules**
- If $\lim_{x \to a} f(x) = l$ and $\lim_{x \to a} g(x) = m$, then:

1. **sum rule** $$\lim_{ x \to a }(f(x) + g(x)) = l + m$$
2. **multiple rule** $$\lim_{ x \to a } \lambda f(x) = \lambda l$$
	-  for any $\lambda \in \mathbb{R}$
3. **product rule** $$\lim_{ x \to a } f(x)g(x) = lm$$
4. **quotient rule** $$\lim_{ x \to a } f(x)/g(x) = l/m$$
	- provided $m \ne 0$

**Squeeze Rule for Limits**
- If $f(x) \le g(x) \le h(x)$ for $x \ne a$, and $\lim_{x \to a} f(x) = l$ and $\lim_{x \to a}h(x) = l$, then $\lim_{x \to a}g(x) = l$

### Continuity

**Overview**
- Intuitively, a continuous function is one whose graph does not contain any jumps
- If a function $f$ has a jump at a point $a$, then we expect that the left limit or right limit to be different from $f(a)$

**Definition of Continuity**
- Let $f : D \to \mathbb{R}$ be a function defined on some subset $D$ of $\mathbb{R}$.
- We say $f$ is *continuous* at a point $a \in D$ if $\lim_{x \to a} f(x)$ **exists** and **equals** $f(a)$.
- We say that $f : D \to \mathbb{R}$ is continuous if it is continuous at $a$ for every $a \in D$.
- ***Note*** that $f(a)$ must be defined for $f$ to be continuous at $a$.

**Examples**
1. The constant function $f : A \to \mathbb{R}, f(x) = c$ is continuous
	- Here if $a \in A$ and $x_n \to a$, then $f(x_n) = c$ for every $n$ so $(f(x_n))$ is the sequence $(c, c, ...)$ which converges to $c$.
	- But $f(a) = c$ so $f(x_n) \to c$
2. The identity function $f : A \to \mathbb{R}, f(x) = x$ is continuous.
	- To see this, let $a \in A$ and suppose $x_n \to a$. Then $f(x_n) = x_n$ and $f(a) = a$ so $f(x_n) \to f(a)$
3. The floor and ceiling functions are not continuous at $a$ if $a$ is an integer. Each is continuous at any point $a$ which is not an integer

### Rules for Continuous Functions

**Rules**
- If $f$ and $g$ are *continuous* at $a$, then so are:
	1. the sum $f + g$
	2. the multiple $\lambda f$, where $\lambda in \mathbb{R}$
	3. the product $fg$
	4. the quotient $f/g$, provided $g(a) \ne 0$
- If $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then the composite function $g \circ f$ is continuous at $a$

**Proof for Sum Rule**
- Suppose $f$ and $g$ are continuous at $a$. Let $(x_n)$ be any sequence with $x_n \to a$, then we know that $$f(x_{n}) \to f(a) \hspace{1em} \text{and} \hspace{1em} g(x_{n}) \to g(a)$$
- But now the sum rule for sequences gives $f(x_n) + g(x_n) \to f(a) + g(a)$.
- Which tells us that $f + g$ is continuous at $a$

**Proof for Composite Rule**
- The *composite function* $(g \circ f)(x) = g(f(x))$ for each $x$.
- Suppose $f$ is continuous at $a$ and $g$ is continuous at $f(a)$
- Let $x_n \to a$, then since $f$ is continuous at $a$, we have $f(x_n) \to f(a)$. But $g$ is continuous at $f(a)$, so $g(f(x_n)) \to g(f(a))$, i.e. $(g \circ f)(x_n) \to (g \circ f)(a)$
- Hence $g \circ f$ is continuous at $a$

**Examples**
1. $f(x) = x$ and $f(x) = 1$. It follow from the combination rules that any polynomial function is continuous.
2. Any ratio of two polynomials is continuous (the domain of this function excludes the zeros of $q$)
3. The modulus function is continuous

### Basic Continuous Functions

**Basic Continuous Functions**
- Polynomials and rational functions
- The modulus function
- The square root function
- The $n$th root function where $n \ge 1$ is an integer
- Trigonometric functions
- The exponential function
- Functions defined by power series

***IMPORTANT NOTE***
- The value of $\lim_{x \to a} f(x)$ does not depend on the value $f(a)$ of the function at $a$. 
- In fact the limit can exist even when the function $f$ is not defined at $a$

**Proof that $\lim_{x \to 0}\frac{\sin x}{x} = 1$
- Note that the function $\frac{\sin x}{x}$ does not exist at $x = 0$
- Consider the area of a sector of a circle of radius $1$ subtending an angle of $x$ radians at the centre

- We have *Area of triangle OPQ* < *area of sector* < *area of triangle OAB*

![Screenshot](../../../Images/Pasted_image_20250513220912.png)

- Or equivalently: $$\frac{1}{2}\cos x \sin x < \frac{1}{2} (x)(1)^2 < \frac{1}{2 }(1)\left( \frac{\sin{x}}{\cos{x}} \right)$$
- By some algebraic manipulation, we get: $$\cos x < \frac{\sin{x}}{x} < \frac{1}{\cos x}$$
- Since $\cos$ is a continuous function, we have $\lim_{x \to 0}\cos x = 1$, and by the quotient rule, $\lim_{x \to 0}(1/\cos x) = 1$
- It follows from the squeeze rule that $$\lim_{ x \to 0 } \frac{\sin x}{x} = 1$$
### Properties of Continuous Functions

**Intermediate Value Theorem**
- If $f : [a,b] \to \mathbb{R}$ is a *continuous* function, and $f(a)$ and $f(b)$ have opposite signs, then $f(c) = 0$ for some $c \in (a,b)$

**Proof**
- We assume $f(a) < 0$ and $f(b) > 0$ WLOG (we can apply it to the function $-f$ once we have proved it)

- Let $p$ be the midpoint of the interval $[a,b]$. If $f(p) = 0$, then we have found a point where $f$ is zero and the proof is complete
- Otherwise $f(p) > 0$ or $f(p) < 0$, so $f$ must have opposite signs at the endpoints of a smaller interval $[a_1, b_1]$ which is one of $[a,p]$ or $[p,b]$.

- Continuing in this way, we get a sequence of smaller and smaller intervals $[a_n, b_n]$ with $f(a_n) < 0$ and $f(b_n) > 0$.
- Now $(a_n)$ is an increasing sequence which is bounded above by $b$, and hence converges to some number $c$
- Similarly $(b_n)$ is a decreasing sequence which is bounded below by $a$ and so converges to some number $d$.
- But, since we halve the length of the interval at each stage, $$0 \le b_{n} - a_{n} \le (b-a)/2^n$$
- and since $(b-a)/2^n$ converges to $0$, it follows from the *squeeze rule* that $c - d = 0$ and so $c = d$
- Also $f(a_n) < 0$ and $f(b_n) > 0$ for all $n$, and since $f$ is continuous we have $$f(c) = \lim_{ n \to \infty } f(a_n) \le 0 \hspace{1em} \text{and} \hspace{1em} f(c) = f(d) = \lim_{ n \to \infty } f(b_{n}) \ge 0$$
- Hence $f(c) \le 0$ and $f(c) \ge 0$, so it follows that $f(c) = 0$

**Extreme Value Theorem**
- If $f : [a,b] \to \mathbb{R}$ is continuous, then there are points $m$, $M \in [a,b]$ with $$f(m) \le f(x) \le f(M)$$
- for all $x \in [a,b]$
- This means that a continuous function on a finite interval always has a *minimum* and *maximum*

![Screenshot](../../../Images/Pasted_image_20250513222644.png)

## 4.2 Differentiation

### Differentiability

**Definition**
- Let $f$ be a real-valued function defined on some open interval of $\mathbb{R}$ containing the point $a$.
- If the limit $$\lim_{ x \to a } \frac{f(x) - f(a)}{x-a} \hspace{2em} \text{or equivalently} \hspace{2em} \lim_{ h \to 0 } \frac{f(a+h)- f(a)}{h}$$
- exists, then we say $f$ is **differentiable** at $a$, and denote the value of the limit by $f'(a)$.

**Notation**
- The function $f'$ is called the *derivative* of $f$. If $f'$ is differentiable its derivative is denoted $f''$ or $f^{(2)}$. Higher order derivatives are denoted $f^{(3)}, f^{(4)}, ...$
- Alternatively we can use *Leibniz* notation: $$f'x = \frac{d}{dx}f(x), \hspace{1em}f''(x) = \frac{d^2}{dx^2}f(x), \dots$$
**Theorem** - If $f$ is *differentiable* at $a$, then $f$ is *continuous* at $a$

**Proof**
- Suppose $f$ is differentiable at $a$. We need to show that $\lim_{x \to a}f(x) = f(a)$
- Now, $$f(x) - f(a) = \frac{f(x) - f(a)}{x-a} \times (x-a)$$
- where $$\lim_{ x \to a } \frac{f(x)-f(a)}{x-a} = f'(a) \hspace{1em} \text{and} \hspace{1em} \lim_{x \to a}(x-a) = 0 $$
- So by the product rule for limits, $$\lim_{ x \to a }(f(x) - f(a)) = \lim_{ x \to a }(\frac{f(x)-f(a)}{x-a} \times (x-a)) = f'(a) \times 0 = 0$$
- i.e. $\lim_{x \to a}f(x) = f(a)$. Hence $f$ is continuous at $a$

***NOTE*** - the converse of this result is **not** true in general. If $f$ is continuous at $a$, we can have that $f$ is not differentiable at $a$

**Example** - the modulus function $f(x) = |x|$ for each $x \in \mathbb{R}$ is not differentiable at $x = 0$
$$\frac{f(0) + h - f(0)}{h} = \frac{|h|}{h} = \begin{cases} 1 & h > 0, \\ -1 & h < 0\end{cases}$$
- Hence $\lim_{h \to 0^+}\frac{f(0 + h) - f(0)}{h} = 1$ and $\lim_{h \to 0^-}\frac{f(0+h)-f(0)}{h} = -1$
- Since the left and right hand limits are different, the limit $\lim_{h \to 0}\frac{f(0 + h) - f(0)}{h}$ does not exist.
- Hence $f$ is not differentiable at $x = 0$

### Combination Rules for Derivatives

**Combination Rules**
- If $f$ and $g$ are differentiable, then:
	1. **sum** rule - $f+g$ is differentiable, $(f+g)' = f' + g'$
	2. **multiple** rule - $\lambda f$ is differentiable for any constant $\lambda \in \mathbb{R}$, and $(\lambda f)' = \lambda f'$
	3. **product** rule - $fg$ is differentiable and $(fg)' = fg' + f'g$
	4. **quotient** rule - $\frac{f}{g}$ is differentiable and $\left( \frac{f}{g} \right)' = \frac{f'g-fg'}{g^2}$

**Proof of the Product Rule**
- Suppose $f$ and $g$ are differentiable at $a$ To show that $fg$ is differentiable at $a$ we let $x \ne a$ and consider: $$\frac{f(x)g(x) - f(a)g(a)}{x-a} = \frac{f(x)g(x) - f(x)g(a) + f(x)g(a) - f(a)g(a)}{x - a}$$
$$= f(x)\left(\frac{g(x) - g(a)}{x-a}\right) + \left(\frac{f(x) - f(a)}{x-a}\right)g(a)$$
$$ = f(a)g'(a) + f'(a)g(a) \hspace{2em} \text{as} \space x \to a$$
- We have used the fact that differentiable functions are continuous, so $\lim_{x \to a} f(x) = f(a)$
- This shows that $fg$ is differentiable and $$(fg)'(a) = f(a)g'(a) + f'(a)g(a)$$
### More Rules for Derivatives

**Proof of the Power Rule** 
- ***Theorem*** - $f'(x) = nx^{n-1}$ where $f(x) = x^n$, $n > 0$ is an integer
- We use *induction on $n$
- Base Case - $n = 1$, we have $f(x) = x$ $$\lim_{ h \to 0 }\frac{f(x+h) - f(x)}{h} = \lim_{ h \to 0 }\frac{x + h - x}{h} = \lim_{ h \to 0 }1 = 1$$
	- Hence $f$ is differentiable and $f'(x) = 1$ in this case
- Now suppose that $\frac{d}{dx}x^n = nx^{n-1}$. Let $f(x) = x^{n+1}$.
- Then $f(x) = x \cdot x^n$ so $$f'(x) = 1 \cdot x^n + xnx^{n-1} = (n+1)x^n$$
- by the **product rule**. The result now follows by induction

**Derivatives of trigonometric functions**
- The functions $\sin$, $\cos$ and $\tan$ are differentiable and: $$\frac{d(\sin x)}{dx} = \cos x, \hspace{2em} \frac{d(\cos x)}{dx} = -\sin x, \hspace{2em} \frac{d(\tan x)}{dx} = \sec^2(x)$$
- These can be obtained by the trigonometric identities: $$\sin A - \sin B= 2\cos \frac{1}{2}(A+B) \sin \frac{1}{2}(A-B)$$
$$\cos A - \cos B = -2\sin \frac{1}{2} (A+B) \sin \frac{1}{2}(A-B)$$
- The rule for $\tan$ can be derived by the quotient rule

**Chain Rule**
- If $f$ is differentiable at $x$ and $g$ is differentiable at $f(x)$, then the composite function $g \circ f$ is differentiable at $x$ and $$(g \circ f)'(x) = g'(f(x))f'(x)$$
- Alternatively writing $y = g(f(x))$ and $z = f(x)$ this becomes $$\frac{dy}{dx} = \frac{dy}{dz} \times \frac{dz}{dx}$$
**Differentiation of functions defined by power series**
- If $\sum(a_n x^n)$ is a power series with radius of convergence $R$, and $f$ is the function defined by $$f(x) = \sum_{n=0}^\infty a_{n}x^n \hspace{2em} (-R < x < R)$$
- then $f$ is differentiable and $$f'(x) = \sum_{n=1}^\infty na_{n}x^{n-1} \hspace{2em} (-R < x < R)$$

**Exponential Function**
- The exponential function is defined as the sum of a power series: $$e^x = \sum_{n=0}^\infty \frac{x^n}{n!} \hspace{2em} \text{for all} \space x \in \mathbb{R}$$
- The exponential function is its own derivative: $$\frac{d}{dx}e^x = e^x$$

### Partial Differentiation

**Definition**
- The *partial derivative* of a function $f(x,y)$ of two independent variables $x$ and $y$ is obtained differentiating $f(x,y)$ with respect to one of the two variables while holding the other constant

**Example** - $f(x,y) = x^3 - \sin xy$
$$\frac{\partial f(x,y)}{\partial x}  = 3x^2 - y \cos xy$$
$$\frac{\partial f(x,y)}{\partial y} = -x\cos xy$$
**Notation**
- $\frac{ \partial f}{\partial x}, \frac{\partial f}{\partial y}$ are often written as $f_x, f_y$ respectively
- We can also have **second** partial derivatives with respect to different variables: $$\frac{\partial^2 f(x,y)}{\partial x \partial y} = f_{xy}$$
**Clairaut's Theorem**
- ***Note*** that the *order does not matter* when differentiating higher order derivatives, i.e. $f_{xy} = f_{yx}$
- This is true when $f_{xy}$ and $f_{yx}$ are both continuous on the same interval $f$ is defined on

## 4.3 Properties of Differentiable Functions

### Turning Points, Stationary Points, Points of Inflection

**Turning Points**
- ***Def***. If $f(x) \le f(a)$ for all $x$ in some interval around a point $a$, then $f$ is said to have a *local maximum* at $a$
- ***Def***. Similarly if $f(x) \ge f(a)$ for all $x$ in some interval around $a$, then $f$ is said to have a *local minimum* at $a$
- ***Def***. A point which is either a local maximum or a local minimum is called a **turning point** of $f$

**Turning Point Theorem**
- If a *differentiable function* $f$ has a *turning point* at $a$, then $f'(a) = 0$

**Proof**
- Suppose $f$ has a local maximum at $a$ and $x$ is sufficiently close to $a$. Then for $x < a$ we have $f(x) \le f(a)$, so the numbers $x - a$ and $f(x) - f(a)$ are negative, and hence $$\frac{f(x)-f(a)}{x-a} \ge 0 \hspace{2em} \text{so} \hspace{2em} \lim_{ x \to a^- } \frac{f(x) - f(a)}{x-a} \ge 0$$
- Similarly for $x > a$ we have $f(x) \le f(a)$, so $x - a$ is positive and $f(x) - f(a) \le 0$, giving $$\frac{f(x) - f(a)}{x-a} \le 0 \hspace{2em} \text{so} \hspace{2em} \lim_{ x \to a^+ } \frac{f(x) - f(a)}{x-a} \le 0$$
- Both these limits equal $f'(a)$ as $f$ is continuous, and we have shown $f'(a) \le 0$ and $f'(a) \ge 0$, which is only possible if $f'(a) = 0$

- If $f$ has a local minimum at $a$, then the function $-f$ has a local maximum at $a$, so we have shown $-f'(a) = 0$ or $f'(a) = 0$
**End**

**Stationary Points, Points of Inflection**
- A point $a$ where $f'(a) = 0$ is called a *stationary point* of $f$.
- In general a stationary point need not be a turning point.
- If a stationary point is neither a local maximum nor a local minimum, it is a *point of inflection*

**Locating Maxima and Minima**
- If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then to locate the maximum and minimum values of $f$ on $[a,b]$ we need to consider only the values of $f$ at:
	1. the stationary points of $f$ in $(a,b)$
	2. the end points $a$ and $b$

### Rolle's Theorem, Mean Value Theorem

**Rolle's Theorem**
- If $f : [a,b] \to \mathbb{R}$ is continuous, is differentiable on $(a,b)$ and $f(a) = f(b)$, then there is a point $c \in (a,b)$ with $f'(c) = 0$

**Proof**
- If $f$ is a constant function, then $f'(c) = 0$ for every $c$. 
- Otherwise, by the Extreme Value Theorem, $f$ must have a local maximum or minimum $c$ in $(a,b)$ and by the Turning Point Theorem $f'(c) = 0$

**The Mean Value Theorem**
- If $f$ is *continuous* on $[a,b]$ and *differentiable* on $(a,b)$, then there is a $c \in (a,b)$ with $$f'(c) = \frac{f(b)-f(a)}{b-a}$$
- This is proved from Rolle's Theorem by 'changing coordinates' so we get a function taking the same value at each end of the interval
- More precisely, apply Rolle's Theorem to the function $h$ given by $$h(x) = f(x) - \frac{f(b)-f(a)}{b-a}(x-a)$$
- We can **note** that $h(a) = f(a)$ and $h(b) = f(b) - (f(b) - f(a)) = f(a)$. 
- Hence $h(a) = h(b)$ and we can apply Rolle's theorem

![Screenshot](../../../Images/Pasted_image_20250514120139.png)

### Consequences of the Mean Value Theorem

**Consequences of the Mean Value Theorem**
- Suppose $f$ is *continuous* on $[a,b]$ and *differentiable* on $(a,b)$
1. 
	- If $f'(x) = 0$ for all $x \in (a,b)$, then $f$ is constant on $[a,b]$
	- If $f'(x) > 0$ for all $x \in (a,b)$, then $f$ is strictly increasing on $(a,b)$, i.e. $f(x_2) > f(x_1)$ whenever $x_2 > x_1$
	- If $f'(x) < 0$ for all $x \in (a,b)$, then $f$ is strictly decreasing on $(a,b)$, i.e. $f(x_2) < f(x_1)$ whenever $x_2 > x_1$

2. **Second Derivative Test**
	- Suppose that $f'(c) = 0$. If $f''(c) > 0$ then $f$ has a local minimum at $c$.
	- If $f''(c) < 0$ then $f$ has a local maximum at $c$


**Proofs - First Result**
- Let $x_1, x_2$ be any two points in $(a,b)$ with $x_1 < x_2$.
- Applying the Mean Value Theorem to $f$ on $[x_1, x_2]$ tells us there exists a $c$ with $$\frac{f(x_{2}) - f(x_{1})}{x_{2} - x{1}} = f'(c)$$
- Now $x_2 - x_1$ is positive so:
	- If $f'$ is always positive, $f'(c) > 0$ and so $f(x_2) > f(x_1)$
	- If $f'$ is always negative, $f'(c) < 0$ and so $f(x_2) < f(x_1)$
	- If $f'$ is always zero, $f'(c) = 0$ so $f(x_2) = f(x_1)$

**Proofs - Second Derivative Test**
- This proof only proves the first part - *local minimum*
- If $f'(a) = 0$ and $f''(a) > 0$, then $$f''(a) = \lim_{ h \to 0 } \frac{f'(a+h) - f'(a)}{h} = \lim_{ h \to 0 } \frac{f'(a+h)}{h} > 0 $$
- It follows that $f'(a+h)/h$ must be positive for sufficiently small $h$
- Now if such a $h$ is positive, then $f'(a+h)$ must be positive, while if $h$ is negative then $f'(a+h)$ must be negative
- Hence by part (1) above, $f$ is increasing to the right of $a$ and decreasing to the left of $a$
- Therfore $f$ has a local minimum at $a$

- We can prove the second part for *local maximum* similarly.
	 
### Indefinite Integrals

**Indefinite Integrals**
- Property (1) has an important application to integrals
- ***Def***. We say that a function $F$ is an *indefinite* integral of $f$ if $F' = f$
- If $F$ and $G$ are both integrals of $f$, then $$(G-F)' = G'-F' = f-f = 0$$
- Hence $G-F$ is a constant. This means that there is a $k \in \mathbb{R}$ with $G(x) = F(x) + k$ for all $x$
- Therefore, any two indefinite integrals of a function *can differ only by a constant*

### Curve Sketching

**Guidelines to Curve Sketching**
1. Find the stationary points $x$, where $f'(x) = 0$
2. Find the value of $f(x)$ at each stationary point $x$
3. Find the nature of the stationary point of $x$. 
	- If $f''(x) = 0$ use $f'$ to determine the behaviour on either side of the stationary point
4. Find the values of $x$ where $f(x) = 0$, i.e. find its *zeros* if possible
5. Determine the behaviour of $f(x)$ as $x \to \pm \infty$
6. Investigate the nature of $f(x)$ in the neighbourhood of points where $f(x)$ becomes infinite.

![Screenshot](../../../Images/Pasted_image_20250514121546.png)

## 4.4 L'Hopital's Rule, Implicit Differentiation

### L'Hopital's Rule

**Definition**
- Suppose that $f(a) = 0$ and $g(a) = 0$. 
- If $\lim_{x \to a} f'(x)/g'(x)$ exists, then so does $\lim_{x \to a} f(x)/g(x)$ and $$\lim_{ x \to a } \frac{f(x)}{g(x)} = \lim_{ x \to a } \frac{f'(x)}{g'(x)}$$
- This is useful for calculating limits of the form $\lim_{x \to a} f(x)/g(x)$ where $f(a) = 0 = g(a)$


**Reasoning**
- If we assume that $f$ and $g$ are differentiable at $g'(a) \ne 0$, then: $$\frac{f(x)}{g(x)} = \frac{f(x) - 0}{g(x) - 0} = \frac{f(x)-f(a)}{g(x)-g(a)} = \frac{\frac{f(x)-f(a)}{x-a}}{\frac{g(x)-g(a)}{x-a}} \to \frac{f'(a)}{g'(a)}$$
- Hence $\lim_{x \to a} f(x)/g(x)$ exists and equals $f'(a)/g'(a)$

### Implicit Differentiation

**Overview**
- Implicit functions of $x$ are defined by an equation relating $x$ and some other variable, e.g. $y$
- It is possible to obtain the derivative without solving the original equation for a function $y = f(x)$
- Differentiate both sides of the equation with respect to $x$, treating $y$ as a function of $x$, using the chain rule.

**Example**
 $$x^2 + y^2 = 1$$
$$\implies 2x + 2y \frac{dy}{dx} = 0 \hspace{2em} \text{differentiating with respect to} \space x$$$$\implies \frac{dy}{dx} = -\frac{x}{y}$$

## 4.5 Differentiation of Inverse Functions

### Range, Injection, Surjection, Bijection

- Let $f : A \to B$ be a function from a set $A$ to a set $B$

**Range**
- The *range* of $f$ is the set $\{y \in B \space | \space f(x) = y \space \text{for some} \space x \in A\}$

**Surjective (onto)**
- the range of $f$ is equal to $b$, i.e. for every $y \in B$ there is an $x \in A$ with $f(x) = y$

**Injective (one-to-one)**
- Whenever $x, z \in A$ with $f(x) = f(z)$ then $x = z$
- Or ... $\forall x, z \in A: x \ne z \implies f(x) \ne f(z)$

**Bijective (one-to-one correspondence)**
- Both injective and surjective, i.e. for every $y \in B$ there is exactly one $x \in A$ with $f(x) = y$

**Theorem** - a function $f  : A \to B$ is bijective if and only if it has an inverse function $f^{-1} : B \to A$ which satisfies: $$f^{-1}(y) = x \iff f(x) = y$$
- The graph of $f^{-1}$ can be obtained by reflecting $y = f(x)$ in the equation $y = x$

**NOTE** - If $f : A \to B$ is not bijective, then we can often obtain a bijective function by considering subsets of $A$ and $B$. If $A \to B$ is injective and has range $C$, then $f : A \to C$ is bijective. Hence we can associate an inverse with any injective function

### Inverse Functions

**Continuity of Inverse Functions**
- If $f : [a,b] \to \mathbb{R}$ is a *continuous injective* function with range $C$, then the inverse function $f^{-1} : C \to [a,b]$ is also continuous

**Theorem - Differentiation of Inverse Functions**
- Let $f : [a,b] \to \mathbb{R}$ be a *continuous* function. If $f$ is differentiable on $(a,b)$ and **either** $f'(x) > 0$ for all $x \in (a,b)$ **or** $f'(x) < 0$ for all $x \in (a,b)$, then $f$ has an *inverse* function $f^{-1}$ which is differentiable.
- If $y = f(x)$ then : $$f^{-1}(y) = \frac{1}{f(x)} \hspace{2em} \text{or equivalently} \hspace{2em} \frac{dx}{dy} = \frac{1}{\frac{dy}{dx}}$$
**Proof**

- Note that if $f'$ is always positive then $f$ is strictly increasing on $(a,b)$ and so is injective. Hence an inverse function $f^{-1}$ exists.
- The derivative of $f^{-1}$ at the point $y = f(x)$ is: $$(f^-1)'(y) = \lim_{ k \to 0 } \frac{f^{-1}(y+k) - f^{-1}(y)}{k} = \frac{f^{-1}(y + k) - x}{k}$$
- since $x = f^{-1}(y)$

- Now we define $h =f^{-1}(y + k) - x$, then: $$x + h = f^{-1}(y + k)$$$$\implies f(x + h) = y + k$$
$$\implies k = f(x + h) - y = f(x + h) - f(x)$$
- So for $k \ne 0$, we have $h \ne 0$ and therefore $$\frac{f^{-1}(y + k) - f^{-1}(y)}{k} = \frac{h}{f(x) + h - f(x)} = \frac{1}{\frac{f(x + h) -f(x)}{h}}$$
- Now as $k \to 0$, we have $f^{-1}(y + k) \to f^{-1}(y)$ since $f^{-1}$ is continuous, so $h = f^{-1}(y+k) - f^{-1}(y) \to 0$, giving $$\lim_{ k \to 0 } \frac{f^{-1}(y+k) - f^{-1}(y)}{k} = \lim_{ h \to 0 }\frac{1}{\frac{f(x + h) - f(x)}{h}}  = \frac{1}{f'(x)}$$
- This shows that $f^{-1}$ is differentiable and $$(f^{-1})' = \frac{1}{f'(x)} \hspace{2em} \text{or} \hspace{2em} \frac{d}{dy}f^{-1}(y) = \frac{1}{\frac{d}{dx}f(x)}$$
### Inverse Functions - Examples

**Power Rule for Rational Numbers**
- We can find the derivative of the function $f(x) = x^{1/n}$ for some fixed $n > 0$, and the derivative is $$\frac{1}{n}x^{1/n -1}$$
- This can be found by writing the inverse function $x = y^n$, and differentiating the inverse function to get $\frac{dy}{dx} = \frac{1}{ny^{n-1}}$
- We can then substitute $y^{n-1} = x^{(n-1)/n}$ to get the final result

- This result can then be used to prove that the power rule holds for any rational number $p/q$, so that  $$\frac{d}{dx}x^{p/q} = \frac{p}{q}x^{\frac{p}{q}-1}$$

**Inverse Trigonometric Functions - Inverse Sine**
- We need to restrict the sine function to make it bijective: $\sin : [-\pi/2, \pi/2] \to [-1,1]$

- Then, the inverse function $\arcsin$ has a derivative: $$\frac{d}{dx}\arcsin(x) = \frac{1}{\sqrt{ 1-x^2 }} \hspace{2em} (-1 < x < 1)$$
**Inverse Trigonometric Functions - Inverse Cosine**
- We can similarly restrict $\cos$ to make it bijective: $\cos : [0, \pi] \to [-1, 1]$

- Then, the inverse function $\arccos$ has a derivative: $$\frac{d}{dx}\arccos(x) = -\frac{1}{\sqrt{ 1-x^2 }} \hspace{2em} (-1 < x < 1)$$
**Inverse Trigonometric Functions - Inverse Tangent**
- We can restrict the tangent function to $\tan : (-\pi/2, \pi/2) \to \mathbb{R}$ to make it bijective.

- Then, the inverse function $\arctan$ has a derivative: $$\frac{d}{dx}\arctan(x) = \frac{1}{1+x^2} \hspace{2em} (x \in \mathbb{R})$$
## 4.6 Integration

### Integrability

**The Setup**
- Let $f : [a,b] \to \mathbb{R}$ be a *bounded* function. A *partition* of $[a,b]$ is a set $P = \{x_0, x_1, x_2, ..., x_n\}$ of points with $$a = x_{0} < x_{1} < x_{2} < \dots < x_{n-1} < x_{n} = b$$
- For such a partition $P$ define: 
	- $m_r$ to be the *greatest lower bound* of the set $\{f(x) | x_{r-1} \le x \le x_r\}$
	- $M_r$ to be the *least upper bound* of the set $\{f(x) | x_{r-1} \le x \le x_r\}$

- Then we have $m_r \le f(x) \le M_r$ whenever $x_{r-1} \le x \le x_r$, so the area of the graph of $f$ between $x_{r-1}$ and $x_r$ to lie between $(x_r - x_{r-1})m_r$ and $(x_r - x_{r-1})M_r$.
- To estimate the area under the graph between $a$ and $b$, we sum contributions from all these sub-intervals.

![Screenshot](../../../Images/Pasted_image_20250514151157.png)

- For each partition $P = \{x_0, x_1, ..., x_n\}$ of $[a,b]$ we define the lower sum $L(f, P)$ and the upper sum $U(f, P)$ by $$L(f, P) = \sum_{r=1}^n(x_{r}-x_{r-1})m_{r}$$
$$U(f, P) = \sum_{r=1}^n(x_{r}-x_{r-1})M_{r}$$
- Geometrically, these represent lower and upper estimates of the area under the graph of $f$.

**Integrability and the Definition of the Integral**
- ***Def.*** If there is a unique number $A$ with $$L(f, P) \le A \le U(f, P)$$ for every partition $P$ of $[a, b]$, then say that $f$ is ***integrable*** over $[a,b]$.

- Call $A$ the *definite integral* (or area under the graph) of $f$ between $a$ and $b$, and write $$A = \int_a^b f(x) dx$$
- It is useful to define $\int_a^b f(x) dx$ when $b \le a$ which we do by setting $$\int_{a}^a f(x) dx, \hspace{2em} \int_{a}^b f(x) dx = -\int_{b}^a f(x)dx$$
### Properties of Definite Integrals

**Basic Integrable Functions**
1. Any continuous function on $[a,b]$ is integrable over $[a,b]$
2. Any function which is increasing over $[a,b]$ is integrable over $[a,b]$
3. Any function which is decreasing over $[a,b]$ is integrable over $[a,b]$

***NOTE*** - a function does not have to be continuous to be integrable, but a function has to be continuous to be differentiable

**Properties of Definite Integrals**
1. **Sum** Rule - if $f$ and $g$ are integrable, then so is $f+g$, and $$\int_{a}^b (f(x) + g(x))dx = \int_{a}^b f(x)dx + \int_{a}^b g(x) dx$$
2. **Multiple** Rule - if $f$ is integrable and $\lambda \in \mathbb{R}$, then $\lambda f$ is integrable, and $$\int_{a}^b \lambda f(x) dx = \lambda \int_{a}^b f(x) dx$$
3. **Interval Combining** Rule - If $f$ is integrable over $[a,c]$ and over $[c,b]$, then $f$ is also integrable over $[a,b]$, and $$\int_{a}^b f(x)dx = \int_{a}^c f(x)dx + \int_{c}^b f(x)dx$$
4. **Area Comparison** Rule - If $f(x) \le g(x)$ for every $x \in [a,b]$, then $$\int_{a}^b f(x)dx \le \int_{a}^b g(x)dx$$
	- if both integrals exist

**Area Under the Graph**
- If $f$ is a positive function, then the integral of $f$ over $[a,b]$ represents the area between the graph of $f$ and the $x$-axis between $x = a$ and $x = b$.
- For a general $f$, the integral represents the difference of the area between the positive part of $f$ and the $x$-axis, and the area between the negative part of $f$ and the $x$-axis

### The Fundamental Theorem of Calculus

**The First Fundamental Theorem of Calculus**
- Let $f : [a,b] \to \mathbb{R}$ be integrable, and define $F : [a,b] \to \mathbb{R}$ by $$F(x) = \int_{a}^x f(t) dt$$
- If $f$ is continuous at $c \in (a,b)$, then $F$ is differentiable at $c$ and $F'(c) = f(c)$.

**The Second Fundamental Theorem of Calculus**
- Let $f : [a,b] \to \mathbb{R}$ be *continuous*, and suppose $F$ is a differentiable function with $F' = f$, then $$\int_{a}^b f(x)dx = [F(x)]_{a}^b$$
- where $[F(x)]_a^b$ denotes $F(b) - F(a)$

**Proof of the Second Theorem**
- Let $P = \{x_0, x_1, x_2, ..., x_n\}$ be a partition of $[a,b]$. Applying the Mean Value Theorem to the function $F$ on each subinterval $[x_{r-1}, x_r]$ tells us there is a point $c_r \in [x_{r-1}, x_{r}]$ with $$f(c_{r}) = F'(c_{r}) = \frac{F(x_{r}) - F(x_{r-1})}{x_{r} - x_{r-1}}$$
- i.e. $(x_r - x_{r-1})f(c_r) = F(x_r) - F(x_{r-1})$

- Now if:
	- $m_r$ is the greatest lower bound of the set $\{f(x) | x_{r-1} \le x \le x_r\}$
	- $M_r$ is the least upper bound of the set $\{f(x) | x_{r-1} le x \le x_r\}$
- then we have $m_r \le f(c_r) \le M_r$, so $$(x_{r} - x_{r-1})m_{r} \le (x_{r}- x_{r-1})f(c_{r}) \le (x_{r}-x_{r-1})M_{r} \hspace{2em} (1 \le r \le n)$$
- Adding these inequalities gives us $$L(f, P) \le \sum_{r=1}^n(x_{r} - x_{r-1})f(c_{r}) = \sum_{r=1}^n(F(x_{r}) - F(x_{r-1})) \le U(f,P)$$
- Now, $$\sum_{r=1}^n(F(x_{r})-F(x_{r-1})) = F(x_{1}) - F(x_{0}) + F(x_{2}) - F(x_{1}) + \dots + F(x_{n}) - F(x_{n-1})$$
$$ = F(x_{n}) - F(x_{0}) = F(b) - F(a)$$
- since $x_0, x_n$ are just the end points of the interval $[a,b]$. Hence we have $$L(f,P) \le F(b) - F(a) \le U(f,P) \hspace{2em} \text{for every partition} \space P \space \text{of} \space [a,b]$$
- But $\int_a^b f(x) dx$ is, *by definition*, the only number that lies in between every lower and upper sum, so $$\int_{a}^b f(x)dx = F(b) - F(a)$$
**The Second Fundamental Theorem (Alternative Statement)**
- If $\frac{d}{dx}F(x) = f(x)$ for all $x$, and $f$ is continuous, then $$\int f(x)dx = F(x) + c$$ for some constant $c$

- A function $F$ with $F' = f$ is called an *indefinite* integral of $f$ and is denoted writing $F(x) = \int f(x) dx$. It has been shown earlier that any two integrals of $f$ can only differ by a constant.

## 4.7 Logarithmic and Exponential Functions

### Logarithms

**Definition**
- For each $x > 0$, we define $\log x$ by the formula $$\log x = \int_{1}^x \frac{1}{t}dt$$
- This integral exists since the integrand defines a continuous function in the interval between $1$ and $x$ for any $x > 0$.

***NOTE***: By this definition of $\log$, $\log = \log_e = \ln$ by most conventions

**Properties of Logarithms**
1. $\log(1) = 0$
2. $\log$ is a strictly increasing function, i.e. if $x < y$ then $\log x < \log y$
3. $\log$ is a differentiable function and $$\frac{d}{dx}\log x = \frac{1}{x}$$ for every $x > 0$
4. $\log(xy) = \log(x) + \log(y)$ for any $x, y > 0$
5. $\log(x/y) = \log x - \log y$
6. The function $\log : (0, \infty) \to \mathbb{R}$ is bijective.

**Proofs**

1. $\log(1) = \int_1^1(1/t)dt = 0$, because the integration limits are the same

2. If $x < y$, then $$\log y - \log x = \int_{1}^y \frac{1}{t}dt - \int_{1}^x \frac{1}{t}dt = \int_{1}^y \frac{1}{t} dt + \int_{x}^1 \frac{1}{t}dt = \int _{x}^y \frac{1}{t}dt > 0$$
- since the integrand is always $>0$. Hence $\log x < \log y$

3. This is immediate from the First Fundamental Theorem of Calculus

4. Fix $y > 0$ and define $f(x) = \log(xy)$, then $$f'(x) = \frac{1}{xy}\left( \frac{d}{dx}xy \right) = \frac{1}{xy}y = \frac{1}{x} = \frac{d}{dx}\log x$$
- But if two functions have the same derivative, then they can only differ by a constant, so there is a $c$ with $\log(xy) = \log(x) + c$.
- Putting $x = 1$ gives $\log y = c$, and therefore $\log(xy) = \log x + \log y$

 5. Using property (4), we have $$\log x = \log\left( \frac{x}{y}y \right) = \log\left( \frac{x}{y} \right) + \log y$$
	- Hence $\log(x/y) = \log x - \log y$

6. 
	- Since $\log$ is strictly increasing it is injective. Also $\log(2^n) = n \log 2$, and $\log(1/2^n) = -n\log 2$, which implies that $\log$ is not bounded above or bounded below.
	- Since $\log$ is continuous, its range must be all of $\mathbb{R}$.

### Exponentials

**Definition**
- Since $\log : (0, \infty) \to \mathbb{R}$ is bijective, it has an inverse function $\mathbb{R} \to (0, \infty)$ which we denote by $\exp$. 
- Hence these two functions are related by $$y = \exp(x) \iff x = \log y \hspace{2em} (x \in \mathbb{R}, y > 0)$$
- We also define $e$ to be the number $\exp(1)$.

![Screenshot](../../../Images/Pasted_image_20250514155745.png)

**Properties of the Exponential Function**
- For any $x,y \in \mathbb{R}$:
	1. $\exp(x + y) = \exp(x)\exp(y)$
	2. $\exp$ is differentiable, $\frac{d}{dx}\exp(x) = \exp(x)$ and $\exp(0) = 1$
	3. **Limit Definition** $$\exp(x) = \lim_{ n \to \infty }  (1+\frac{x}{n})^n$$
	4. **Taylor Series** $$\exp(x) = \sum_{n=0}^\infty \frac{x^n}{n!}$$

**Proofs**
1. We have $$\log(\exp x \exp y) = \log(\exp x) + \log(\exp y) = x + y$$
	- So $\exp x \exp y = \exp(x + y)$
2. Let $y = \exp x$ then $x = \log y$, so $$\frac{dx}{dy} = \frac{1}{y}, \hspace{1em} \text{giving} \space \frac{dy}{dx} = y = \exp x$$
3. *Not verified in notes*
4. *Verified later in notes*
### General Exponentials, Change of Base

**Proving $\log x^q = q \log x$ for rational $q$**
- It follows from the properties of the logarithm function that $\log x^q = q \log x$ for any rational number $q$
- We can prove this by induction that $\log x^n = n \log x$ for any integer $n \ge 0$, and use $$\log(x^{-n}) = \log(1/x^n) = \log(1) - \log(x^n) = -\log(x^n) = -n\log x$$
- to extend the proof to any integer component. 
- Finally, if $m, n$ are integers with $n \ne 0$ then $$n \log x^m/n = n\log(x^m)^1/n = \log x^m = m \log x$$
- So $\log x^m/n = (m/n) \log x$. Now for any rational number $q$ we have $\log x^q = q \log x$

**Generalising $\exp$ to $e^x$**
- We can take $x = e$ and use the previous result to show that $\log(e^q) = q \log e = q$, so $e^q = \exp(q)$.
- This suggests we can define $e^x = \exp x$ even when $x$ is irrational.
- Justification - usual laws for exponents hold

**Definition**
- For each $x \in \mathbb{R}$, define $e^x$ by $e^x = \exp(x)$ where $\exp$ is the inverse function of $\log$. Then $$e^{x+y} = e^x e^y \hspace{2em} \text{for any} \space x, y \in \mathbb{R}$$
**Generalising to Normal Exponentials**

- If $q$ is a rational number and $a > 0$, then $a^q = \exp(\log a^q) = e^{q \log a}$. The RHS is defined even when $q$ is irrational, so we use this to give a general definition for $a^x$

- ***Def.*** For $a > 0$ and $x \in \mathbb{R}$, define $a^x$ by: $$a^x = e^{x \log a}$$
- Then for $a, b > 0$ and $x,y \in \mathbb{R}$, the following properties hold: 
	-  $\log a^x = x \log a$
	- $(ab)^x = a^x b^x$
	- $a^x a^y = a^{x+y}$
	- $(a^x)^y = a^{xy} = (a^y)^x$

**Change of Base**
- Finally, we can define the logarithm of $x$ to an arbitrary base $b$ by $$\log_{b}(x) = \frac{\log x}{\log b}\hspace{1em} (b \ne 1)$$
- which gives: $$y = \log_{b}(x) \iff \log x =y \log b \iff x = b^y$$
**Defining Power Rule for Real Numbers**
- We can define the power rule $\frac{d}{dx}x^a = ax^{a-1}$ for any $a \in \mathbb{R}$ with $x > 0$.
- **Proof:** $$\frac{d}{dx}x^a = \frac{d}{dx}e^{a \log x} = e^{a \log x}\left( \frac{a}{x} \right) = x^a\left( \frac{a}{x} \right) = ax^{a-1}$$
## 4.8 Taylor's Theorem

### Taylor's Theorem

**Definition**
- Let $f$ be an $(n+1)$-times differentiable function on an open interval containing the points $a$ and $x$. Then $$f(x) = f(a) + f'a)(x-a) + \frac{f''(x)}{2!}(x-a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x-a)^n + R_{n}(x)$$
- where $$R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$$ for some number $c$ between $a$ and $x$.

- The function $T_n$ defined by $$T_{n}(x) = a_{0} + a_{1}(x-a) + a_{2}(x-a)^2 + \dots + a_{n}(x-a)^n \hspace{2em} \text{where} \space a_{r} = \frac{f^{(r)}(a)}{r!}$$ is called the *Taylor Polynomial* of degree $n$ of $f$ at $a$. 

- This can be thought of as a polynomial which approximates the function $f$ in some interval containing $a$.
- The error in the approximation is given by the remainder term $R_n(x)$

- If we can show $R_n(x) \to 0$ as $n \to \infty$, then we get a sequence of better and better approximations to $f$ leading to a power series expansion $$f(x) = \sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(x-a)^n$$
- which is known as the *Taylor Series* for $f$
- ***NOTE*** - the *Taylor series* is the infinite version of the *Taylor Polynomial*

**Connection with Mean Value Theorem**
- When $n = 0$, Taylor's theorem reduces to the Mean Value Theorem which is itself a consequence of Rolle's Theorem

**Proof of Taylor's Theorem**
- The remainder term is given by $$R_{n}(x) = f(x) - f(a) - f'(a)(x-a) - \frac{f''(a)}{2!}(x-a)^2 - \dots - \frac{f^{(n)}(a)}{n!}(x-a)^n$$
- Fix $x$ and $a$. For $t$ between $x$ and $a$ set $$F(t) = f(x) - f(t) - f'(t)(x-t) - \frac{f''(t)}{2!}(x-t)^2 -\dots-\frac{f^{(n)}(t)}{n!}(x-t)^n$$ so that $F(a) = R_n(x)$. Then, $$F'(t) = -f'(t) + \left[-f''(t)(x-t) + f'(t) \right] + \left[-\frac{f'''(t)}{2!}(x-t)^2 + f''(t)(x-t) \right] + \dots + \left[\frac{-f^{(n+1)}(t)}{n!}(x-t)^n + \frac{f^{(n)}(t)}{(n-1)!}(x-t)^{n-1} \right]$$ $$ F'(t) = -\frac{f^{(n+1)}(t)}{n!}(x-t)^n$$
- Now defining $$G(t) = F(t) - \left(\frac{x-t}{x-a} \right)^{n+1} F(a)$$ we have $G(a) = 0$ and $G(x) = F(x) = 0$
- Applying Rolle's theorem to the function $G$ shows there is a $c$ between $a$ and $x$ with $G'(c) = 0$. Now $$0 = G'(c) = F'(c) + (n+1)\frac{(x-c)^n}{(x-a)^{n+1}}F(a)$$ $$ = -\frac{f^{(n+1)}(c)}{n!}(x-c)^n + (n+1)\frac{(x-c)^n}{(x-a)^{n+1}}F(a)$$
- But $F(a) = R_n(x)$ and rearranging the last equation gives $$R_{n}(x) = F(a) = \frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$$

### $n$th derivative test

**$n$th derivative test for the nature of stationary points
- Suppose that $f$ has a stationary point at $a$ and that $f'(a) = ... = f^{(n-1)}(a) = 0$, while $f^{(n)}(a) \ne 0$.
- If $f^{(n)}$ is continuous then
	1. if $n$ is even and $f^{(n)}(a) > 0$ then $f$ has a local minimum at $a$
	2. if $n$ is even and $f^{(n)}(a) < 0$ then $f$ has a local maximum at $a$
	3. if $n$ is odd then $f$ has a point of inflection at $a$

**Intuition for $n$th derivative test**
- Note that if the first $n-1$ derivatives all vanish at $a$, then by Taylor's Theorem: $$f(x) - f(a) = R_{n-1}(x) = \frac{f^{(n)}(c)}{n!}(x-a)^n$$ for some $c$ between $x$ and $a$

- When $n$ is even, the term $(x-a)^n$ is always positive. If $f^{(n)}(a) > 0$ then $f^{(n)}(c) > 0$ provided $x$ (and therefore $c$) is sufficiently close to $a$.
- hence $f(x) - f(a) > 0$ for all $x$ sufficiently close to $a$, so there is a local minimum at $a$
- A similar argument shows that if $f^{(n)}(a) < 0$ then we have a local maximum

- When $n$ is odd, then $(x-a)^n$ and therefore $f(x) - f(a)$ have opposite signs for $x < a$ and $x > a$ so there is a point of inflection at $a$.

### Maclaurin Series

**Maclaurin Series**
- Taking $a = 0$ in Taylor's theorem gives us the expansion $$f(x) = f(0) + f'(0)(x) + \frac{f''(0)}{2!}(x^2) + \dots + \frac{f^{(n)}(0)}{n!}x^n + R_{n}(x)$$ where $$R_{n}(x) = \frac{f^{(n+1)}(c)}{(n+1)!}x^{n+1}$$ for some $c$ between $0$ and $x$

- For those values of $x$ for which $\lim_{n \to \infty}R_n(x) = 0$, we then obtain the ***Maclaurin Series*** for $f$: $$f(x) = \sum_{n=0}^\infty \frac{f^{(n)}(0)}{n!}x^n$$
- (here $f^{(0)}(0)$ is defined to be $f(0)$)

**Basic Maclaurin Series**

$$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots = \sum_{n=0}^\infty \frac{x^n}{n!} \hspace{1em} (x \in \mathbb{R})$$
$$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots = \sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!} \hspace{1em} (x \in \mathbb{R})$$
$$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots = \sum_{n=0}^\infty \frac{(-1)^nx^{2n}}{(2n)!} \hspace{1em} (x \in \mathbb{R})$$
$$(1+x)^a = 1+ ax + \frac{a(a-1)x^2}{2!}+\dots = \sum_{n=0}^\infty \begin{pmatrix}
a \\ n
\end{pmatrix}x^n \hspace{1em} (|x| < 1)$$
- where $\begin{pmatrix}a \\ n\end{pmatrix} = a(a-1)...(a-(n-1))/n! \hspace{1em} (a \in \mathbb{R})$
$$\log(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots = \sum_{n=1}^\infty\frac{(-1)^{n+1}x^n}{n} \hspace{1em} (|x| < 1)$$
$$-\log(1-x) = x + \frac{x^2}{2} + \frac{x^3}{3} + \dots = \sum_{n=1}^\infty \frac{x^n}{n} \hspace{1em} (|x| < 1)$$

**Exponential Function Validity Range Verification**
- The remainder term for the exponential function $e^x$ is $$R_{n}(x) = \frac{x^{n+1}}{(n+1)!}f^{(n+1)}(c) = \frac{x^{n+1}}{(n+1)!}e^c$$ for some $c$ between $0$ and $x$
- It follows from the ratio test that the series $\sum(x^n/n!)$ converges for any $x$ and hence the sequence $(x^n/n!)$ converges to $0$.
- Therefore $R_n(x) \to 0$ for every $x \in \mathbb{R}$, so the Maclaurin Series expansion is valid for every $x$

**Sine Function Validity Range Verification**
- The remainder term for the sine function $\sin x$ is $$R_{n}(x) = \frac{f^{(n+1)}(c)}{(n+1)!}x^{n+1}$$
- Now for each $n$, $f^{(n+1)}(c)$ is given by $\pm \sin c$ or $\pm \cos c$. 
- The values of sine and cosine always lie between $-1$ and $1$, so $$\frac{-x^{n+1}}{(n+1)!} \le R_{n}(x) \le \frac{x^{n+1}}{(n+1)!}$$
- and since $x^{(n+1)}/(n+1)! \to 0$, we get $R_n (x) \to 0$ by the Squeeze Rule.
- This shows that the Maclaurin Series expansion is valid for all $x \in \mathbb{R}$.

## 4.9 First Order ODE's

### Terminology

**Ordinary Differential Equation**
- An equation which contains derivatives of a function of a *single* variable

**General Solution**
- A solution of a differential equation of order $n$ which contains $n$ arbitrary constants

### Separable Equations

- A first order differential equation is called *separable* if it has the form $$\frac{dy}{dx} = f(x)g(y)$$ for some functions $f$ and $g$. This can be rewritten as $$\frac{1}{g(y)} \frac{dy}{dx} = f(x)$$ and integrating both sides with respect to $x$ gives $$\int \frac{1}{g(y)} dy = \int f(x) dx$$
- Evaluating these integrals will then give a relation between $x$ and $y$.

### Homogenous Equations

- A differential equation is called *homogenous* if it is of the form $$\frac{dy}{dx} = f\left( \frac{y}{x} \right)$$ for some function $f$. If we let $v = y/x$ so that $y = xv$, then the equation can be written as $$\frac{d}{dx}(xv) = f(v) \implies x \frac{dv}{dx} + v = f(v) \implies \frac{dv}{dx} = \frac{f(v) - v}{x}$$ which is separable. Now we have $$\int \frac{1}{x} dx = \int \frac{1}{f(v) - v}dv$$ so $$\log x = \int \frac{1}{f(v) - v}dv$$
- After evaluating this integral we can replace $v$ by $y/x$ to obtain the solution of the original equation in terms of $x$ and $y$.

### Linear Equations

- A first order differential equation is called *linear* if it has the form $$\frac{dy}{dx} + P(x)y = Q(x)$$
- (This is linear in $y$ and the derivates of $y$)
- To solve this, we multiply both sides by an *integrating factor* $$I(x) = e^{\int P(x) dx}$$
- The derivative of the *integrating factor*, $$I'(x) = \left( \frac{d}{dx}\int P(x)dx \right)I(x) = P(x)I(x)$$
- Hence, by multiplying both sides by $I(x)$ we get $$\frac{dy}{dx} I(x) + yP(x)I(x) = Q(x)$$
- Notice that the $LHS$ is in the form of the product rule: $$\frac{d}{dx}(yI(x)) = Q(x)$$
- Hence the differential equation is now easy to solve: $$y = \frac{1}{I(x)}\int Q(x) dx$$

## 4.10 Second Order ODE's

### Homogenous Equations

**Overview**
 - A second order linear differential equation with constant coefficients takes on the form $$ay'' + by' + cy = f(x)$$
 - where $a, b, c$ are constants. When the function $f$ on the RHS is zero, the equation is called homogenous.

**Combining Solutions**
- If $y = P(x)$ is a particular solution of $$ay'' + by' + cy = f(x)$$
- And $y = H(x)$ is the general solution of the homogenous equation $$ay'' + by' + cy = 0$$
- then $y = H(x) + P(x)$ is the general solution of $$ay'' + by' + cy = f(x)$$

**Solution of Homogenous Equations**
- We first solve the *auxiliary equation* $$a\lambda^2 + b\lambda + c = 0$$
- When there are **distinct real roots** $\lambda_1, \lambda_2$, the general solution is $$y = Ae^{\lambda_{1}x} + Be^{\lambda_{2}x}$$ where $A, B$ are constants to be found.

- When there are **equal roots** $\lambda$, the general solution is $$y = (A+Bx)e^{\lambda x}$$ because $e^{\lambda x}$ is a solution but $xe^{\lambda x}$ is also a solution

- When there are **complex roots** $\lambda_1 = \alpha + i\beta$ and $\lambda_2 = \alpha - i\beta$, the general solution is $$y = e^{\alpha x}(A\cos\beta x + B\sin\beta x)$$
### Non-Homogenous Equations

**Particular Solution**

- To find the general solution of a non-homogenous equation, first solve the general solution, then find a **particular solution** and add them together

- The particular solution we try depends on the form of the function $f$.
	- In the case that $f$ is an exponential $e^{\alpha x}$, we should try an exponential as well $Ae^{\alpha x}$
	- In the case that $f$ is a polynomial, we should try a general polynomial
	- In the case that $f$ is a trigonometric term $A \cos \alpha x + B \sin \alpha x$, try a general trigonometric term $C\cos \alpha x + D\sin \alpha x$.

- The particular solution **MUST NOT** contain terms in the complementary function (solution to the homogenous case), so we multiply by $x$ until we find a unique term

![Screenshot](../../../Images/Pasted_image_20250514204420.png)
