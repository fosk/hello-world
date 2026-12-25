# NetBSD, x86-64: the note tells the kernel this is a native program
    .section ".note.netbsd.ident", "a"
    .long 7, 4, 1
    .ascii "NetBSD\0\0"
    .long 1000000000
    .text
    .globl _start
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
