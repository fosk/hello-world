# macOS on x86-64, clang, AT&T syntax
        .globl  _main

_main:  movl    $0x2000004, %eax        # write
        movl    $1, %edi
        leaq    msg(%rip), %rsi
        movl    $14, %edx
        syscall
        movl    $0x2000001, %eax        # exit
        xorl    %edi, %edi
        syscall

        .data
msg:    .ascii  "Hello, world!\n"
