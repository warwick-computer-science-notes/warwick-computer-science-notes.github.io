# CS130 Revision Notes

## 1. Sets and Functions

### Introduction to Sets

**Def**. A set is an **unordered collection** of mathematical objects that is *uniquely characterised by their elements*
* This means that order does not matter: $\{a, b\} = \{b, a\}$
* This means that duplicates do not count: $\{a, b\} = \{a, a, b\}$

**Def**. The *cardinality* of a set is the size of the set, i.e. the number of elements in the set

Common sets in maths are:
* Natural Numbers - $\mathbb{N}$ (includes 0)
* Integers - $\mathbb{Z}$
* Rational Numbers - $\mathbb{Q}$
* Real Numbers - $\mathbb{R}$
* Complex Numbers - $\mathbb{C}$
	
All of these sets are infinite sets, but not all infinities are the same. 

We can define a set to be countably infinite if there exists a one-to-one mapping between every natural number and every element in the set

The cardinality of $\mathbb{N}$, $\mathbb{Z}$ and $\mathbb{Q}$ are the same, hence all of these sets are countably infinite.
* $\mathbb{Z}$ - We can traverse 0, then -1 and 1, then -2 and 2, and so on and so forth.
* $\mathbb{Q}$ - We can think of this a pair of integers such that the denominator is not 0, so it represents a 2D-coordinate plane. We can traverse this coordinate plane in a spiral formation, hitting every possible rational number.
* $\mathbb{R}$ - The cardinality of $\mathbb{R}$ is uncountably infinite, which is strictly greater than the cardinality of the other sets. This is proved using Cantor's Diagonalisation Argument

#### Basic Set Operations

**Def**. Elements can be part of a set. The statement $a \in A$ means that $a$ is an element of the set $A$.

Examples:
* We have $1 \in \{1, 2, 3\}$
* But we do not have $2 \in \{4, 5\}$

**Def**. Sets can be also a subset of another set. The statement $A \subseteq B$ means that $A$ is a subset of $B$, which is the same as "every element of $A$ is an element of $B$". Formally, this is written as

$$A\subseteq B \iff \forall x(x \in A \to x \in B)$$

**Def**. There is also the proper subset operation, $\subset$, which is equivalent to 

$$A \subseteq B \land A \ne B$$

* Only difference is, a set cannot be a proper subset of itself

If a set $X$ has $n$ elements, there are $2^n$ subsets, and $2^n - 1$ proper subsets.

#### Empty Sets

The empty set is a set that contains no elements, written as $\emptyset$
* tip: The empty set is a subset of any set.
* p.s. A set cannot be an element of itself (i.e. $X \notin X \space \forall X$)

#### Set Builder Notation

**Set-Roster** notation is a common way of representing sets, by listing out the elements in the set.
* E.g. $\mathbb{N} = \{0, 1, 2, ...\}$

**Set-Builder** (set compression) notation is another way of representing sets. The general form of this is:

$$S = \{x \space |\space  ...\}$$

where the $|$ is read as "such that". Below are some examples:
* E.g. $\{(-1)^n : n \in \mathbb{N}\} = \{-1, 1\}$
* E.g. $\{k^2 : k \in \mathbb{Z}\} = \{k^2 : k \in \mathbb{N}\}$
* E.g. $\{3a + 7b : a, b \in \mathbb{Z}\} = \mathbb{Z}$

### Finite Sequences

**Def**. $X^n$ is the set of all ordered sequences of length $n$ elements in $X$
* E.g. $X = \{a, b, c\}$, so $X^2 = \{aa, ab, ac, ba, bb, bc, ca, cb, cc\}$
* Most of the time, the tuple brackets are included but sometimes it is possible to omit it.
* The elements of $X^n$ are ordered sequences of elements in $X$, also known as a tuple.

For any set $X$, $|X^n| = |X|^n$
* $X^n = \{(x_0, x_1, ..., x_n) : x_0, x_1, ..., x_n \in X\}$

Special Case: $X^0 = \{()\}$, which is a set containing an empty sequence
* This makes sense due to the law of cardinality: $|X^n|$ = $|X|^n$, so $|X^0| = |X|^0 = 1$
* Reason: 1 is the multiplicative identity so your base of multiplying is 1

Hence, $\mathbb{Z}^2$ is the set of all possible integer coordinates on a grid
* $\mathbb{R}^2$ is the entire cartesian plane.

### Interval Notation

**Def**. The closed interval is defined as $[a;  b] = \{x : a \le x \le b\}$

**Def**. Similarly, the open interval is defined as $(a;b) = \{x : a<x<b\}$
* Closed and open interval notation can be combined, e.g. $[0, 3)$
* Intervals can also be raised to a power: $[0, 1]^2 = \{(x, y) : x, y \in \mathbb{R}, 0 \le x \le 1, 0 \le y \le 1 \}$, which is the unit square

### Functions

**Def**. A function is a **mapping** from a **domain** to a **codomain** satisfy the properties below:
* Every input in the domain must map to an output in the codomain
* Every input must map to exactly one output

Some key definitions are:
* **Domain**: The set of inputs to the function
* **Codomain**: The set of possible outputs to the function that contains the range, can be thought of as the **type** of the output
* **Range**: The literal set of outputs

For example, the function $f(x) = \pm\sqrt{1-x^2}$ is not a function because one $x$ value maps to multiple $y$ values, e.g. $f(0) = \pm 1$

However, the function $g(x) = \sqrt{1-x^2}$ is a function because one $x$ value maps to exactly one $y$ value, provided that we choose a suitable domain, e.g. $-1 \le x \le 1$. In this case, the range would be $0 \le x \le 1$, or the interval $[0;1]$
* E.g. if the domain was $(-1;1)$, the range would be $(0;1]$.
* E.g. if the domain was $\{-1, 0, 1\}$, the range would be $\{0, 1\}$

#### Definition of a Function

If there is a rule that assigns to every $x \in X$ an unambiguously determined $y \in Y$, then we say there is a function from $X$ to $Y$. The notation is: $f: X \to Y$

Some key terminology:
* $X$ is the domain, $Y$ is the codomain
* Range = $\{f(x) : x \in X\} \subseteq Y$

E.g. to make the unit circle a function:
* $f(x) = \sqrt{1-x^2}$
* $f : [-1;1] \to [0;1]$
* Other possible codomains are $\mathbb{R}$, $\mathbb{R_+}$, $\mathbb{R_{\ge 0}}$ (the last one is more precise, use that)
* It happens to be that $[0;1]$ is also the range

E.g.
* $U$ : the set of all Warwick undergraduate students
* $S$ : the set of all Warwick staff
* $t(u)$ = the personal tutor of $u$, $t : U \to S$

E.g. 
* $D = \{0, 1\}$
* $g(x) = \begin{cases} y & \exists y,x=y0 \\ y & \exists y,x=y1\end{cases}$
* $g : D^n \to D^{n-1}, n \geq 2$
* This function divides the binary number $x$ by 2 by removing the last digit (bitwise right shift)

<br/>

## 2. Logic of Propositions

### Introduction to Propositions

**Def**. A *proposition* is something that can be either true, or false.

**Def**. *Atomic* propositions are denoted by single lowercase letters $p$, $q$ 

**Def**. *Compound propositions* are propositions that contain an operation. Some common operations include:
* $\neg p$ (negation)
* $p \land q$ (conjunction)
* $p \lor q$ (disjunction)
* $p \implies q$ (implication)
* $p \iff q$ (if and only if, equivalence)
* $p \oplus q$ (exclusive or - XOR)
* $m(p, q, r)$ (majority, which is true iff at least two inputs are true)

**Truth table for conjunction**

| $p$ | $q$ | $p \land q$ |
| --- | --- | ----------- |
| F   | F   | F           |
| F   | T   | F           |
| T   | F   | F           |
| T   | T   | T           |

**Truth table for disjunction**

| $p$ | $q$ | $p \lor q$ |
| --- | --- | ---------- |
| F   | F   | F          |
| F   | T   | T          |
| T   | F   | T          |
| T   | T   | T          |
**Truth table for implication**

**Def**. Definition of implication: $p \implies q \iff \neg p \lor q$

| $p$ | $q$ | $p \implies q$ |
| --- | --- | -------------- |
| F   | F   | T              |
| F   | T   | T              |
| T   | F   | F              |
| T   | T   | T              |

### Boolean Functions

**Def**. A boolean function is a function $f : \mathbb{B}^n \to \mathbb{B}$, where $n$ is the number of boolean variables.
* We define $\mathbb{B} = \{F, T\}$, the set of boolean values.

If a boolean function acts on an atomic proposition, there are four possible boolean functions:

| $p$ | $f(p) = F$ | $f(p) = p$ | $f(p) = \neg p$ | $f(p) = T$ |
| :-- | ---------- | ---------- | --------------- | ---------- |
| F   | F          | F          | T               | T          |
| T   | F          | T          | F               | T          |

If there are $n$ atomic propositions as inputs, there are $2^{2^n}$ possible boolean functions
* **Beware:** exponentiation is not associative!

| $p$ | $q$ | $r$ | $m(p,q,r)$ |
| :-- | --- | --- | ---------- |
| F   | F   | F   | F          |
| F   | F   | T   | F          |
| F   | T   | F   | F          |
| F   | T   | T   | ***T***    |
| T   | F   | F   | F          |
| T   | F   | T   | ***T***    |
| T   | T   | F   | ***T***    |
| T   | T   | T   | ***T***    |

**NOTE**. $m(p, q, r)$ is defined to be true when at least 2 inputs are true.
* Notice that 4 outputs are true and 4 outputs are false.

**Truth Table for Equivalence (If and Only If):**

| $p$ | $q$ | $p \leftrightarrow q$ |
| --- | --- | ---------- |
| F   | F   | T          |
| F   | T   | T          |
| T   | F   | T          |
| T   | T   | T          

| $p$ | $q$ | $\neg p$ | $\neg p \lor q$ | $(\neg p \lor q) \leftrightarrow (p \to q)$ |
| :-- | --- | -------- | --------------- | ------------------------------------- |
| F   | F   | T        | T               | T                                     |
| F   | T   | T        | T               | T                                     |
| T   | F   | F        | F               | T                                     |
| T   | T   | F        | T               | T                                     |

$(\neg p \lor q) \leftrightarrow (p \to q)$ is always true (*tautology*)
Hence the definition of implication $p \to q$ is $\neg p \lor q$

**Def.** A proposition is a *tautology* if it is TRUE regardless of the values of atomic propositions.

**Def.** Propositions $A$ and $B$ are *logically equivalent* if $A \leftrightarrow B$ is a *tautology*
* Notation of Logical Equivalence: $A \equiv B$

