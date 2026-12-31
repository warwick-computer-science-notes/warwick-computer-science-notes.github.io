# 2. Computational & Sequential Logic

## 2.1 Computational Logic

### Universal Gates

- **NAND** and **NOR** are universal gates.
- We can express everything as a NAND gate:

![Screenshot](../../../Images/img_20250611_220040.png)

- We can express everything as a NOR gate:

![Screenshot](../../../Images/img_20250611_220145.png)

### Adders

- 1-bit half adder:
    * sum is **XOR**
    * carry out is **AND**
  
![Screenshot](../../../Images/img_20250611_220355.png)

- 1-bit full adder:
    * let `inter` be `a ^ b`
    * we have that *sum* is `inter ^ carry_in`
    * we have that *carry out* is `a & b | inter & carry_in`

![Screenshot](../../../Images/img_20250611_220536.png)

- The **N**-bit full adder is created by chaining the *carry-in* to the *carry-out* of $N$ 1-bit full adders, with $0$ as the carry in.

![Screenshot](../../../Images/img_20250611_220607.png)

- The **N**-bit full adder-subtractor is created by doing a **BITWISE XOR** with $b$ and the subtract line $Z$, and pass $Z$ into the carry in.
- This effectively computes `a + ~b + 1`, which is the same as `a - b` in two's complement

### Decoders and Encoders

- **Decoder** takes $n$ bit string and selects *one* output line depending on the value of the bit string, denoted by $n \times m$ decoder
- **Encoder** is opposite - inputs decide which outputs are high or low, denoted by $m \times n$ encoder. **only one input can be active at a time**
![Screenshot](../../../Images/img_20250611_220822.png)

#### Active High vs Active Low

- **Def*** *active high* is when the signal performs its function when the logic level is $1$
- *active low* is same, but for logic level $0$

### Mux and Demux

- **MUX** selects an input line based on a signal, named as $n-1$ MUX (note *hyphen* is used)
- **DEMUX** selects which line an output can appear on,b ased on a signal and input line, named as $1-n$ DEMUX

![Screenshot](../../../Images/img_20250611_221058.png)
![Screenshot](../../../Images/img_20250611_221106.png)

### 3-state logic

- Has 3 states: high, low, unconnected
- **active low enable**: when enable is 0, input = output.
- used to connect/disconnect components to a bus
    * **note** this for drawing control units!

### Integrated circuits

- **PAL** (programmable array logic) - can only be programmed once
- **PLA** (programmable logic array) - contains *AND* gates that feed into *OR* gates
- **FPGA** (field programmable gate array) - contains millions of gates enough to replicate an entire chip

## Sequential Logic

- **computational vs sequential logic**
    * *computational* - output depends on inputs only
    * *sequential* - output depends on inputs and current state
- ***Def***. *flip-flop*: change occurs on either rising or falling edge
- ***Def***. *latch*: change occurs in both edges

### SR Latch

- **NAND** gate design is active low, **NOR** gate is active high.
- If both inputs are high or low, there is an undefined state

![Screenshot](../../../Images/img_20250611_222435.png)

#### SR Latch with Enable

- use **AND** gates if using **NOR** design
- use **NAND** gates if using **NAND** design
- connect nand gate up to each of $R$, $S$, and *enable*

### D Latch

- Having two inputs on SR latch is difficult to manage:
    * have to manage multiple inputs, and make sure only one is ever active
- **D** latch has a NOT gate so one of the inputs is flipped, making it always valid

![Screenshot](../../../Images/img_20250611_222654.png)


#### D Latch with Enable

- same design as **SR with enable** but we are using a D latch
- the D latch with enable effectively copies the input $D$ to the output $Q$ when the enable is active.

![Screenshot](../../../Images/img_20250611_222736.png)

### D Flip Flop

- Two D latches connected from *output* to *input*, but the first D latch has a *negated clock*
- used as **singular unit of memory**

![Screenshot](../../../Images/img_20250611_222812.png)

### Other flip flops

- **T flip flop**: toggles output on rising/falling edge of clock
- **JK flip flop**: combines D and T flip flops.
    * when $J = K$, we get a toggle
    * when $J \ne K$, we get a D flip flop

### N bit register

- Put $N$ D flip flops in a line, connected to a common clock
    * can use other flip flop but D is the most common

![Screenshot](../../../Images/img_20250611_222932.png)

### N bit shift register

- connect $N$ D flip flops from *output* to input*
- to make it **serial**, only log the **final output**, i.e. the output of the last flip flop
- all connected to a common clock

![Screenshot](../../../Images/img_20250611_223017.png)

### N bit counter

- $N$ D flip flops in a row
- The negated output $P$ is connected into $D$ for every D flip flop.
- The output $Q$ is passed to output, and negated before passing into the **clock** of the next D flip flop.

![Screenshot](../../../Images/img_20250611_223908.png)
