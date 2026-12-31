# 2. Duality of Linear Programming

## 2.1 Duality in LP - Part I (Introduction)

### Two Related LP Problems

#### Oil Refinery Problem

- Consider the following problem:
    * An oil refinery produces two products: **jet fuel** and **gasoline**.
    * The profit for the refinery is $0.10$ per barrel of jet fuel and $0.20$ per barrel of gasoline.
    * The jet fuel is delivered to an airfield $10$ miles away, and the gasoline is transported $30$ miles to the distributor.
    * We must meet the following conditions:
        1. Only $10000$ barrels of crude oil are available for processing
        2. Both proucts are shipped in trucks, delivery capacity of truck is $180000$ barrel-miles
    * **Q** - how much of each product should be produced for maximum profit?
#### Oil Refinery LP

- We can formulate the problem as an LP.
- Let $x_1$ = no. of barrels of jet fuel, $x_2$ = no. of barrels of gasoline
- **LP**:
    - $\max z = 0.1x_1 + 0.2x_2$
    - $\text{s.t.}$
        * $x_1 + x_2 \le 10000$
        * $10x_1 + 30x_2 \le 180000$
        * $x_1, x_2 \ge 0$
- By the graphical method, the solution is $x_1^* = 6000, x_2^* = 4000, z^* = 1400$

#### Purchasing Refinery Problem

- Consider the following related problem:
    * A company would like to **purchase all resources** of the oil refinery, i.e. its crude oil and the delivery capacity of its truck fleet
    * The company needs to offer a *price per barrel of crude oil* and *price per barrel-mile of delivery capacity*
    * The price needs to be **high enough** to persuade the oil refinery to sell their resources instead of producing goods/services.
    * **Q** - how does the company set the prices to **minimise** the total cost of purchasing?

#### Purchasing Refinery LP

- Let $p_1$ = price per barrel of crude oil, $p_2$ = price per barrel-mile of truck delivery capacity.
- **Constraints**:
    * Resource selling is better than jet fuel production:
        * $p_1 + 10p_2 \ge 0.1$
    * Resource selling is better than gasoline production:
        * $p_1 + 30p_2 \ge 0.2$
- **Objective**: minimise the total cost $10000p_1 + 180000p_2$
- **LP**:
    - $\min q = 10000p_1 + 180000p_2$
    - $\text{s.t.}$
        * $p_1 + 10p_2 \ge 0.1$
        * $p_1 + 30p_2 \ge 0.2$
        * $p_1, p_2 \ge 0$
- The optimal prices are $(p_1^*, p_2^*) = (0.05, 0.005)$
- Minimum purchasing cost $q^* = 1400$, equal to the maximum profit $z^* = 1400$.

### Duality

#### Duality in Optimisation

- Provides another persepctive for optimisation problems
- Useful in problem solving
- E.g.
    * Let $X = [a,b]$. 
        * Maximum value of $X$ is $b = \argmax\{x : x \in X\}$
    * $Y = [b, \infty)$ is the set of all upper bounds of $X$.
        * Minimum upper bound of $X$ is $b = \argmin\{y : y \in Y\}$.
- **Linearisation**
    * For example, the **absolute value** function is not linear
    * But we can write it as a linear program:
    * $|x| = \max\{x -x\}$
    * $= \min z$, $\text{s.t.}$
        * $z \ge x$
        * $z \ge -x$

#### Duality in Linear Programming

- The two problems presented above have a **primal-dual** relationship.
- There is a **one-to-one** correspondence between *primal* and *dual*:
    * Each primal decision variable maps to a dual constraint
    * Each primal constraint maps to a dual decision variable
    * The coefficients of the constraints are transposed
- There are nuances about the forms of the constraints and the decision variable's signs, given in this table

![Screenshot](../../../Images/img_20250531_173011.png)

- **TLDR**:
    * $\max \to \min$
    * Maximisation constraint: flip the signs
        * $\le$ form $\to$ $\ge$ form
        * $=$ form $\to$ free
        * $\ge$ form $\to$ $\le$ form
    * Minimisation constraint: keep the sign
        * $\ge$ form $\to \ge$ form
        * $=$ form $\to$ free
        * $\le$ form $\to \le$ form
    * Maximisation variable follows same rule as minimisation constraint
    * Minimisation variable follows same rule as maximisation constraint

- **Transposing**:
    * Coefficients of **objective function** become **constraint RHS** values, and vice versa
    * Read coefficients in constraints **column by column** to create dual

#### Duality in Matrix Form

- The duality relationship can be simply expressed in matrix notation:
- If the primal is:

| Primal | Dual |
|:-------|------|
| $$\max \textbf{c}^T\textbf{x} \\ \text{s.t.} \\ \hspace{1.5em}\textbf{Ax}\le\textbf{b} \\ \hspace{1.5em}\textbf{x} \ge \textbf{0} \\ $$ | $$\min \textbf{b}^T\textbf{p} \\ \text{s.t.} \\ \hspace{1.5em}\textbf{p} \ge \textbf{0} \\ \hspace{1.5em} \textbf{A}^T\textbf{p} \ge \textbf{c}$$ |

- Note the use of *transpose* to multiply a row and column matrix to produce a constant.
- If $x_i$ is a free variable, we can set $x_i = x_i' - x_i''$ where both $x_i', x_i'' \ge 0$.