#### Understanding Logical Implication

**Promise:** Every card has a shape on one side and a pattern on the other side
**Check:** For every card if it has a triangle on one side, then it has stripes on the other side.

* E.g. Card 1 has a triangle, Card 2 has stripes, Card 3 has a circle, Card 4 has zigzags

	* Card 1 must be checked to see if there are stripes on the other side.

	* Card 2 doesn't have to be checked because there are already stripes we can see, so it doesn't matter what shape is on the other side.
		* If the shape revealed is a triangle, the check is successful.
		* If the shape revealed is not a triangle, we don't care.
	
	* Card 3 doesn't have to be checked because a circle is not a triangle so we don't care.

	* Card 4 has to be checked to see if there is a triangle on the other side to disprove the claim.
		* $p \to q$ is the same as $\neg q \to \neg p$ so we need to check if there is NO triangle.

#### Laws of Propositional Logic

**Associativity**
* $(x \lor y) \lor z \equiv x \lor (y \lor z)$
* $(x \land y) \land z \equiv x \land (y \land z)$
* This also applies to XOR, as it is addition modulo 2

**Commutativity**
* $x \lor y \equiv y \lor x$,
* $x \land y \equiv y \land x$

**De Morgan's Laws**
* $\neg(x \lor y) \equiv \neg x \land \neg y$
* $\neg(x \land y) \equiv \neg x \lor \neg y$

**Double Negation**
*  $\neg \neg x \equiv x$

**Excluded Middle Law**
*  $x \lor \neg x \equiv T$, $x \land \neg x \equiv F$

**Distributivity** (two laws)
* $x \lor (y \land z) \equiv (x \lor y) \land  (x \lor z)$
* $x \land (y \lor z) \equiv (x \land y) \lor (x \land z)$

**Absorption** (two laws)
* $x \lor (x \land y) \equiv x$
* $x \land (x \lor y) \equiv x$

**Identity** (two laws)
* $x \lor F \equiv x$
* $x \land T \equiv x$

**Annihilation** (two laws)
* $x \lor T \equiv T$
* $x \land F \equiv F$

**Idempotence** (two laws)
* $x \land x \equiv x$
* $x \lor x \equiv x$

#### Contrapositive of an Implication

**Theorem**. For any two propositions $A$ and $B$, $A \to B \equiv \neg B \to \neg A$
* Sometimes it is easier to prove the contrapositive than the original statement

**Proof:**

$$
\derivation{
\neg B \to \neg A
& \equiv \neg(\neg B) \lor \neg A & \text{using the definition of implication} \\
& \equiv B \lor \neg A & \text{double negation} \\
& \equiv \neg A \lor B & \text{commutativity} \\
& \equiv A \to B & \text{using the definition again} \\
}
$$

</div>

## 3. Logic of Predicates

### Introduction to Predicates

**Def**. A *predicate* a function that maps an input to a boolean value. It is basically an *incomplete* proposition that evalutes to a boolean once you substitute all the dependent values. It **does not** have a truth value.

**Example**: $x < 0$ is a **predicate** as the value of this predicate depends on the value of $x$
* It is **not** a statement as it is not true or false at the moment
* One way of turning this into a statement is by specifying the value of $x$

### Quantifiers

**Quantifiers** can be used on a **predicate** to turn it into a statement. There are two types of quantifiers:
* "For all": $\forall$ (aka. universal quantifier).
	* $\forall x P(x)$ is true iff $P(x)$ is true for all $x$ in the domain.
* "There exists": $\exists$ (aka. existential quantifier). 
	* $\exists x P(x)$ is true iff there is some $x$ in the domain that makes $P(x)$ true.

**Analogy:**
* The universal quantifier (for all) attempts to find a value that is false to disprove the statement.
* The existential quantifier (there exists) attempts to find a value that is true to prove the statement.

#### Examples

**Examples**
* E.g. $\exists x \in \mathbb{Z}, x < 0 = T$
* E.g. $\exists x \in \mathbb{N}, x < 0 = F$
* E.g. $\forall x \in \mathbb{R}, x < 0 = F$
* E.g. $\forall x \in \mathbb{R_{<0}}, x < 0 = T$

**Examples**:

* $(\forall x \space \exists y, \space x = y) = T$ regardless of the set $x, y$ are from because we can select a value of $y$ that is equal to $x$. 

* $(\exists y \space \forall x, \space x = y) = F$, but only when the cardinality of the universe is at least 2, because there is only one value of $y$ but there are multiple values of $x$ that have to be equal to.

* But if $(\exists y \in \{5\} \space \forall x \in \{5\}, \space x = y) = T$ as the universe is a singleton set

* $\forall x \in \emptyset, \phi(x) = T$, because $\forall$ is closely related to $\land$, and the identity of $\land$ is $T$. 

* Similarly, $\exists x \in \emptyset, \phi(x) = F$

* From yesterday's lecture: 

$$[\forall i \in \{1, 2, 3, 4\} \space t(i) \to s(i)] \equiv (t(1) \to s(1)) \land (t(2) \to s(2)) \land (t(3) \to s(3)) \land (t(4) \to s(4))$$

<br/>

**Tabular Example**. Let the rows be labelled $x \in \{a, b, c, d\}$ and the columns labelled $y \in \{1, \cdots, 6\}$. Define:

$$P(x, y) = \text{the cell (x, y) is true}$$

|   | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| a | T | F | T | F | T | F |
| b | F | T | F | T | F | F |
| c | T | T | F | F | T | F |
| d | F | F | T | T | F | F |

From above, we have
* $P(b, 2) \equiv T$
* $\exists x P(x, 2) \equiv T$
* $\exists x P(x, 6) \equiv F$

Some *queries* we could state are:
* $\forall x \exists y, P(x, y) \equiv T$ - for every row, there exists a column that contains True. 
* $\forall y \exists xy,  P(x, y) \equiv F$ - for every column, there exists a row that contains True.
* $\exists x \exists y, \neg P(x, y) \equiv T$ - there exists a cell in the table such that it contains a False.
* $\forall x \forall y, \neg P(x, y) \equiv F$ - all cells contain False.
* $\exists y \forall x, P(x, y) \equiv T$ - there exists a column such that all rows contain True.
* $\exists y \forall x, \neg P(x, y) \equiv T$ - there exists a column such that all rows contain False.

<br/>

**Another example**,

$$
\derivation{
\forall x \in \mathbb{Z} \space (\text{Even}(x) \lor \text{Odd}(x))
& \equiv T \\
& \equiv \forall x \in \mathbb{Z} \space ((\exists y \in \mathbb{Z}, x = 2y) \lor (\exists y \in \mathbb{Z}, x = 2y + 1)) \\
& \equiv \forall x \in \mathbb{Z} \space ((\exists y \in \mathbb{Z}, x = 2y) \lor (\exists u \in \mathbb{Z}, x = 2u + 1)) \\
& \equiv \forall x \in \mathbb{Z} \space \exists y \in \mathbb{Z}, (x = 2y \lor x = 2y + 1) \equiv T \\
}
$$

* Values $u$ and $y$ only exist within the $\exists$ statement, so the two $y$'s are not related at all outside the $\exists$ statement.

* Either or statement will be true, so the disjunction of those statements would be true.

#### Predicate Laws

**Distributive Law:**
$$\exists y \space (Q(y) \lor R(y)) \equiv (\exists y \space Q(y)) \lor (\exists y \space R(y))$$
* This is true because for the LHS to be true, there must be a value of $Q(y)$ or $R(y)$ is true, so either $\exists$ statement must contain the true value, and $T \lor x \equiv T$
* Another explanation: $\exists$ is a multi-or operation, and OR is commutative.

