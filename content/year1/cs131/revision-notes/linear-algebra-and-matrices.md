# 2. Linear Algebra and Matrices

## 2.1 Introduction to Vectors

### Introduction

**Vectors**

- Vectors in *two* and *three* dimensional space are defined to be members of the sets $\mathbb{R}^2$ and $\mathbb{R}^3$:
	- $\mathbb{R}^2 = \{(x, y) \space | \space x, y \in \mathbb{R}\}$
	- $\mathbb{R}^3 = \{(x,y,z)\space  | \space x, y, z \in \mathbb{R}\}$
	
- Addition of vectors is defined as component-wise addition:
	$$\textbf{a} = (a_1, a_2), \textbf{b} = (b_1, b_2), \textbf{a + b} = (a_1 + b_1, a_2 + b_2)$$
	- Geometric interpretation: draw vector $\textbf{a}$ from origin, and draw vector $\textbf{b}$ from tip of $\textbf{a}$. The tip to tail vector is $\textbf{a + b}$.
	
- Scalar multiplication is defined as component-wise multiplication by a number
	$$\textbf{a} = (a_1, a_2), \lambda\textbf{a} = (\lambda a_1, \lambda a_2)$$
	- Geometric interpretation: scale the vector $\textbf{a}$ by scale factor $\lambda$

**Position Vectors**
- If $\textbf{p} = (p_1, p_2)$, we identity $P$ as the endpoint of the vector, $(p_1, p_2)$ and $\textbf{p}$ as the position vector of the point $P$.

**Length and Distance**
- If $\textbf{a} = (a_1, a_2)$ then the *length* $|\textbf{a}|$ is:
$$|\textbf{a}| = \sqrt{a_1^2 + a_2^2}$$
- This generalises to three dimensions by adding $a_3^2$ under the square root
- A vector is called a *unit vector* if its length is $1$
- The *distance* between vectors $\textbf{a}, \textbf{b}$ is defined to be $|\textbf{b}-\textbf{a}|$

### Scalar Product

**Overview**
- The *scalar* product of vectors $\textbf{a} = (a_1, a_2) and \textbf{b} = (b_1, b_2)$ is:
$$\textbf{a}\cdot\textbf{b} = a_1b_1 + a_2b_2$$
$$\cos \theta = \frac{\textbf{a}\cdot\textbf{b}}{|\textbf{a}||\textbf{b}|}$$
- where $\theta$ is the angle between the two vectors
- In higher dimensions, the two vectors live on a plane, so $\theta$ always exists
- Two vectors are *orthogonal* or perpendicular if their scalar product is $0$

**In General**
$$\textbf{a}\cdot\textbf{b} = |\textbf{a}||\textbf{b}|\cos \theta$$
- where $\theta$ is the angle between $\textbf{a}$ and $\textbf{b}$

## 2.2 Linear Combinations and Subspaces

### Linear Combinations

**Linear Combinations**

- If $\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_m$ are vectors in $\mathbb{R}^n$ and $\alpha_1, \alpha_2, \cdots \alpha_m$ are real numbers, then any vector of the form:
	$$\alpha_1\textbf{u}_1 + \alpha_2\textbf{u}_2 + \cdots + \alpha_m\textbf{u}_m$$
	
- is called a *linear combination* of $\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_m$
- For example $(5, 3)$ is a linear combination of $(1,0)$ and $(0, 1)$

**Equality of Vectors**
	$\textbf{u} = \textbf{v} \iff |\textbf{u} - \textbf{v}| = 0$
		  $\iff |(u_1, u_2, \cdots, u_n) - (v_1, v_2, \cdots, v_n) = 0$
		  $\iff (u_1 - v_1)^2 + (u_2 - v_2)^2 + \cdots + (u_n - v_n)^2 = 0$
		  $\iff u_1 - v_1 = 0 \land u_2 - v_2 = 0 \land \cdots \land u_n - v_n = 0$
		  $\iff u_1 = v_1 \land u_2 = v_2 \land \cdots \land u_n = v_n$
- Hence *equality of vectors* is defined as the vectors are component-wise equal

### Span and Subspaces

**Span**

- If $U = \{\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_m\}$ is a finite set of vectors in $\mathbb{R}^n$, then the **span** $\text{span} \space U$ is the set of all **linear combinations** of $\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_m$

$$\text{span}\space U = \{\alpha\textbf{u}_1 + \alpha_2\textbf{u}_2 + \cdots + \alpha_m\textbf{u}_m \space | \space \alpha_1, \alpha_2, \cdots, \alpha_m \in \mathbb{R}\}$$
- Examples:
	- If $U = \{\textbf{u}\}$ contains just a single vector, $\text{span} \space U = \{\alpha\textbf{u} \space | \space \alpha \in \mathbb{R}\}$ is the set of all multiples of $\textbf{u}$, i.e. a line
	- In $\mathbb{R}^2$ if $U = \{(1, 0), (0, 1)\}$ then the span of $U$ is $\mathbb{R^2}$ because $(x,y) = x(1,0) + y(0,1)$ for all $x, y \in \mathbb{R}$
	- If $\textbf{u}, \textbf{v}$ are not parallel, $\text{span} \space \{\textbf{u}, \textbf{v}\}$ is the plane containing the two vectors $\textbf{u}, \textbf{v}$ and the origin.

**Subspaces**

- A subspace of $\mathbb{R}^n$ is a non-empty subset $S \subseteq \mathbb{R}^n$ such that:
	1. *Closure under addition*
		- $\textbf{u}, \textbf{v} \in S \implies \textbf{u} + \textbf{v} \in S$
	2. *Closure under scalar multiplication*
		- $u \in S, \lambda \in \mathbb{R} \implies \lambda \textbf{u} \in S$
- It follows by induction on $m$ that if $S$ is a subspace and $\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_m \in S$, then any linear combination of $\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_m$ also belongs to $S$
- Two examples of subspaces of $\mathbb{R}^n$
	- The set containing the *zero vector*, $\{\textbf{0}\}$, is a subspace
		- The zero vector $\textbf{0} = (0, 0, \cdots, 0)$
	- The set $\mathbb{R}^n$ is a subspace

**Properties of Subspaces**
1. Every subspace of $\mathbb{R}^n$ contains the zero vector
2. If $U$ is a non-empty finite subset of $\mathbb{R}^m$, then the span of $U$ is a subspace of $\mathbb{R}^n$ and is called the subspace *spanned* or *generated by* $U$.

## 2.3 Linear Independence

### Linear Independence

**Linear Dependence and Independence**

- A set $\{\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_m \}$ of vectors in $\mathbb{R}^n$ is **linearly dependent** if there are numbers $\alpha_1, \alpha_2, \cdots, \alpha_m \in \mathbb{R}$ that are **not all zero** with:
$$\alpha_1\textbf{u}_1 + \alpha_2\textbf{u}_2 + \cdots + \alpha_m\textbf{u}_m = \textbf{0}$$

- A set is called *linearly independent* if it is not linearly dependent

- A set $\{\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_m\}$ of vectors in $\mathbb{R}^n$ is **linearly independent** if whenever the only solution to the equation
	$$\alpha_1\textbf{u}_1 + \alpha_2\textbf{u}_2 + \cdots + \alpha_m\textbf{u}_m = \textbf{0}$$
- is that each of the coefficients $\alpha_1, \alpha_2, \cdots, \alpha_m$ are equal to $0$.

**Examples**
1. If $\textbf{u} \ne \textbf{0}$, then the set $\{\textbf{u}\}$ is *linearly independent*
	- If $\alpha\textbf{u} = \textbf{0}$ then since $\textbf{u} \ne \textbf{0}$ we must have $\alpha = 0$