#### Example

- For example, these two LP problems form a primal-dual pair:

| Primal | Dual |
|:-------|------|
| $$ \max 0.1x_1 + 0.2x_2 \\ \text{s.t.} \\ \hspace{1.5em} x_1 + x_2 \le 10 \\ \hspace{1.5em}x_1 \ge 1 \\ \hspace{1.5em}x_2 \ge 2 \\ \hspace{1.5em}x_1 + 3x_2 \le 18 \\ \hspace{1.5em}x_1 \space \text{free} \\ \hspace{1.5em}x_2 \space \text{free} $$ | $$ \min 10p_1 + p_2 + 2p_3 + 18p_4 \\ \text{s.t.} \\ \hspace{1.5em}p_1 \ge 0 \\ \hspace{1.5em}p_2 \le 0 \\ \hspace{1.5em}p_3 \le 0 \\ \hspace{1.5em}p_4 \ge 0 \\ \hspace{1.5em}p_1 + p_2 + p_4 = 0.1 \\ \hspace{1.5em}p_1 + p_3 + p_4 = 0.2 $$ |

#### Example - Matrix Form

- We can also express the same primal LP in matrix form:

| Matrix Form | Constants |
|:------------|-----------|
| $$ \max \textbf{c}^T\textbf{x} \\ \text{s.t.} \textbf{Ax} \le \textbf{b} \\ \hspace{1.5em} \textbf{x} \ge \textbf{0}$$ | $$ \textbf{c} = \begin{pmatrix}0.1&0.2\end{pmatrix}^T \\ \textbf{b} = \begin{pmatrix}10 & -1 & -2 & 18\end{pmatrix}^T \\ \textbf{A} \in \mathbb{R}^{m \times n}, \textbf{A} = \begin{pmatrix}1 & 1 \\ -1 & 0 \\ 0 & -1 \\ 1 & 3\end{pmatrix}$$ |

- Notice the use of multiplying by $-1$ to make all inequalities in the $\le$ form, also in the objective function

- We can easily write down the dual LP in matrix form:

| Matrix Form | Constraint Inequality |
|:-------------|-----------------------|
| $$ \min \textbf{b}^T\textbf{p} \\ \text{s.t.} \space \textbf{p} \ge \textbf{0} \\ \hspace{1.5em} \textbf{A}^T \textbf{p} \ge \textbf{c}$$ | $$ \begin{pmatrix}1 & -1 & 0 & 1 \\ 1 & 0 & -1 & 3\end{pmatrix}\begin{pmatrix}p_1 \\ p_2 \\ p_3 \\ p_4\end{pmatrix} \ge \begin{pmatrix}0.1 \\ 0.2\end{pmatrix}$$ |

## 2.2 Duality in LP - Part II (Formulation)

### Number of Decision Variables and Constraints
- When given an LP problem, we associate each type of decision variable with a type of constraint, and vice versa.
- If in the primal we have:
    * $n$ decision variables $\implies$ $n$ constraints in the dual
    * $m$ constraints $\implies$ $m$ decision variables in the dual
- Sometimes the problem gives decision variables in separate forms, e.g. a vector $\textbf{x}$ and a singular variable $\textbf{v}$.
    * Each variable maps to its own set of constraints.
    * The **vector** variable maps to a **vector** of constraints
    * The **singular** variable maps to a **single** constraint

### Example - Zero Sum Game

| Primal | Variables, Constraints |
|:-------|------------------------|
| $$ \min v \\ \textbf{s.t.} \\ \hspace{1.5em} \sum_{j=1}^n{a_{ij}x_j} \le v, \forall i = 1, \cdots, m, \\ \hspace{1.5em} \sum_{j=1}^n x_j = 1, \\ \hspace{1.5em}x_j \ge 0, \forall j = 1, \cdots, n, \\ \hspace{1.5em}v \space \text{free}$$ | $n+1$ variables ($\textbf{x}, v$) <br> $m+1$ constraints |

- **Dual Decision Variables**
    * For the first $m$ constraints, we make a vector $\textbf{p}$ of $m$ decision variables.
    * For the last constraint, we make a singular variable $q$.
    * First $m$ constraints are in $\le$ form, so we have $\textbf{p} \ge 0$.
    * Last constraint is in $=$ form, so $q$ is free.
- **Dual Objective**
    * *All decision variables need to be on the LHS of the constraint*, so we get $$\sum_{j=1}^n a_{ij}x_j - v \le 0$$.
    * Reading the **Constraint RHS** values by column, we get $m$ $0$'s and one $1$.
    * Hence the dual objective is $\textbf{0}^T + 1\cdot q = q$.
    * The primal is a $\min$ problem so the dual is a $\max$ problem.
- **Dual Constraints**
    * There should be $n$ constraints for the $\textbf{x}$ decision variable
    * And one constraint for the $v$ variable.
    * **Dual constraints for $\textbf{x}$**:
        * Reading the **Constraint Matrix** by column, we get $a_{ij}$ for the first $m$ entries, and a $1$ corresponding to the last primal constraint
        * Hence the constraint is $$\sum_{i=1}^m a_{ij}p_i + 1 \cdot q \le 0$$
    * **Dual constraints for $\textbf{v}$**:
        * For the column corresponding to $v$, the first $m$ entries are a $-1$, and the last entry is $0$ corresponding to $v$ not appearing in the last primal constraint.
        * Hence the constraint is $$\sum_{i=1}^m(-1)p_i = 1$$


