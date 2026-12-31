# 3. Sequences and Series

## 3.1 Sequences

### Sequences

**Overview**

- A *sequence* $(a_n)$ is an infinite list of numbers $(a_0, a_1, a_2, a_3, \cdots)$.
- The index of the first term is usually $0$ but may start from $1$.

- A sequence can be defined by giving an *explicit formula* for its $n$th term, e.g.
	- $(2^{-n})$ denotes the sequence $\left( 1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{16}, \frac{1}{32}, \cdots \right)$
	- $((-1)^n)$ denotes the sequence $(1, -1, 1, -1, 1, -1, \dots)$

- A sequence can also be defined recursively, e.g. the *Fibonacci* sequence $F_n$: $$F_{0} = 0, \hspace{1em}F_{1}= 1, \hspace{1em} F_{n+2} = F_{n+1} + F_{n} \hspace{1em} (n \ge 0)$$
- giving the sequence $(0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, ...)$

**Limit of a Sequence**
- We expect a sequence $a_{n}$ to converge to a limit $l$ if its terms eventually get close to $l$.

- ***Def***. A sequence $(a_n)$ of real numbers is aid to *converge* to a limit $l \in \mathbb{R}$ if for every $\epsilon > 0$ there is an integer $N$ (which depends on $\epsilon$) with $|a_n - l| < \epsilon$ for all $n > N$.
- Or more formally: $$\forall \epsilon>0,\space \exists N \in \mathbb{Z} \space:\forall n > N:|a_{n}-l|<\epsilon$$
- When $(a_n)$ converges to $l$, we write:
$$\lim_{n \to \infty } {a_n} = l \hspace{1em} \text{or} \hspace{1em} a_{n} \to l$$

- Note that $|a_n - l|$ is the distance between the points $a_n$ and $l$ on the real line. The definition says that *no matter how small* a positive number $\epsilon$ is, the numbers $a_n$ will eventually lie between $l-\epsilon$ and $l+\epsilon$.

![Screenshot](../../../Images/Pasted_image_20250513151916.png)

**Examples**
- Any constant sequence $a_n = c$ converges to $c$, since for every $\epsilon > 0$, we have $|a_n-c| = 0 < \epsilon$ for all $n > 1$.
- The sequence $\left( \frac{1}{n} \right)$ for $n > 0$, converges to $0$. 
	- Let $\epsilon > 0$. There is an $N$ with $\frac{1}{/N} < \epsilon$ (choose any $N > \frac{1}{\epsilon}$) and so for $n > N$, we have: $$\frac{|1}{n}-0| = \frac{1}{n} < \frac{1}{N} < \epsilon$$
	- hence $\left( \frac{1}{n} \right) \to 0$

### Combination Rules for Convergent Sequences

**Overview**
- If $(a_n), (b_n), (c_n)$ are *convergent* sequences with $a_{n}\to\alpha$, $b_{n} \to \beta$ and $c_{n}\to \gamma$, then:
1. **sum** rule: $$a_{n} + b_{n} \to \alpha + \beta$$
2. **scalar multiple** rule: $$\lambda \alpha_{n} \to \lambda\alpha$$
3. **product** rule:  $$a_{n}b_{n} \to \alpha\beta$$
4. **reciprocal** rule:  $$\frac{1}{a_{n}} \to \frac{1}{\alpha}$$
5. **quotient** rule: $$\frac{b_{n}}{c_{n}} \to \frac{\beta}{\alpha}$$
6. **hybrid** rule: $$\frac{b_{n}c_{n}}{a_{n}} \to \frac{\beta\gamma}{\alpha}$$
**Proof of the Sum Rule**
- Suppose that $a_n \to \alpha$ and $b_n \to \beta$. Let $\epsilon > 0$. Then there is a number $N_1$ with $$|a_{n}-\alpha| < \frac{\epsilon}{2}$$
- for all $n > N_1$, and there is a number $N_2$ with: $$|b_{n} - \beta| < \frac{\epsilon}{2}$$
- for all $n > N_2$.

- Let $N = \max(N_1, N_2), so for $n > N$, both the above inequalities hold, and have: $$|(a_{n}+b_{n}) - (\alpha + \beta)| = |(a_{n} - \alpha) + (b_{n} - \beta)| \le |a_{n}-\alpha| + |b_{n}-\beta| < \frac{\epsilon}{2} + \frac{\epsilon}{2} = \epsilon$$
- Hence by the definition of convergence, we have $a_{n} + b_{n} \to \alpha + \beta$

