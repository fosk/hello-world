; ATmega328P, GNU as: writes to the serial port
        .equ    UCSR0A, 0xC0
        .equ    UCSR0B, 0xC1
        .equ    UDR0, 0xC6
        .globl  main

        .text
main:
        ldi     r16, 0x08       ; enable the transmitter
        sts     UCSR0B, r16
        ldi     r30, lo8(msg)
        ldi     r31, hi8(msg)
next:
        lpm     r16, Z+
        tst     r16
        breq    done
wait:
        lds     r17, UCSR0A
        sbrs    r17, 5          ; data register empty
        rjmp    wait
        sts     UDR0, r16
        rjmp    next
done:
        lds     r17, UCSR0A
        sbrs    r17, 6          ; transmit complete
        rjmp    done
        cli
        sleep

msg:    .asciz  "Hello, world!\n"