- Putting it all together, the dual is:

| Primal | Dual |
|:-------|------------------------|
| $$\min v \\ \textbf{s.t.} \\ \hspace{1.5em} \sum_{j=1}^n{a_{ij}x_j} \le v, \forall i = 1, \cdots, m, \\ \hspace{1.5em} \sum_{j=1}^n x_j = 1, \\ \hspace{1.5em}x_j \ge 0, \forall j = 1, \cdots, n, \\ \hspace{1.5em}v \space \text{free}$$ | $$\max q \\ \textbf{s.t.} \\ \hspace{1.5em} p_i \le 0, \forall i, \\ \hspace{1.5em}q \space \text{free}, \\ \hspace{1.5em} \sum_{i=1}^m a_{ij}p_i + q \le 0, \forall j, \\ \hspace{1.5em} \sum_{i=1}^m (-1)p_i = 1$$|

- We can tidy up the dual a bit more to produce:

![Screenshot](../../../Images/img_20250601_112930.png)

## 2.3 Duality in LP - Part III (Duality Theorems)

### Weak Duality

- Given the matrix forms of the primal-dual pair:

| Primal | Dual |
|:-------|------|
|$$ \max \textbf{c}^T\textbf{x} \\ \text{s.t.} \\ \hspace{1.5em}\textbf{Ax}\le\textbf{b} \\ \hspace{1.5em}\textbf{x} \ge \textbf{0} \\ $$ | $$\min \textbf{b}^T\textbf{p} \\ \text{s.t.} \\ \hspace{1.5em}\textbf{p} \ge \textbf{0} \\ \hspace{1.5em} \textbf{A}^T\textbf{p} \ge \textbf{c}$$ |


- The **Weak Duality** theorem states:
    * Given a primal and dual feasible solution pair ($\textbf{x}, \textbf{p}$), then
        $$ \textbf{c}^T\textbf{x} \le \textbf{b}^T\textbf{p}$$
    * i.e. the primal objective function is not more than the dual objective function

### Strong Duality

- Exactly one of the following holds for the primal dual problem pair ($P$, $D$):
    1. Both problems are feasible and optimal solutions $\textbf{x}^*, \textbf{p}^*$ are achievable with $Z_P =Z_D$.
    2. One problem is unbounded and the other is infeasible
    3. Both problems are infeasible

#### Unboundedness
- ***Def***. Unboundedness is where there exists a *sequence of feasible solutions* whose objective values go to infinity ($+\infty$ for $\max$, $-\infty$ for $\min$)
- *does not mean unboundedness of the feasible set*

#### Infeasibility
- ***Def***. Infeasibility is when the feasible set is *empty*
- Infeasible objective values are:
    * $+\infty$ for minimisation
    * $-\infty$ for maximisation

#### Formalisation
- Using these definitions, we can formalise case 2 and 3
- Case $2$:
    * $Z_P \to +\infty$ and $Z_D = +\infty$
    * $Z_P = -\infty$ and $Z_D \to -\infty$
- Case $3$:
    * $Z_P = -\infty$ and $Z_D = +\infty$
- **NOTE** - Primal is always maximisation here

#### Example

- Take this primal-dual pair:

| Primal | Dual |
|:-------|------|
| $$ max 10p_1 + 18p_2 \\ \text{s.t.} \\ \hspace{1.5em} p_1 + p_2 \ge 0.1, \\ hspace{1.5em} p_1 + 3p_2 \ge 0.2 \\ \hspace{1.5em} p_1, p_2 \ge 0$$ | $$ \min 0.1x_1 + 0.2x_2 \\ \text{s.t.} \\ \hspace{1.5em} x_1, x_2 \le 0 \\ hspace{1.5em} x_1 + x_2 \ge 10, \\ \hspace{1.5em} x_1 + 3x_2 \ge 18$$ |

- The primal is unbounded, as shown by this graph:

![Screenshot](../../../Images/img_20250601_115829.png)

- The dual is infeasible, as $x_1, x_2 \le 0$ but we need $x_1 + x_2 \ge 10$. This is impossible as $x_1 + x_2$ will always be non-positive.
- This is an example of **Case 2** in the **Strong Duality Theorem**.

### Complementary Slackness Theorem

- Consider a primal-dual feasible solution pair $(\textbf{x}, \textbf{p}$) of $(P)$ and $(D)$.
- $(\textbf{x}, \textbf{p})$ is an optimal solution pair **if and only if** the following complementary slackness conditions hold:

    $$ u_i \cdot p_i = 0, i = 1, ..., m \\ x_j \cdot v_j = 0, j = 1, ..., n$$

- where $u_i = b_i = \sum_{j=1}^n a_{ij}x_j$ and $v_j = \sum_{i=1}^m p_i a_{ij} - c_j$ are primal and slack dual variables respectively.
- The CS Theorem applies even when the primal / dual constraints are in the form of equalities

#### Consequences

- The **CS** theorem states that:
    * either $u_i$ or $p_i = 0, \forall i$
    * either $x_j$ or $v_j = 0, \forall i$