### Properties of Sequences

**Bounds**
- A sequence $(a_{n})$ is said to be *bounded above* if there is an umber $U$ with $a_n \le U$ for all $N$.
- Similarly $a_n$ is *bounded below* if there is a number $L$ with $L \le a_n$ for all $n$.
- ***Def***. A sequence is *bounded* if it is bounded above and bounded below

**Increasing, Decreasing Sequences**
- A sequence $(a_n)$ is said to be *increasing* if $a_{n+1} \ge a_n$ for all $n$.
- Similarly $(a_n)$ is decreasing if $a_{n+1} \le a_n$ for all $n$

**Basic Properties of Convergent Sequences**
1. A *convergent sequence* has a unique limit
2. If $a_n \to l$, then *every subsequence* of $(a_n)$ also converges to $l$
3. If $a_n \to l$, then $|a_n| \to |l|$
4. ***The squeeze rule***
	- If $a_n \to l$ and $b_n \to l$ and $a_n \le c_n \le b_n$ for all $n$, then $c_n \to l$.
5. A convergent sequence $(a_n)$ is bounded
6. Any increasing sequence which is bounded above converges. Any decreasing sequence which is bounded below converges.

**Prove that $(-1)^n$ does not converge:
- The sequence is $(1, -1, 1, -1, ...)$ so its even subsequence is the constant sequence $(1)$ which converges to $1$
- But the odd subsequence is the constant sequence $(-1)$ which converges to $-1$. If $(-1)^n \to l$ then every subsequence would converge to the same value, so we would have $l = 1$ and $l = -1$, which is a contradiction.
- Hence $(-1)^n$ does not converge.

### Basic Convergent Sequences

**Divergent Sequences**
- A sequence $(a_n)$ is said to *diverge to infinity* if for every $K \in \mathbb{R}$ where is an $N$ with $a_n > K$ whenever $n > N$. If $(a_n)$ diverges to infinity we write $a_n \to \infty$.
- Similarly $a_n \to -\infty$ if $a_n$ diverges to negative infinity, or that $-a_n \to \infty$.
- A non-convergent sequence that does not diverge to $\pm \infty$ is said to **oscillate**

**Basic Convergent Sequences**
1. For any $p > 0$:$$\lim_{ n \to \infty }{\frac{1}{n^p}} = 0$$
2. For any $c$ with $|c| < 1$: $$\lim_{ n \to \infty }{c^n} = 0$$
3. For any $c > 0$: $$\lim_{ n \to \infty }{c^{1/n}} = 0$$
4. For any $p > 0$ and $|c| < 1$:  $$\lim_{ n \to \infty }{n^pc^n} = 0 $$
5. For any $c \in \mathbb{R}$: $$ \lim_{ n \to \infty }{\frac{c^n}{n!}} = 0$$
6. For any $c \in \mathbb{R}$: $$\lim_{ n \to \infty } {\left( 1+\frac{c}{n} \right)^n} = e^c$$
### $O$-notation for Sequences

**Big $O$ Notation

- If $(a_n)$ and $(b_n)$ are sequences of real numbers, then we say that $a_n$ is $O(b_n)$ if there are constants $C$ and $N$ with $|a_n| \le C|b_n|$ for all $n \ge N$.

- I.e. $(a_n)$ is bounded above by $(b_n)$.

- An algorithm whose run time is $O(n^k)$ for some $k$ is called a *polynomial time* algorithm
- An algorithm which is not polynomial time but whose running time is $O(k^n)$ for some $k$ is an *exponential time* algorithm

**Related Definitions**
1. If $(a_n)$ and $(b_n)$ are sequences of real numbers, then we say that $a_n$ is $\Omega(b_n)$ if there are constants $C$ and $N$ with $|a_n| \ge C|b_n|$ for all $n \ge N$.
	- i.e. $(a_n)$ is bounded below by $(b_n)$
2. If $(a_n)$ and $(b_n)$ are sequences of real numbers, then we say that $a_n$ is $\Theta(b_n)$ if $a_n$ is $O(b_n)$ and $a_n$ is $\Omega(b_n)$
	- i.e. $(a_n)$ has the same growth rate as $(b_n)$.

## 3.2 Recurrences

### Recurrences

**Recurrences**
- A *recurrence* is a rule which defines each term of a sequence using the preceding terms
- E.g. the Fibonacci sequence $(F_n)$ is defined by the following recurrence: $$F_{n} = F_{n-1} + F_{n-2}$$
- for $n \ge 2$, together with the initial conditions $F_0 = 0$ and $F_1 = 1$

