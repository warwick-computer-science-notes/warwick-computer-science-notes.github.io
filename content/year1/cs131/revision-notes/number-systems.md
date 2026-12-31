# 1. Number Systems

## 1.1 Integers

### Bases

**Binary to Decimal Conversion**
- The string $b_nb_{n-1}\cdots b_2b_1b_0$ of bits represents:
$$(b_n \times 2^n) + (b_{n-1} \times 2^{n-1}) + \cdots + (b_2 \times 2^2) + (b_1 \times 2) + b_0$$
**Decimal to Binary Conversion**
- Divide repeatedly by $2$ to get remainders $r_0, r_1, r_2, \cdots, r_n$
- The binary representation is then $r_nr_{n-1}\cdots r_2r_1r_0$.
- The *last* remainder is the *first* digit of the representation in the new base

**General Conversion Algorithms**
- Convert to base $b$:
	- Let $b > 1$ be an integer. To convert a `base-10` representation to `base-b`, divide repeatedly by $b$, converting the remainders $r_1, r_2, \cdots, r_n$ to digits in base $b$.
	- The base $b$ representation is $r_nr_{n-1}\cdots r_2r_1$
- Convert to base $10$, compute:
$$x_nb^n + x_{n-1}b^{n-1}+\cdots+x^2b^2 + x1b + x_0$$

### Division

**Division Algorithm**
- If $a, b \in \mathbb{Z}, b \ne 0$ then there are unique numbers $q, r \in \mathbb{Z}$ with:
	$$a = qb + r \space \text{and} \space 0 \le r < |b|$$
- $q$ is called the *quotient* and $r$ is the *remainder*

**Greatest Common Divisor**
- If $a$ and $b$ are integers with $a = qb$ for some integer $q$, then we say that *b divides a*, or $b | a$.
- The *greatest common divisor* of two integers is the largest integer which divides them both, denoted $\gcd(m,n)$
- Note that $\gcd(0,n) = n$ for every $n > 0$
- Properties of $\gcd$:
	- $\gcd$ is commutative - $\gcd(a, b) = \gcd(b, a)$
	- $\gcd$ is associative - $\gcd(a, \gcd(b, c)) = \gcd(\gcd(a, b), \gcd(c))$
	- $\gcd$ closely relates to $\text{lcm}$, the lowest common multiple of two numbers: 

	$$\text{lcm}(a,b) = \frac{a \times b}{\gcd(a, b)}$$

**Euclidean Algorithm**

![Screenshot](../../../Images/Pasted_image_20250511165940.png)

```pseudocode
function gcd(a, b):
	while (b != 0):
		if a > b:
			a = a - b
		else:
			b = b - a
	return a
```

### Modular Arithmetic

**Modular Arithmetic**
- Let $n > 1$ be an integer
- We say that two integers $a$, $b$ are congruent modulo $n$ as $a \equiv b \pmod n$ if $a - b$ is an integer multiple of $n$, i.e. $a = b + kn$ where $k$ is an integer

**Operations**
- Two congruences with the same modulus $n$ can be added, subtracted and multiplied just like ordinary equations

### Computer Representation of Integers

**Two's Complement**
- If the binary string representing a positive integer $m$ is known, the string representing $-m$ can be found from the fact:
$$-m \equiv ((2^N - 1) - m) + 1$$
- where $2^N - 1$ is a string of $N$ $1$'s
- Equivalently, we swap $0$'s and $1$'s in the string representing $m$ and then add $1$

## 1.2 Real Numbers

### Real Numbers

**Overview**
- The real numbers $\mathbb{R}$ corresponds to point an infinite straight number line
- Rational numbers belong to the set $\mathbb{Q}$ and have the form $\frac{m}{n}$, $m$,$n$ are integers and $n \ne 0$. We can always choose $m$ and $n$ so that $n \ge 1$ and $\gcd(m,n) = 1$. Note that $\mathbb{Q} \subseteq \mathbb{R}$

**Irrational Numbers**
- **Theorem**: there is no rational number $x$ with $x^2 = 2$
- **Proof**: 
	- Suppose that there is a rational number $x$ with $x^2 = 2$
	- Then we can write $x = \frac{m}{n}$, $m$ and $n$ are integers with $\gcd(m,n) = 1$
	  This gives:
	$$\frac{m^2}{n^2} = 2 \space \text{or} \space m^2 = 2n^2$$
	- Hence $m^2$ is even, so $m$ is even. We can write $m = 2k$ for some integer $k$, which gives $4k^2 = 2n^2$ or $n^2 = 2k^2$. Hence $n^2$ is even so $n$ must be even
	- This is a contradiction as $\gcd(m, n) = 1$ by assumption but we showed that $\gcd(m,n)$ is at least 2.

