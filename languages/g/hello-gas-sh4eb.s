! Linux, big-endian SH-4, GNU assembler
    .global _start
    .text
_start:
    mov #4, r3          ! write
    mov #1, r4
    mov.l ptr, r5
    mov #14, r6
    trapa #0x13
    mov #1, r3          ! exit
    mov #0, r4
    trapa #0x11
    .align 2
ptr:
    .long msg
msg:
    .ascii "Hello, world!\n"
