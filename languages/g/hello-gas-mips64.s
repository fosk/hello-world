# Linux on MIPS64, n64 ABI, GNU as
        .globl  __start

        .text
__start:
        li      $2, 5001        # sys_write
        li      $4, 1
        dla     $5, msg
        li      $6, 14
        syscall
        li      $2, 5058        # sys_exit
        li      $4, 0
        syscall

        .rdata
msg:    .ascii  "Hello, world!\n"
