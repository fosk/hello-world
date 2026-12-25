// Linux system calls: the number is in r15 and the arguments in the output registers
        .section .rodata
hello:  .ascii  "Hello, world!\n"

        .text
        .global _start#
        .proc   _start#
_start:
        alloc   r2 = ar.pfs, 0, 0, 3, 0
        mov     r15 = 1027              // write
        mov     out0 = 1
        ;;
        movl    out1 = hello
        mov     out2 = 14
        break   0x100000
        ;;
        mov     r15 = 1025              // exit
        mov     out0 = 0
        break   0x100000
        ;;
        .endp   _start#
