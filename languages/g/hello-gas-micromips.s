# Linux, microMIPS instruction encoding, GNU assembler
    .set micromips
    .set noreorder
    .globl __start
    .text
    .ent __start
__start:
    li $v0, 4004        # write
    li $a0, 1
    lui $a1, %hi(msg)
    addiu $a1, $a1, %lo(msg)
    li $a2, 14
    syscall
    li $v0, 4001        # exit
    li $a0, 0
    syscall
    .end __start
    .data
msg:
    .ascii "Hello, world!\n"
