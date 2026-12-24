| Linux m68k, GNU as
        .globl  _start

        .text
_start:
        moveq   #4, %d0         | sys_write
        moveq   #1, %d1
        lea     msg(%pc), %a0
        move.l  %a0, %d2
        moveq   #14, %d3
        trap    #0
        moveq   #1, %d0         | sys_exit
        moveq   #0, %d1
        trap    #0

msg:    .ascii  "Hello, world!\n"
