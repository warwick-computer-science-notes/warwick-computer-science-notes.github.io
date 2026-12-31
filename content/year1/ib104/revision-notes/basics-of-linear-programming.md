# 1. Basics of Linear Programming

## 1.1 Analytics, OR/MS, Mathematical Programming

### Analytics

- Analytics is a broader umbrella term
- Refers to the use of **data**, **statistical analysis**, and **computational models** to gain *insights* and *drive business decisions*.
- It encompasses:
    * **Descriptive analytics** - what happened?
        * e.g. dashboards, reports
    * **Predictive analytics** - what might happen?
        * e.g. regression, machine learning
    * **Prescriptive analytics** - what should we do?
        * optimisation, simulation

### OR/MS

#### Operational Research (OR)

- A **scientific** approach to decision-making that involves the operations of organisational systems.
- Discipline of applying advanced analytical methods to help make better decisions
- **Subset of analytics** focused on **prescriptive modelling**. Techniques include:
    * Linear programming
    * Integer programming
    * Queueing theory
    * Simulation
    * Network operation
- Help organisations *allocate resoruces*, *schedule tasks*, *route logistics*, and *manage uncertainty*.
- **Objectives**:
    * greater efficiency
    * better customer service
    * higher quality
    * lower cost

#### Management Science (MS)

- Application of **OR** in Business contexts or *managerial settings*.
- Bridges the gap between theoretical models and buiness decision making.
- Areas include:
    * Supply chain management
    * Strategic planning
    * Financial modelling
    * Marketing science
- Integrates quantitative methods with managerial insights and organisational strategy

#### Development and Impact of OR/MS

- **Development of OR**
    * started as research on military operations
    * two factors of growth:
        * substantial progress in OR/MS techniques, e.g. *simplex* method for linear programming
        * computer revolution

- **Impact of OR/MS**
    * **Increased applications**
        * great impact on management of organisations in recent years
    * **Extent and Profile**
        * nearly half of top 500 corporations have an OR/MS department

#### Models

![Screenshot](../../../Images/img_20250531_113754.png)

- **Development Cycle**:
    1. Modelling
    2. Solving (using computer)
    3. Implementation and Deployment
    4. Repeat

- **OR/MS** is both science and art:
    * **Science** - mathematical techniques
    * **Art** - success depends largely on the creativity and experience of the OR team

- **Principal Components of an OR model**
    1. decision *alternatives*
    2. *restrictions* for decision making
    3. appropriate objective **criterion* for evaluating the alternative

### Mathematical Programming

- **programming** means *planning*, not *computer programming*
- Seek to *optimise* something subject to some constraints
- **Three parts of an MP model**
    1. decision variables
    2. objective
    3. constraints
- For example:
    * transportation of goods from depots to stores
    * portfolio investment
- Types of MP models:
    * Linear
    * Non-linear
    * Integer

## 1.2 Linear Programming Formulation

### Linear Programming

- Linear programming is a technique for dealing with **constrained optimisation problems**, e.g. allocation of limited resources in an optimal manner
- Three parts ofa n LP model:
    1. seek to optimise some **objective**
    2. by modifying a set of **decision variables**
    3. subject to a set of **constraints**
- All **relationships** of variables are *linear*
    * keep in mind $\max$ and $\min$ aren't actually linear

### Typical LP Applications

- **Manufacturing**
    * decide a product mix to maximise profits
    * subject to production capability
- **Finance**
    * select an investment portfolio from a variety of stock and bond investment alternatives
    * to maximise the return on investment
- **Marketing**
    * how best to allocate a fixed advertising budget among advertising media
    * to maximise advertising effectiveness or to minimise total cost
- **Blending**
    * determine quantities of ingredients to achieve the desired mix of animal food
    * at a minimum cost
- **Logistics**
    * given set of demands, determine which warehouse should ship how much product to which customers
    * to minimise total transportation cost

### Paint Problem

#### Problem Description

- A company makes **two types of paint** in bulk by mixing two raw materials in different proportions.

| | Paint 1 needs | Paint 2 Needs | Resource available |
|:--|-------------|---------------|--------------------|
| Raw Material 1| $1$ | $2$ |$6$|
| Raw Material 2 | $2$ | $1$ | $8$ |
| Price (£1000) | $3$ |$2$ | |

