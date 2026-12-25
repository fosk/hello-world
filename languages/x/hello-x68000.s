* Sharp X68000, Human68k: DOS call _PRINT is $FF09
        .text
start:  pea     msg(pc)
        dc.w    $ff09
        addq.l  #4,sp
        dc.w    $ff00           * _EXIT
msg:    dc.b    'Hello, world!',13,10,0
        .end    start