2. Any set containing the zero vector is linearly dependent
	- We can set the coefficient of the *zero vector* to any number, and set all the other coefficients to 0.
	- This will give a linear combination of $\textbf{0}$, and there is a non-zero coefficient.

**Theorem:** $2$ vectors $\textbf{u}, \textbf{v}$ are linearly dependent **iff**  $\textbf{u}$, $\textbf{v}$ are multiples of each other (fall onto the same line geometrically)

**Proof:**
- *forwards* direction:
	- *linearly dependent* $\implies$ $\alpha\textbf{u} + \beta\textbf{v} = \textbf{0}$ where $\alpha = 0$ and $\beta \ne 0$ (other way around is also possible, WLOG)
	- $\implies \frac{\alpha}{\beta}\textbf{u} + \textbf{v} = \textbf{0}$
	- $\implies \textbf{v} = -\frac{\alpha}{\beta}\textbf{u}$
- *backwards* direction:
	- $\textbf{u} = \gamma\textbf{v}$ where $\gamma \ne 0$
	- $\textbf{u} - \gamma\textbf{v} = \textbf{0}$
	- So we can choose $\alpha = 1, \beta = -\gamma$ where $\beta \ne 0$
**End**

### Predecessor Theorem

**Theorem**: A set $\{\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_m\}$ of non-zero vectors is linearly dependent **iff** some $\textbf{u}_r$ is a linear combination of its predecessors $\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_{r-1}$

**Proof:**
- *forwards* direction
	- *linearly dependent* $\implies$ $$\beta_1\textbf{u}_1 +\beta_2\textbf{u}_2 + \cdots +\beta_r\textbf{u}_r + \cdots + \beta_m\textbf{u}_m = \textbf{0}$$
	- where $\beta_r$ is the last non-zero coefficient, i.e. $\beta_{r+1}, \cdots, \beta_m = 0$

	- **Claim**: $r \ne 1$ 
	- **Proof:**
		- If $r = 1$, then $\beta_1\textbf{u}_1 + 0\cdot\textbf{u}_2 + \cdots + 0\cdot\textbf{u}_m = \textbf{0}$
		- $\implies \beta_1\textbf{u}_1 = \textbf{0}$
		- $\textbf{u}_1 \ne \textbf{0}$ so $\beta_1 = 0$, this is a contradiction!

	- We can eliminate the redundant vectors: $$\beta_1\textbf{u}_1 + \cdots + \beta_r\textbf{u}_r = \textbf{0}$$
	- Now, dividing by $\beta_r$: $$\frac{\beta_1}{\beta_r}\textbf{u}_1 + \frac{\beta_2}{\beta_r}\textbf{u}_2 + \cdots + \frac{\beta_{r-1}}{\beta_r}\textbf{u}_{r-1} + \textbf{u}_r = \textbf{0}$$
	- Therefore: $$-\frac{\beta_1}{\beta_r}\textbf{u}_1 - \frac{\beta_2}{\beta_r}\textbf{u}_2 - \cdots - \frac{\beta_{r-1}}{\beta_r}\textbf{u}_{r-1} = \textbf{u}_r$$
	- Hence $\textbf{u}_r$ is a linear combination of its predecessors
	
- *backwards* direction
	- $\exists \textbf{u}_r$ s.t. $\textbf{u}_r = \gamma_1\textbf{u}_1 + \gamma_2\textbf{u}_2 + \cdots + \textbf{u}_{r-1}\textbf{u}_{r-1}$
	- Hence: $$1\textbf{u}_r -\gamma_1\textbf{u}_1 - \gamma_2\textbf{u}_2 - \cdots - \gamma_{r-1}\textbf{u}_{r-1} + 0\cdot\textbf{u}_r + \cdots + 0\cdot\textbf{u}_m = \textbf{0}$$
	- There is at least one coefficient that is not 0
	- Hence $\{\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_m\}$ are linearly dependent.
**End**

## 2.4 Basis and Dimension

### Basis

**Basis**
- Let $S$ be a subspace of $\mathbb{R}^n$. A set of vectors is called a *basis* of $S$ if it is a **linearly independent** set which **spans** $S$
- To check if $\{\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_m\}$ is a basis:
	- check linear independence
	- check if it spans $S$
- For example:
	- Check if $\{(1, 0, 0), (0, 1, 0), (0, 0, 1)\}$ is a basis of $\mathbb{R}^3$
		- *Linear Independence*: $$\alpha(1, 0, 0) + \beta(0, 1, 0) + \gamma(0, 0, 1) = \textbf{0}$$
			- $\implies (\alpha, \beta, \gamma) = (0, 0, 0)$
			- $\implies$ they are linearly independent

		- *Span*:
			- $(x, y, z) = x(1,0,0) + y(0,1,0) + z(0, 0, 1)$
			- so they span $\mathbb{R^3}$

**Standard Basis**
- More generally, we define $\textbf{e}_r$ for $1 \le r \le n$ to be the vector with $r$th component $1$ and all other components $0$. The set $\{\textbf{e}_1, \textbf{e}_2, \cdots, \textbf{e}_n\}$ is then a basis for $\mathbb{R}^n$ called the *standard basis*

**Theorem**: Let $S$ be a subspace of $\mathbb{R}^n$. If the set $\{\textbf{v}_1, \textbf{v}_2, \cdots, \textbf{v}_m\}$ span $S$, then for any set of *linearly independent* subset of $S$ contains at most $m$ vectors. 

**Proof**

- Let $\{\textbf{w}_1, \textbf{w}_2, \cdot, \textbf{w}_p\}$ be a linearly independent of subset of $S$. We wish to show that $p \le m$

- Consider a vector $\textbf{w}_1 \in S$. Since the $\textbf{v}$'s span $S$, we can rewrite $\textbf{w}_1 \in S$ as a linear combination of them. 

- Now consider the  set $\{\textbf{w}_1, \textbf{v}_1, \cdots, \textbf{v}_m\}$. It spans $S$ as it contains all the $\textbf{v}$ vectors, which already span S. It is linearly dependent as $\textbf{w}_1$ is a linear combination of the $\textbf{v}$ vectors.

- By the **predecessor theorem**, some $\textbf{v}_i$ is a linear combination of its predecessors $\textbf{w}_1, \textbf{v}_1, \cdots, \textbf{v}_{i-1}$. It follows that the set obtained by removing $\textbf{v}_i$, $\{\textbf{w}_1, \textbf{v}_1, \cdots, \textbf{v}_{i-1}, \textbf{v}_{i+1}, \cdots, \textbf{v}_m\}$ also spans $S$.

- It now follows that the vector $\textbf{w}_2$ is a linear combination of the vectors in this set. Thus, $\{\textbf{w}_2, \textbf{w}_1, \textbf{v}_1, \cdots, \textbf{v}_{i-1}, \textbf{v}_{i+1}, \cdots, \textbf{v}_m\}$ is linearly dependent. Hence some vector must be a linear combination of its predecessors.

- This vector cannot be a $\textbf{w}$ vector since they are linearly independent, so it must be one of the $\textbf{v}$'s. Now we can remove another $\textbf{v}$ and still have a set which spans $S$.

- **Case 1:** *we run out of $\textbf{w}$ vectors*, i.e. $p < m$:
	- the set looks like $\{\textbf{w}_n, \textbf{w}_{n-1}, \cdots, \textbf{w}_1, \textbf{u}\}$.
	- The set still has size $m$, so $p \le m$.

- **Case 2:** we run out of $\textbf{v}$ vectors, i.e. p > m:
	- This process will stop when we run out of $\textbf{v}$'s, and leave some remaining $\textbf{w}$'s which have not been added.
	- That is, we have a spanning set $\{\textbf{w}_r, \cdots, \textbf{w}_2, \textbf{w}_1\}$ where $r < p$. But if this set spans $S$ then we must be able to write $\textbf{w}_p$ as a linear combination of $\{\textbf{w}_r, \cdots, \textbf{w}_2, \textbf{w}_1\}$, which is a contradiction, as the $\textbf{w}$'s are linearly independent!

