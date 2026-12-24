@ Linux on ARM, Thumb-2 instructions, GNU as
        .syntax unified
        .arch   armv7-a
        .thumb
        .globl  _start

        .text
        .thumb_func
_start:
        movs    r7, #4          @ sys_write
        movs    r0, #1
        ldr     r1, =msg
        movs    r2, #14
        svc     #0
        movs    r7, #1          @ sys_exit
        movs    r0, #0
        svc     #0

        .section .rodata
msg:    .ascii  "Hello, world!\n"
