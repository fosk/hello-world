; Mac OS X on PowerPC, Apple as
        .cstring
        .align 2
msg:    .ascii "Hello, world!\n"
        .text
        .align 2
        .globl start
start:
        li r0, 4                ; write
        li r3, 1
        lis r4, ha16(msg)
        addi r4, r4, lo16(msg)
        li r5, 14
        sc
        nop                     ; skipped when the call succeeds
        li r0, 1                ; exit
        li r3, 0
        sc