- Therefore, we must have $p \le m$.
**End**

### Dimension

**Relation to Theorem**
- An important consequence of the above theorem, is that any two *bases* for a subspace $S$ have the same number of elements.
- Suppose that $U = \{\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_p\}$ and $W = \{\textbf{w}_1, \textbf{w}_2, \cdots, \textbf{w}_q\}$ are two bases for $S$.
- Then $U$ spans $S$ and $W$ is a linearly independent subset of $S$ so $q \le p$.
- But $W$ also spans $S$ and $U$ is a linearly independent subset of $S$ so $p \le q$. Hence $p = q$.

**Dimension**
- The *dimension* of a subspace of $\mathbb{R}^n$ is the number of vectors in a basis for the subspace
- We can uniquely *define* the dimension since all bases of the subspace have the same number of basis vectors
- **NOTE** - the standard basis for $\mathbb{R}^n$ contains $n$ vectors, so $\mathbb{R}^n$ has dimension $n$.

### Consequences and Theorems

**Constructing a Basis**
- We can use the **predecessor theorem** to construct a basis for a subspace.
- Let $\{\textbf{v}_1, \textbf{v}_2, \cdots, \textbf{v}_m\}$ be a set of nonzero vectors that span a subspace $S \subseteq \mathbb{R}^n$. Then removing each $\textbf{v}_i$ which is a linear combination of its predecessors will leave a basis for $S$.
- This works because each linearly dependent vector removed is a linear combination of the remaining ones, so the *span is not altered* by the removal.
- Also, the remaining vectors are linearly independent, since none is a linear combination of its predecessors.

**Determining whether a set is a basis**
- When the dimension of a subspace is known, we can decide whether a given set is a basis by counting the number of vectors

- Let $S$ be an $m$-dimensional subspace of $\mathbb{R}^n$, then:
	1. Any subset of $S$ containing more than $m$ vectors is linearly dependent.
	2. A subset of $S$ is a basis **iff** it is a linearly independent set containing *exactly* $m$ vectors.

- **Property (1)** is a consequence of the theorem above.
- **Property (2) Proof:**
	- Conversely, suppose we have a linearly independent subset $\{\textbf{v}_1, \cdots, \textbf{v}_m\}$ of $m$ vectors.
	- Suppose for a contradiction that it is not a basis.
	- Then it does not span $S$, so we can find a vector $\textbf{w} \in S$ which is not a linear combination of the $\textbf{v}$'s.
	- But now the set $\{\textbf{v}_1, \cdots, \textbf{v}_m, \textbf{w}\}$ is linearly independent, which contradicts **Property (1)**.
	- Hence $\{\textbf{v}_1, \cdots, \textbf{v}_m\}$ is a basis.

- In particular $S = \mathbb{R}^n$, we obtain:
- Any subset of $\mathbb{R}^n$ containing more than $n$ vectors is linearly independent. A subset of $\mathbb{R}^n$ is a basis **iff** it is a linearly independent set containing *exactly* $n$ vectors.

**Subspaces of $\mathbb{R}^2$**
1. There is only one $0$-dimensional subspace $\{\textbf{0}\}$
2. A $1$-dimensional subspace is spanned by a single nonzero vector. Hence this corresponds to the straight lines through the origin.
3. There is only one $2$-dimensional subspace -- $\mathbb{R}^2$ itself.

**Subspaces of $\mathbb{R}^3$**
1. $0$-dimensional subspace - $\{\textbf{0}\}$
2. $1$-dimensional subspaces - straight lines through origin
3. A $2$-dimensional subspace is spanned by two linearly independent vectors. Hence this corresponds to planes which contain the origin.
4. There is only one $3$-dimensional subspace -- $\mathbb{R}^3$ itself.

## 2.5 Matrix Algebra

### Introduction to Matrices

**Matrices**
- A *matrix* is a rectangular array of objects.
- A matrix $\textbf{A}$ of order $m \times n$ is an array of numbers arranged in $m$ rows and $n$ columns written as:
$$\textbf{A} = \begin{bmatrix}a_{11}&a_{22}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{m1}&a_{m_2}&\cdots&a_{mn}\end{bmatrix}\space \text{or} \space \textbf{A} = [a_{ij}]_{m\times n}$$

**Row and Column Vectors**
- A $m \times 1$ matrix is a called a *column vector*, while a $1 \times n$ matrix is called a *row vector*
$$\text{Column Vector: }\begin{bmatrix} a_{11}\\ a_{21}\\ \cdots \\ a_{m1}\end{bmatrix}; \hspace{1em}\text{Row Vector: }\begin{bmatrix}b_{11}&b_{12}&\cdots &b_{1n}\end{bmatrix}$$
### Basic Matrix Operations

**Matrix Basics**
- Two matrices $\textbf{A}$ and $\textbf{B}$ are equal if they have the same *order* and all the corresponding elements are equal
- The sum $\textbf{A} + B$ is defined only when $\textbf{A}, \textbf{B}$ have the same order, and is obtained by adding the corresponding elements.
- Scaling a matrix $\textbf{A}$ by a scalar $\lambda$ is obtained by multiplying each element by the scalar
- The *zero matrix* of order $m \times n$ is the $m \times n$ matrix whose elements are all $0$ and is denoted by $\textbf{O}_{m \times n}$

**Properties of Addition and Scalar Multiplication**
1. $\textbf{A} + (\textbf{B} + \textbf{C}) = (\textbf{A} + \textbf{B}) + \textbf{C}$ - associativity of addition
2. $\textbf{A} + \textbf{O} = \textbf{A} = \textbf{O} + \textbf{A}$
3. $\textbf{A} + (-\textbf{A}) = \textbf{O} = (-\textbf{A}) +\textbf{A}$
4. $\textbf{A} + \textbf{B} = \textbf{B} + \textbf{A}$ - commutativity of addition
5. $(\lambda + \mu)\textbf{A} = \lambda\textbf{A} + \mu\textbf{A}$
6. $\lambda(\textbf{A} + \textbf{B}) = \lambda\textbf{A} + \lambda\textbf{B}$
7. $\lambda(\mu\textbf{A}) = (\lambda\mu)\textbf{A}$

**Matrix Multiplication**
- Defined *only* when the number of columns in the first is the same as the number of rows in the second
- If $\textbf{A} = [a_{ij}]_{m\times p}$ and $\textbf{B} = [b_{ij}]_{p \times n}$ then their product is the $m \times n$ matrix $\textbf{AB} = [c_{ij}]_{m \times n}$ where:
	$c_{ij} = \sum_{r=1}^p{a_{ir}b_{rj}} = (a_{i1}, a_{i2}, \cdots, a_{ip}) \cdot (b_{1j}, b_{2j}, \cdots, b_{pj})$
- i.e. the scalar product of the $i$th row vector of $\textbf{A}$ with the $j$th column vevtor of $\textbf{B}$.

![Screenshot](../../../Images/Pasted_image_20250512141233.png)

**Square Matrices**
- A *square matrix* is a matrix with the same number of rows as columns
- In this case we call the $\textbf{A}$ a square matrix of *order* $n$
- If $\textbf{A}, \textbf{B}$ are square matrices of order $n$, then both products $\textbf{A}\textbf{B}$ and $\textbf{B}\textbf{A}$ are defined, but in general the matrices $\textbf{AB}$ and $\textbf{BA}$ are not equal.
- Where the two products are equal, then the matrices are said to *commute*