- The *slack variables* can be thought of as the **difference** between maximal resources and actually used resources.
- When *slack is 0*, all the resources are used up.
- **Implications**
    * If slack of one variable is *non-zero*, the other must be zero.
    * i.e. if resources are not used up in the *primal*, the resources must be used up in the *dual*
    * We can eliminate variables to make it solvable by hand.

#### Example

- Take this primal-dual pair:

| Primal | Dual |
|:-------|------|
| $$\max 0.1x_1 + 0.2x_2 \\ \text{s.t.} \\ \hspace{1.5em} x_1 + x_2 \le 10 \\ \hspace{1.5em} x_1 \ge 1 \\ \hspace{1.5em} x_2 \ge 2 \\ \hspace{1.5em} x_1 + 3x_2 \le 18 \\ \hspace{1.5em} x_1, x_2 \space \text{free}$$ | $$\min 10p_1 + p_2 + 2p_3 + 18p_4 \\ \text{s.t.} \\ \hspace{1.5em} p_1 \ge 0 \\ \hspace{1.5em} p_2 \le 0 \\ \hspace{1.5em} p_3 \le 0 \\ \hspace{1.5em} p_4 \ge 0 \\ \hspace{1.5em} p_1 + p_2 + p_4 = 0.1 \\ \hspace{1.5em} p_1 + p_3 + 3p_4 = 0.2$$|

- Primal optimal solution: $(x_1^*, x_2^*) = (6,4)$ and $Z_P = 1.4$ by the graphical method.
- This falls under **Case 1** of the *Strong Duality Theorem*
    * dual problem is feasible and $Z_D = Z_P = 1.4$

- We can now use the **CS Conditions**:
    * $(x_1^* + x_2^* - 10) \cdot p_1^* = 0$
        * because $6 + 4 - 10 = 0$
    * $(x_1^* - 1) \cdot p_2^* = 0 \iff p_2^* = 0$
        * because $6 - 1 = 5 \ne 0$
    * $(x_2^* - 2) \cdot p_3^* = 0 \iff p_3^* = 0$
        * because $4 - 1 = 3 \ne 0$
    * ($x_1^* + 3x_2^* - 18) \cdot p_4^* = 0$
        * because $6 + 12 - 18 = 0$
- Hence, we have the remaining dual conditions:

     $$\begin{cases} p_1^* + p_4^* = 0.1 \\ p_1^* + 3p_4^* = 0.2\end{cases}$$

- Solving the system of equations: $(p_1^*, p_4^*) = (0.05, 0.05)$
- Hence the optimal dual solution is $$\textbf{p}^* = \begin{pmatrix}0.05 & 0 & 0 & 0.05\end{pmatrix}^T$$

## 2.4 Transportation Problem - Part I (Intro, BFS)

### Overview

#### General Description of the TP

1. A set of $m$ **supply points** from which a good/service is shipped. Supply point $i$ can supply at most $s_i$ units.
2. A set of $n$ **demand points** to which the good is shipped. Demand point $j$ must receive at least $d_j$ units of the shipped good.
3. Shipment of each unit at supply point $i$ to demand point $j$ incurs a **cost** of $c_{ij}$.

- The transportation problm is to find a **minimum-cost way** of shipping goods/services from the supply points to the demand points to **satisfy all the demands**.

- The **TP** can be represented as a **complete bipartite graph** $K_{mn}$, where edges go from *supply points* to *demand points*, and the weight of each edge is $c_{ij}$.

![Screenshot](../../../Images/img_20250601_132239.png)

#### LP Formulation

- Let $X_{ij}$ be the number of units shipped from supply point $i$ to demand point $j$.
- The TP is formulated as so:

| LP Formulation |
|:---------------|
| $$ \min \sum_{i=1}^{i=m} \sum_{j=1}^{j=n} c_{ij} X_{ij} \\ \text{s.t.} \\ \hspace{1.5em} \sum_{j=1}^{j=n} X_{ij} \le s_{i} \hspace{2em} (i = 1,2,...,m) \\ \hspace{1.5em} \sum_{i=1}^{i=m} X_{ij} \ge d_j \hspace{2em} (j=1,2,...,n) \\ \hspace{1.5em} X_{ij} \ge 0, \forall i, j$$ |

- There are $m$ ineqaulities corresponding to **capacity constraints**.
- There are $n$ inequalities corresponding to **demand constraints**.
- There are $mn$ decision variables.

#### Balanced TP

- ***Def***. If *total supply equals total demand*, the problem is said to be a **balanced** transportation problem.

    $$s = \sum_{i=1}^m s_i = \sum_{j=1}^n d_j = d$$

- **NOTE** - in a balanced TP, all constraints must be **binding** (i.e. they must be equalities)
    * Suppose for a contradiction that we have at least one non-binding inequality.
    * If $X_{ij} < s_i$, then to balance $s = d$, we must have some other $X_{ij} > s_{i}$, hence breaking the constraints.
    * Similarly for the demand side.
    * Hence we **must** have equalities only.
- It is simple to find a basic feasible solution for a **balanced TP**

#### Balancing a TP if $s < d$

