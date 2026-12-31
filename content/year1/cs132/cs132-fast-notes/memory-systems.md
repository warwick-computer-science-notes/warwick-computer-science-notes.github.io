# 3. Memory Systems

## Memory Types

### Memory Hierarchy

- The *memory hierarchy* describes the hierarchy of memory types based on their *frequency of access*, *access time*, *capacity required*, and cost per byte.
- At the top, memory is **fast, expensive and small**. At the bottom, memory is **slow, cheap and large**
- This is **important** because we cannot have *fast access,  large capacity and affordable cost* all at once - we need to compromise by storing frequently used data in fast memory and other data in lower levels.
- **NOTE**: top 3 are *random access* and *volatile*. bottom 2 are *sequential access* and non-volatile.

![Screenshot](../../../Images/img_20250612_102903.png)

### 1. Registers

- very limited, built into circuitry of processor (less than 1kB)
- extremely fast as it is very close to components

### 2. Cache

- Multiple layers - L1, L2, L3, (L4)
- main block of fast memory
- **reading**: no changes, so do not have to update main memory
- **writing**
    * write through - update cache and all copies in lower levels of hierarchy
    * write back: update cache copy, replace blocks in lower levels when replaced
    * **misses**
        * compulsory - would occur no matter how big cache is
        * capacity - lack of space
        * conflict - placement strategy
        * coherency - updated by different processor
    * **hit rate**: `num words in cache / num memory accesses`
    * **Average memory time**:
    $$\text{averge memory time} = \text{hit time} + (\text{miss rate} \times \text{miss penalty})$$

### 3. Main Memory

- Stores the **heap** and **stack**

#### Static RAM

- Stores data using flip-flops, made using $6$ tranistors per bit
- Uses *4 cross-coupled transition*, which forms a stable logic gate
- Holds data whilst power is supplied without needing to be refreshed
- Often used in cache memory
- **Advantages**:
    * Faster access time as no refreshing is required
    * simple read/write cycles
    * more relaible
    * ideal for cache
- **Disadvantages**:
    * more expensive
    * larger size per chip
    * higher power consumption
    * not suitable for main memory

#### Dynamic RAM

- Stores data as charge in a capacitor, which discharges over time so it needs to be refreshed periodically
- Presence or absence of charge represents a 0 or 1
- **Write**: voltage applied to bit line
- **Read**: sense amplifier detects 1 or 0, which discharges capacitor. capacitor is restored and refreshed to original state
- **Advantages**:
    * a lot cheaper, hence used for main memory
    * comes in many forms
    * high density
    * lower power per bit
- **Disadvantages**:
    - slower than SRAM due to constant refreshing
    - less reliable
    - higher latency

#### Chip Organisation

- just remember there are **address selects** (row select) and **column select**
- it can be **serial**, where we only select one column, or it could be **parallel**, where we feed a bus into the columns
- let $r$ be number of address pins and $c$ be number of column data lines
- number of addressable cells $= 2^r \times c$
- we often make $2^r$ and $c$ equal so the memory cell array is a **square** to minimise space for address decoding and maximise space used for memory cells

![Screenshot](../../../Images/img_20250612_102126.png)

### 4. Magnetic Disk (HDD)

- Contains a collection of *spinning ferromagnetic disks* where we *magnetise* certain pieces of data
- An *arm* moves in and out of disks to record in particular areas.
- Disks are constantly spinning

#### Magnetism Strategies

- ***Def***. *self clocking* = no need separate clock to read off
- Strategy must be **compact, easy to read, and ideally self clocked**
- **return to zero**: unmagnetsised is 0, magnetised is 1
    * non-self clocking
    * diffiuclt to erase a 1 already written
- **return to bias**
    * magnetic directions specify 0 or 1
    * done with a small voltage on the head
    * non-self clocking
- **non return to zero one**
    * widely used, each time we see a 1, we reverse the direction
    * non-self clocking
    * difficult to read long sequences of 0s as clock might not be synced correctly
