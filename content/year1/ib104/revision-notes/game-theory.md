# 3. Game Theory

## 3.1 Matrix Games

### Bi-Matrix Games

- ***Def.*** a *bimatrix* is a matrix of pairs.
- ***Def.*** A player's **utility** is the value they get from playing that option.

- One common bi-matrix game is the "*Battle of the sexes*". Roger (**row**) likes football, while Claire (**col**) likes opera; but they like to be together.
- The table shows the utilities of the two players for each option.

| Roger \ Claire | Football | Opera |
|:---------------|----------|-------|
| Football | $3,2$ | $1,1$ |
| Opera | $0,0$ | $2,3$ |

### Zero Sum Games

- Another common *bi-matrix* game is the **matching pennies game**. Two players show either *heads or tails*. If the same, Column player pays Row player £1. If different, Row player pays Column player £1.
- This is summarised in the following table:

| Row \ Col | Heads | Tails |
|:----------|-------|-------|
| Heads | $+1, -1$ | $-1, +1$ |
| Tails | $-1, +1$ | $+1, -1$ |

- Notice that the **sum of the utilities for each cell** is $0$. A *bimatrix* game that has this property is called a **zero sum game**.
- Since one value determines the other, we only write the **payoff to Row**.
    * ***Def***. Row player is the *maximiser*
    * ***Def***. Column player is the *minimiser*
    * $\text{utility of row player} = -1 * \text{utility of column player}$.

| Row \ Col | Heads | Tails |
|:----------|-------|-------|
| Heads | +1 | -1 |
| Tails | -1 | +1 |

## 3.2 Strategies

### Definitions

- ***Def***. A **strategy** is a complete description of how to play the game
- ***Def***. A **pure strategy** is where a player plays the same thing every time.
- ***Def***. A **mixed strategy** is where a player plays strategies with a given probability.
- ***Def***. A **solution** is a strategy profile
    * *a pair of strategies for two players*
- ***Def***. The **value** of a game to a player is the **best** utility the player can guarantee.

#### Example

- Given this zero-sum matrix game:

    $$\begin{pmatrix} 1 & 2 \\ 8 & 9 \end{pmatrix}$$

- A pure strategy for the **row player** could be to play **row 2**
- It turns out that the solution of this game is **row 2, col 1**, and this is **the optimal** solution.
- The game is **worth** £8 to the row player. A rational person would be willing to pay £8 to play it, but not more.

#### Example 2

- Given this zero-sum matrix game:

    $$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$$

- A mixed strategy for the **row player** could be to play either row **50%** of the time. 
- This turns out to be the optimal strategy.
- The game is **worth** £0.5 to the row player.

### Strategy Dominance