**Towers of Hanoi**
- Has the recurrence $T_n = 2T_{n-1} + 1$ where $T_n$ is the number of steps to move the disks
- With $T_0 = 0$ this gives the sequence $0, 1, 3, 7, 15, 31, 63, ...$
- The *closed form* expression for $T_n$ is $T_n = 2^n - 1$ and this can be proved by induction

- **Closed Form** formula - a formula for a recurrence that does not use preceding terms, only in terms of $n$

### Linear Recurrences - Homogeneous

**Linear Recurrences**
- A linear recurrence has the form: $$x_{n} + a_{1}x_{n-1}+\dots+a_{k}x_{n-k} = f(n)$$
- where $a_1, \cdots, a_k$ are constants and $f$ is some given function
- If the first $k$ terms are given, then this recurrence defines a unique sequence $(x_n)$.
- Only second-order linear recurrences are tested ($k = 2$)

**Homogeneous Recurrences**
- Recurrences of the form $f(n) = 0$
- Has the form:$$x_{n} + ax_{n-1}+ bx_{n-2} = 0$$
**Auxiliary Equations**

- The *auxiliary equation* is the equation $\lambda^2 + a\lambda + b = 0$ given we have a homogenous recurrence of the above form.
- The equation has two might-be-complex roots $\lambda_1^n$, $\lambda_2^n$.

- **In the case that the equation has two real distinct roots $\lambda_1, \lambda_2$, the general solution is:** $$x_{n} = A\lambda_{1}^n + B\lambda_{2}^n$$
- where $A$, $B$ are constants to be found using the first two terms of the sequence $(x_n)$.

- **If the equation has one distinct root $\lambda$, the general solution is:** $$x_{n} = (A+Bn)\lambda^n$$
- this is because $A\lambda^n$ is a solution, but $n\lambda^n$ is also a solution, so we must create a linear combination of the two to create the general solution

- If the equation has complex roots $\lambda_1, \lambda_2$, the general solution is: $$x_{n} = r^n(A\cos(n\theta ) + B\sin(n\theta))$$
- where $\lambda_{1,2} = re^{\pm i\theta}$

**Example**
- The Fibonacci sequence has the auxiliary equation:$$\lambda^2 - \lambda - 1 = 0$$
- which has roots $\frac{1+\sqrt{ 5 }}{2}$ and $\frac{1-\sqrt{5}}{2}$
- Hence the closed form formula is: $$F_{n} = \frac{1}{\sqrt{ 5 }} \left(\frac{1+\sqrt{ 5 }}{2}\right)^n - \frac{1}{\sqrt{ 5 }}\left(\frac{1-\sqrt{ 5 }}{2}\right)^n$$
- This is an integer expression, despite appearances
- Since the second term goes smaller as $n$ increases, we have that: $$F_{n} = \lfloor \frac{\phi^n}{5} \rfloor $$
### Non-Homogenous Recurrences

**Non-Homogenous Recurrences**
- These are the recurrence of the form: $$x_{n} + ax_{n-1} + bx_{n-2} = f(n)$$
- Where $a, b$ are constants.

- To calculate the whole solution, you will have to calculate the *complementary function* of the homogenous recurrence $h_n$, then find  *any* particular solution of the original recurrence, and sum them up: $$x_{n} = h_{n} + p_{n}$$
- To find the *particular solution*, use a function of the same form as the RHS of the equation $f(n)$
- E.g.
	- If $f(n)$ is linear, use a linear function
	- If $f(n)$ is a quadratic, use a quadratic function
	- If $f(n)$ is a trigonometric function, use a trigonometric function
	- If $f(n)$ is an exponential, use an exponential
- **Note** - the particular solution **cannot** have any terms in common with the complementary function of the homogeneous recurrence.
- **To mitigate this** - multiply by $n$ until you find a term that works

![Screenshot](../../../Images/Pasted_image_20250513175543.png)

## 3.3 Series

### Series

**Definition**
-  A series $\sum{a_n}$ is a pair of sequences consisting of:
	1. A sequence $(a_n)$ called the *sequence of terms*
	2. A sequence $(s_n)$ called the *sequence of partial sums* defined by: $$s_{n} = a_{0} + a_{1} + \dots + a_{n}$$
**Sum of a Series**
- If the sequence $(s_n)$ of partial sums converges to $s$ then we say that the series $\sum{a_n}$ converges to the sum $s$ and write: $$\sum_{n=0}^\infty{a_{n}} = s$$
- Otherwise, we say that the series *diverges*

