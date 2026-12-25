! SunOS and Solaris on 32-bit SPARC
        .global _start
        .section ".text"
_start: mov     4, %g1          ! write
        mov     1, %o0
        set     msg, %o1
        mov     14, %o2
        ta      8
        mov     1, %g1          ! exit
        clr     %o0
        ta      8
        .section ".data"
msg:    .ascii  "Hello, world!\n"
