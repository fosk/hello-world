# Linux x86-64, GNU as
# as -o hello.o hello-gas-x86-64.s && ld -o hello hello.o && ./hello
        .globl  _start

        .text
_start:
        mov     $1, %rax
        mov     $1, %rdi
        lea     msg(%rip), %rsi
        mov     $len, %rdx
        syscall
        mov     $60, %rax
        xor     %rdi, %rdi
        syscall

        .section .rodata
msg:    .ascii  "Hello, world!\n"
        .set    len, . - msg