- If a TP has $s < d$, it has **no feasible solution** as one or more of the demands will be left unmet. 
- Realistically, a **penalty cost** is associated with unmet demand. 
- We can add a **dummy supply point** with the capacity of $d - s$, converting the problem into a balanced TP of **minimising the total of the transportation and penalty costs**
- If *all the penalty costs* are $+\infty$, the problem reduces to the **original infeasibility**

##### Example

- Suppose we have this TP:

| | City 1 | City 2 | City 3 | Supply|
|:--|------|--------|--------|-------|
| Reservoir 1 | £7 | £8 | £10 | 50 |
| Reservoir 2 | £9 | £7 | £8 | 50 |
| Demand | 40 | 40 | 40 | (million litres) |

- For each million litres of **unmet demand per day**, there is a penalty of £20 for city 1, £22 for city 2, £23 for city 3.
- **SOLUTION** - add a dummy supply point with $120 - 100 = 20$ million litres.
- The **objective function** is now minimising the new (balanced TP)'s transportation costs. 
    * we treat the *penalty* as a transportation cost from now on.
    * transportation cost from dummy to city $i$ corresponds to the penalty of city $i$.

- **Balanced TP Solution**:

| | City 1 | City 2 | City 3 | Supply|
|:--|------|--------|--------|-------|
| Reservoir 1 | £7 | £8 | £10 | 50 |
| Reservoir 2 | £9 | £7 | £8 | 50 |
| Dummy | £20 | £22 | £23 | 20 |
| Demand | 40 | 40 | 40 | (million litres) |

#### Balancing a TP if $s > d$

- Similarly, if $s > d$, then we can balance the problem by **adding a dummy demand point**.
- Since shipments to the dummy demand point are not real, they are assigned a cost of **zero**
    * i.e. the goods stay at the supply point $\implies$ cost is 0.

##### Example

- For example, take this TP:

|  | City 1 | City 2 | City3 | Supply |
|:--|---|---|---|---|
|Reservoir 1 | £7 | £8 | £10| 50 |
|Reservoir 2 | £9 | £7 | £8 | 80 |
| Demand | 40 | 40 | 40 | (million litres) |

- We can insert a dummy demand point "City 4" to get a **balanced TP**:

|  | City 1 | City 2 | City3 | "City 4" | Supply |
|:--|---|---|---|---|---|
|Reservoir 1 | £7 | £8 | £10| £0 | 50 |
|Reservoir 2 | £9 | £7 | £8 | £0 | 80 |
| Demand | 40 | 40 | 40 | 10 | (million litres) |

### Basic Feasible Solution

- There are two simple methods for finding a **BFS** for a *balanced TP:
    * Northwest-Corner Method (NWC)
    * Minimum-Cost Method (MCM)
- These two approaches give a **feasible** solution but is often not **optimal**
- The **simplex** optimisation method is required to transform a **BFS** into the *optimal solution*

#### Northwest-Corner Method (NWC)

- Begin in the upper left (northwest) corner of the table and set $x_{11}$ to be as large as possible
    * This value is equal to the **minimum** of the capacities of the column and row.
- Cross off one of the columns and move to the next available square, heading for the **bottom-right** corner
- If both column and row **can be crossed off**, only **cross off one**.

##### Example

- We start off with the following TP table:

| Supply \ Demand | 3 | 5 | 2 | 3 |
|:----------------|---|---|---|---|
| 5 | | | | |
| 5 | | | | |
| 3 | | | | |

- We cross off the first column

| Supply \ Demand | X | 5 | 2 | 3 |
|:----------------|---|---|---|---|
| 2 |3 | | | |
| 5 |- | | | |
| 3 |- | | | |

- We cross off the first row

| Supply \ Demand | X | 3 | 2 | 3 |
|:----------------|---|---|---|---|
| X |3 |2|-|-|
| 5 |- | | | |
| 3 |- | | | |

- We cross off the second column

| Supply \ Demand | X | X | 2 | 3 |
|:----------------|---|---|---|---|
| X |3 |2|-|-|
| 2 |- |3| | |
| 3 |- |-| | |

- We cross off the third column (note we only cross off either col/row)

| Supply \ Demand | X | X | X | 3 |
|:----------------|---|---|---|---|
| X |3 |2|-|-|
| 0 |- |3|2| |
| 3 |- |-|-| |

- We cross off the second row

| Supply \ Demand | X | X | X | 3 |
|:----------------|---|---|---|---|
| X |3 |2|-|-|
| X |- |3|2|0|
| 3 |- |-|-| |

- We are done

| Supply \ Demand | X | X | X | X |
|:----------------|---|---|---|---|
| X |3 |2|-|-|
| X |- |3|2|0|
| X |- |-|-|3|

#### Minimum-Cost Method

##### Overview

- The **NWC** method *does not utilise shipping costs*.
- It can yield an initial BFS easily, but the **total shipping cost may be very high**
- The **minimum-cost** method uses shipping costs to find a BFS with a *low cost*
- **NOTE**:
    * This procedure is only for *minimisation* problems
    * If the TP is a maximisation problem, multiply all objective coefficients $c_{ij}$ by $(-1)$ to obtain an equivalent minimisation problem
    * **MC** method does not guarantee optimality of the obtained **BFS**, it is just generally better than the **NWC** method

##### Methodology

