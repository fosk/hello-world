# FreeBSD, x86-64
    .globl _start
    .text
_start:
    mov $4, %eax        # write
    mov $1, %edi
    lea msg(%rip), %rsi
    mov $14, %edx
    syscall
    mov $1, %eax        # exit
    xor %edi, %edi
    syscall
    .data
msg:
    .ascii "Hello, world!\n"
