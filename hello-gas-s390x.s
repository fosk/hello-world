# Linux on IBM Z, GNU as
        .globl  _start

        .text
_start:
        lghi    %r2, 1
        larl    %r3, msg
        lghi    %r4, 14
        svc     4               # sys_write
        lghi    %r2, 0
        svc     1               # sys_exit

        .align  2
msg:    .ascii  "Hello, world!\n"