1. Find decision variable with **smallest shipping cost** ($X_{ij}$). Then assign $X_{ij}$ its largest possible value, which is $\min(s_i, d_j)$.
2. As in the **NWC** method, cross out row $i$ or column $j$ (but not **both**) and reduce the supply or demand of the uncrossed-out row/col by the value of $X_{ij}$.
3. Choose the cell with the minimum cost of shipping from the remaining un-crossed out space, and repeat the procedure.

##### Example

- Suppose the **shipping cost tableau** is the following:

| Supply \ Demand | 12 | 8 | 4 | 6 |
|:----------------|----|---|---|---|
| 5 | 2 | 3 | 5 | 6 |
|10 | 2 | 1 | 3 | 5 |
|15 | 3 | 8 | 4 | 6 |

- We start by filling out the cell with shipping cost of $1$

| Supply \ Demand | 12 | X | 4 | 6 |
|:----------------|----|---|---|---|
| 5 | |-| | |
| 2 | |8| | |
| 15| |-| | |

- Then we fill out a cell with shipping cost of $2$

| Supply \ Demand | 10 | X | 4 | 6 |
|:----------------|----|---|---|---|
| 5 | |-| | |
| X |2|8|-|-|
| 15| |-| | |

- Then we fill out a cell with shipping cost of $2$

| Supply \ Demand | 5 | X | 4 | 6 |
|:----------------|----|---|---|---|
| X |5|-|-|-|
| X |2|8|-|-|
| 15| |-| | |

- Then we fill out a cell with shipping cost of $3$

| Supply \ Demand | X | X | 4 | 6 |
|:----------------|----|---|---|---|
| X |5|-|-|-|
| X |2|8|-|-|
| 10|5|-| | |

- Then we fill out a cell with shipping cost of $4$

| Supply \ Demand | X | X | X | 6 |
|:----------------|----|---|---|---|
| X |5|-|-|-|
| X |2|8|-|-|
| 6 |5|-|4| |
 
- Lastly, we fill out a cell with shipping cost of $6$. We are done.

| Supply \ Demand | X | X | X | X |
|:----------------|----|---|---|---|
| X |5|-|-|-|
| X |2|8|-|-|
| X |5|-|4|6|

- **NOTE** - with the **NWC** and **MC** methods, we always fill out $n + m - 1$ cells where $n$ is the number of rows and $m$ is the number of columns.

## 2.5 Transportation Problem - Part II (Simplex Method)

### Dual of the TP

- Recall the **balanced** transportation problem LP:

| Primal  |
|:---------------|
| $$ \min \sum_{i=1}^{i=m} \sum_{j=1}^{j=n} c_{ij} X_{ij} \\ \text{s.t.} \\ \hspace{1.5em} \sum_{j=1}^{j=n} X_{ij} = s_{i} \hspace{2em} (i = 1,2,...,m) \\ \hspace{1.5em} \sum_{i=1}^{i=m} X_{ij} = d_j \hspace{2em} (j=1,2,...,n) \\ \hspace{1.5em} X_{ij} \ge 0, \forall i, j$$ |

- We use the same process outlined before to find the dual.
    * Primal has $m+n$ constraints $\implies$ dual has $m+n$ variables
    * Primal has $mn$ variables $\implies$ dual has $mn$ constraints
- **Dual Variables**
    * Let $u_i$, $v_j$ be the dual variables.
    * Since the $m+n$ constraints are all **equalities**, all the dual variables are **sign free**.
- **Dual Objective**:
    * The **Constraint RHS** values of the primal are $m$ lots of $s_i$ and $n$ lots of $d_j$.
    * Hence we can see that $$\sum_{i=1}^m s_i u_i + \sum_{j=1}^n d_j v_j$$ is the objective function
    * The dual is a $\max$ problem as the primal is a $\min$ problem.
- **Dual Constraints**
    * It is obvious that the **constraint RHS** values are $c_{ij}$ as that is the coefficients of the *primal objective function*
    * Reading down the columns of the **constraint matrix**:
        * for any $i, j$ pair:
        * we notice that out of all the $m$ rows of the first set of constraints, $x_{ij}$ only shows up once, at the $i$th row.
        * we notice that out of all the $n$ rows of the second set of constraints, $x_{ij}$ only shows up once, at the $j$th row.
        * The sign of the primal variables is $\ge$, so the sign of the dual constraint is $\le$.
        * Hence the dual constraint is $u_i + v_j \le c_{ij}$.

- Putting it altogether, the dual is:

| Dual |
|:-----|
| $$ \max \sum_{i=1}^m s_i u_i + \sum_{j=1}^n d_j v_j \\ \text{s.t.} \\ \hspace{1.5em} u_i + v_j \le c_{ij} \hspace{2em} i \in \{1, ..., m\}, j \in \{1, ..., n\} \\ \hspace{1.5em} u_i, v_j \space \text{are sign free}$$ |

### Optimality

- The primal **BFS** $\textbf{x}$ is optimal **if and only if** there exists a feasible solution $(\textbf{u}, \textbf{v})$ to the dual that satisfies the **complementary slackness conditions**:

    $$ x_{ij}(u_i + v_j - c_{ij}) = 0$$ for all $i, j$.

