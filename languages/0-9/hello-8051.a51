; Intel 8051, sdas8051: the text goes to the serial port
TMOD = 0x89
TH1  = 0x8D
TR1  = 0x8E
SCON = 0x98
TI   = 0x99
SBUF = 0x99

        .area   HOME (ABS,CODE)
        .org    0
        mov     TMOD, #0x20
        mov     TH1, #0xFD
        mov     SCON, #0x50
        setb    TR1
        mov     dptr, #msg
next:   clr     a
        movc    a, @a+dptr
        jz      done
        mov     SBUF, a
wait:   jnb     TI, wait
        clr     TI
        inc     dptr
        sjmp    next
done:   sjmp    done

msg:    .ascii  "Hello, world!"
        .db     10, 0