**Diagonal Elements
- Elements of the form $a_{ii}$ for some $i$.
- A square matrix is called a *diagonal matrix* if all its non-diagonal elements are *zero*
- Notation: $\text{diag}[a_{11}, a_{22}, a_{33}]$

**Identity Matrix**
- A $n \times n$ diagonal matrix whose diagonal elements are all $1$
- Denoted by $\textbf{I}_n$.

**Matrix Exponentiation**
- If $\textbf{A}$ is a square matrix, then the products $\textbf{AA}, \textbf{AAA}, \textbf{AAAA}$ are all defined and are denoted $\textbf{A}^2, \textbf{A}^3, \textbf{A}^4$ etc.
- We also define $\textbf{A}^0$ to be the identity matrix $\textbf{I}$ of the same order as $\textbf{A}$.
- The functions $\exp\textbf{A}$ , $\sin\textbf{A}$ and $\cos\textbf{A}$ can also be defined

**Properties of Matrix Multiplication**
1. $(\textbf{AB})\textbf{C} = \textbf{A}(\textbf{BC})$ - associativity of multiplication
2. Distributive laws
	- $\textbf{A}(\textbf{B} + \textbf{C}) = \textbf{AB} + \textbf{AC}$ 
	- $(\textbf{A} + \textbf{B})\textbf{C} = \textbf{AC} + \textbf{BC}$
3. $\textbf{IA} = \textbf{A} = \textbf{AI}$
4. $\textbf{OA} = \textbf{O} = \textbf{AO}$
5. Index Laws
	- $\textbf{A}^p\textbf{A}^q = \textbf{A}^{p+q} = \textbf{A}^q\textbf{A}^p$
	- $(\textbf{A}^p)^q = \textbf{A}^{pq}$

### Transpose, Determinant, Inverse

**Transpose**
- The *transpose* $\textbf{A}^T$ of a matrix $\textbf{A}$ is obtained by interchanging the rows and columns.
- Thus if $\textbf{A}$ has dimension $m \times n$, then $\textbf{A}^T$ has dimension $n \times m$

**Properties of Transposes**
1. $(\textbf{A}^T)^T = \textbf{A}$
2. $(\textbf{A} + \textbf{B})^T = \textbf{A}^T + \textbf{B}^T$ when $\textbf{A} + \textbf{B}$ exists
3. $(\lambda\textbf{A})^T = \lambda\textbf{A}^T$ for any $\lambda \in \mathbb{R}$
4. $(\textbf{A}\textbf{B})^T =\textbf{B}^T\textbf{A}^T$ when $\textbf{AB}$ exists

**Matrix Inverse**
- If $\textbf{A}, \textbf{B}$ are square matrices of the same order, then $\textbf{B}$ is the inverse of $\textbf{A}$ if:
$$\textbf{AB} = \textbf{I} = \textbf{BA}$$
- If $\textbf{A}$ has an inverse, it is unique. It is denoted $\textbf{A}^{-1}$

**Determinant of a 2x2 Matrix**
- The determinant of a $2 \times 2$ matrix $\textbf{A} = \begin{bmatrix} a & b \\ c & d\end{bmatrix}$ is defined to be the number $ad -bc$ and is denoted by $\det(A)$ or $\begin{vmatrix}a & b \\ c & d\end{vmatrix}$

- A $2 \times 2$ matrix $\textbf{A}$ is *invertible* if and only if its determinant is nonzero. If $\det(\textbf{A} \ne 0$ and $\textbf{A} = \begin{bmatrix} a & b \\ c & d\end{bmatrix}$, then:
$$\textbf{A}^{-1} = \frac{1}{ad-bc}\begin{bmatrix} d & -b \\ -c & a\end{bmatrix}$$

## 2.6 Linear Equations and Elementary Row Operations

### Systems of Linear Equations

**Systems of Linear Equations**
- A system of linear equations can be written in a matrix form $\textbf{A}\textbf{x} = \textbf{b}$, where $\textbf{A}$ contains the coefficients, $\textbf{x}$ contains the variables and $\textbf{b}$ contains the constant on the RHS

**Augmented Matrices**
- A common way to write the system of linear equations $\textbf{Ax} = \textbf{b}$ is using an augmented matrix $[\textbf{A}|\textbf{b}]$

![Screenshot](../../../Images/Pasted_image_20250512143115.png)
![Screenshot](../../../Images/Pasted_image_20250512143243.png)

- We can use **elementary row operations** to solve a system of equations in the *Augmented Matrix* form

### Elementary Row Operations, Row Echelon Form

**Elementary Row Operations**
1. Interchange two rows
2. Multiply a row by a nonzero number
3. Add a multiple of one row to another

**Row Equivalence**
- We say that two matrices $\textbf{A}$ and $\textbf{B}$ are *row equivalent* as $\textbf{A} \sim \textbf{B}$ if $\textbf{A}$ can be transformed to $\textbf{B}$ using a finite (possibly $0$) number of elementary row operations

**Row Echelon Form**
- A matrix is said to be in *row echelon* form if the first nonzero entry in *each row* is **further** to the right than the first nonzero entry in the previous row
- A system of liner equations can be solved using *elementary row operations* to reduce the augmented matrix to row echelon form
- This is possible because in *row echelon form*, there must be a row with all $0$s preceding it and a number at the end, which solves one of the variables. Hence, you can use that variable to calculate all the others, solving the system of linear equations

**Elementary Matrices**
- Elementary row operations can be performed by multiplying a matrix on the left by a suitable "elementary matrix"

![Screenshot](../../../Images/Pasted_image_20250512143804.png)

- More generally we define $n \times n$ elementary matrices as follows:
	1. $\textbf{E}_{ij}$ is obtained from the identity matrix $\textbf{I}$ by interchanging rows $i$ and $j$
	2. If $\lambda \ne 0$ then $\textbf{E}_i(\lambda)$ is obtained from $\textbf{I}$ by multiplying the entries in the $i$th row by $\lambda$
	3. $\textbf{E}_{ij}(\mu)$ is obtained from $I$ by adding $\mu$ times row $j$ to row $i$

- Each elementary matrix is invertible and its inverse is another elementary matrix
	1. $\textbf{E}_{ij}\textbf{E}_{ij} = \textbf{I} = \textbf{E}_{ji}\textbf{E}_{ji}$
		- "swapping two rows twice does nothing"
		- **Inverse:**  $\textbf{E}_{ij}$
	2. $\textbf{E}_i(1/\lambda)\textbf{E}_i(\lambda) = \textbf{I} = \textbf{E}_i(\lambda)\textbf{E}_i(1/\lambda)$
		- "scaling a row by $\lambda$ then by $1/\lambda$ or vice versa does nothing"
		- **Inverse:**  $\textbf{E}_i(1/\lambda)$
	3. $\textbf{E}_{ij}(-\mu)\textbf{E}_{ij}(\mu) = \textbf{I} = \textbf{E}_{ij}(\mu)\textbf{E}_{ij}(-\mu)$
		- "adding $\mu$ lots of row $j$ to $i$ and then subtracting $\mu$ lots of row $j$ from $i$ does nothing"
		- **Inverse:**  $\textbf{E}_{ij}(-\mu)$

### Calculation of Inverses

**Inverse Calculation**
- An important consequence of this is that we can use elementary row operations to **invert** a matrix

- If a sequence of elementary row operations transforms a square matrix $\textbf{A}$ into $\textbf{I}$, then $\textbf{A}$ is invertible and the same sequence transforms $\textbf{I}$ into $\textbf{A}^{-1}$

- Suppose the row operations applied to $\textbf{A}$ correspond to elementary matrices $\textbf{E}_1, \textbf{E}_2, \cdots, \textbf{E}_n$ where $\textbf{E}_1$ is applied first. Then: $$\textbf{E}_n\textbf{E}_{n-1}\cdots\textbf{E}_2\textbf{E}_1\textbf{A} = \textbf{I}$$
- Let $\textbf{E} = \textbf{E}_n\textbf{E}_{n-1}\cdots\textbf{E}_2\textbf{E}_1$, so $\textbf{EA} = \textbf{I}$
- Since $\textbf{E}$ is a product of invertible matrices, it can be shown to have an inverse $\textbf{E}^{-1}$. Now: $$\textbf{AE} = \textbf{IAE} = (\textbf{E}^{-1}\textbf{E})\textbf{AE} = \textbf{E}^-1(\textbf{EA})\textbf{E} = \textbf{E}^-1\textbf{IE} = \textbf{E}^-1\textbf{E} = \textbf{I}$$
- Hence $\textbf{A}$ is invertible and: $$\textbf{A}^{-1} = \textbf{E} = \textbf{E}_n\textbf{E}_{n-1}\cdots\textbf{E}_2\textbf{E}_1$$
- We can find $\textbf{A}^{-1}$ by applying the same row operations to the identity matrix $\textbf{I}$.

## 2.7 Determinants and Inverse Matrices

### Determinant of a 3x3 Matrix

**Determinants**
- The determinant of a $3 \times 3$ matrix $\textbf{A}$ is denoted by:
	$$\det(\textbf{A}), \hspace{1em} |\textbf{A}|, \hspace{1em} \text{or} \space \begin{vmatrix}a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix}$$
