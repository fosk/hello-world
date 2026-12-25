# Linux on OpenRISC 1000, GNU as
        .globl  _start

        .text
_start:
        l.ori   r11, r0, 64     # sys_write
        l.ori   r3, r0, 1
        l.movhi r4, hi(msg)
        l.ori   r4, r4, lo(msg)
        l.ori   r5, r0, 14
        l.sys   1
        l.nop
        l.ori   r11, r0, 93     # sys_exit
        l.ori   r3, r0, 0
        l.sys   1
        l.nop

msg:    .ascii  "Hello, world!\n"
