! Linux on SuperH SH-4, GNU as
        .globl  _start

        .text
        .align  2
_start:
        mov     #4, r3          ! sys_write
        mov     #1, r4
        mova    msg, r0
        mov     r0, r5
        mov     #14, r6
        trapa   #0x13
        mov     #1, r3          ! sys_exit
        mov     #0, r4
        trapa   #0x11

        .align  2
msg:    .ascii  "Hello, world!\n"