- and is defined to be the number

$$a_{11}\begin{vmatrix}a_{22} & a_{23} \\ a_{32} & a_{33}\end{vmatrix} - a_{12}\begin{vmatrix}a_{21} & a_{23} \\ a_{31} & a_{33}\end{vmatrix} + a_{13} \begin{vmatrix}a_{21} & a_{22} \\ a_{31} & a_{32}\end{vmatrix}$$
- Each of these three terms is the product of an element in the first row of $\textbf{A}$ with the determinant obtained by deleting the row and column of $\textbf{A}$ containing that element, in an *alternating signs pattern*

- This above formula is called *"determinant expanding by the first row*" as you delete terms from the `first row`
- In fact, you can use terms from any row, hence *expanding by any row* gives the same result for the determinant

- The *sign pattern* follows the matrix: $$\begin{bmatrix}+ & - & + \\ - & + & - \\ + & - & +\end{bmatrix}$$
- **NOTE**: $|\textbf{A}^T| = |\textbf{A}|$, so we can expand by either row or column
- Hence we often expand by the row or column with the most zeroes to eliminate the most calculations

### Minors and Cofactors

**Minors**
- If $\textbf{A} = [a_{ij}]$ is a $n \times n$ matrix, then the $ij$th minor $\textbf{M}_{ij}$ of $\textbf{A}$ is defined to be the determinant of the $(n-1) \times (n-1)$ matrix obtained from $\textbf{A}$ by deleting the $i$th row and the $j$th column.

**Cofactors**
- The $ij$th cofactor $\textbf{A}_{ij}$ of $\textbf{A}$ is defined by: $$\textbf{A}_{ij} = (-1)^{i + j}\textbf{M}_{ij}$$
- The signs of the coefficient $(-1)^{i+j} = \pm 1$ is the $ij$th element of the alternating sign matrix:

![Screenshot](../../../Images/Pasted_image_20250512162716.png)

- This does not mean that the signs of the cofactors follow this pattern. This means that you multiply the $ij$th sign with the $ij$th minor to get the $ij$th cofactor

### General Determinant

**Determinant Definition**
- If $n > 1$, then the determinant of an $n \times n$ matrix $\textbf{A} = [a_{ij}]$ is the number $|\textbf{A}|$ defined by: $$ |\textbf{A}| = a_{11}\textbf{A}_{11} + a_{12}\textbf{A}_{12} + \cdots + A_{1n}\textbf{A}_{1n}$$
- where $\textbf{A}_{1j}$ is the $1j$th cofactor of $\textbf{A}$. The determinant of a $1 \times 1$ matrix $[a]$ is defined to be the single element $a$.

**Expanding by Row/Column**
- We can similarly express the determinant of an $n \times n$ matrix $\textbf{A}$ by expanding by any row or any column:
  $$|\textbf{A}| = a_{i1}\textbf{A}_{i1} + a_{i2}\textbf{A}_{i2} + \cdots + A_{in}\textbf{A}_{in} \hspace{1em} \text{expansion by the $i$th row.}$$
$$|\textbf{A}| = a_{1j}\textbf{A}_{1j} + a_{2j}\textbf{A}_{2j} + \cdots + a_{nj}\textbf{A}_{nj} \hspace{1em} \text{expansion by the $j$th column.}$$

### Elementary Row Operations and Determinants

**Elementary Row Operations and Determinants**
- If $\textbf{B}$ is the matrix obtained from $\textbf{A}$ by:
	1. multiplying a row of $\textbf{A}$ by a number $\lambda$, then $|\textbf{B}| = \lambda|\textbf{A}|$
	2. interchanging two rows of $\textbf{A}$, then $|\textbf{B}| = -|\textbf{A}|$
	3. adding a multiple of one row of $\textbf{A}$ to another, then $|\textbf{B}| = |\textbf{A}|$.

**Proof - (1) multiplying row by $\lambda$**
- Suppose $\textbf{B}$ is obtained by multiplying the $i$th row of $\textbf{A} = [a_{ij}]$ by $\lambda$. 
- The determinant of $\textbf{A}$, $\det(\textbf{A}) = a_{i1}\textbf{A}_{i1} + a_{i2}\textbf{A}_{i2} + \cdots + a_{in}\textbf{A}_{in}$, expanding by the $i$th row.
- Now consider the determinant of $\textbf{B}$:
$$\det(\textbf{B}) = \lambda a_{i1}\textbf{A}_{i1} + \lambda a_{i2}\textbf{A}_{i2} + \cdots + \lambda a_{in}\textbf{A}_{in} = \lambda\det(\textbf{A})$$
- The cofactors of the $i$th row of $\textbf{B}$ do not contain any terms from that row, so is identical to the cofactor of $\textbf{A}$ at that row.  

**Proof - (2) Swapping rows**
- We prove this by induction
- *Base Case* - $n = 2$: 
	$$\textbf{A} = \begin{bmatrix}a&b\\c&d\end{bmatrix}; \hspace{1em} \textbf{B} = \begin{bmatrix}c&d\\a&b\end{bmatrix}$$
	- $\det(\textbf{A}) = ad-bc$, $\det(\textbf{B}) = bc-ad = -(ad-bc) = -\det(\textbf{A})$

- Inductive step - assume that this statement holds until $k$, for $k \ge 2$.
- Consider $n = k+1$, and let $\textbf{B}$ be the matrix obtained by swapping rows $p$ and $q$ in matrix $\textbf{A}$.
- Now consider some other row $i$, distinct from $p$ and $q$. This must always exist as $k \ge 2$, so $k + 1 \ge 3$.
$$\textbf{A} = \begin{bmatrix}\cdots \\p_1 & p_2 & \cdots &p_{k+1}\\ i_1&i_2 & \cdots & i_{k+1} \\ q_1 & q_2 & \cdots & q_{k+1}\\\cdots\end{bmatrix} \hspace{1em} \textbf{B} = \begin{bmatrix}\cdots \\ q_1 & q_2 & \cdots &q_{k+1}\\ i_1&i_2 & \cdots & i_{k+1} \\ p_1 & p_2 & \cdots & p_{k+1}\\\cdots\end{bmatrix}$$
- Consider the determinants of $\textbf{A}$ and $\textbf{B}$ expanding by the $i$th row.
$$\textbf{A} = a_{i1}\textbf{A}_{i1} + a_{i2}\textbf{A}_{i2} + \cdots + a_{in}\textbf{A}_{in}$$
$$\textbf{B} = a_{i1}\textbf{B}_{i1} + a_{i2}\textbf{B}_{i2} + \cdots + a_{in}\textbf{B}_{in}$$
- The cofactors $\textbf{A}_{ij}$ and $\textbf{B}_{ij}$ can be written as $(n-1) \times (n-1)$ determinants obtained from the other by interchanging two rows. By the inductive hypothesis we have $\textbf{B}_{ij} = -\textbf{A}_{ij}$, so $|\textbf{B}| = -|\textbf{A}|$.

