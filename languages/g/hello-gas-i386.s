# Linux x86 32-bit, GNU as
        .globl  _start

        .text
_start:
        movl    $4, %eax        # sys_write
        movl    $1, %ebx
        movl    $msg, %ecx
        movl    $14, %edx
        int     $0x80
        movl    $1, %eax        # sys_exit
        xorl    %ebx, %ebx
        int     $0x80

        .section .rodata
msg:    .ascii  "Hello, world!\n"
