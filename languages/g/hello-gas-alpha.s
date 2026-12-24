# Linux on DEC Alpha, GNU as
        .globl  _start

        .text
_start:
        br      $27, 1f
1:      ldgp    $29, 0($27)
        lda     $0, 4           # sys_write
        lda     $16, 1
        lda     $17, msg
        lda     $18, 14
        callsys
        lda     $0, 1           # sys_exit
        lda     $16, 0
        callsys

        .section .rodata
msg:    .ascii  "Hello, world!\n"
