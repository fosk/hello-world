        suba.l  a0,a0
        lea.l   text(pc),a1
        movea.w $d0,a2
        jsr     (a2)
        moveq   #0,d0
        rts
text    dc.w    14
        dc.b    'Hello, world!',10
        end
