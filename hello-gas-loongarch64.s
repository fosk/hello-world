# Linux on LoongArch, GNU as
        .globl  _start

        .text
_start:
        li.w    $a7, 64         # sys_write
        li.w    $a0, 1
        la.local $a1, msg
        li.w    $a2, 14
        syscall 0
        li.w    $a7, 93         # sys_exit
        li.w    $a0, 0
        syscall 0

        .section .rodata
msg:    .ascii  "Hello, world!\n"
