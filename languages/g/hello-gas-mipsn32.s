# Linux, big-endian MIPS with the N32 ABI, GNU assembler
    .set noreorder
    .globl __start
    .text
__start:
    li $v0, 6001        # write (N32 numbers start at 6000)
    li $a0, 1
    lui $a1, %hi(msg)
    addiu $a1, $a1, %lo(msg)
    li $a2, 14
    syscall
    li $v0, 6058        # exit
    li $a0, 0
    syscall
    .data
msg:
    .ascii "Hello, world!\n"
