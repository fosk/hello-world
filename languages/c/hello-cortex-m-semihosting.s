@ Cortex-M3 without an operating system: the debugger or QEMU writes the text
    .syntax unified
    .cpu cortex-m3
    .thumb
    .section .vectors, "a"
    .word 0x20001000
    .word _start
    .text
    .globl _start
    .thumb_func
_start:
    movs r0, #4         @ SYS_WRITE0
    ldr r1, =msg
    bkpt 0xab
    movs r0, #0x18      @ SYS_EXIT
    ldr r1, =0x20026
    bkpt 0xab
    .align 2
    .pool
msg:
    .asciz "Hello, world!\n"
