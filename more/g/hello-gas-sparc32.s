! Linux on 32-bit SPARC, GNU as
        .globl  _start

        .text
_start:
        mov     4, %g1          ! sys_write
        mov     1, %o0
        set     msg, %o1
        mov     14, %o2
        ta      0x10
        mov     1, %g1          ! sys_exit
        clr     %o0
        ta      0x10

        .section ".rodata"
msg:    .ascii  "Hello, world!\n"
