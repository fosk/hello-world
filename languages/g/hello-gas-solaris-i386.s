# Solaris on 32-bit x86: arguments on the stack, lcall gate or int $0x91
    .globl _start
    .text
_start:
    pushl $14
    pushl $msg
    pushl $1
    pushl $0            # place of the return address
    movl $4, %eax       # write
    int $0x91
    pushl $0
    pushl $0
    movl $1, %eax       # exit
    int $0x91
    .data
msg:
    .ascii "Hello, world!\n"
