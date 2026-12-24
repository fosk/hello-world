# Linux ppc64le, GNU as
        .abiversion 2
        .globl  _start

        .text
_start:
        bl      1f
1:      mflr    4
        addi    4, 4, msg - 1b
        li      0, 4            # sys_write
        li      3, 1
        li      5, 14
        sc
        li      0, 1            # sys_exit
        li      3, 0
        sc

msg:    .ascii  "Hello, world!\n"