**Types of Numbers**
- Real numbers that are solutions of polynomial equations with *rational* coefficients are called ***algebraic numbers***
- Real numbers that cannot be solutions of polynomial equations with rational coefficients are called ***transcendental numbers***

**Decimal Expansion**
- Every real number can be thought of the **limit** of a sequence of rational numbers.
- Every real number $x$ has a decimal expansion leading to a sequence of rational numbers converging to $x$
- E.g. $\pi = \lim{(3, 3.1, 3.14, 3.141, 3.1415, 3.14159, \cdots)}$

### Axioms of Real Number System

**Axioms**
1. *Commutativity* - $x + y = y + x$, and $x \times y = y \times x$
2. *Associativity* - $x + (y + z) = (x + y) + z$ and $x \times (y \times z) = (x \times y) \times z$
3. *Distributivity* of $\times$ over $+$ : $x \times (y + z) = x \times y + x \times z$
4. *Additive Identity*: There exists $0 \in \mathbb{R}$ such that $x + 0 = x$
5. *Multiplicative Identity*: There exists $1 \in \mathbb{R}$ such that $x \times 1 = x$
6. *The multiplicative and additive identities are distinct*
7. *Every element has an additive inverse*: There exists $(-x) \in \mathbb{R}$ such that $x + (-x) = 0$
8. *Every non-zero element has a multiplicative inverse*
	- If $x \ne 0$ then there exists $x^{-1} \in \mathbb{R}$ such that $x \times x^{-1} = 1$
9. *Transitivity of ordering* - If $x < y$ and $y < z$ then $x < z$
10. *Trichotomy law* - Exactly one of $x < y$, $y < x$ or $x = y$ is true
11. Preservation of ordering under addition: If $x < y$ then $x + z < y + z$
12. *Preservation of ordering under multiplication*: If $z > 0$ and $x < y$ then $x \times z < y \times z$
13. ***Completeness***
	- Every non-empty subset of $\mathbb{R}$ that is bounded above has a least upper bound (supremum)

**Exercise - Prove** $0 < 1 \in \mathbb{R}$
- By the *trichotomy law*, we have exactly one of $0 = 1$, $0 < 1$ or $0 > 1$ is true
- The *multiplicative and additive identities are distinct* law states that $0 \ne 1$
- Now assume $0 > 1$ for a contradiction.
	- If $0 > 1$ then $0 + (-1) > 0 + (-1)$ by *preservation of ordering under addition*
	- Hence we have $-1 > 0$
	- **Lemma**: $x \times 0 = 0$.
	- **Proof:**
		- $x = x \times 1 = x \times (1 + 0) = x \times 1 + x \times 0$
		- We have $x = x + x \times 0$
		- So $x \times 0 = 0$
	- By the lemma, $(-1)(-1) > (-1)(0)$ by *preservation of ordering under multiplication*
	- Hence we have $1 > 0$. This is a contradiction
- Therefore $0 > 1$ must be false. Hence $0 < 1$ is the only option, so it is true

### More Definitions

**Roots**
- Let $n$ be an integer with $n \ge 1$. For any real number $a \ge 0$ there is exactly one $x \ge 0$ with $x^n = a$. This number $x$ is called the *nth-root* of $a$ and is denoted $a^{1/n}$
- For any $a,b \in \mathbb{R}, a, b \ge 0$ and any integer $n \ge 1$, we have:
$$a < b \iff a^{1/n} < b^{1/n}$$
**Modulus**
$$|x| = \begin{cases} x & \text{if} \space x \ge 0 \\ -x & \text{if} \space x < 0\end{cases}$$
- Note that $|x| = \sqrt{x^2}$ for all real numbers $x$
- **Properties:**
	1. $-|x| \le x \le |x|$
	2. $|xy| = |x||y|$
	3. $|x + y| \le |x| + |y|$ - the triangle inequality
	4. $||x| - |y|| \le |x - y|$

**Upper bound, Lower Bound, Supermum, Infimum**
- *Upper Bound*
	- A real number $u$ is an *upper bound* of $S$ if $x \le u$ for all $x \in S$.
- *Lower Bound*
	- A real number $l$ is a *lower bound* of $S$ if $l \le x$ for every $x \in S$
- *Supremum* (least upper bound)
	- $U$ is the *supermum* of $S$ if $U$ is an upper bound of $S$ and $U \le u$ for every upper bound $u$ of $S$