- Given a pay-off matrix $\textbf{A} \in \mathbb{R}^{m \times n}$:
- ***Def***. Pure strategy $i$ is *strictly dominated* for the **maximiser** if there exists a pure strategy $i'$ such that 

    $$ a_{i'j} > a_{ij}, \forall j = 1, ..., n$$
    
    * i.e. every value in $i'$ is greater than its corresponding value in $i$
- ***Def***. Pure strategy $i$ *weakly dominates* $i'$ for the maximiser if
    $$ a_{i'j} \ge a_{ij}, \forall j = 1, ... n$$

    * i.e. replace $>$ by $\ge$.

- **NOTE** - for the minimiser, use **smaller**.
    * In general, a value is **better** for the maximiser if it is larger, and **better** for the minimiser if it is smaller
    * $i$ dominates $i'$ simply means that $i$ is better than $i'$ for all values.

### Game Reduction

- We can use **strategy dominance** to reduce a zero sum game to a simpler version to solve.
- Iterative procedure:
    1. if there is a dominated strategy, remove it.
    2. shrink the matrix and repeat. this may reveal strategies that were previously not dominated.
- **NOTE**: in these examples, $\le$, $\ge$ are used to denote **dominance** not value comparisons.

#### Example 1

| A \ B | 1 | 2 | 3 | 4 |
|:------|---|---|----|---|
| 1 | 1 | 0 | -2 | 0 |
| 2 | 0 | 2 | 6 | 3 |
| 3 | 1 | 5 | 0 | 5 |

- We notice that $r_3 \ge r_1$. Hence we remove $r_1$.

| A \ B | 1 | 2 | 3 | 4 |
|:------|---|---|----|---|
| 2 | 0 | 2 | 6 | 3 |
| 3 | 1 | 5 | 0 | 5 |

- Now we notice that $c_2 \le c_1$. Hence we remove $c_2$.
    
| A \ B | 1 | 3 | 4 |
|:------|---|---|---|
| 2 | 0 | 6 | 3 |
| 3 | 1 | 0 | 5 |

- We also notice that $c_4 \le c_1$. Hence we remove $c_4$.

| A \ B | 1 | 3 |
|:------|---|---|
| 2 | 0 | 6 |
| 3 | 1 | 0 |

- The resulting matrix game is not reducible, so we stop.

#### Example 2

| A \ B | 1 | 2 | 3 |
|:------|---|---|---|
| 1 | 1 | 2 | 4 |
|2 | 1 | 0 | 5 |
|3 | 0 | 1 | -5 |

- We notice that $r_1 \ge r_3$. Hence we remove $r_3$.

| A \ B | 1 | 2 | 3 |
|:------|---|---|---|
| 1 | 1 | 2 | 4 |
|2 | 1 | 0 | 5 |

- Now we notice that $c_3 \le c_1$. Hence we remove $c_3$.

| A \ B | 1 | 2 |
|:------|---|---|
| 1 | 1 | 2 |
|2 | 1 | 0 |

- We also notice that $r_1 \ge r_2$. Hence we remove $r_2$.

| A \ B | 1 | 2 |
|:------|---|---|
| 1 | 1 | 2 |

- Lastly, we notice that $c_2 \le c_1$. Hence we remove $c_2$.

| A \ B | 1 |
|:------|---|
| 1 | 1 |

- ***Theorem***- If we can reduce a zero-sum game to a $1 \times 1$ matrix, then there is an optimal pure strategy
- ***Def***. The optimal pure strategy is the **saddle point**.
- In this example, the saddle point is $(1,1)$ and the value of the game is $1$.

### Minimax Pure Strategies, Saddle Points

- **Basic Assumption**
    * Each player plays optimally.
    * Each player will account for the options of the other player, and find the **best** guaranteeable option.

- We can check for the presence of a **saddle point** in another way.
- Calculate the minimum of each row, and take the maximum. Similarly, calculate the maximum of each column, and take the minimum. A **saddle point** exists **if and only if** the two values are the same.
- In other words, $(\bar{i}, \bar{j})$ is a saddle point **iff**

   $$\max_{i = 1,...,m} \min_{k=1,...,n} a_{ik} = a_{\bar{i}\bar{j}} = \min_{j=1,...,n} \max_{k=1,...,m} a_{kj}$$

#### Example 1

| A \ B | 1 | 2 | 3 | row min |
|:------|---|---|---|---------|
| 1 | 1 | -2 | -2 | -2 |
| 2 | 2 | 0 | -1 | -1 |
| col max | 2 | 0 | -1 | -1 \ -1 |

- In this case, the two values are the same and equal $-1$, which is the value of the game.

#### Example 2

| A \ B | 1 | 2 | 3 | row min |
|:------|---|---|---|---------|
| 1 | 1 | -2 | 1 | -2 |
| 2 | 2 | 0 | -1 | -1 |
| col max | 2 | 0 | 1 | 0 \ -1 |

- In this case, the two values are not the same, so there is **no saddle point**.

### Mixed Strategies

- **Fundamental Theorem of Game Theory**
    * Any matrix game has an optimal mixed strategy profile.
    * If we use a mixed strategy, there is **always** an optimal strategy.

- **Assumptions**:
    - Game is played several times
    - General objective for each player is to maximise their own **expected pay-off**
    - The expected gain of $A$ is equal to the expected loss of $B$ as we are working with *zero-sum games*

- **Definition of a Mixed Strategy**:
    * $m$ pure strategies (actions)
    * Play pure strategy $i$ with probability $p_i$, $i = 1, ... m$
    * $\textbf{p} = (p_1, ..., p_m)$: a discrete probability distribution
    * $p_i \ge 0, \forall i = 1, ..., n, \sum_{i=1}^m p_i = 1$
    * i.e. probabilities are non-negative and they sum to $1$
- **Mixed Strategy Profile**:
    * $\textbf{p} = (p_1, ..., p_m)$ for player A
    * $\textbf{q} = (q_1, ..., q_n)$ for player B

### Solution Approach

1. Test for saddle points
2. Eliminate dominated strategies for both players
    * A strategy can be (weakly) dominated by a mixed strategy
    * Removed rows/cols have **zero** probabilities in optimal strategy profiles
3. Solve the reduced problem
    * If matrix is $m \times 2$ or $2 \times n$, we can use the **graphical minimax method**
    * Otherwise we have to use the *linear programming approach*
        * not in the module!

## 3.3 Graphical Minimax Method

### Methodology

- **NB**: the graphical method only works for a matrix of $m \times 2$ or $2 \times n$.

- If we have a $2 \times n$ matrix:
    1. Assign $p$ to probability of choosing $r_1$. $r_2$ now has probability $1-p$.
    2. Calculate functions $c_i(p) = a_{1i}p + a_{2i}(1-p)$ for $i = 1, ..., n$.
    3. Plot the functions on a graph with the $x$-axis being $p$, and the $y$-axis being utility. The line $p = 0$ means we entirely choose $r_2$, and the line $p = 1$ means we entirely choose $r_1$.
    4. Find the **line of minimum utility**, and find the highest point on the minimum line.
    5. Calculate the point of the intersection to yield the solution $(p^*, v^*)$
    6. Find the two column lines $i$ and $j$ that intersect at the solution. Let $q$, $1-q$ be probability of choosing columns $i$ and $j$ respectively.
    7. Solve $r_1(q) = r_2(q)$ to find $q^*$.

- If we have a $m \times 2$ matrix:
    1. Assign $q$, $1-q$ to probabilities of choosing $c_1, c_2$ respectively.
    2. Calculate functions $r_i(q) = a_{i1}q + a_{i2}(1-q)$ for $i = 1, ..., m$.
    3. Plot lines on a graph.
    4. Find the **line of maximum utility**, and find the lowest point on the maximum line.
    5. Calculate the point of the intersection to yield the solution ($q^*, v^*)$.
    6. Find the two row lines $i$ and $j$ that intersect at the solution. Let $p$, $1-p$ be probability of choosing rows $i$ and $j$ respectively.
    7. Solve $c_1(p) = c_2(p)$ to find $p^*$.

### Example - $2 \times 3$ matrix

- Suppose we have the following matrix game

| | $c_1$ | $c_2$ | $c_3$ | row min |
|:---|---|---|---|----|
| $r_1$ | -3 | 8 | -1 | -3 |
| $r_2$ | 6 | -10 | -3 | -10 |
| col max | 6 | 8 | -1 | -1 \ -3 |

- We can see there is no saddle point, so we use the graphical method to find a mixed strategy.
- Let $p$ be probability of choosing $r_1$, and $1-p$ be probability of choosing $r_2$.
- We have:
    * $c_1(p) = 6 - 9p$
    * $c_2(p) = 18p-10$
    * $c_3(p) = 2p-3$

- Now we plot them on a graph:

![Screenshot](../../../Images/img_20250602_112707.png)

- The highest position on the minimum line occurs at the intersection of lines $c_1$ and $c_3$. Hence, we solve $$6-9p = 2p-3$$

- This yields $(p^*,v^*) = (\frac{9}{11}, \frac{-15}{11})$.
- Since the intersection occurred between column 1 and 3, we assign $q$ to probability of choosing column 1, and $1-q$ to probability of choosing column 3.
- We calculate:
    * $r_1(q) = -2q-1$
    * $r_2(q) = 9q - 3$
- Then we solve $$r_1(q) = r_2(q)$$.
- This yeilds the solution $(q^*, v^*) = (\frac{2}{11}, \frac{-15}{11})$.
- Notice that the value of the game is the same in both cases - this shows that the mixed strategy is optimal.

### Special Cases in the Graphical Method

#### Normal Case

- Most cases will have a **unique optimal solution** which use both strategies

![Screenshot](../../../Images/img_20250602_113205.png)

- Red line is the minimum of the two columns, i.e. the worst case for the row player

#### Pure Strategy

![Screenshot](../../../Images/img_20250602_113237.png)

- If the highest point occurs at the two lines $p = 0$ or $p = 1$, then we have a pure strategy.
- In this case, row 1 dominates row 2 and the solution is $(r_1, c_1)$.

#### Total Domination

![Screenshot](../../../Images/img_20250602_113335.png)

- There can be cases where one column always dominates the other column
- In this case, $c_1$ dominates $c_2$. The solution is $(r_2, c_1)$.

#### Full Range

![Screenshot](../../../Images/img_20250602_113438.png)

- There can be cases where all the probability values are optimal.
- The minimum line is equal to $c_1$, so all $p$ values are optimal.

#### Partial Range

![Screenshot](../../../Images/img_20250602_113519.png)

- There can be a line segment of optimal $p$ values
- i.e. there is a sub-interval of $p$ values of $[0,1]$ that produce the optimal result.

#### Triple Intersection

![Screenshot](../../../Images/img_20250602_113639.png)

- There can be cases where there is a triple intersection at the maximum point.
- In this case, you can take away the green/blue lines and the maximum point will stay the same. But taking away the red line will result in the maximum point changing.

### Visual Proof of the Minimax Theorem

- Consider a $2 \times 2$ matrix game, and we plot the graph to find the mixed strategy.

![Screenshot](../../../Images/img_20250602_113913.png)

- Now consider the line corresponding to a weighted sum of the two lines. This represents the column player's gain.
    * The column player wants to minimise, the row player wants to maximise
    * Since at the intersection point $p$, $c_1(p) = c_2(p)$, the column player's line **must pass through the intersection point**
    * The only way the maximum of the column line can be minimised is by making it a horizontal line
- Hence the **optimal column player**'s choice corresponds to a **horizontal line** on the same graph.
- The $y$ value of the horizontal line is equal to the **height** of the intersection line
    * i.e. the value of the game for the row and column player is the **same**

![Screenshot](../../../Images/img_20250602_114126.png)

## 3.4 Converting a Game to an LP

### Linearisation

- In LP we minimise / maxkmise a linear function, not something like $\min$.
- We can replace $\min$ by a linear program:

| LP Formulation |
|:---------------|
| $$ \min(a,b) = \\ \max c \\ \text{s.t.} \\ \hspace{1.5em} c \le a \\ \hspace{1.5em} c \le  b $$ |

- In game theory, the row player maximises over his mixed strategy $\textbf{x}$, $\min(a(\textbf{x}), b(\textbf{x}))$ where $a, b$ are column strategies.
- We can rewrite $\max_x \min[a(x), b(x)]$ as a linear program:

| LP Formulation |
|:---------------|
| $$ \max_\textbf{x} \min[a(\textbf{x}), b(\textbf{x})] = \\ \max_{\textbf{x}, c} c, \\ \text{s.t.} \\ \hspace{1.5em} a(\textbf{x}) \ge c \\ \hspace{1.5em} b(\textbf{x}) \ge c$$ |

- This means we find the **largest $c$ value for all $\textbf{x}$** such that $c \le a(\textbf{x})$ and $c \le b(\textbf{x})$. For each $x$, $c$ is the smaller of the two, $a(\textbf{x}), b(\textbf{x})$.
- **NB**: $x$ is a vector, $c$ is a number.

### Writing a Matrix Game as an LP

- Consider the matrix game:

    $$\begin{pmatrix} -3 & 8 & -1 \\ 6 & -10 & -3 \end{pmatrix}$$

- We can formulate it as this following LP:

| LP Formulation |
|:---------------|
| $$ \max_{x_1, x_2, v} v \\ \text{s.t.} \\ \hspace{1.5em} -3x_1 + 6x_2 \ge v \\ \hspace{1.5em} 8x_1 -10x_2 \ge v \\ \hspace{1.5em} -x1 - 3x_2 \ge v \\ \hspace{1.5em} 0 \le x_1, x_2 \le 1 \\ \hspace{1.5em} x_1 + x_2 = 1$$ |

- Let $x_1$, $x_2$ denote probabilities of choosing rows 1 and 2
- The first three constraints correspond to $c_i \ge v$, where $c_i$ is the $i$th column strategy.
- The fourth constraint says that probabilities should be between 0 and 1
- The last constraint says that probabilities should add up to 1

- **Connection to Graphical Method**:
    * the three constraints correspond to picking the **highest point** on the minimum line.

### Dual of the Matrix Game

- We can find the dual of the matrix game considered above:

| Dual Formulation |
|:-----------------|
| $$ \min q \\ \text{s.t.} \\ \hspace{1.5em} y_1, y_2, y_3 \le 0 \\ \hspace{1.5em} q \space \text{free} \\ \hspace{1.5em} -3y_1 + 8y_2 - y_3 + q \ge 0 \\ \hspace{1.5em} 6y_1 - 10y_2 -3 y_3 + q \ge 0 \\ \hspace{1.5em} -1y_1 -1y_2 -1y_3 = 1$$ |

- We can further simplify it to:

| Dual Formulation |
|:-----------------|
| $$ \min q \\ \text{s.t.} \\ \hspace{1.5em} y_1, y_2, y_3 \ge 0 \\ \hspace{1.5em} q \space \text{free} \\ \hspace{1.5em} -3y_1 + 8y_2 - y_3 \le q \\ \hspace{1.5em} 6y_1 -10y_2 -3y_3 \le q \\ \hspace{1.5em} y_1 + y_2 + y_3 = 1 $$ |

- This is identical to the **column player**'s objective, hence showing that the **row player** and **column player**'s strategies are duals of each other.