**Geometric Series**
- The geometric series $\sum r^n$ converges to $\frac{1}{1-r}$ provided that $|r| < 1$
- This can be proved by calculating the $n$th partial sum: $$s_{n} = 1 + r + r^2 + \dots + r^n$$
- Multiplying both sides by $r$ gives: $$rs_{n} = r + r^2 + \dots + r^n + r^{n+1}$$
- Subtracting these equations gives: $$s_{n} = \frac{1 - r^{n+1}}{1-r}$$
- If $|r| < 1$ then $r^{n+1} \to 0$ so $s_n \to \frac{1}{1-r}$

**Harmonic Series**
- The harmonic series $\sum_{n=1}^\infty{\frac{1}{n}}$ diverges. To see this we estimate some partials sums:
$$s_{2} = 1 + \frac{1}{2}$$
$$s_4 = 1 + \frac{1}{2} +\left( \frac{1}{3} + \frac{1}{4} \right) +> 1 + \frac{1}{2} + \frac{1}{2}$$
$$s_8 = 1+\frac{1}{2} + \left( \frac{1}{3} + \frac{1}{4}  \right) + \left( \frac{1}{5} + \frac{1}{6} + \frac{1}{7} + \frac{1}{8} \right) > 1 + \frac{1}{2} + \frac{1}{2} + \frac{1}{2}$$
- In general, $$s_{2^n} > 1 + \frac{n}{2}$$
- Hence the subsequence $s_{2^n}$ of partial sums is unbounded so does not converge. Hence $(s_n)$ does not converge and hence the series $\sum\frac{1}{n}$ diverges

### Properties of Convergent Series

**Sum Rule**
1. If $\sum a_n$ converges to $s$ and $\sum b_n$ converges to $t$, then $\sum{a_n + b_n}$ converges to $s + t$

**Multiple Rule**
2. If $\sum{a_n}$ converges to $s$ and $\lambda \in \mathbb{R}$, then $\sum{\lambda a_n}$ converges to $\lambda s$

**Sequence Converges to 0**
3. If the series $\sum{a_n}$ converges, then the sequence $(a_n)$ converges to $0$

**Absolute Convergence**
3. If the series $\sum{|a_n|}$ converges, then the series $\sum{a_n}$ converges.

### Comparison Test

**Overview**
- Suppose that $0 \le a_n \le b_n$ for every $n$, then:
	  1. if $\sum{b_n}$ converges then so does $\sum{a_n}$
	  2. if $\sum_{a_n}$ diverges then so does $\sum b_n$

**Proof**
- Let $\sum a_n$ and $\sum b_n$ be two series of non-negative numbers and let the corresponding partial sums be $$s_{n} = a_{0} + a_{1} + \dots + a_{n} \hspace{1em} t_{n} = b_{0} + b_{1} + \dots + b_{n}$$
- Hence $s_{n+1} = s_n + a_n+1 \ge s_n$. Hence $(s_n)$ is an increasing sequence, and so is $t_n$. Now suppose we have $0 \le a_n \le b_n$ for all $n$
- We must have $0 \le s_n \le t_n$ for all $n$

1. If The sequence $t_n$ converges, then it is bounded, so there is a $B$ with $0 \le s_n \le t_n \le B$ for all $n$. Hence the increasing sequence $s_n$ is bounded above and therefore converges, i.e. the series $\sum a_n$ converges.

2. If the sequence $(s_n)$ does not converge, then it diverges to $\infty$ and so is not bounded. It follows that $t_n$ is not bounded and so does not converge. Hence $\sum b_n$ diverges.

### Ratio Test

**Overview**
- If $|a_{n+1}/a_n| \to L$ then:
	1. If $0 \le L < 1$ then the series $\sum a_n$ converges
	2. If $L > 1$ or $L$ is $\infty$ then the series $\sum a_n$ diverges
	3. If $L = 1$ then the test is inconclusive and the series may or may not converge.
- This is often useful when dealing with factorials

### Well-Known Series

**Convergent Series**
1. $$\sum_{n=0}^\infty r^n = \frac{1}{1-r}$$
	- for any $r$ with $|r| < 1$
2. $$\sum \frac{1}{n^k}$$
	- converges for any $k > 1$
3. $$\sum n^k r^n$$
	- converges for $k > 0$ and $|r| < 1$