- Infimum (greatest lower bound)
	- $L$ is the *infimum* of $S$ if $L$ is a lower bound of $S$ and $l \le L$ for every lower bound $l$ of $S$

### Completeness Axiom

**Completeness Axiom**
- The *completeness axiom* of $\mathbb{R}$ states that every non-empty set of real numbers which has a upper bound has a supremum
- We can further show that every non-empty set of real numbers which has a lower bound has an infimum
- One important consequence is the *Archimedean property of the reals*

**Archimedean Property of $\mathbb{R}$**
- If $\epsilon$ is a real number with $\epsilon > 0$ then there is an integer $n > 0$ with $n\epsilon > 1$
- **Proof**
	- Assume that $\epsilon, 2\epsilon, 3\epsilon, 4\epsilon, \cdots$ is bounded above by $1$ for a contradiction
	- $\implies$ $S = \{\epsilon, 2\epsilon, 3\epsilon, \cdots\} \le 1$
	- $\implies$ There **must** be a smallest upper bound $l$ by the *completeness axiom*
	- But for every $n$, $n\epsilon = (n+1)\epsilon - \epsilon \le l - \epsilon$
	- So for every $n$, $l - \epsilon$ is an upper bound of a set. But since $l - \epsilon$ is smaller than $l$, $l$ is not the supremum.
	- This is a contradiction!

**Other consequences**
- Between two distinct real numbers there are both rational and irrational numbers
- Every real number can be represented by a possibly infinite decimal expansion

## 1.3 Complex Numbers

### Complex Numbers

**Overview**
- A complex number is a number of the form $a + ib$  where $i^2 = -1$
- $a$ is the *real part*
- $b$ is the *imaginary part*
- $\mathbb{C}$ is the set of all complex numbers
- Represented by an ordered pair $(a, b)$ of real numbers

**Complex Conjugate**
- The *complex conjugate* of $a + ib$ is defined to be $a-ib$.
- If $z \in \mathbb{C}$, then $\bar{z}$ is the complex conjugate
- In an *Argand Diagram*, taking the complex conjugate reflects the number in the real axis
- Properties:
	1.  $\overline{z+w} = \bar{z} + bar{w}$
	2. $\overline{zw} = \bar{z}\bar{w}$
	3.  $\overline{z/w} = \bar{z}/\bar{w}$
	4.  $\bar{\bar{z}} = z$
	5.  $z \in \mathbb{R} \iff z = \bar{z}$
- Reciprocal of complex numbers:
$$\frac{1}{a+ib} = (\frac{a}{a^2+b^2}) - i(\frac{b}{a^2+b^2})$$
**Polar Form**
- If $x + iy \ne 0$, then we can express it in polar form:
$$x+iy = r(\cos \theta + i\sin\theta)$$
- where $r = \sqrt{x^2+y^2}$ and $\tan \theta = \frac{y}{x}$
- $\theta$ is the *argument* of $x+iy$
- $r$ is the *modulus* of $x+iy$ and is denoted $|x+iy|$
- Properties:
	1. $|z| = |\bar{z}|$
	2. $|z| = \sqrt{z \bar{z}}$
	3. $z\bar{z} = |z|^2$
	4. $|zw| = |z||w|$
	5. $|z + w| \le |z| + |w|$ (the triangle inequality)
	6. $||z| - |w|| \le |z-w|$
- **Multiplying**
$$(\cos \theta + i\sin\theta)(\cos\phi + i\sin\phi) = \cos(\theta+\phi) + i\sin(\theta+\phi)$$

**De Moivre's Theorem**
- For any integer $n$:
	$$(\cos\theta + i\sin\theta)^n = \cos n\theta + i \sin n\theta$$
- Can be proved by induction, then we separately prove the negative case

**Roots of Unity**
- Solutions of $z^n = 1$ are:
$$\cos(\frac{2\pi}{n}k) + i\sin(\frac{2\pi}{n}k)$$
- where $k \in \{0, \cdots, n-1\}$
- There are $n$ solutions

**Fundamental Theorem of Algebra**
- Every polynomial equation of degree $n$ with complex coefficients has exactly $n$ complex solutions, where some of which may be identical
$$a_nz^n + a_{n-1}z^{n-1} + \cdots + a_2z^2 + a_1z + a_0 = a_n(z - \lambda_1)(z-\lambda_2)\cdots(z-\lambda_n)$$
- where $\lambda_1, \lambda_2, \cdots, \lambda_n$ are the roots of the polynomial
