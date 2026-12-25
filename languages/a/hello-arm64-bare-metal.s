// AArch64 without an operating system: the PL011 serial port of QEMU's virt board
    .globl _start
    .text
_start:
    ldr x1, =0x09000000
    adr x0, msg
1:  ldrb w2, [x0], #1
    cbz w2, 2f
    str w2, [x1]
    b 1b
2:  ldr x0, =0x84000008 // PSCI SYSTEM_OFF
    hvc #0
3:  wfe
    b 3b
msg:
    .asciz "Hello, world!\n"