4. $$\sum_{n=0}^\infty \frac{c^n}{n!} = e^c$$
	- for any $c \in \mathbb{R}$

**Divergent Series
- The series $$\sum \frac{1}{n^k}$$
	- diverges for any $k \le 1$

### Power Series

**Definition**
- A *power series* is a series of the form $\sum a_n x^n$ where it is usual to start the index at $n = 0$.

**Theorem**
- If $\sum a_n R^n$ converges for some $R \ge 0$, then $\sum a_n x^n$ converges for every $x$ with $|x| < R$
- **NOTE** that the assumption includes $R$ but the theorem does not include $x = -R$.

**Proof**
- If the series $\sum a_n R^n$ converges then the sequence $a_n R^n$ converges to $0$ (and so is bounded).
- Hence there is a $B$ with $|a_n R^n| < B$ for every $n$. Now the below holds for all $n$: $$|a_{n}x^n| \le |a_{n}R^n|\times |x/R|^n \le B|x/R|^n$$
- If $|x| < R$ then $\sum|x/R|^n$ is a convergent geometric series, and therefore $\sum|a_n x^n|$ converges by the **Comparison Test**. It follows that $\sum a_n x^n$ converges by **absolute convergence**.

**Radius of Convergence**

- We say that $R \ge 0$ is the *radius of convergence* of a power series $\sum a_nx^n$ if the series converges whenever $|x| < R$ and diverges whenever $|x| > R$.
- If the series converges for all $x$, we say the radius of convergence is $\infty$

- If the power series $\sum a_n x^n$ has radius of convergence $R$, it defines a function $f : (-R, R) \to \mathbb{R}$ given by $$f(x) = \sum_{n=0}^\infty a_{n}x^n$$
	- for all $x \in (R, -R)$.

**Finding Radius of Convergence**
- We can use the ratio test to find the radius of convergence.
- For example, the power series $\sum x^n/n$
	- With $a_n = x^n/n$ we have: $$|\frac{a_{n+1}}{a_{n}}| \to |x|$$
	- The ratio test tells us that the series converges if this limit is less than 1, i.e. if $|x| < 1$ then the series converges.
	- Hence the radius of convergence is $1$

### Properties of Power Series

**Properties of Power Series**
- Let: $$f(x) = \sum_{n=0}^\infty a_{n}x^n \hspace{1em} x \in (-R_{1}, R_{1})$$ $$g(x) = \sum_{n=0}^\infty b_{n x^n} \hspace{1em} x \in (-R_{2}, R_{2})$$
- where $R_1, R_2 > 0$ and $R$ be the minimum of $R_1, R_2$
- Then:
	1. If $f(x) = g(x)$ then for all $x \in (-R, R)$ then $a_n = b_n$ for each $n$
- Also for any $x \in (-R, R)$:
	2. **Sum Rule** $$f(x) + g(x) = \sum_{n=0}^\infty(a_{n} + b_{n})x^n$$
	3. **Multiple Rule** $$\lambda f(x) = \sum_{n=0}^\infty \lambda a_{n} x^n$$
		- for any $\lambda \in \mathbb{R}$
	4. **Product Rule** $$f(x)g(x) = \sum_{n=0}^\infty(a_{0}b_{n} + a_{1}b_{n-1} + \dots + a_{n-1}b_{1} + a_{n}b_0)x^n$$
**General Binomial Theorem**
- The following result contains an important example of a power series:
- For any rational number $q$: $$(1+x)^q = \sum_{n=0}^\infty \begin{pmatrix}
q \\n
\end{pmatrix}x^n \hspace{2em} x \in (-1,1)$$
- where $$\begin{pmatrix}
q \\ n
\end{pmatrix} = \frac{q(q-1)\dots(q- (n-1))}{n!}$$
- (generalised form of $q$ choose $n$)

## 3.4 Decimal Representation of Real Numbers

### Repeating Decimals

**Representation of Real Numbers**
- If $a_1, a_2, ...$ is a sequence of decimal digits so that each $a_i$ belongs to $\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}$, then $.a_1 a_2 a_3 ...$ denotes the real number $$\frac{a_{1}}{10} + \frac{a_{2}}{10^2} + \frac{a_{3}}{10^3} + \dots$$
- This sum exists as we have $a_n/10^n \le 9/10^n$ for each $n$.
- Now the series $\sum 1/10^n$ converges (geometric series), so $\sum 9/10^n$ converges. It follows on from the Comparison Test that $\sum a_n/10^n$ converges.

