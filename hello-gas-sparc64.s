! Linux SPARC V9, GNU as
        .global _start

        .text
_start:
        mov     4, %g1          ! sys_write
        mov     1, %o0
        set     msg, %o1
        mov     14, %o2
        ta      0x6d
        mov     1, %g1          ! sys_exit
        clr     %o0
        ta      0x6d

msg:    .ascii  "Hello, world!\n"