**Note:**
$\forall y \space (Q(y) \lor R(y)) \ne ((\forall y \space Q(y)) \lor (\forall y \space R(y))$

**Example for this**:
* For all $y$, it is *either* even *or* odd, is true.
* But, for all $y$ it is even **OR** for all $y$ it is odd = $F \lor F = F$.

**Negation Laws:**
$$\neg \exists y \space Q(y) \equiv \forall y \space \neg Q(y)$$
$$\neg \forall y \space Q(y) \equiv \exists y \space \neg Q(y)$$

**Negated Implication Law:**
$$\neg (p \to q) \equiv p \land \neg q$$

**Proof:**

$$
\derivation{
\neg (p \to q)
& \equiv \neg (\neg p \lor q) & \text{by definition of implication} \\
& \equiv p \land \neg q & \text{distributing the negation} \\
}
$$

**Example of this:**

$$
\derivation{
\neg \exists y \space (y \ne x \land P(y))
& \equiv \forall y \space \neg (y \ne x \land P(y)) & \text{by negation law} \\
& \equiv \forall y \space (\neg (y \ne x) \lor (\neg P(y))) & \text{by de morgans} \\
& \equiv \forall y \space (y \ne x \to \neg P(y)) & \text{by definition of implication} \\
}
$$

### Unique Existential Quantifier 

**Def**. $\exists! x, P(x)$ is true iff there is **exactly one** $x$ that makes $P(x)$ true. $\exists!$ is the *unique existential quantifier*. It is defined as follows:

$$\exists! x, P(x) :\equiv (\exists x, P(x)) \land (\forall y, y \ne x \implies \neg P(y))$$

**NOTE**. "There exists unique" is not one of the two main quantifiers

**Examples**:

* $\exists ! x : x^2 + 2x + 1 = 0 \equiv T$

* $\exists ! x, P(x)$ means that there exists only one value of $x$ such that $P(x)$ is true

* $\exists ! x : x^2 + 2x+1 = 0 \equiv T$ (x = -1 is the only solution)
* $\exists! x : x^2 - 1 = 0 \equiv F$ (x = 1 or x = -1)

* $\exists! x \space P(x) :\equiv \exists x \space:P(x) \land \forall y \space (y \ne x \to \neg P(y)) \equiv \exists x : P(x) \land \neg \exists y (y \ne x \land P(y))$

<br/>

## 4. Introduction to Proofs

### Examples of Proofs

#### Theorem 1

**Theorem 1**. If $x \in \mathbb{Z}$ and $5x+3$ is odd, then $x$ is even

<div class="proof">

**Proof 1:**

<div class= "proof-body">

Assume $5x+3$ is odd

Then, $5x = (5x + 3) - 3$ is even, because 3 is odd, and the difference between two odd numbers is even.

So, $x = \frac{5x}{5}$ is even because even / odd is even if the result is an integer. $\square$

</div>

</div>

<div class="proof">

**Proof 2:** (by contrapositive)

<div class = "proof-body">

By contrapositive, we try to prove $x$ is odd $\implies$ $5x+3$ is even

Assume $x$ is odd.

Then, $x = 2y + 1$ for some $y \in \mathbb{Z}$

Then, $5x + 3 = 5(2y+1) + 3 = 10y + 8 = 2(5y+4) = 2z$ for some $z \in \mathbb{Z}$

Therefore $5x + 3$ is even. $\square$

</div>

</div>

<br/>

#### Theorem 2

**Theorem 2.** For every $n \in \mathbb{N}$, the integer $1 + (-1)^n(2n-1)$ is divisible by $4$.

<div class="proof">

**Proof.**

<div class="proof-body">

Every natural number is either even or odd, so we consider the two cases separately.

**Case 1:** Suppose $n$ is even. Then $n = 2k$ for some $k \in \mathbb{N}$, and

$$
\derivation{
1 + (-1)^n(2n-1)
&= 1 + (-1)^{2k}(2(2k) - 1) \\
&= 1 + 4k - 1 \\
&= 4k.
}
$$

Therefore the expression is divisible by $4$ when $n$ is even.

**Case 2:** Suppose $n$ is odd. Then $n = 2k+1$ for some $k \in \mathbb{N}$, and

$$
\derivation{
1 + (-1)^n(2n-1)
&= 1 + (-1)^{2k+1}(2(2k+1)-1) \\
&= 1 - (4k + 1) \\
&= -4k.
}
$$

Therefore the expression is divisible by $4$ when $n$ is odd. Since the two cases cover every $n \in \mathbb{N}$, the result follows. $\square$

</div>

</div>

**NOTE**: make sure that all of the cases cover all of the possibilities (cases do not have to be disjoint)

<br/>

#### Theorem 3

**Theorem 3**. $\sqrt{2} \notin \mathbb{Q}$

<div class="proof">

**Proof:** (by contradiction)

<div class="proof-body">

Assume $\sqrt{2} \in \mathbb{Q}$.

Then, $\sqrt{2} = \frac{n}{m}$, $n \in \mathbb{N}$, $m \in \mathbb{N} \setminus \{0\}$.

Without loss of generality, $\gcd(n, m) = 1$.

We have $2 = (\sqrt 2)^2 = \frac{n^2}{m^2}$, so $n^2 = 2m^2$, so $2|n$

So $n = 2k$ for some $k \in \mathbb{Z}$.

But $m^2 = \frac{n^2}{2} = \frac{4k^2}{2} = 2k^2$, so $2|m$, so $\gcd(n,m) > 1$

This is a contradiction!

So $\sqrt{2} \notin \mathbb{Q}$. $\square$

</div>

</div>

<br/>

#### Theorem 4

**Theorem 4a**. $(\exists x \space P(x)) \lor (\exists x \space Q(x)) \equiv \exists x \space (P(x) \lor Q(x))$

**Theorem 4b**. $(\forall x \space P(x)) \land (\forall x \space Q(x)) \equiv \forall x \space (P(x) \land Q(x))$

<div class="proof">

**Proof for second theorem:**

<div class="proof-body">

$$
\derivation{
\text{RHS} 
& \equiv \forall x \space (P(x) \land Q(x)) \\
& \equiv \neg \neg \forall x (P(x) \land Q(x)) & \text{double negation} \\
& \equiv \neg \exists x \space (\neg (P(x) \land Q(x))) & \text{converting } \neg \forall x \space P(x) \text{ into } \exists x \space \neg P(x) \\
& \equiv \neg \exists x \space (\neg P(x) \lor \neg Q(x)) & \text{De-Morgan's law} \\
& \equiv \neg(\exists x \space \neg P(x) \lor \exists x \space \neg Q(x)) & \text{distributing the } \lor \text{ via } \exists \text{ using first theorem} \\
& \equiv \neg \exists x \space \neg P(x) \land \neg \exists x \space \neg Q(x) & \text{De-Morgan's law} \\
& \equiv \forall x \space P(x) \land \forall x \space Q(x) & \text{converting } \neg \exists x \space P(x) \text{ into } \forall x \space \neg P(x) \\
& \equiv \text{LHS } \square
}
$$

</div>

</div>

<br/>

#### Theorem 5

**Theorem 5**. There exists irrational $a$ and $b$ such that $a^b$ is rational.

<div class="proof">

**Proof:**

<div class="proof-body">

We have $(\sqrt{2} ^ {\sqrt{2}}) ^ {\sqrt{2}} = \sqrt{2}^2 = 2$ which is rational.

**Case** $\sqrt{2} ^ {\sqrt{2}}$ is irrational:

<div class = "proof-body">

Then the proof is complete as $a = \sqrt{2} ^ {\sqrt{2}}$ , and $b = \sqrt{2}$, and $a ^ b = 2$ which is rational.

$b$ is irrational by Theorem 3.

</div>

**Case** $\sqrt{2} ^ {\sqrt{2}}$ is rational:

<div class="proof-body">

The proof is also complete as $a = \sqrt{2}$ and $b = \sqrt{2}$, and $b$ is irrational by Theorem 3.

</div>

Hence the proof is complete for both disjoint cases, so the proof is complete. $\square$

</div>

</div>

**NOTE**. We didn't have to find values $a$ and $b$ such that $a^b$ is irrational to prove the theorem

<br/>

## 5. More on Sets

### Set Operations

**Def**. *Set Intersection* takes items that are in both sets. It is formally defined as

$$A \cap B \equiv \{x \space | \space x \in A \land x \in B\}$$

**Def**. *Set Difference* takes items that are in $A$ but not in $B$. It is formally defined as 

$$A \setminus B \equiv \{x \space | \space x \in A \land \neg x \in B\}$$

where $\neg x \in B \equiv x \notin B$. Note that it is not symmetrical, so $A \setminus B \ne B \setminus A$.

**Def**. *Symmetric difference* is the union of the two set differences, which is analogous to the XOR operation in propositional logic. It is defined as

$$A \triangle B = (A \setminus B) \cup (B \setminus A)$$

#### Theorem regarding Symmetric Difference

**Theorem.** $A \triangle B = (A \cup B) \setminus (A \cap B)$.
* **Tip.** To prove two sets are equal, prove that each is a subset of the other.

<div class="proof">

**Proof.**

<div class="proof-body">

**Forward inclusion $(\subseteq)$.**

<div class="proof-body">

Suppose $x \in A \triangle B$. By definition, $x \in (A \setminus B) \cup (B \setminus A)$, so there are two cases.

**Case 1:** $x \in A \setminus B$.

<div class="proof-body">

$$
\derivation{
x \in A \setminus B
&\implies x \in A \land x \notin B \\
&\implies x \in A \cup B \land x \notin A \cap B \\
&\implies x \in (A \cup B) \setminus (A \cap B).
}
$$

</div>

**Case 2:** $x \in B \setminus A$.

<div class="proof-body">

$$
\derivation{
x \in B \setminus A
&\implies x \in B \land x \notin A \\
&\implies x \in A \cup B \land x \notin A \cap B \\
&\implies x \in (A \cup B) \setminus (A \cap B).
}
$$

</div>

Thus, $A \triangle B \subseteq (A \cup B) \setminus (A \cap B)$.

</div>

**Reverse inclusion $(\supseteq)$.**

<div class="proof-body">

Suppose $x \in (A \cup B) \setminus (A \cap B)$. Then $x \in A \cup B$, but $x \notin A \cap B$. Again, there are two cases.

**Case 1:** $x \in A$.

<div class="proof-body">

Since $x \notin A \cap B$, we must have $x \notin B$. Therefore $x \in A \setminus B$, and hence $x \in A \triangle B$.

</div>

**Case 2:** $x \in B$.

<div class="proof-body">

Since $x \notin A \cap B$, we must have $x \notin A$. Therefore $x \in B \setminus A$, and hence $x \in A \triangle B$.

</div>

Thus, $(A \cup B) \setminus (A \cap B) \subseteq A \triangle B$.

</div>

Both inclusions hold, so $A \triangle B = (A \cup B) \setminus (A \cap B)$. $\square$

</div>

</div>

### Laws of Set Operations

**Associativity**
* $(A \cup B) \cup C \equiv A \cup (B \cup C)$
* $(A \cap B) \cap C \equiv A \cap (B \cap C)$

**Commutativity**
* $A \cup B \equiv B \cup A$
* $A \cap B \equiv B \cap A$

**Distributivity**
* $A \cup (B \cap C) \equiv (A \cup B) \cap (A \cup C)$
* $A \cap (B \cup C) \equiv (A \cap B) \cup (A \cap C)$

**Idempotence**
* $A \cup A \equiv A$
* $A \cap A \equiv A$

Now, if $A \subseteq U$, where $U$ is the universal set, then:

**Annihilation**
* $A \cap \emptyset \equiv \emptyset$
* $A \cup U \equiv U$

**Identity**
* $A \cup \emptyset \equiv A$
* $A \cap U \equiv A$

**Analogy**
* $U$ plays the role of $T$ in propositional logic
* $\emptyset$ plays the role of $F$ in propositional logic

From there, we can define the equivalent of "negation" in propositional logic:

**Complement**
* $\bar{A}^U$ = $U \setminus A$

<br/>

### Cartesian Product

**Def**: The cartesian product of sets $A$ and $B$, $A \times B$, is defined as

$$A \times B \equiv \{(a, b) : a \in A \text{ and } b \in B\}$$

**NOTE**. In general, $(a, b) \ne (b, a)$ (except $a = b$), as this is an ordered pair
* $\{a, b\} \equiv \{b, a\}$ because sets are unordered

The set $A \times B \times C$  is defined as the set of ordered triplets from $A, B, C$. It is defined as

$$A \times B \times C = \{(a, b, c) : a \in A, b \in B, c \in C\}$$

* We define it this way, because $(A \times B) \times C$ is generally not the same as $A \times (B \times C)$
* The first one contains elements $((a, b), c)$, and the second one contains elements $(a, (b, c))$

The Cartesian Product is **NOT** commutative
$A \times B \ne B \times A$ in general

<br/>

### Power Set

**Def**. The *power set* of a set $A$ is the **set of all subsets** of $A$. It is defined as

$$2^A = \{X : X \subseteq A\}$$

**Example**. $2^{\{a, b, c\}} \equiv \{\emptyset, \{a\}, \{b\}, \{c\}, \{a, b\}, \{a, c\}, \{b, c\}, \{a, b, c\}\}$

The motivation for this notation is that the number of subsets of a set $A$ is $2^{|A|}$

So for finite sets $A$, $|2^A| = 2^{|A|}$
* This is because there is a binary choice for whether an element is IN, or OUT.
* So the cardinality of the power set is $2$ multiplied $n$ times, where $n$ is the cardinality of the set.

For finite sets $A$ and $B$, we have $|A \times B| = |A| \times |B|$

**NOTE**. $2^{\emptyset} = \{\emptyset\}$

**NOTE**. $2^{2^{\emptyset}} = 2^{\{\emptyset\}} = \{\emptyset, \{\emptyset\}\}$, so $|2^{2^{\emptyset}}| = 2^{2^0} = 2^1 = 2$

<br/>

### Big Intersection and Big Union Operators

**Def**. The **big union** $(\bigcup)$ of sets $X_1, \cdots, X_n$ is defined as

$$\bigcup_{i=1}^n X_i = X_1 \cup X_2 \cup \cdots \cup X_n$$

**Def**. The **big intersection** $(\bigcap)$ of sets $X_1, \cdots, X_n$ is defined as

$$\bigcap_{i=1}^n X_i = X_1 \cap X_2 \cap \cdots \cap X_n$$

This is similar to $\sum$ being the big summation symbol, $1+2+...+n = \sum_{i=1}^n{i}$


#### Example

**Def**. We say $a$ divides $b$, or $a \space| \space b$, if and only if $\exists k \in \mathbb{Z}, b = ak$
* this is equivalent to $b \bmod a = 0$
* also equivalent to $b \equiv 0 \pmod a$

So, $\{k \in \mathbb{Z} : 2\space |\space b\}$ is the set of all even integers

Lets define some new notation:
	$D_a = \{k \in \mathbb{Z} : a \space | \space b\}$
* Using this notation, the above set is $D_2$

Now we have

$$
\derivation{
\{b \in \mathbb{Z} : \forall \text{ prime } a < 7, a | b\}
&= \text{all the multiples of 30} \\
&= \{k \in \mathbb{Z} : 2 \space | \space b \land 3 \space | \space b \land 5 \space | \space b\} \\
&= \{k \in \mathbb{Z} : b \in D_2 \land b \in D_3 \land b \in D_5\} \\
&= D_2 \cap D_3 \cap D_5 \\
&= \bigcap_{a \in \{2, 3, 5\}}{D_a} \\
&= \bigcap{\{D_2, D_3, D_5\}} \\
}
$$

Now, let $P = \{a \in \mathbb{N} : a \text{ is prime} \}$

$$\bigcup_{a \in P}{D_a} = \mathbb{Z} \setminus \{1, -1\}$$

$$\bigcap_{a \in P}{D_a} = \{0\}$$

**Another example**:

$$\bigcup{\{\emptyset, \{1, 2\}, \{\emptyset\}, \{1, \{2\}\}\}} = \{1, 2, \emptyset, \{2\}\}$$

This set contains 4 elements

<br/>

## 6. Relations

### Introduction to Relations

**Def**. A *relation* between sets $A$ and $B$, is a set $R \subseteq A \times B$, denoted

$$
R : A \leftrightarrow B\text{ , i.e. } A \xleftrightarrow{R} B
$$

Alternatively, we write $aRb \iff(a, b) \in R$

**Examples**:

- Divisibility Relation: $\{(a, b) \in \mathbb{Z}^2 : a \space| \space b\}$
- $\{(a, b) \in \{2, 3, 4\} \times \{5, 6, 7, 8\} : a \space | \space b\}$ = $\{(2, 6), (2, 8), (3, 6), (4, 8)\}$

Relations can be depicted as a **bipartite graph** between two sets of nodes, elements in A and elements in B, and by drawing edges where $(a, b) \in R \subseteq A \times B$

E.g. $A = B$ = set of all people

- Parent relation: $P = (a, b) :a$ is a parent of $b \}$
- Grandparent relation: $G = \{(a, b) : (a, c) \in P \land (c, b) \in P$ for some $c\}$
- $aGb \iff \exists c : aPc \land cPb$

#### Relation Composition

**Def**: The composition of two relations $R : A \leftrightarrow B$ and $S : B \leftrightarrow C$ is the relation

$$
R \circ S \equiv \{(a, c) : aRb \land bRc \text{ for some } b \in B\}, \quad \quad (a, b) \in R, (b, c) \in S
$$

**Def**. A relation is said to be **ON** a set if the relation spans between the same set on both sides.

- One copy of the set can be drawn instead of two copies if the relation is **ON** the set.
- If $(a, a) \in R : A \leftrightarrow A, a \in A$, then a "self-loop" can be drawn going from the number to itself.

**Analogy**. Composition of relations is following arrows from the first set in the first relation to the second set in the last relation

**NOTE**. In general, $R \circ S \ne S \circ R$ (except $R = R, \space R : A \leftrightarrow A$)

**Examples**

- Let $R = \{(n, m) \in \{2, 3, ..., 9\}^2 : n = m^2\} = \{(4, 2), (9, 3)\}$

- Let $S = \{(m, k) \in \{2, 3, ..., 9\}^2 : m \space | \space k\} = \{(2, 2), (2, 4), (2, 6), (2, 8), (3, 3), (3, 6), (3, 9), (4, 4), (4, 8), (5, 5), (6, 6), (7, 7), (8, 8), (9, 9)\}$

- Then, $R \circ S = \{(4, 2), (4, 4), (4, 6), (4, 8), (9, 3), (9, 6), (9, 9)\}$

- $S \circ R = \{(2, 2), (4, 2), (3, 3), (9, 3)\}$

  - observe that $R \circ S \ne S \circ R$


Another example is the **less than relation**, which is defined as

$$< : \mathbb{N} \leftrightarrow \mathbb{N}$$

and the **greater than relation**:

$$> : \mathbb{N} \leftrightarrow \mathbb{N}$$

The composition of them, $< \circ >$, relates every natural number to every natural number (e.g. 0 -> 10 and 10  -> 5 so 0 -> 5).

But $< \circ > \space \ne \space > \circ <$, because 0 is not greater than any natural number, so there is no edge coming from 0, but 0 is less than every natural number (exclude 0)

#### Inverse of a Relation

**Def**. The inverse of a relation $R : A \leftrightarrow B$ is the relation $R^{-1} = \{(b, a) : aRb\}$

- e.g. $> = <^{-1}$, $< = >^{-1}$

The empty set is its own inverse: $\emptyset ^{-1} = \emptyset$

The equality relation is its own inverse: $(=^{-1}) = (=)$

$$=_ {A} \space = \{(a, a) : a \in A\}$$

e.g. $(2, 4), (4, 8) \in R^{-1} \circ S$ because 4 divides the square of 2, and 8 divides the square of 2.

**Theorem**. $S^{-1} \circ R^{-1} \equiv (R \circ S) ^{-1}$

- The inverse operator distributes but reverses the order of $R$ and $S$

#### Properties of Relations

Consider a relation $R$ **on** a set $S$, defined as $R : S \leftrightarrow S$

**Def**. A relation $R$ is *reflexive* if every element is related to itself, i.e. 

$$
\forall x \in S : \space xRx
$$

**Def**. A relation $R$ is *symmetric* if $aRb$, then $bRa$, i.e.

$$
\forall x, y \in S : \space xRy \to yRx
$$

- note. $\forall x, y \in S \equiv \forall x \in S, \forall y \in S$

**Def**. A relation $R$ is *anti-symmetric* if we have $aRb$ and $bRa$, then $a = b$, i.e.

$$
\forall x, y \in S : (xRy \land yRx) \to x = y
$$

**Def**. A relation $R$ is *transitive* if $aRb$ and $bRc$, then $aRc$, i.e.

$$
\forall x, y, z \in S : (xRy \land yRz) \to xRz
$$

#### Examples (on $\mathbb{Z}$)

**Consider the relation $x = y$**

- It is reflexive, as every integer is equal to itself
- It is symmetric, as $y = x$, then $x = y$
- It is anti-symmetric, as $x = y \land y = x \implies x = y$ as $x = y \implies x = y$
- It is transitive, as if $x = y \land y = z$, then $x = z$

**Consider the relation $x \le y$**

- It is reflexive, as every integer is less than or equal to itself
- It is not symmetric, as e.g. $5 \le 7$ but $7 \nleq 5$
- It is anti-symmetric, as if $x \le y \land y \le x$ then $x = y$
- It is transitive, as if $x \le y \land y \le z$ then $x \le z$

**Consider the relation $x < y$**

- It is not reflexive, as $x < x \equiv F$
- It is not symmetric, as e.g. $5 < 7$ but $7 \nless 5$
- It is anti-symmetric, as there are no values of $x, y$ such that $x < y \land y > x$, so the vacuous implication holds for all $x, y$
- It is transitive, similar to $x \le y$

**Consider the total relation, every integer is related to every integer:**

$$
xRy \space \forall x, y \in \mathbb{Z} \equiv T \equiv \mathbb{Z}^2
$$

- It is reflexive
- It is symmetric, as all $x$ and $y$ are related
- It is not anti-symmetric, as $5R7 \land 7R5$ but $5 \ne 7$
- It is transitive, as the RHS of the implication is always true

**Consider the relation $x \equiv y \pmod 3$**

- It is reflexive, as $x = x$ for all $x$
- It is symmetric, as $x \bmod 3 = y \bmod 3 \equiv y \bmod 3 = x \bmod 3$
- It is not anti-symmetric, as $5 \equiv 2 \pmod 3$ and $2 \equiv 5 \bmod 3$ but $2 \ne 5$
- It is transitive, as they all share the same remainder

#### Examples (on $2^A$, the power set of $A$)

**Consider the relation $\subseteq$**

- It is reflexive, as $X \subseteq X$ for all $X$
- It is not symmetric, as smaller sets can be a subset of a larger set but the larger set cannot be a subset of the smaller set
- It is anti-symmetric, as if $X \subseteq Y \land Y \subseteq X \equiv X = Y$
- It is transitive, as if $X \subseteq Y$ and $Y \subseteq Z$, every element of $X$ is in $Y$, and every element of $Y$ is in $Z$, so every element of $X$ is in $Z$

### Equivalence and Partial Order Relations

**Def**. A relation $R$ on a set $S$ is an **equivalence** relation if it is

- reflexive,
- symmetric,
- and transitive.

**Def**. A relation $R$ on a set $S$ is a **partial order** if it is 

- reflexive,
- **anti-symmetric**,
- and transitive.

**Def**. A total relation is a partial-order relation if also $\forall x, y \in S, xRy \lor yRx$

**Analogy**. An equivalence relation can be depicted as diving a set into partitions, were each partition has an *equivalence class*

#### Equivalence Relations

Suppose $E$ is an equivalence relation on a set $S$

- Reminder: $E$ is reflexive, symmetric and transitive

**Definition**: $[x] := \{y \in S : xEy\}$ is the **equivalence class** of $x$

- An alternative notation is $[x]_E$, which denotes that the equivalence class is with respect to the equivalence relation $E$
- Equivalence classes form a partition of the set $S$, such that each equivalence class is a **disjoint subset** of the set $S$

<div class="proof">

**Lemma 1:** If $y \in [x]$, then $[y] = [x]$ (for all $x, y \in S$)

**Proof:**

<div class="proof-body">

**Subset direction:**

<div class="proof-body">

Suppose $z \in [y]$. Then $yEz$

Also from $y \in [x]$, we have $xEy$

By transitivity of $E$, $xEy \land yEz \implies xEz$

$\therefore z \in [x], \therefore [y] \subseteq [x]$ *(endcase)*

</div>

**Superset direction:**

<div class="proof-body">

Suppose $z \in [x]$. Then $xEz$

Also from $y \in [x]$, we have $xEy$

By symmetry of $E$, $xEy \implies yEx$

By transitivity of $E$, $yEx \land xEz \implies yEz$

$\therefore z \in [y], \therefore [x] \subseteq [y]$

</div>

$\therefore [y] = [x]$ $\square$

</div>

</div>

<div class="proof">

**Lemma 2:** Either $[x] = [y]$, or $[x] \cap [y] = \emptyset$ (for all $x, y \in S$)

**Proof technique:**

- $P \lor Q \equiv \neg P \to Q \equiv \neg Q \to P$

**Proof:**

<div class="proof-body">

It suffices to show that $[x] \cap [y] \ne \emptyset \implies [x] = [y]$

($Q = [x] \cap [y] = \emptyset$, $P = [x] = [y]$)

Suppose $z \in [x] \cap [y]$

Then $z \in [x] \land z \in [y]$

By Lemma 1, $[z] = [x]$ and $[z] = [y]$

$\therefore [x] = [y]$ $\square$

</div>

</div>

**Theorem:** The equivalence classes of $E$ partition $S$,

i.e. their union is $S$ and they are pairwise disjoint

i.e. $\bigcup \space \{[x] : x \in S\} = S \land \forall x, y \in S, x \ne y \implies [x] \cap [y] = \emptyset$

- Notice that the second statement was already proved in **Lemma 2**
- To prove the first case, $\{[x] : x \in S\} \subseteq S$ and $S \subseteq \{[x] : x \in S\}$

  - The second half is trivial, because $E$ is reflexive, so $x \in [x]$, so every value of $x$ belongs to an equivalence class
	
#### Quotient Sets of Equivalence Relations

Suppose $E$ is an equivalence relation on a set $S$

Then $S \setminus E$, the quotient set of $S$ with respect to the relation $E$,

is $\{[x]_E : x \in S\}$, the set of all equivalence classes with respect to $E$

| Equivalence relation on $\mathbb{Z}$ | Quotient Set                                                                 |
| :----------------------------------- | ---------------------------------------------------------------------------- |
| $x = y$                              | $\{\{x\} : x \in \mathbb{Z}\}$                                               |
| $\mathbb{Z}^2$                       | $\{\mathbb{Z}\}$                                                             |
| $x \equiv y \pmod 3$                 | $\{\{..., -3, 0, 3, ...\}, \{..., -2, 1, 4, ...\}, \{..., -1, 2, 5, ...\}\}$ |

<br/>

## 7. Functions

#### Introduction to Functions

**Def:** A relation $F : X \leftrightarrow Y$ is a function if $\forall x \in X, \exists! \space y \in Y : xFy$
- This means that every value of $x$ is related to one and only one value of $y$
- For such $F$, we write $F(x) = y$ instead of $xFy$

| Example relations                                   | Is a Function?                                   |
| :-------------------------------------------------- | ------------------------------------------------ |
| $\{(x, x^2) : x \in \mathbb{R}\}$                   | Yes                                              |
| $\{(x^2, x) : x \in \mathbb{R}\}$                   | No                                               |
| $A := \{(x^2, x) : x \in \mathbb{R}_{\ge 0}\}$      | Yes, provided the domain is $\mathbb{R}_{\ge 0}$ |
| $A : \mathbb{R} \leftrightarrow \mathbb{R}$         | No                                               |
| $A : \mathbb{R}_{\ge 0} \leftrightarrow \mathbb{R}$ | Yes                                              |
First function: $g : \mathbb{R} \to \mathbb{R}, g(x) = x^2$
Third function: $h : \mathbb{R}_{\ge 0} \to \mathbb{R}, h(x) = \sqrt{x}$

<br/>

#### Function Notation

**Def**. The *image* of a function $f$ under input set $X$ is the **set of possible outputs** from inputs $x \in X$, defined as

$$f(X) = \{f(x) : x \in X\}$$

- E.g. $g(\mathbb{R}) = \{x^2 : x \in \mathbb{R}\} = \mathbb{R}_{\ge 0}$

**Def**. The *inverse image* of a function $f$ under set $Y$ is the **set of possible inputs that have image $Y$**, defined as

$$f^{-1}(Y) = \{x : f(x) \in Y\}$$

- E.g. $g^{-1}([-1;1]) = \{x : -1 \le x^2 \le 1\} = [-1; 1] = g^{-1}([0;1])$

**Def**. The *inverse image* of a function of **value** $y$ is the **set of possible values** that map to $y$, define as

$$f^{-1}(y) = \{x : f(x) = y\}$$

* E.g. $g^{-1}(1) = \{-1, 1\}$

Relating the two *types* of inverse image, we have: 

$$f^{-1}(Y) = \bigcup_{y \in Y}f^{-1}(y)$$

**Def**. A *restricted version* of function $f$ under $X$ restricts the *domain* of $f$ to $X$, defined as

$$f |_X = \{(x, f(x)) : x \in X\}$$

* **NOTE**. $X$ must be included within the domain of $f$
* E.g. $h|_{[0;4]} = \{(x, \sqrt{x}) : 0 \le x \le 4\}$

**Function Composition**. The *composition* of two functions $f$ and $f'$ is written $f \circ f'$ and is defined as 

$$f \circ f'(x) := f'(f(x))$$

for $f : X \to Y$ and $f' : Y \to Z$

* **NOTE**: $f$ is on the inside. This is a module convention and other sources may have it the other way round.


**Example**. If $f(x) = x^2 + 1$, and $f'(x) = x - 1$,
* $f \circ f'(x) = x^2$
* $f' \circ f(x) = (x-1)^2+1 = x^2 - 2x + 2$

#### Sets of Functions

**Def**. We define $X^Y$ as the set of all functions from set $Y$ to set $X$, defined as

$$X^Y := \{ f : Y \leftrightarrow X : f \text{ is a function }\} = \{f : Y \to X\}$$

* $2^X$ is the power set of $X$
* $Y^n$ is the set of all $n$-tuples
* $Y^n = \{(y_1, ..., y_n) : y_1, ... y_n \in Y\}$
* $Y^{\{1, ..., n\}}$ is the set of all functions from $\{1, ..., n\}$ to $Y$

**Example**.

$$
\derivation{
\{Y, N\}^{\{a, b, c\}}
&= \text{set of all functions from } \{a, b, c\} \text{ to } \{Y, N\} \\
&= \{\{(a, N), (b, N), (c, N)\}, \{(a, N), (b, N), (c, Y)\}, \{(a, N), (b, Y), (c, N)\}, ..., \{(a, Y), (b, Y), (c, Y)\}\} \\
}
$$

* There are 8 functions in the set

* This is analogous to $2^{\{a, b, c\}} = \{\emptyset, \{c\}, \{b\}, \{b, c\}, \{a\}, \{a, c\}, \{a, b\}, \{a, b, c\}\}$ which also has 8 elements in the set. 

* The $2$ can be thought of as a binary choice, $\{Y, N\}$.

<br/>

### Types of Functions

**Def**. A function $f: A \to B$ is *injective* (one-to-one) if

$$\forall a, b \in A: a \ne b \implies f(a) \ne f(b)$$

* This means, different elements of $A$ map to different elements of $B$. So there must be at least as many elements in $B$ as in $A$, or $|B| \ge |A|$.

**Def**. A function $f: A \to B$ is *surjective* (onto) if

$$\forall b in B, \exists a \in A : f(a) : f(a) = b$$

* This is the same as $f(A) = B$, or every $b \in B$ is matched.
* Unlike injectivity, two different $a \in A$ can map to the same $b \in B$. But every $b \in B$ must be matched, so we have $|A| \le |B|$.

**Def**. A function $f : A \to B$ is *bijective* (one-to-one correspondence) if it is **both** injective, and surjective.

* We have both $|A| \le |B|$ and $|A| \ge |B|$, so we have $|A| = |B|$.

#### Equinumerous Sets

**Def**. Sets $A$ and $B$ are _equinumerous_, written $A \cong B$ if there exists a bijection $f : A \to B$.

If $f$ is one-to-one (_injective_), there may still be elements in $B$ that are unmatched.
* **Fact:** For every one-to-one function $f : A \to B$, we have $A \cong f(A)$

If $f$ is onto (_surjective_), there may still be elements in $A$ that are unmatched.
* **Fact:** For every onto function $f : A \to B$, there exists a subset $A' \subseteq A$ such that $A \cong B$, $A'$ consists of for each $b \in B$, only one $a \in A$ with $f(a) = b$.

So if $f$ is bjective, all elements are matched one-to-one, so $|A| = |B|$. Equinumerosity means that $A$ and $B$ have the same *cardinality*.

**Theorem**. The equinumerosity relation is *reflexive*, *symmetric*, and *transitive*. 
* **Reflexive:** For every set $A$, $A \cong A$ (Use the identity function $f(a) = a$
* **Symmetric:** If $A \cong B$, then $B \cong A$ (Use $f^{-1}$)
* **Transitive:** If $A \cong B$ and $B \cong C$, then $A \cong C$ (Use $f \circ g$)

**NOTE**. Equinumerosity is *not* an equivalence relation, as there is no set we are **ON**. (The set of all sets is impossible)

However, equinumerosity ($\cong$) is an equivalence relation on a finite universal set.
* $2^U \setminus \cong$ is the set of all sets with a particular size (dividing by cardinality)

**Example:** The equinumerosity relation $\cong$ is an equivalence relation on $2^{\{a, b, c\}}$:

$$(2^{\{a, b, c\}} \setminus \cong) \space = \{\{\emptyset\}, \{\{a\}, \{b\}, \{c\}\}, \{\{a, b\}, \{b, c\}, \{a, b\}\}, \{\{a, b, c\}\}\}$$

<br/>

## 8. Cardinality of Sets

### Countability

**Def**. A set $X$ is:
- *finite* if $X \cong F_n$ for some $n \in \mathbb{N}$ where $F_n := \{0, 1, 2, ..., n-1\}$.
- *countably infinite* if $X \cong \mathbb{N}$.
- *countable* if it is **either** finite or countably infinite.
- *uncountable* if it is not countable

**Facts**.
- $\mathbb{N} \cong \mathbb{N}$
	* **Proof**: $f(n) = n$, $f^{-1}(n) = n$, is a bijection.
- $\mathbb{N} \cong \mathbb{N} \setminus \{0\}$
	* **Proof**: $f(n) = n + 1$, $f^{-1}(n) = n - 1$, is a bijection.
- $\mathbb{N} \cong \{n^2 : n \in \mathbb{N}\} = \{0, 1, 4, 9, 16, 25, 36, ...\}$
	* **Proof**: $f(n) = n^2$, $f(n) = \sqrt{n}$, is a bijection.
- $\mathbb{N} \cong \mathbb{Z}$
	* **Proof Idea**: we alternate 0, -1, 1, -2, 2, -3, 3, ...
- $\mathbb{N} \cong \mathbb{N^2}$
	* **Proof Idea**: by drawing diagonal lines on a coordinate plane
- $\mathbb{N} \cong \mathbb{N}^k$ for all $k \in \mathbb{N} \setminus \{0\}$
	* (proof excluded)
- $\mathbb{N} \cong \mathbb{Q}$
	* (proof excluded)
- $\mathbb{N} \ncong \mathbb{R}$
	* $\mathbb{R}$ is uncountable - proof below

### Cantor's Theorem

**Theorem (Cantor):** For every set $X$, there does not exist an injection $f : 2^X \to X$
* For a finite set $X$ with $|X| = n$, and $f : A \to B$ where $f$ is injective, this implies that $|A| \le |B|$, but this isn't possible as $2^n \nleq n$

<div class="proof">

**Proof (diagonalisation argument):**

<div class="proof-body">

Suppose for contradiction's sake, that $f : 2^X \to X$ is an injection

Let $Z = \{f(Y) : Y \subseteq X \land f(Y) \notin Y\}$

Notice that $Y \subseteq X \equiv Y \in 2^X$, so $f(Y) \in X$. Hence $Z \subseteq X$

Now, we ask the question, is $f(Z) \in Z$?

**Case** $f(Z) \in Z$: 

<div class="proof-body">

Then $f(Z) = f(Y)$ for some $Y : Y \subseteq X \land f(Y) \notin Y$

Because $f$ is an injection, $f(Z) = f(Y) \implies Z = Y$

Then $Z \subseteq Y \land f(Z) \notin Z$

$\therefore f(Z) \notin Z$

</div>

**Case** $f(Z) \notin Z$:

<div class="proof-body">

Since $Z \subseteq X$, and $f(Z) \notin Z$, by the definition of $Z$, we have $f(Z) \in Z$

</div>

In either case, we reach a contradiction.

Therefore, our assumption was wrong, and $f$ does not exist. $\square$

</div>

</div>

<br/>

**Theorem:** $\mathbb{R} \ncong \mathbb{N}$

<div class="proof">

**Proof:**

<div class="proof-body">

Consider $x \in [0; 1)$.

Then $x$ in binary is of the form $0.[0-1]*$, where $[0-1]*$ represents zero or more 0s or 1s. (binary decimal expansion).

By representing the position of each $1$ in the binary decimal expansion of $x$ by a natural number, we can create a _bijection_ between each $x$ and a subset of the natural numbers. 
* E.g. $0.10101$ is related to $\{0, 2, 4\}$ in this bijection.

For any $x \in \mathbb{R}$, consider $g(x) = \{q \in \mathbb{Q} : q < x\}$
* $g(x)$ is a injection, as each set of rational numbers uniquely define any real $x$, as the rational numbers are dense.

We can then establish an injection between the reals and the power set of the naturals.

Hence by using the theorem from above, we can prove $R \ncong N$

</div>

</div>

<br/>

**Lemma 1:** There exists an injection $\mathbb{R} \to 2^\mathbb{N}$.

<div class="proof">

**Proof:** 

<div class="proof-body">

$f(x) = \{g(q) : q \in \mathbb{Q}, q < x\}$, where $g : \mathbb{Q} \to \mathbb{N}$ is a bijection.

</div>

</div>

**Lemma 2:** There exists an injection $2^\mathbb{N} \to \mathbb{R}$.

<div class="proof">

**Proof:** 

<div class="proof-body">

$$
\derivation{
f(X)
&= 0.d_0 d_1 d_2 ... \text{ where }  d_n = \begin{cases} 1 & n \in X \\ 0 & n \notin X \end{cases} \\
&= \sum_{n=0}^\infty d_n * 10^{-n-1}
}
$$

</div>

</div>

**Corollary:** $\mathbb{N} \ncong \mathbb{R}$

<div class="proof">

**Proof:**

<div class="proof-body">

Suppose $h : \mathbb{N} \to \mathbb{R}$ is a bijection.

Then for $f : 2^\mathbb{N} \to \mathbb{R}$ an injection by Lemma 2,

$f \circ h^{-1} : 2^\mathbb{N} \to \mathbb{N}$ is an injection.

But by Cantor's theorem, $2^\mathbb{N} \to \mathbb{N}$ cannot be an injection.

This is a contradicition. $\square$

</div>

</div>

<br/>

**Theorem (Cantor-Schroeder-Bernstein):** If there exist an injection from $A \to B$, and if there exist an injection from $B \to A$, then there exists a bijection $A \leftrightarrow B$.

(proof omitted).

<br/>
	
## 9. Mathematical Induction

### Example

**Theorem**. For all $n \in \mathbb{N}$, $s(n) = \frac{n(n+1)}{2}$

<div class="proof">

**Proof:**

<div class="proof-body">

**Base Case**: $s(0) = 0$ and $\frac{0 (0 + 1)}{2} = 0$

**Inductive Step**:

<div class="proof-body">

Assume $s(n) = \frac{n(n+1)}{2}$ for some $n \ge 0$

$$
\derivation{
s(n+1)
&= s(n) + (n+1) \\
&= \frac{n(n+1)}{2} + (n+1) \\
&= \frac{n(n+1) + 2n + 2}{2} \\
&= \frac{n^2 + 3n + 2}{2} \\
&= \frac{(n+1)(n+2)}{2} \\
&= \frac{(n+1)((n+1) + 1)}{2} \\
}
$$

</div>

Therefore, the hypothesis holds for $s(n+1)$. $\square$

</div>

</div>

<br/>

### Principles of Induction

<div class="proof">

**Principle of weak induction**:

<div class="proof-body">

For any predicate $P$ on $\mathbb{N}$, if we have:
* $P(0)$ is true, and
* For all $n \in \mathbb{N}, P(n) \implies P(n+1)$.

Then we have that for all $n \in \mathbb{N}$, $P(n)$ is true

</div>

</div>

<div class="proof">

**Big Fact:**
* Every non-empty set $X \subseteq N$ has a smallest element.

</div>

<div class="proof">

**Principle of strong induction**:

<div class="proof-body">

For any predicate $P$ on $\mathbb{N}$,
* If $(\forall m < n : P(m)) \implies P(n)$ for all $n \in \mathbb{N}$
* Then $P(n)$ for all $n \in \mathbb{N}$.

</div>

</div>

**Fact**. All three of the above are equivalent.

**Analogy**.
* *weak induction* is saying if $k$ holds, then $k+1$ holds (climbing a ladder)
* *strong induction* is saying if $0...k$ holds, then $k+1$ holds. It allows us to use a stronger assumption.

<br/>

## 10. Graphs

### Introduction to Graphs

**Def**. A graph $G$ consists of a non-empty finite set of vertices $V$ and a collection of edges $E$.
- Directed graph: edges are ordered pairs - $(u, v)$ for $u, v \in V$.
- Undirected graph: edges are sets - $\{u, v\}$ for $u, v \in V$.
- A collection is a set that allows duplicates (but is still unordered)
- With parallel (or multiple) edges: bag of edges
- Without parallel edges: set of edges

**Def**. $u \to v$ means $(u, v) \in E$.
- We say $u$ and $v$ are *adjacent*.
- $u$ and $v$ are the *endpoints* of the edge.
- In directed graphs, $u$ is the _source_ and $v$ is the _target_ or _destination_.
- The edge $u \to v$ is _incident_ on $u$ and on $v$.

**Def**. A _loop_ or _self-loop_ is an edge $u \to u$.

**Def**. The _degree_ of a vertex $v$ is the number of edges incident on $v$, with each loop counted twice. In directed graphs, $\deg(v) = \deg_{in}(v) + \deg_{out}(v)$, where $\deg_{in}$ is the number of incoming incident edges, and $\deg_{out}$ is the number of outgoing incident edges.

**Theorem (The Handshake Lemma)**.
$$\sum_{v \in V} \deg(v) = 2|E|$$

<div class="proof">

**Proof:**

<div class="proof-body">

In the sum $\sum_{v \in V} \deg(v)$, each edge is counted twice, once for each of its two endpoints. $\square$

</div>

</div>

#### Graph Isomorphisms

![isomorphism](../../../Images/Pasted_image_20250415173138.png)

**Def**. An _isomorphism_ between graphs $(V, E)$ and $(V', E')$ is a bijection $f : V \to V'$ such that $\forall u, v \in V : (u, v) \in E \iff (f(u), f(v)) \in E'$.

**Definition:** A graph is _simple_ if it has no parallel edges and no loops.

Up to _isomorphism_, for any $n \ge 1$, there is a unique _simple_ undirected graph on $n$ vertices with $n\choose2$ $= \frac{n(n-1)}{2}$ edges.

This is $K_n$, the _complete_ simple undirected graph on $n$ vertices
(the word _the_ means "up the isomorphism")

![not isomorphic](../../../Images/Pasted_image_20250415173354.png)

**Example:** *the two graphs above are not isomorphic.*

<div class="proof">

**Proof:** (by contradiction)

<div class="proof-body">

Suppose $f : \{1, 2, 3, 4\} \to \{a, b, c, d\}$ is an isomorphism.

For some $V \in \{1, 2, 3, 4\}$, we have $f(v) = a$

Let $V' \ne V$ such that $(V, V')$ is an edge in the first graph.

Then $f(V')$ must be an edge in the second graph.

But there is no edge incident on $a$.

This is a contradiction!

$\therefore$ The two graphs are not isomorphic. $\square$

</div>

</div>

### Graph Terminology and Reachability

In a graph $G = (V,E)$:
- A **walk** is a sequence $(v_0,v_1), (v_1,v_2),\dots,(v_{n-1},v_n)$ such that $v_0, v_1, ..., v_n \in V$, and $(v_0,v_1), (v_1,v_2), \dots, (v_{n-1}, v_n) \in E$. The walk is of length $n$.
- A **path** is a walk without repetitions of edges.
- A **simple path** is a walk without repetition of vertices
- A **tour** is a walk such that $v_0 = v_n$
- A **cycle** is a tour without repetition of edges
- A **simple cycle** is a cycle without repetitions of vertices, except $v_0 = v_n$.

**Reachability Relation**
- $u \to^*v$ means there is a **walk** from $u$ to $v$.
- **Fact:** If there is a walk $u \to*v$ then there is a path $u \to^*v$.

**Proposition:** If $u \ne v$ and $u \to^*v$ then there exists a simple path  from $u$ to $v$.

<div class="proof">

**Proof** (by contradiction):

<div class="proof-body">

Assume $u \to^*v$ and there does not exist a simple path

There must be a shortest walk

But there are no simple paths, so we can cut out a segment of a shortest walk to get an even shorter walk

This is a contradiction!

</div>

</div>

**Theorem:** On the vertices $V$ of any undirected graph $(V,E)$, the reachability relation $\to^*$ is an equivalence relation.

<div class="proof">

**Proof:**

<div class="proof-body">

**Reflexive** - $a \to^*a$, as this is a walk of length 0

**Symmetry** - $a\to^*b \implies b\to^*a$

**Transitive** - Concatenate walks

</div>

</div>

### Eulerian Cycles

**Def**. A cycle is **Eulerian** if it contains every edge in the graph (necessarily exactly one because it is a cycle)

**Theorem (Euler-Hierholzer)**: An undirected graph without isolated vertices has an *Eulerian cycle* iff it is connected and every vertex has even degree.

<div class="proof">

**Proof**

<div class="proof-body">

**Forwards direction:**

<div class="proof-body">
	
Suppose $v_0 \to v_1 \to \dots \to v_k = v_n$ is a an Eulerian cycle.

**Proof for connectiveness:**

<div class="proof-body">

Consider any two vertices $u$, $w$.

Since $u, w$ are not isolated, $u = v_i, w = v_j$ from some $i, j \in \{0, \dots, k-1\}$ because the cycle is Eulerian.

If $i \le j$, then follow the Eulerian cycle from $v_i \to v_j$

Otherwise, the same via $v_k$. $\square$

</div>

**Proof for even degree:**

<div class="proof-body">

Consider any vertex in the graph.

Its degree is twice the number of times it occurs in the Eulerian cycle, because every edge in the graph occurs in the cycle exactly once. $\square$

</div>

</div>

<br/>

**Proof (backwards) direction:** - by induction on $|E|$

<div class="proof-body">

Inductive Hypothesis - The implication is true for all graphs $(V', E')$ such that $|E'| < |E|$ (strong induction)

Since there are no isolated vertices, pick $v_0 \in V$ with an edge $v_0 \to v_1$

Consider any path $\pi = v_0 \to v_1 \to \dots \to v_k$ and $G' = (V, E')$ be the graph obtained from $G$ by removing all edges in $\pi$.

**Claim 1:** If $v_k \ne v_0$, then $\deg_{G'}(v_k)$ is odd. Otherwise, $\deg_{G'}(v)$ is even $\forall v \in V$.

Let $k$ be such that $v_k = v_0$.

This is possible by the first part of **Claim 1**, and because the number of edges is finite.

By the second part of **Claim 1**, let $G_1, \dots, G_n$ be the connected components of $G'$, then the degree of every vertex in any $G_i$ is even.

By the inductive hypothesis, each $G_i$ has an Eulerian cycle $\kappa_i$ provided $G_i$ is not an isolated vertex.

**Claim 2:** $\pi$ visits each $G_i$, so for each $i \in \{1, 2, \dots, n\}$, $\pi$ contains some vertex $u_i$ of $G_i$.

By inserting each Eulerian cycle $\kappa_i$ (for $G_i$ which are not isolated vertices) in $\pi$ at the vertex $u_i$, we obtain an Eulerian cycle in $G$. $\square$

</div>

</div>

</div>

### Types of Graphs

#### Trees, Forests and K-Colourability

**Def**. A **forest** is a graph without proper cycles (length of at least 1)

**Def**. A **tree** is a connected forest

**Def**. A **leaf** is a vertex of degree 1

**Def**. A graph is **$k$-colourable** if there exists a **proper** K-colouring 

$$f : V \to \{1, 2, \dots, k\} \text{ such that } \forall (u,v) \in E : f(u) \ne f(v)$$

**Def**. A graph is **bipartite** if it is 2-colourable.
* $K_{n,m}$ is the **complete bipartite** graph with bipartitions of sizes $n$ and $m$.

#### Planar Graphs

**Def**. A graph is **planar** if it can be drawn without edges crossing.
- *mathematical definition is outside scope of this module*

**Theorem (Kuratowski)**. a graph is planar iff it does not have a subgraph which is isomorphic to a graph obtained from $K_5$ or $K_{3,3}$ by zero or more edge subdivisions.

**Four Colour Theorem**. Every planar graph is 4-colourable

**Euler's Theorem for Planar Graphs:**
$$|V| - |E| + |F| = 2$$
where $|F|$ is the number of faces

**Special Case**. For forests, $|F| = 1$ (obviously forests are planar) so
$$|V| - |E| = 1$$

<br/>

## 11. Partial Orders

### Introduction to Posets

**Def**. A **poset** is a set $X$ with a relation $\preccurlyeq : X \leftrightarrow X$ which is reflexive, antisymmetric and transitive.
- Reflexive: $\forall x : x \preccurlyeq x$
- Anti-symmetric: $\forall x, y : x \preccurlyeq y \land y \preccurlyeq x \implies x = y$
- Transitive: $\forall x, y, z : x \preccurlyeq \land y \preccurlyeq z \implies x \preccurlyeq z$

**Def**. An element $x$ is **maximal** if there is no other element $y \in X$ such that $x \preccurlyeq y$.
- There can be multiple maximal elements

**Def**. An element $x$ is the **greatest** if $\forall y : X: y \preccurlyeq x$.

**Def**. An element $x$ is **minimal** if there is no other element $y \in X$ such that $y \preccurlyeq x$.
- There can be multiple minimal elements

**Def**. An element $y$ is the **least** if $\forall y : X : x \preccurlyeq y$

**Def**. Two elements $x, y$ are **incomparable** when $x \not\preccurlyeq y \land y \not\preccurlyeq x$

**Notation**:
- We write $x < y$ if $x \preccurlyeq y \land x \ne y$
- We write $x <\cdot y$ means "x is covered by y", if $x < y \land \neg\exists z : x < z \land z < y$

#### Examples of Posets

$$(\mathbb{N}\setminus\{0\}, |)$$ 
- The minimal elements are the primes (2, 3, 5, 7, ...)
- There is no least element as there are multiple minimal elements
- There is no maximal element, hence no greatest element.

$$(2^{\{a,b,c\}}\setminus\{\{a,b,c\}\}, \subseteq)$$

- There is only one minimal element, that is $\emptyset$, and that is also the least element.
- The maximal elements are $\{a,b\}, \{a,c\}, \{b,c\}$. Since there is more than one maximal element, there is no greatest element.

#### Hasse Diagrams

- Edges are drawn where one element covers the other
	- do not draw lines inferred by transitivity

- $(\mathbb{Q}, \le)$ fails on a Hasse Diagram, because there are infinitely many rationals between any two given rationals.

#### Products of Partial Orders

Suppose we have two posets $(p_1, \preccurlyeq_1), (p_2, \preccurlyeq_2)$

Product Partial Order:
$$(p_1, p_2) \preccurlyeq_{\text{pr}} (p_1', p_2') \iff p_1 \preccurlyeq_1 p_1' \land p_2 \preccurlyeq_2 p_2'$$
Lexicographical Partial Order:
$$(p_1, p_2) \preccurlyeq_{\text{lex}}(p_1',p_2') \iff p_1\preccurlyeq_1p_1'\lor(p_1=p_1'\land p_2\preccurlyeq_2p_2')$$

*Note that the Lexicographical Ordering preserves Total Ordering (if $\preccurlyeq_1, \preccurlyeq_2$ are total orders, then $\preccurlyeq_{\text{lex}}$ is a total order)*

**Note that:**
- $(\{0,1\}^n, \preccurlyeq_{\text{pr}})$ is the same as the power set partial order
- $(\{0,1\}^n, \preccurlyeq_{\text{lex}})$ is the order of n-digit binary numbers

#### Total Ordering

**Def**. A relation is a **total order** if it is a partial order and there are no incomparable elements
- For all $a, b \in X$, either $a \preccurlyeq b$ or $b \preccurlyeq a$.

<br/>

## 12. Trees

*In this section, we work with undirected simple graphs*

### Lemmas about Graphs

**Lemma 1**. In any connected graph, removing an edge from a cycle keeps the graph connected.

<div class="proof">

**Proof:** 

<div class="proof-body">

Consider removing from a cycle $\kappa$ an edge $e$. 

Suppose $v, w$ are vertices in the graph $G$.

Let $\omega$ be a walk $v \to^*w$ in the original graph $G$. 

If $\omega$ does not contain $e$, $\omega$ is a walk in the new graph $G' = G \setminus \{e\}$.

Otherwise, let $\omega'$ be the walk obtained from $\omega$ by replacing every occurrence of $e$ in $\omega$ by a walk obtained from the cycle $\kappa$ by removing $e$.

Then, $\omega'$ is a walk $v \to^* w$ in $G'$. $\square$

</div>

</div>

**Lemma 2**. In any connected graph, adding a _new_ edge introduces a cycle.

<div class="proof">

**Proof:** 

<div class="proof-body">

Suppose a new edge is $\{u,v\}$. 

Since the graph was connected, there is a walk $\omega = u \to^*v$ in the original graph. 

Then adding $\{u, v\}$ to the end of $\omega$ creates a tour.

We obtain a cycle by repeatedly shortening the tour to eliminate repetitions of edges. $\square$

</div>

</div>

**Lemma 3**. Let $n$ be the number of connected components. (a) $n \ge |V| - |E|$, and (b) if the graph is acyclic, then $n = |V| - |E|$.

<div class="proof">

**Proof:** (by induction on $|E|$)

<div class="proof-body">

**Base Case:** Here $|E| = 0$, so $n = |V| = |V| - |E|$

**Inductive Step:** Consider adding an edge $e$ to a graph $G = (V,E)$.

**Case $(*)$** - Edge $e$ is within a connected component of $G$. 

<div class="proof-body">

Then $n$ in the new graph is the same as in $G$. Also by Lemma 2, (b) does not apply.

</div>

**Case** $(**)$ - Edge $e$ is between two connected components of $G$.

<div class="proof-body">

Then $n$ in the new graph is one less than in $G$. By the inductive hypothesis and the fact that $|V| - (|E| + 1) = |V| - |E| - 1$, we have (a) and (b).

</div>

Both cases hold, so the inductive step holds. $\square$

</div>

</div>
		
### Spanning Tree

**Def**. For a graph $G = (V,E)$, a **spanning tree** is a subgraph $T = (V', E')$ such that $V = V'$ and $T$ is a tree (connected, acyclic graph)

**Theorem**. Every connected graph has a spanning tree.

<div class="proof">

**Proof:** (by induction on $|E|$, and by Lemma 1)

<div class="proof-body">

If $G$ is a tree, we are done.

Otherwise, $G$ must contain a cycle.

<div class="proof-body">

By Lemma 1, we can remove an edge and it would be connected.

By induction, $G'$ would contain a spanning tree.

</div>

</div>

</div>


### Five Definitions of Trees TFAE

**Theorem**. The following statements are equivalent:

1. $G = (V,E)$ is a tree
2. $G$ is acyclic and $|V| - |E| = 1$
3. $G$ is connected and $|V| - |E| = 1$
4. $G$ is connected and removing an edge makes it disconnected
5. $G$ is acyclic and inserting an edge introduces a cycle

<div class="proof">

**Proof:** (by the cycle method)

<div class="proof-body">

**Implication $(1) \implies (2)$**:

<div class="proof-body">

$G$ is acyclic because it is a tree.

It is connected for the same reason, so $|V| - |E| = 1$ by Lemma 3(b). $\square$

</div>

<br/>

**Implication $(2) \implies (3)$**:

<div class="proof-body">

Since $G$ is acyclic, and $|V| - |E| = 1$, by Lemma 3(b), we have that the number of connected components is 1, i.e. $G$ is connected. $\square$

</div>

<br/>

**Implication $(3) \implies (4)$**:

<div class="proof-body">

Let $G'=(V,E')$ be obtained from $G$ by removing an edge.

By Lemma 3(a), the number of connected components $\ge |V| - (|E| - 1) = |V| - |E| + 1$ $\square$.

</div>

<br/>

**Implication $(4) \implies (5)$**:

<div class="proof-body">

$G$ is acyclic by Lemma 1.

Inserting any edge introduces a cycle by Lemma 2. $\square$

</div>

<br/>

**Implication $(5) \implies (1)$**:

<div class="proof-body">

Assume for a contradiction that $G$ is disconnected.

Then we can insert an edge that does not introduce a cycle

This contradicts the second part of $(5)$

So $G$ is connected, thus a tree. $\square$

</div>

<br/>

We formed a closed cycle of implications, so all 5 statements must be equivalent. $\square$

</div>

</div>

<br/>

## 13. Probability
	
### Introduction to Probability

**Def**. A *probability space* is denoted $(\Omega,2^\Omega, P)$, where
- $\Omega$ = samples
- $2^\Omega$ = power set of samples = events
- $P$ = probability function, where $P : 2^\Omega \to \mathbb{R}$

**Probability Axioms**
1. $P(E) \ge 0$ $\forall E$
	- All probabilities are non-negative
2. $P(\Omega) = 1$
	- Probability of sample space is 1
3. $P(E \cup E') = P(E) + P(E'), \forall E, E' : E \cap E' = \emptyset$
	- For $E, E'$ that are disjoint, $P(E \cup E') = P(E) + P(E')$.

**Example:** Rolling a dice
- $\Omega = \{1, 2, 3, 4, 5, 6\}$
- $P(E) = \frac{|E|}{6}$

#### Claims and Theorems about Probability

**Claim 1**: $P(\emptyset) = 0$

<div class="proof">

**Proof:**

<div class="proof-body">

$$
\derivation{
P(\Omega)
&= P(\Omega \cup \emptyset) \\
&= P(\Omega) + P(\emptyset) \\
}
$$

<div class="math-left">

$$\text{So, } P(\emptyset) = 0 \space \space \square$$

</div>

</div>

</div>

**Claim 2:** $P(\bar{E}) = 1 - P(E), \forall E \subseteq \Omega$ where $\bar{E} = \Omega \setminus E$

<div class="proof">

**Proof:** 

<div class="proof-body">

<div class="math-left">

$$P(E \cup \bar{E}) = P(\Omega)$$

$$P(E) + P(\bar{E}) = 1$$

$$P(\bar{E}) = 1 - P(E) \space \space \square$$

</div>

</div>

</div>

**Claim 3:** $P(E \cup F) = P(E) + P(F) - P(E \cap F)$

<div class="proof">

**Proof:** 

<div class="proof-body">

$$
\derivation{
P(E \cup F)
&= P(E \cup (F \setminus E)) \\
&= P(E) + P(F \setminus E) \\
&= P(E \setminus F) + P(E \cap F) + P(F \setminus E) \\
&= [P(E \setminus F) + P(E \cap F)] + [P(F \setminus E) + P(E \cap F)] - P(E \cap F) \\
&= P(E) + P(F) - P(E \cap F) \space \space \square \\
}
$$

</div>

</div>

**Theorem:** $P(E \cup F) \le P(E) + P(F)$

<div class="proof">

**Proof:**

<div class="proof-body">

By claim 3 and axiom 1. $\square$

</div>

</div>

### Conditional Probability

**Def**. Suppose $P(B) > 0$, then the *conditional probability* of $A$ *given* $B$ is

$$P(A|B) := \frac{P(A \cap B)}{P(B)}$$

**Example:**
- $\Omega = \{1,2,3,4,5,6\}$
- $P(E) = \frac{|E|}{6}$
- $A = \{1,2,3,4,5\}$ "not 6"
- $B$ = $\{2,4,6\}$ "even"
- $P(A|B) = \frac{P(A \cap B)}{P(B)} = \frac{P(\{2,4\})}{P(\{2,4,6\})} = \frac{\frac{2}{6}}{\frac{3}{6}} = \frac{2}{3}$
- $P(B|A) = \frac{P(B \cap A)}{P(A)} = \frac{P(\{2,4\})}{P(\{1,2,3,4,5\})} = \frac{\frac{2}{6}}{\frac{5}{6}} = \frac{2}{5}$
- "Prosecutors Fallacy" - $P(A|B) \ne P(B|A)$ in general.

#### Law of Total Probability

**Theorem (law of total probability)**: Suppose $B_1, B_2, ... , B_n$ disjointly partition $\Omega$ and $P(B_i) > 0, \forall i$.

For all events $A$:

$$P(A) = \sum_{i=1}^n{P(A|B_i)P(B_i)}$$

<div class="proof">

**Proof:**

$$
\derivation{
\text{RHS}
&= \sum_{i=1}^n P(A|B_i)P(B_i) \\
&= \sum_{i=1}^n{P(A \cap B_i)} \\
&= P(A \cap B_1 \cup A \cap B_2 \cup \dots \cup A \cap B_n) \\
&= P(A \cap (B_1 \cup B_2 \cup \dots \cup B_n)) \\
&= P(A \cap \Omega) \\
&= P(A) \space \space \square \\
}
$$

</div>

**Example**: "Zoggles"
- $\Omega$ = the set of all zoggles.
- $F_1$ = the zoggles made in factory 1
- $F_2$ = the zoggles made in factory 2
- $X$ = the set of all faulty zoggles
- $P(F_1) = 2P(F_2)$
	* We know that $P(F_1) + P(F_2) = 1$
	* $\therefore P(F_1) = \frac{2}{3}, P(F_2) = \frac{1}{3}$
- **Given:** $P(X|F_1) = 0.2$, $P(X|F_2) = 0.05$
	* $P(X) = P(X|F_1)P(F_1) + P(X|F_2)P(F_2)$
	* $= \frac{1}{5}\times\frac{2}{3}+\frac{1}{20}\times\frac{1}{3}$
	* $=\frac{2}{15} + \frac{1}{60} = \frac{9}{60} = \frac{3}{20} = 0.15$
	
#### Bayes' Rule

**Theorem (Bayes)**. Assume $P(A) > 0$, then we have

$$P(B_i|A) = \frac{P(B_i \cap A)}{P(A)} = \frac{P(A|B_i)P(B_i)}{\sum_{j=1}^n{P(A|B_j)P(B_j)}}$$

where $P(B_i|A)$ is the *posterior* and $P(B_i)$ is the *prior*

**Example:**
* $D$ is the event of having a disease
* $T$ is the event of being tested positive for a disease
* $P(D) = 0.001$
* $P(T|D) = 0.9$
* $P(T|\bar{D}) = 0.01$

**Calculate** $P(D|T)$:

$$
\derivation{
P(D|T)
&= \frac{P(T|D)P(D)}{P(T|D)P(D) + P(T|\bar{D})P(\bar{D})} \\
&= \frac{0.9 \times 0.001}{0.9 \times 0.001 + 0.01 \times 0.999} \\
&= \frac{90}{1089} \\
}
$$

#### Independent Events

**Def**. Events $A$ and $B$ are **independent** if $P(A \cap B) = P(A)P(B)$

A way to think of it, is that knowing $B$ does not influence $A$, or

$$P(A|B) = \frac{P(A\cap B)}{P(B)} = \frac{P(A)P(B)}{P(B)} = P(A)$$

**Example**:
- $\Omega = \{1,2,3,4,5,6\}$
- $A = \{1,2,3,4,5\}$ "not 6"
- $B = \{2,4,6\}$
- $P(A) = \frac{5}{6}, P(B) = \frac{1}{2}$
- $P(A \cap B) = P(\{2,4\}) = \frac{2}{6} = \frac{1}{3}$
- $P(A)P(B) = \frac{5}{6}\times\frac{1}{2} = \frac{5}{12} \ne \frac{1}{3}$
- Hence $A,B$ are not independent.
- $E$ = $\{1, 2\}$ "< 3"
- $P(E) = \frac{2}{6} = \frac{1}{3}$
- $P(B \cap E) = P(\{2\}) = \frac{1}{6}$
- $P(B)P(E) = \frac{1}{2} \times \frac{1}{3} = \frac{1}{6}$
- Hence $E, B$ are independent.
