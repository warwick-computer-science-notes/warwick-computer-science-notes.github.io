# 4. I/O

## Memory Mapped I/O

- connect I/O devices to the address bus, and give each component a memory address to write into
- CPU can read/write to the component like any other piece of memory
- **advantages**:
    * very simple to implement - don't need extra instructions, CPU requires less internal logic
    * can ustilise general purpose memory instructions and addressing modes
    * efficient for embeddeed devices or RISC architecture
- **disadvantages**:
    * need to reserve a portion of memory for i/o components
    * for small word space processors, we have less main memory we can use
    * risk of accidental access

## Direct Memory Access

- Where a **DMAC** is used to handle all I/O data transferring
- CPU hands control to DMAC and lets DMAC control all busses on the system

### Operation

1. I/O sends request to DMAC
2. DMAC sends request to CPU
3. CPU initialises DMAC
    * input or output mode
    * DMAC start address
    * number of words to transfer: count register
    * CPU enables DMAC
4. DMAC requests use of busses
5. CPU sends DMA acknowledge when ready to surrender busses
6. DMAC sends acknowledge to I/O device to transfer data
7. DMAC activates control signals to read from I/O device and perform write operation to transfer data from I/O directly to main memory
8. after each byte transfer, DMAC increments memory address and decremenets the byte counter
9. once done, DMAC releases busses back to CPU and send an **interrupt** to indicate data transfer is complete

### DMA organisation

- **detached DMA**: all components share same bus. 
    * straightforward to implement
    * inefficient (2 bus cycles per word) as DMA has to read from source into internal buffer, then write to destination
- **integrated DMA**: multiple dmacs, each controls one or more io devices. 
    * more communication required between CPU and dmacs, still inefficient
- **io bus**: all io devices have a common bus
    * DMAC has to only transfer data to and from main memory
    * more complex to design, more hardware

### operation modes

- **cycle stealing mode** - dmac uses system busses when free per cycle
- **burst mode** - dmac locks cpu out of system bus for multiple cycles until data transfer has been completed. CPU can override lock if needed

### Advantages & Disadvantages

- **advantages**:
    * high speed data transfer - dmac is often 10 times faster than cpu
    * frees up cpu so cpu can perform other tasks that don't use the system bus
    * lower power consumption
    * improved real time performance
- **disadvantages**:
    * bus contention
    * increased hardware complexity
    * security concerns

## Polling

- **synchronous**
- **normal polling** - read status once
- **busy wait** - constantly read status until ready
- **interleaved** - do something else for a while whilst waiting, then check again until ready

- **advantages**
    * very simple to build in hardware
    * no interrupt overhead
- **disadvantages**
    * busy wait wastes CPU time and power
    * not great if you have a battery powered device or have lots of tasks running
    * interleaved polling can cause *delayed responses*
    * not great for real time situations

## Handshaking

- have two extra lines - *ready* and *valid*
- IO device says when it is ready, and processor says when it is sending valid data.
- can be the other way around if *processor* is receiving data.
- data is only accepted when receiver is ready and sender is valid

![Screenshot](../../../Images/img_20250612_114803.png)

### timing diagram

![Screenshot](../../../Images/img_20250612_115435.png)

### advantages

- reliable data transfer
- synchronisation
- flexibility
- avoids busy waiting - CPU can perform other tasks between handshaking signals

### disadvatnages

- overhead of control signals
- slower than direct transfer
- not suitable for high speed data transfer

## Interrupts

- `IRQ` is an interrupt request
- `NMI` is a non-maskable interrupt - the interrupt cannot be ignored

### sequence

- main code runs
- **interrupt response is given**. context switching occurs:
    * CPU completes current instruction
    * push PC, SR onto stack. Load PC with address of Interrupt Handler
    * interrupt code runs
    * Interrupt code finishes - return from interrupt - restore state
    * main code continues

### Nesting

- Interrupts can be nested, i.e. interrupt in an interrupt
- NMI cannot be interrupted because it is non-maskable

### advantages
- fast response times
- no wasted CPU time or power
    * do not have to constantly check
    * important for battery power

### disadvantages

- everything still controlled by processor
- more complex hardware and software - context switching
