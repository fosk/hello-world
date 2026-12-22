// Linux AArch64, GNU as
        .global _start

        .text
_start:
        mov     x0, #1
        adr     x1, msg
        mov     x2, #14
        mov     x8, #64         // sys_write
        svc     #0
        mov     x0, #0
        mov     x8, #93         // sys_exit
        svc     #0

msg:    .ascii  "Hello, world!\n"