**Proof - (3) Adding two rows**
- Consider the matrix $\textbf{B}$ obtained from $\textbf{A}$ by adding a row $q$ to a different row $p$.
- We define a matrix $\textbf{C}$ with the row $p$ replaced by the row $q$. Hence, it is easy to see that $\textbf{B} = \textbf{A} + \textbf{C}$.
- **Claim 1:** $\det(\textbf{B}) = \det(\textbf{A}) + \det(\textbf{C})$
	1. $\det(\textbf{B}) = (p_1 + q_1)\textbf{A}_1 + (p_2 + q_2)\textbf{A}_2 + \cdots + (p_n + q_n)\textbf{A}_n$
	2. $\det(\textbf{A}) =  p_1\textbf{A}_1 + p_2\textbf{A}_2 + \cdots + p_n\textbf{A}_n$
	3. $\det(\textbf{C}) = q_1\textbf{A}_1 + q_2\textbf{A}_2 + \cdots + q_n\textbf{A}_n$
	- Hence we can see that $\det(\textbf{B}) = \det(\textbf{A}) + \det(\textbf{C})$.
- **Claim 2**: $\det(\textbf{C}) = 0$
	- Since the matrix $\textbf{C}$ has two rows that are identical, we can swap the two rows to reverse the determinant
	- Let $\textbf{C'}$ be the matrix obtained by swapping the two identical rows in $\textbf{C}$.
	- $\det(\textbf{C}) = \det(\textbf{C'})$, which implies that $\det(\textbf{C}) = 0$
- Hence we have that $\det(\textbf{B})  = \det(\textbf{A}) + 0 = \det(\textbf{A})$.
- This generalises to adding *any multiple* of row $q$ to row $p$, and the determinants will still be the same since nothing is being done to change it.

**Conclusion** - we can use elementary row operations to compute determinants. For example:

![Screenshot](../../../Images/Pasted_image_20250512170446.png)

### Adjoint Matrix and Matrix Inverse

**Adjoint Matrices**
- If $\textbf{A}$ is an $n \times n$ matrix, then the *matrix of cofactors* of $\textbf{A}$ is the matrix obtained by replacing each element of $\textbf{A}$ by its corresponding cofactor.
- The *adjoint* $\text{adj}(\textbf{A})$ of $\textbf{A}$ is the transpose of the matrix of cofactors.

**Matrix Inverse**
- A square matrix $\textbf{A}$ is invertible **iff** its determinant is non-zero. If $\textbf{A}$ is invertible, then: $$\textbf{A}^{-1} = \frac{1}{|\textbf{A}|}\text{adj}(\textbf{A})$$
- **Proof:** (somehow not in my notes?)
	- Conversely suppose $|\textbf{A}| \ne 0$. 
	- We compute $\textbf{B} = [b_{ij}]$, where the $ij$th element of this is the scalar product of the $i$th row of $\textbf{A}$ with the $jth$ column of $\text{adj}(\textbf{A})$. 
	- But the $j$th column of $\text{adj}(\textbf{A})$ contains the cofactors of the $j$th row of $\textbf{A}$, so: $$b_{ij} = a_{i1}\textbf{A}_{j1} + a_{i2}\textbf{A}_{j2}+ \cdots + a_{in}\textbf{A}_{jn}$$
	- If $i = j$, then this is the expansion of $|\textbf{A}|$ by the $i$th row, so $b_{ii} = |\textbf{A}|$ for $1 \le i \le n$.
	- If $i \ne j$, then $b_{ij}$ is the determinant of the matrix obtained from $\textbf{A}$ by replacing row $j$ with another copy of row $i$. 
	- We know that any matrix with two identical rows has determinant $0$ from above, so $b_{ij} = 0$ for $i \ne j$.
	- Hence, we have: $$\textbf{A}\text{adj}(\textbf{A}) = \begin{bmatrix}|\textbf{A}| && 0\\&\ddots &\\ 0 && |\textbf{A}|\end{bmatrix} = |\textbf{A}|\begin{bmatrix}1 && 0 \\ &\dots&\\0&&1\end{bmatrix} = |\textbf{A}|\textbf{I}$$
	- So $A(\frac{1}{|\textbf{A}|}\text{adj}(\textbf{A})) = \textbf{I}$, and we also have $(\frac{1}{|\textbf{A}|}\text{adj}(\textbf{A}))\textbf{A} = \textbf{I}$
	- Therefore $\frac{1}{|\textbf{A}|}\text{adj}(\textbf{A})$ is the inverse of $\textbf{A}$.

## 2.8 Matrices and Linear Independence

### Linear Independence via Determinant

**Row and Column Vectors**
- Let $\textbf{A}$ be a $m \times n$ matrix given by: $$\textbf{A} = \begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{bmatrix}$$
- The $m$ vectors: $$(a_{11}, a_{12}, \cdots, a_{1n}), (a_{21}, a_{22}, \cdots, a_{2n}), \cdots, (a_{m1}, a_{m2}, \cdots, a_{mn})$$
- are called the *row vectors* of $\textbf{A}$.

- Similarly, the columns of the matrix $\textbf{A}$ are called the column vectors of $\textbf{A}$.

**Linear Independence via Determinant Evaluation**
- A set of $n$ vectors in $\mathbb{R}^n$ is linearly independent (and therefore a basis) **iff** if it is the set of column vectors of a matrix with nonzero determinant

**Proof:** (somehow half of the proof is missing from my notes?)
- To verify this, suppose the set of vectors is $\{\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_n\}$ and let $$\textbf{u}_j = (u_{1j}, u_{2j}, \cdots, u_{nj})$$
- for $1 \le j \le n$.
- Consider the equation $\alpha_1\textbf{u}_1 + \alpha_2\textbf{u}_2 + \cdots + \alpha_n\textbf{u}_n = 0$.
$$\iff \alpha_1 \begin{bmatrix}u_{11} \\ u_{21} \\ \vdots \\ u_{n1}\end{bmatrix} + \alpha_2\begin{bmatrix}u_{12} \\ u_{22} \\ \vdots \\ u_{n2}\end{bmatrix} + \cdots + \alpha_n\begin{bmatrix}u_{1n} \\ u_{2n} \\ \vdots \\ u_{nn}\end{bmatrix}$$
$$\iff \begin{bmatrix}u_{11} &\cdots &u_{1j}& \cdots & u_{1n}\\u_{21} & \cdots &u_{2u}&\cdots&u_{2n}\\ \vdots && \vdots && \vdots \\ u_{n1} & \cdots& u_{nj} & \cdots & u_{nn}\end{bmatrix}\begin{bmatrix}\alpha_1 \\ \alpha_2 \\ \vdots \\ \alpha_n\end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 0\end{bmatrix}$$
- Let $\textbf{U}$ be the $n \times n$ matrix $[u_{ij}]$.

- If $|\textbf{U}| \ne 0$, then $\textbf{U}^{-1}$ exists so multiplying both sides of the above matrix equation on the left by $\textbf{U}^{-1}$ gives $\alpha_1 = 0, \alpha_2 = 0, \cdots, \alpha_n = 0$, i.e. the set $\{\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_n\}$ is linearly independent.

- If $|\textbf{U}| \ne 0$, then $|\textbf{U}^T| = 0$, so the transpose is not invertible. Hence $\textbf{U}^T$ cannot be reduced to $\textbf{I}$ by elementary row operations and so must be reducible to a matrix with a row of zeros. 
- Therefore elementary column operations can be applied to $\textbf{U}$ to produce a column of zeros.
- Hence some non-trivial linear combination of $\textbf{u}_1, \textbf{u}_2, \cdots, \textbf{u}_n$ is $\textbf{0}$, so these vectors must be linearly dependent.

## 2.9 Introduction to Linear Transformations

### Linear Transformations

**Overview**
- A function $T: \mathbb{R}^m \to \mathbb{R}^n$ is called a **linear transformation** if, for all $\textbf{u}, \textbf{v} \in \mathbb{R}^m$ and for all $\lambda \in \mathbb{R}$, we have:
$$T(\textbf{u} + \textbf{v}) = T(\textbf{u}) + T(\textbf{v}) \hspace{1em} \text{(preservation of addition)}$$
$$T(\lambda \textbf{u}) = \lambda T(\textbf{u}) \hspace{1em} \text{(preservation of scalar multiplication)}$$

**Theorem** - If $T : \mathbb{R}^m \to \mathbb{R}^n$ is a linear transformation, then $T(\textbf{0}) = \textbf{0}$, i.e. the origin is mapped onto itself

**Proof:**
	- $T(\textbf{0}) = T(0 \cdot \textbf{0}) = 0T(\textbf{0}) = \textbf{0}$

### Projections

**Overview**
- The projection of $\textbf{x} \in \mathbb{R}^2$ onto a nonzero vector $\textbf{u} \in \mathbb{R}^2$ is defined to be the vector $P_\textbf{u}(\textbf{x})$ with the properties:
	1. $P_\textbf{u}(\textbf{x})$ is a multiple of $\textbf{u}$.
	2. $\textbf{x} - P_\textbf{u}(\textbf{x})$ is perpendicular to $\textbf{u}$
- By property (1), we have $P_\textbf{u}(\textbf{x}) = \alpha\textbf{u}$ for some $\alpha \in \mathbb{R}$, and now by property 2:
$$0 = (\textbf{x} - P_\textbf{u}(\textbf{x})) \cdot \textbf{u} = (\textbf{x} - \alpha\textbf{u})\cdot \textbf{u} = \textbf{x}\cdot\textbf{u} - \alpha|\textbf{u}|^2$$
- Hence: $$\alpha = \frac{\textbf{x}\cdot\textbf{u}}{|\textbf{u}^2}$$
- Hence, $P_\textbf{u}(x) = \textbf{x}\cdot\textbf{u}(\frac{1}{|\textbf{u}|^2})\textbf{u}$
- From here, we can verify that projection is a linear transformation by checking for the two rules

### Rotations about Origin

**Overview**
- Rotation is a linear transformation
- $\begin{bmatrix}x'\\y'\end{bmatrix} = R_\theta\begin{bmatrix}x\\y\end{bmatrix}$ where $R_\theta = \begin{bmatrix}\cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{bmatrix}$

## 2.10 Matrices and Linear Transformations

### Every Matrix Defines a Linear Transformation

**Overview**
- Let $\textbf{M}$ be an $n \times n$ matrix. Then $T : \mathbb{R}^m \to \mathbb{R}^n$ defined by $T(\textbf{x}) = \textbf{M}\textbf{x}$ for every $\textbf{x} \in \mathbb{R}^m$ is a linear transformation.
- Here we regard vectors in $\mathbb{R}^m$ and $\mathbb{R}^n$ as column vectors, so $\textbf{Mx}$ is the product of an $n \times m$ matrix and an $m \times 1$ matrix which gives a $n \times 1$ matrix.
- The linearly of $T$ follows directly from properties of matrix multiplication.

### Coordinates

**Coordinates**
- Let $V = \{\textbf{v}_1, \textbf{v}_2, \cdots, \textbf{v}_n\}$ be a basis for $\mathbb{R}^n$. If $\textbf{x} \in \mathbb{R}^n$ then $\textbf{x}$ has a unique expansion as a linear combination $$\textbf{x} = \alpha_1\textbf{v}_1 + \alpha_2\textbf{v}_2 + \cdots + \alpha_n\textbf{v}_n$$
- of these basis vectors. The coefficients $\alpha_1, \alpha_2, \cdots, \alpha_n$ are called the *coordinates* of $\textbf{x}$ with respect to the basis $V$.

### The Matrix of a Linear Transformation

**Overview**
- Let $T: \mathbb{R}^m \to \mathbb{R}^n$ be a linear transformation.
- Let $V = \{\textbf{v}_1, \textbf{v}_2, \cdots, \textbf{v}_m\}$ be a basis for $\mathbb{R}^n$ and $W = \{\textbf{w}_1, \textbf{w}_2, \cdots, \textbf{w}_n\}$ be a basis for $\mathbb{R}^n$.
- Then each of the vectors $T(\textbf{v}_j)$ belongs to $\mathbb{R}^n$ so is a linear combination of the $\textbf{w}$ vectors.
- Hence for each $j$ there are $n$ numbers $\alpha_{1j}, \alpha_{2j}, \cdots, \alpha_{nj} \in \mathbb{R}$ with: $$T(\textbf{v}_j) = \alpha_{1j}\textbf{w}_1 + \alpha_{2j}\textbf{w}_2 + \cdots + \alpha_{nj}\textbf{w}_n$$
- The *matrix of $T$ with respect to the bases $V$ and $W$* is defined to be the $n \times m$ matrix whose $j$th column contains the coefficients in this expansion of $T(\textbf{v}_j)$.
$$\begin{bmatrix}\alpha_{11} & \cdots & \alpha_{1j} & \cdots & \alpha_{1m} \\ \alpha_{21} & \cdots & \alpha_{2j} & \cdots & \alpha_{2m} \\ \vdots & & & & \vdots \\ \alpha_{n1} & \cdots & \alpha_{nj} & \cdots & \alpha_{nm}\end{bmatrix}$$

- In the special case where $m=n$ and $V=W$, we talk of the *matrix of $T$ with respect to the basis $V$

**Main Point**

- Let $T : \mathbb{R}^m \to \mathbb{R}^n$ be a linear transformation and let $M$ be the *matrix of $T$ with respect to bases $V$ in $\mathbb{R}^m$ and $W$ in $\mathbb{R}^n$. 
- Then the columns of $M$ contain the coordinates of the *images* of the basis vectors in $V$ with respect to the basis $W$.

- If $\textbf{x} \in \mathbb{R}^m$ has the *coordinates* $[x_1, x_2, \cdots, x_m]$ with respect to $V$ then the *coordinates* $[y_1, y_2, \cdots, y_n]$ of $T(\textbf{x}) \in \mathbb{R}^n$ with respect to $W$ are:
$$\begin{bmatrix}y_1 \\ y_2 \\ \vdots \\ y_n\end{bmatrix} = M\begin{bmatrix}x_1 \\ x_2 \\ \vdots \\ x_m\end{bmatrix}$$

**How to find Matrix of Linear Transformation**
1. Calculate $T(\textbf{v}_i)$ for all $i$
2. Find coordinates of $\textbf{v}_i$ in basis $W$ by solving $$\alpha_1\textbf{w}_1 + \alpha_2\textbf{w}_2 + \cdots + \alpha_n\textbf{w}_n = T(\textbf{v}_i)$$
3. Put the coordinates $[\alpha_1, \alpha_2, \cdots, \alpha_n]$ column-wise into the matrix $\textbf{M}$

### Change of Basis

**Overview**

- If we have two different bases in $\mathbb{R}^n$ then a given vector will have different coordinates respect to each basis.
- The change in coordinates can be described by a *transition* matrix

- Let $V = \{\textbf{v}_1, \textbf{v}_2, \cdots, \textbf{v}_n\}$ and $W = \{\textbf{w}_1, \textbf{w}_2, \cdots, \textbf{w}_n\}$ be two bases for $\mathbb{R}^n$. 
- Suppose $x \in \mathbb{R}^n$ has coordinates $[\alpha_1, \alpha_2, \cdots, \alpha_n]$ with respect to $V$ and coordinates $[\beta_1, \beta_2, \cdots, \beta_n]$ with respect to $W$.

- Let the identity transformation, $I : \mathbb{R}^n \to \mathbb{R}^n$, $I(\textbf{x}) = \textbf{x}$ for all $\textbf{x} \in \mathbb{R}^n$.
- Let $\textbf{M}$ be the matrix of $I$ with respect to the bases $V$ and $W$. Then the coordinates of $I(\textbf{x})$, i.e. $\textbf{x}$ , with respect to $W$ are given by: $$\begin{bmatrix}\beta_1 \\ \beta_2 \\ \vdots \\ \beta_n\end{bmatrix} = M\begin{bmatrix}\alpha_1 \\ \alpha_2 \\ \vdots \\ \alpha_n\end{bmatrix}$$
- This matrix $\textbf{M}$ whose columns are the coordinates of $\textbf{v}_1, \textbf{v}_2, \cdots, \textbf{v}_n$ with respect to the basis $W$ is called the *transition matrix* from $V$ to $W$

**Comparison to Matrix of Linear Transformation**

- *change of basis* matrix is a special case of a *matrix of a linear transformation with respect to bases $V$ and $W$*.

- Change of basis has the linear transformation $I(\textbf{x}) = \textbf{x}$, i.e. nothing is done to the vector, only its representation is changed

## 2.11 - Eigenvalues and Eigenvectors

### Eigenvalues and Eigenvectors

**Overview**
- A square $n \times n$ matrix $\textbf{A}$ can be post-multiplied by a column vector $\textbf{r}$ of length $n$ to give a new vector $\textbf{r}'$ also of length $n$. Hence $\textbf{Ar} = \textbf{r}'$.

- Generally the new vector $\textbf{r}'$ and the old vector $\textbf{r}$ are not parallel. However, there are vectors whose *direction does not change* when pre-multiplied by $\textbf{A}$ - these are eigenvectors

- Hence $\textbf{A}\textbf{r} = \lambda\textbf{r}$ where $\lambda \in \mathbb{R}$, which is called an eigenvalue - the scale factor of the transformation
- The vectors $\textbf{r}$ are called *eigenvectors*
- We will always exclude the trivial case $\textbf{r} = \textbf{0}$

**Formal Definition**
- Let $\textbf{A}$ be a square matrix of order $n$. A number $\lambda$ is called an *eigenvalue* of $\textbf{A}$ if $\textbf{A}\textbf{v} = \lambda\textbf{v}$ for some non-zero column vector $\textbf{v}$. 
- When this is the case, we call $\textbf{v}$ an *eigenvector* of $\textbf{A}$ corresponding to $\lambda$

**Calculating Eigenvalues**
- A number $\lambda$ is an eigenvalue of the matrix $\textbf{A}$ if and only if: $$|\textbf{A} - \lambda\textbf{I}| = \det(\textbf{A} - \lambda\textbf{I}) = 0$$
- This equation is called the *characteristic equation* of $\textbf{A}$ and is a polynomial of degree $n$ in $\lambda$
- This can be verified by rewriting $\textbf{v}$ as $\textbf{Iv}$, rearranging and factoring out the $\textbf{v}$. Since $\textbf{v}$ is non-zero, the determinant of the matrix $\textbf{A} - \lambda\textbf{I}$ must be $0$.

- If $|\textbf{A} - \lambda\textbf{I}| \ne 0$, then $\textbf{A} - \lambda\textbf{I}$ is invertible and $\textbf{v} = (\textbf{A} - \lambda\textbf{I})^{-1}\textbf{0} = \textbf{0}$.
- Each eigenvalue corresponds to a *subspace* of eigenvectors that form a line passing through the origin.

**Complex Eigenvalues and Eigenvectors**
- The eigenvalues of a real matrix may be complex, for example the rotation matrix corresponding to $\theta = 3\pi/2$: $$\textbf{A} = \begin{bmatrix}0&1\\-1&0\end{bmatrix}$$
- The eigenvectors and eigenvalues are:
	1. $[-i, 1]$ with eigenvalue $i$
	2. $[1, i]$ with eigenvalue $i$

### Diagonalisation

**Diagonal Matrices**
- A *diagonal* matrix is a square matrix whose only nonzero entries are on the main diagonal.
- They are easy to multiply as we only multiply corresponding diagonal entries, e.g. $$\begin{bmatrix}a_1&0\\0&a_2\end{bmatrix}\begin{bmatrix}b_1&0\\0&b_2\end{bmatrix} = \begin{bmatrix}a_1b_1&0\\0&a_2b_2\end{bmatrix}$$
**Diagonalisation of a Matrix**
- Let $\textbf{A}$ be an $n \times n$ matrix. If $$\textbf{V}^{-1}\textbf{A}\textbf{V} = \text{diag}(\lambda_1, \lambda_2, \cdots, \lambda_n) \hspace{4em} (*)$$
- where $\textbf{V}$ is the $n \times n$ matrix whose columns are $[\textbf{v}_1, \textbf{v}_2, \cdots, \textbf{v}_n]$, then $[\textbf{v}_1, \textbf{v}_2, cdots, \textbf{v}_n]$ are the *eigenvectors* of $\textbf{A}$, and $\lambda_1, \lambda_2, \cdots, \lambda_n$ are the corresponding values.

- In other words, putting the eigenvectors of $\textbf{A}$ column-wise into $\textbf{V}$ and computing $\textbf{V}^{-1}\textbf{A}\textbf{V}$ will yield a diagonal matrix with the eigenvalues down the diagonal.

**Proof**
- If $(*)$ holds, since $\textbf{V}^{-1}$ exists, $\textbf{V}$ must have non-zero determinant and hence the *columns* of $\textbf{V}$ must be linearly independent.
- Now let $\textbf{e}_j$ be the $n \times 1$ column matrix whose $j$th element is $1$ but has all other elements zero.
- Consider the product $\textbf{V}\textbf{e}_j$. This must be the $j$th column of $\textbf{V}$, $\textbf{v}_j$ by basic matrix algebra.

- Hence, we get: $$\textbf{V}^{-1}\textbf{AV} = \textbf{D}  \implies \textbf{V}^{-1}\textbf{A}\textbf{V}\textbf{e}_j = \textbf{D}\textbf{e}_j$$$$\implies \textbf{V}^{-1}\textbf{A}(\textbf{V}\textbf{e}_j) = \lambda_j\textbf{e}_j$$
$$\implies \textbf{A}\textbf{v}_j = \textbf{V}\lambda_j\textbf{e}_j$$
$$ \implies \textbf{A}\textbf{v}_j = \lambda_j\textbf{V}\textbf{e}_j = \lambda_j\textbf{v}_j$$
- But we know that $\textbf{A}\textbf{v}_j = \lambda_j\textbf{v}_j$ defines $\textbf{v}_j$ and $\lambda_j$ to be the $j$th eigenvector and associated eigenvalue respectively.
- This completes the proof.
**End**