- It is clear that a *terminating decimal* represents a rational number since $$.a_{1}a_{2}\dots a_{n} = \frac{a_{1}}{10} + \frac{a_{2}}{10^2} + \dots + \frac{a_{n}}{10^n}$$
- The general form of a *repeating* decimal is $$.a_{1}a_{2}\dots a_{m}b_{1}b_{2}\dots b_{n}b_{1}b_{2}\dots b_{n}\dots$$ which is denoted by $.a_1a_2...a_m\dot{b_1}\dot{b_2}...\dot{b_n}$

**Repeating Decimal as Rational Number**

- A *repeating* decimal represents a rational number and can be expressed as a quotient of two integers by summing an appropriate geometric series.

- We can write $.a_1a_2...a_m$ as a rational number, and write the repeating component as $$\frac{b}{10^i} + \frac{b}{10^{i+n}} + \frac{b}{10^{i+2n}} + \dots = \frac{b}{10^i}\left( 1 + \frac{1}{10^n} + \frac{1}{10^{2n}} + \dots \right)$$
- Hence it is clear that the repeating components is also a rational number by the geometric series.

**Terminating Decimal as Non-Terminating Decimal**
- We can also represent any terminating decimal as a non-terminating decimal
- For example $0.4\dot{9} = 0.5$
 $$0.4\dot{9} = \frac{4}{10} + \frac{9}{10^2} + \frac{9}{10^3} + \dots = \frac{4}{10} + \frac{9}{10^2}\left( 1 + \frac{1}{10} + \frac{1}{10^2} + \dots \right)$$
 $$ =\frac{4}{10} + \frac{9}{10^2}\cdot \frac{10}{9} = \frac{4}{10} + \frac{1}{10} = \frac{1}{2} $$

**Irrational Numbers as Non-Repeating Non-Terminating Decimals**

- Irrational numbers are represented by decimal expansions which do not terminate or repeat

- If $x$ is not an integer, then it lies between two consecutive integers $a_0$ and $a_0 + 1$. 
- Now divide the interval between these two integers into 10 equal parts. If $x$ is not on one of the division points then it must lie between two consecutive subdivision points. Hence we have: $$a_{0} + \frac{a_{1}}{10} < x < a_{0} + \frac{a_{1} + 1}{10}$$
- where $a_1 \in \{0, 1, ..., 9\}$. 
- We can continue dividing the interval containing $x$ into 10 equal subintervals again: $$a_{0} + \frac{a_{1}}{10} + \frac{a_{2}}{10^2} < x < a_{0} + \frac{a_{1}}{10} + \frac{a_{2} + 1}{10^2}$$

- Continuing in this way, we obtain two sequences of finite decimals each converging to $x$, one increasing from below and the other decreasing from above.
- By repeating this procedure sufficiently many times, the decimal expansion of $x$ can be obtained to any desired degree of accuracy.

**Rational Numbers as Repeating Decimals**

- The decimal expansion of a rational number $r/s \in (0,1)$ can be computed using the division algorithm (*long division*)

- Dividing $10r$ by $s$ we have: $$10r = s q_{1} + r_{1} \hspace{2em} \text{where} \space 0 \le r_{1} < s$$
- Repeatedly multiplying remainders by $10$ and dividing by $s$ produces sequences $q_1, q_2, ...$ and $r_1, r_2, ...$ with $$10r_{i} = s q_{i+1} + r_{i+1} \hspace{2em} \text{where} \space 0 \le r_{i} < s$$
- Hence we have: $$\frac{r_{i}}{s} = \frac{q_{i+1}}{10} + \frac{1}{10} \frac{r_{i+1}}{s}$$
- for each $i$. Now for any $n$ we have $$\frac{r}{s} = \frac{q_{1}}{10} + \frac{1}{10}\left( \frac{q_{2}}{10} + \frac{1}{10} \frac{r_{2}}{s} \right) = \frac{q_{1}}{10} + \frac{q_{2}}{10} + \dots + \frac{q_{n}}{10^n} + \frac{1}{10^n} \frac{r_{n}}{s}$$
- Also each $q_i$ is one of the digits $0, 1, ..., 9$.
- If some stage we obtain a remainder $r_n = 0$, we get $r/s$ as a terminating decimal.
- Otherwise, since there are only finitely many values for the remainders, the sequence $r_1, r_2, ...$ must contain repetitions. Once we reach a point where $r_n = r_m$ for some $m < n$, we get the quotient and remainder are the same as before, so the decimal expansion is repeating.
