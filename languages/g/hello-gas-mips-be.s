# Linux on MIPS, big-endian, o32 ABI, GNU as
        .globl  __start

        .text
__start:
        li      $2, 4004        # sys_write
        li      $4, 1
        lui     $5, %hi(msg)
        addiu   $5, $5, %lo(msg)
        li      $6, 14
        syscall
        li      $2, 4001        # sys_exit
        li      $4, 0
        syscall

        .rdata
msg:    .ascii  "Hello, world!\n"
