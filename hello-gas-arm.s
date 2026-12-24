@ Linux ARM EABI, GNU as
        .global _start

        .text
_start:
        mov     r0, #1
        adr     r1, msg
        mov     r2, #14
        mov     r7, #4          @ sys_write
        svc     #0
        mov     r0, #0
        mov     r7, #1          @ sys_exit
        svc     #0

msg:    .ascii  "Hello, world!\n"
