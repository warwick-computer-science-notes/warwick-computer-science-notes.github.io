# 1. Numeric Representation & Digital Logic

## 1.1 Numeric Representation

- ***Def***. *word size* is the number of bits that can be processed simultaneously

### Negative Numbers

#### Signed Magnitude

- **MSB** used as the indicator, $1$ if negative, $0$ otherwise
- **Advantages**:
    * Easy to implement and check if negative
    * Easy to convert positive into negative numbers
- **Disadvantages**:
    * Two reprsentations of $0$
    * Reduced range: $2^N - 1$
    * subtraction is difficult to implement

#### Two's Complement

- **MSB** represents $-1$ times the place value, i.e. $-2^{N-1}$
- **Convert positive to negative**:
    * add 0 to the left
    * invert bits
    * add 1 (ignore overflow)
- **Advantages**:
    * singular $0$ representation
    * relatively easy to convert positive into negative number
    * subtraction is a lot easier to do
- **Disadvantages**:
    * less intuitive to read
    * asymmetrical range

#### Biased Form
- Uses two's complement but all values are shifted down by subtracting a bias $B$
- $B$ is usually $2^{N-1}$ or $2^{N-1}-1$ for $N$ bit number
- Range: $-B$ to $2^{N-1}-1-B$
- **Advantages**:
    * bias can be chosen so all values are non-negative - simplifies comparison operations
    * common in floating point numbers
- **Disadvantages**:
    * bias must be subtracted to get the true value
    * not suitable for direct arithmetic operations without conversion

### Binary Multiplication

#### Unsigned

- Partial product is $2n$ bits
- Repeat $n$ times:
    * if LSB of multiplier is 1, add multiplicand to $n$ most significant bits of PP
    * shift PP right 1, shift multiplier right 1

#### Signed - Booth's Algorithm

- **important**: shift multiplier by 1 left first
- same as unsigned but:
    * if last two bits are `10`: subtract multiplicand from PP's n most significant bits
    * if last two bits are `01`: add multiplicand from PP's n most significant bits
- **how to remember**:
    * if we are transitioning from $0$ to $1$: subtract
    * if we are transitioning from $1$ to $0$: add

### Fractional Numbers

#### Fixed Point

- Specify decimal point place for all decimals
- **Advantages**
    * faster processing as fixed point is simpler to implement in hardware
    * lower power consumption, ideal for embdedded systems / real-time applications
- **Disadvantages**:
    * difficult to translate across systems
    * limited range and lower precision for same number of bits

#### Floating Point (IEEE 754-2008)

| IEEE Standard 754-208 | binary16 | binary32 (float) | binary64 (double) | binary128 (quad) |
|:--------|---|----|-----|---|
| Sign (s) | 1 bit | 1 bit | 1 bit | 1 bit |
| 5 bits ($15 \to -16$) | 8 bits ($127 \to -128$) | 11 bits ($1023 \to -1024$) | 15 bits ($16383 \to -16384$) |
| Mantissa (m) | 10 bits | 23 bits | 52 bits | 112 bits |
| Bias (B) | 15 | 127 | 1023 | 16383 |

**Formula**:

$$\text{value} = (-1)^s \times (1 + m) \times 2^{e - B} $$

For *floats*:
- $$ \text{value} = (-1)^s \times (1 + m) \times 2^{e - 127} $$

#### Floating Point Arithmetic

- shift mantissa to make both exponents match
- then add the mantissas

#### Floating Point Multiplication

- Multiply mantissas
- Add exponents
- Round down results

## 1.2 Digital Logic

### Laws of Boolean Algebra

- **most important one**: (absoprtion law variant)
    * $$A + \bar{A} \cdot B = A + B$$

### Karnaugh Maps

- remember - inputs follow **gray code** - $00, 01, 11, 10$
- find groupings of *powers of 2*
- groups can wrap around edges
- **Advantages**    
    * can encode *don't care conditions*, which often occur in boolean circuits where a particular input is deemed invalid and we **do not care** what the output is
    * this can be used to simplify the logical circuit by treating the *don't care cell (x)* as $0$ or $1$
- **Disadvantages**:
    * not all functions can be represented, e.g. **XOR**