- **phase encoding**
    * *high to low*: 0. *low to high*: 1.
    * self clocking

#### Tracks and Sectors

- A **track** contains multiple **sectors** separated by a gap
- Each sector contains a *preamble, data block and ECC*
- preamble is used for synchronisation
- $$t_{access} = t_{seek} + t_{latency} + t_{settle} + t_{read}$$

### 5. Optical Disks (tape is not discussed)

- contains spiral grooves. tracks contain pits and lands
- difference between land and pit encodes logical 1 or 0
- data makes up small amount of bits stored as a lot of it is ECC
- **writing data**:
    - `CD` and `CD-R`: physically create a pit on the disk
    - melt away region using powerful laser, much more powerful than reading laser
    - `CD-RW`: use polarisation on special material (terbium iron cobalt)

- **DVD**s just use a laser with smaller wavelength
- optical disks are often used for backup and can handle scratches very well

## Errors in Memory

### types of errrs

- thermal noise
- electrical component noise
- transmission circuit noise
- magnetic media noise

### single errors

- ***Def***. small, isolated incidences, can occur randomly
- can be dealt by:
    * **sending data multiple times** : time and resource expensive
    * **parity bits**: extremely cheap

#### parity bits

- simple enough i think
- **software** - modelled using state transition diagram. if using odd, start at even, vice versa
- **hardware** - use XOR gates
    * need initial dummy bit, 0 in even parity, 1 in odd parity systems
    * fold XOR over bits, and result is the parity bit
    * to check, just **XOR** over all bits and $0$ means even parity, $1$ means odd parity.
- **advantages**:
    * simple to implement, fast error detection
    * low cost
- **disadvantages**:
    * fails to detect even-numbered bit errors
    * no error correction
    * not suitable for burst errors

![Screenshot](../../../Images/img_20250612_103725.png)

### burst errors

- ***Def***. when a collection of bits change

#### checksum

- **chunk** the data and calculate a checksum
- calculate the parity it for each column to generate a new *checksum* character
- fails if more than $14$ bits error, or even number of errors in bit column

#### block level ECC

- combine parity bits and checksum column
- capable of detecting and correcting single errors
- cannot correct multiple errors, but we can detect them
- **advantages**:
    * can detect multiple bit errors, correct single bit errors
- **disadvantages**:
    * requires a large block of data

#### word level ECC - hamming codes

- for $m$ check bits we have $2^m - 1$ total bits and $2^m - m - 1$ data bits
- In hadamard 7,4:
    * let source bits be $I_1, I_2, I_3, I_4$
    * check bits are:
        * $C_1 = I_1 \oplus I_2 \oplus I_4$
        * $C_2 = I_1 \oplus I_3 \oplus I_4$
        * $C_3 = I_2 \oplus I_3 \oplus I_4$
    * check bits are positioned where the position is a power of 2 (starting from 1)
    * source bits fill the gaps:
        * $I_4, I_3, I_2, C_3, I_1, C_2, C_1$
    * **checking**:
        * comptue new check bits
        * if check bits changed, **XOR** the original check bits and new check bits to find the **position** that changed.
- **advantages**:
    * can correct and detect single bit errors
    * low redundancy (efficient)
    * simple hardware implementation
    * fast
- **disadvantages**:
    * only works with single errors
    * overhead increases with data size
    * inefficient for large scale storage

#### word level ECC - hadamard codes

- start with the hadmard matrix $[H]_2 = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$
- replace each entry with $[H]_{n}$ to get the matrix $[H]_{2n}$
- **sending**: Let $x$ be the $n$-bit number to send. lookup the $x$th row in the Hadmard matrix $[H]_{2^n}$ and send that
-  **checking**: go through all rows in matrix, and see how many bits changed. least number of changes is most probable answer.
-  **advantages**:
    * high error tolerance
    * good for noisy channels
- **disadvantages**:
    * very high redundancy (low efficiency)
    * impractical for large messages
