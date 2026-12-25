# IRIX on MIPS, built with cc, calls puts
        .data
msg:    .asciiz "Hello, world!"
        .text
        .globl  main
        .ent    main
main:
        .frame  $sp, 32, $31
        .set    noreorder
        .cpload $25
        .set    reorder
        subu    $sp, 32
        sw      $31, 28($sp)
        .cprestore 24
        la      $4, msg
        jal     puts
        lw      $31, 28($sp)
        move    $2, $0
        addu    $sp, 32
        j       $31
        .end    main
