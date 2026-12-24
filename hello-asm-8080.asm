; CP/M .COM, Intel 8080
        org     100h

        lxi     d,msg
        mvi     c,9             ; BDOS: print string
        call    5
        ret

msg:    db      'Hello, world!',13,10,'$'
        end
