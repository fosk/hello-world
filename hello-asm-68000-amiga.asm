; AmigaOS 2.0 or later, Motorola 68000
_LVOOpenLibrary  equ    -552
_LVOCloseLibrary equ    -414
_LVOPutStr       equ    -948

        move.l  4.w,a6                  ; ExecBase
        lea     dosname(pc),a1
        moveq   #36,d0
        jsr     _LVOOpenLibrary(a6)
        tst.l   d0
        beq.s   fail
        move.l  d0,a6                   ; DOSBase
        lea     msg(pc),a0
        move.l  a0,d1
        jsr     _LVOPutStr(a6)
        move.l  a6,a1
        move.l  4.w,a6
        jsr     _LVOCloseLibrary(a6)
        moveq   #0,d0
        rts
fail:   moveq   #20,d0
        rts

dosname: dc.b   'dos.library',0
msg:     dc.b   'Hello, world!',10,0