- For any $x_{ij} = 0$, the condition is already satisfied.
- For $x_{ij} > 0$, the condition implies that $u_i + v_j - c_{ij} = 0$.
- **Implication**:
    * All $u_i$ and $v_j$ are relative.
    * If the same constant is added to $u_i$ and subtracted from all $v_j$, the difference $u_i + v_j - c_{ij}$ does not change
    * **NOTE** - $c_{ij}$ is a constant
- **NB**
    * a **basic** variable is a *non-zero* variable
    * Hence a **non-basic** variable is a variable that is $0$.

### TP Simplex Method

1. Balance the problem
2. Use the **NWC** or **MC** method to find an *initial basic feasible solution* (BFS)
3. Find the values of all dual variables $u_1, u_2, ..., u_m, v_1, ..., v_n$ using formulae:

    $$u_1 = 0, \hspace{1em} u_i + v_j = c_{ij}$$

    for all $m + n - 1$ pairs $(i,j$) corresponding to basic variables $x_{ij}$.

4. Calculate the slack $d_{ij} = u_i + v_j - c{ij}$ for all non-zero variables $x_{ij}$. If all $d_{ij} \le 0$, then the current BFS is optimal. Otherwise, proceed to the next step.

5. The variable $x_{ij}$ with the greatest $d_{ij}$ will enter the basis. Find and analyse a loop to determine which basic variable will leave the basis. Return to step 3.

- **NB** for maximisation problem, the $\le$ in step 4 is replaced by $\ge$ and "greatest" in step 5 is replaced by "least".

### Step 5 - Changing the Basis

1. Find a **loop** consisting of the new entering variable and **some** (**not** necessarily all) basic variables
2. Label the entering variable as odd. Go around the loop and label all the variables alternately as ood or even.
3. Find the even variable with the **smallest value** among all even variables. Denote this value by $\alpha$. This variable will leave the basis.
4. Reduce the value of each even variable by $\alpha$. Increase the value of each odd variable by $\alpha$.

- **NB** - if the solution is feasible and all CS conditions are satisfied, then the solution is optimal. $\implies$ we can stop.

#### Loops

- ***Def***. A *loop* is an **ordered sequence** of **at least four different cells** such that:
    1. Any two conseuctive cells lie in either the same row / column
    2. Any three consecutive cells do not lie in the same row or column
        * to simplify the method*
    3. The **last** cell in the sequene has a row or column in common with the **first** cell in the sequence
        * *to make a closed loop*

- Examples:

![Screenshot](../../../Images/img_20250602_090402.png)

* 1. It is a loop
* 2. It is a loop
* 3. It is not a loop, as there are three cells in the same column
* 4. It is not a loop, as we cannot connect the start and end.

### Fully Worked Example

#### Problem Statement

- Consider the following transportation problem of sending tonnes of sugar fromp lant $i$ to city $j$ to minimise transportation cost:

| LP Formulation |
|:---------------|
| $$ \min z = 10x_{11} + 12x_{12} + 14x_{13} + 14x_{14} + \\ \hspace{4em} 12x_{21} + 9x_{22} + 11x_{23} + 14x_{24} + \\ \hspace{4em} 17x_{31} + 10x_{32} + 7x_{33} + 9x_{34} \\ \text{s.t.} \\ \hspace{1.5em} \text{(supply constraints)} \\ \hspace{1.5em} x_{11} + x_{12} + x_{13} + x_{14} \le 30 \\ \hspace{1.5em} x_{21} + x_{22} + x_{23} + x_{24} \le 40 \\ \hspace{1.5em} x_{31} + x_{32} + x_{33 } + x_{34} \le 60 \\ \hspace{1.5em} \text{(demand constraints)} \\ \hspace{1.5em} x_{11 } + x_{21} + x_{31} \ge 15 \\ \hspace{1.5em} x_{12} + x_{22} + x_{32} \ge 25 \\ \hspace{1.5em} x_{13} + x_{23} + x_{33} \ge 40 \\ \hspace{1.5em} x_{14} + x_{24} + x_{34} \ge 50 \\ \hspace{1.5em} \text{(non-negativity)} \\ \hspace{1.5em} x_{ij} \ge 0, \forall i, \forall j $$|

#### Basic Feasible Solution

- The TP can be formulated as a table:

| Supply \ Demand | 15 | 25 | 40 | 50 |
|:----------------|----|----|----|----|
| 30 | 10 | 12 | 14 | 14 |
| 40 | 12 | 9 | 11 | 14 |
| 60 | 17 | 10 | 7 | 9 |

- The total supply is $130$ and the total demand is $130$
    * $\implies$ no balancing is needed.

- Hence, we can directly find the **BFS** using the **NWC** method:

| Supply \ Demand | 15 | 25 | 40 | 50 |
|-----------------|----|----|----|----|
| 30 | 15 | 15 | - | - |
| 40 | - | 10 | 30 | - |
| 60 | - | - | 10 | 50 |

- Next, find $u_1, u_2, ..., u_m, v_1, ..., v_m$ using the formulae:
    * $u_1 = 0$, $u_i + v_j = c_{ij}$ for all basic variables $x_{ij}$.
    * The $u_1 = 0$ choice is an **arbitrary choice** as the values of $u_i$ and $v_j$ are not uniquely determined. We need to set it to solve everything.

