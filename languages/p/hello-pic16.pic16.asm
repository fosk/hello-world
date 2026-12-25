; PIC16F628A, 4 MHz: 9600 baud on the serial port
        LIST p=16F628A
        #include <p16f628a.inc>
        __CONFIG _INTOSC_OSC_NOCLKOUT & _WDT_OFF & _LVP_OFF

index   equ 0x20

        org 0
        banksel TRISB
        movlw 25
        movwf SPBRG
        movlw b'00100100'       ; transmit, high speed
        movwf TXSTA
        banksel RCSTA
        movlw b'10010000'       ; serial port on
        movwf RCSTA
        clrf index
next    movf index, w
        call text
        iorlw 0
        btfsc STATUS, Z
        goto $
        btfss PIR1, TXIF
        goto $-1
        movwf TXREG
        incf index, f
        goto next
text    addwf PCL, f
        dt "Hello, world!", 13, 10, 0
        end
