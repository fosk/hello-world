# RISC-V kernel started by OpenSBI: legacy console calls, no operating system
    .globl _start
    .text
_start:
    la s0, msg
1:  lbu a0, 0(s0)
    beqz a0, 2f
    li a7, 1            # console_putchar
    ecall
    addi s0, s0, 1
    j 1b
2:  li a7, 8            # shutdown
    ecall
3:  j 3b
msg:
    .asciz "Hello, world!\n"