$$u_1 = 0 \\ \begin{cases} u_1 + v_1 = c_{11} \implies 0 + v_1 = 10 \implies v_1 = 10 \\ u_1 + v_2 = c_{12} \implies 0 + v_2 = 12 \implies v_2 = 12 \\ u_2 + v_2 = c_{22} \implies u_2 + 12 = 9 \implies u_2 = -3 \\ u_2 + v_{3} = c_{23} \implies -3 + v_3 = 11 \implies v_3 = 14 \\ u_3 + v_3 = c_{33} \implies u_3 + 14 = 7 \implies u_3 = -7 \\ u_3 + v_4 = c_{34} \implies -7 + v_4 = 9 \implies v_4 = 16 \end{cases}$$

- Next we calculate the **slacks** $d_{ij} = u_i + v_j - c_{ij}$ for all non-basic variables $x_{ij}$.

$$\begin{cases}d_{13} = u_1 + v_3 - c_{13} = 0 + 14 - 14 = 0 \\ d_{14} = u_1 + v_4 - c_{14} = 0 + 16 - 14 = 2 \\ d_{21} = u_2 + v_1 - c_{21} = -3 + 10 - 12 = -5 \\ d_{24} = u_2 + v_4 - c_{24}  = -3 + 16 -14 = -1 \\ d_{31} = u_3 + v_1 - c_{31} = -7 + 10 - 17 = -14 \\ d_{32} = u_3 + v_2 - c_{32} = -7 + 12 - 10 = -5 \end{cases}$$

- **Recall** - If all $d_{ij} \le 0$, then $(\textbf{u}, \textbf{v})$ is a feasible solution to the dual problem and hence the current BFS is optimal.
    * we have that $d_{14} > 0$, so the current BFS is not optimal
- If not, enter the $x_{ij}$ with the largest $d_{ij}$ into the basis.
    * $d_{14}$ is the largest slack so we enter $x_{14}$ into the basis.

#### Changing the Basis

- Recall that this is our $x_{ij}$ matrix:

| Supply \ Demand | 15 | 25 | 40 | 50 |
|-----------------|----|----|----|----|
| 30 | 15 | 15 | - | - |
| 40 | - | 10 | 30 | - |
| 60 | - | - | 10 | 50 |

- We can identify a loop as follows:
    * $x_{14} \to x_{12} \to x_{22} \to x_{23} \to x_{33} \to x_{34}$
    * **Odd variables**: $x_{14}, x_{33}, x_{22}$
    * **Even variables: $x_{34}, x_{23}, x_{12}$

![Screenshot](../../../Images/img_20250602_092937.png)

- The smallest value among all even variables is $\alpha = 15$. Hence the even variable to leave the current basis is $x_{12}$.

- Now we perform the additions/subtractions:

| Supply \ Demand | 15 | 25 | 40 | 50 |
|-----------------|----|----|----|----|
| 30 | $15$ | $15 - 15 = 0$ | - | $0 + 15 = 15$ |
| 40 | - | $10 + 15 = 25$ | $30 - 15 = 15$ | - |
| 60 | - | - | $10 + 15 = 25$ | $50 - 15 = 35$ |

- which yields this solution:

| Supply \ Demand | 15 | 25 | 40 | 50 |
|-----------------|----|----|----|----|
| 30 | 15 | - | - | 15 |
| 40 | - | 25 | 15 | - |
| 60 | - | - | 25 | 35 |

- We can now go back to **step 3** and recalculate the $u, v$ variables to determine if the solution is optimal.

$$u_1 = 0 \\ \begin{cases} u_1 + v_1 = c_{11} \implies 0 + v_1 = 10 \implies v_1 = 10 \\ u_1 + v_4 = c_{14} \implies 0 + v_4 = 14 \implies v_4 = 14 \\ u_3 + v_4 = c_{34} \implies u_3 + 14 = 9 \implies u_3 = -5 \\ u_3 + v_3 = c_{33} \implies -5 + v_3 = 7 \implies v_3 = 12 \\ u_2 + v_3 = c_{23} \implies u_2 + 12 = 11 \implies u_2 = -1 \\ u_2 + v_2 = c_{22} \implies -1 + v_2 = 9 \implies v_2 = 10\end{cases}$$

$$\begin{cases} d_{12} = v_1 + v_2 - c_{12} = 0 + 10 - 12 = -2 \\ d_{13} = u_1 + v_3 - c_{13} = 0 + 12 - 14 = -2 \\ d_{21} = u_2 + v_1 - c_{21} = -1 + 10 - 12 = -3 \\ d_{24} = u_2 + v_4 - c_{24} = -1 + 14 - 14 = -1 \\ d_{31} = u_3 + v_1 - c_{31} = -5 + 10 - 17 = -12 \\ d_{32} = u_3 + v_2 - c_{32} = -5 + 10 - 10 = -5 \end{cases}$$

- We notice that all $d_{ij} \le 0$, hence the current BFS is optimal. We can stop the process.
- Hence this is the **optimal solution**:

| Supply \ Demand | 15 | 25 | 40 | 50 |
|-----------------|----|----|----|----|
| 30 | 15 | - | - | 15 |
| 40 | - | 25 | 15 | - |
| 60 | - | - | 25 | 35 |