- What product mix will maximise the company's gross revenue?

#### Formulation of LP Model

1. **define appropriate decision variables**
    * let $x_1$ = amount of paint 1, $x_2$ = amount of paint 2
2. **formulate objective function**
    * maximise $3x_1 + 2x_2$ which is the profit in £1000.
3. **formulate constraints**
    * we cannot use more raw materials than available.
    * Raw material 1: $1x_1 + 2x_2 \le 6$
    * Raw material 2: $2x_1 + 1x_2 \le 8$
    * Nonnegativity: $x_1, x_2 \ge 0$
4. **full modelling process**
    * **HEADER** - Let $x_1$ = amount of Paint 1, $x_2$ = amount of Paint 2.
    * **LP MODEL**:
        * $\max z = 3x_1 + 2x_2$
        * $\text{s.t.}$:
            * $x_1 + 2x_2 \le 6$
            * $2x_2 + x_2 \le 8$
            * $x_1, x_2 \ge 0$

## 1.3 Graphical Solution to LP Problems

### Overview

- The **graphical** method can be used to solve **two-variable** linear programs
- Plot the constraints on a coordinate plane to identify the **feasible region**.
- Optimal solution is found by either:
    1. shifting the *objective function line* to optimise the value
    2. or comparing the objective function value of all vertices to choose the maximum and minimum

### Plotting Constraints

- For example, the constraints are given as follows:
    * $x_1 + x_2 \le 20$
    * $2x_1 + x2 \le 30$
    * $x_1 \le 25$
    * $x_1, x_2 \ge 0$
- Follow the following three steps:
    1. plot each constraint line on the graph
    2. identify the feasible region where all constraints are satisfied
    3. highlight the feasible region on the graph
- The **feasible** region contains the optimal solution

![Screenshot](../../../Images/img_20250531_142546.png)

### Method 1

- The objective function to be maximised is given as follows: $$z = 3x_1 + 2x_2 $$
- Follow the following steps:
    1. Plot objective function lines $z = 3x_1 + x_2$ for specific values of $z$
    2. Shift the objective function line to find the optimum $z$
    3. For a $\max$ problem, increase $z$ until you find a $z$ such that increasing further makes the line not intersect the feasible region. For a $\min$ problem, decrease $z$ instead.

![Screenshot](../../../Images/img_20250531_142759.png)

### Method 2

- Evaluate the values of objevtive function
    1. Find the vertices of the feasible region by finding intersection points of constraint lines
    2. Evaluate the objective function at each vertex
    3. Vertex with optimal objective function value is the optimal solution
- For example, we maximise $z = 3x_1 + 2x_2$
    * The vertices are $(0,0), (0,20), (15,0), (10,10)$
    * Corresponding values are $z = 0, 40, 45, 50$
    * Hence the maximum $z$ is $z = 50$

![Screenshot](../../../Images/img_20250531_142945.png)

### Special Cases in the Graphical Method

#### Multiple Optimum solutions

- For example: $\max z = x + y$
    * $\text{s.t.}$
        * $2x + y \le 60$
        * $x + y \le 40$
        * $x, y \ge 0$
- All solution points on the **red interval** are optimal with an objective function value of $40$.

![Screenshot](../../../Images/img_20250531_143134.png)

#### Unbounded Solutions

- For example:$ \max z = x + y$
    * $\text{s.t.}$
        * $2x + y \ge 60$
        * $x + y \ge 40$
        * $x, y \ge 0$
- All solution points in the **yellow region** are feasible and their objective function values are unbounded.
- If the **objective function value** is unbounded, the **feasible region** must be unbounded but no the other way round.
- We could have a $\min$ optimiation and an unbounded feasible region but have a bounded optimal value

![Screenshot](../../../Images/img_20250531_143333.png)

#### Infeasibility

- For example: $\max z = x + y$
    * $\text{s.t.}$
        * $2x + y \le 30$
        * $x + y \ge 40$
        * $x, y \ge 0$
- There is no $(x, y)$ that satisfies all the constraints.

![Screenshot](../../../Images/img_20250531_143437.png)
