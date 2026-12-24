/ PDP-11, as of the first versions of Unix
        .globl  start

        .text
start:
        mov     $1,r0           / standard output
        sys     4; msg; len     / write
        clr     r0
        sys     1               / exit

        .data
msg:    <Hello, world!\n>
len = .-msg
