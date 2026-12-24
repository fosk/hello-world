# Ultrix on DECstation, MIPS as
# cc -o hello hello-mips-ultrix.s && ./hello
        .data
msg:    .asciiz "Hello, world!"

        .text
        .globl  main
        .ent    main
main:
        .frame  $sp, 24, $31
        subu    $sp, 24
        sw      $31, 20($sp)
        .mask   0x80000000, -4
        la      $4, msg
        jal     puts
        move    $2, $0
        lw      $31, 20($sp)
        addu    $sp, 24
        j       $31
        .end    main
