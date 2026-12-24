# Ultrix on VAX, Unix as
# cc -o hello hello-vax-ultrix.s && ./hello
        .data
msg:    .ascii  "Hello, world!\n"

        .text
        .globl  _main
_main:  .word   0               # entry mask: no registers to save
        pushl   $14
        pushal  msg
        pushl   $1
        calls   $3,_write       # write(1, msg, 14)
        clrl    r0
        ret
