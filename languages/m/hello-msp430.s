; MSP430G2553: 9600 baud on USCI A0, running from the calibrated 1 MHz clock
#include <msp430g2553.h>
    .text
    .global main
main:
    mov.w #WDTPW|WDTHOLD, &WDTCTL
    mov.b &CALBC1_1MHZ, &BCSCTL1
    mov.b &CALDCO_1MHZ, &DCOCTL
    bis.b #BIT1|BIT2, &P1SEL
    bis.b #BIT1|BIT2, &P1SEL2
    bis.b #UCSSEL_2, &UCA0CTL1
    mov.b #104, &UCA0BR0
    mov.b #0, &UCA0BR1
    mov.b #UCBRS0, &UCA0MCTL
    bic.b #UCSWRST, &UCA0CTL1
    mov.w #msg, r12
1:  tst.b 0(r12)
    jz 3f
2:  bit.b #UCA0TXIFG, &IFG2
    jz 2b
    mov.b @r12+, &UCA0TXBUF
    jmp 1b
3:  jmp 3b
    .section .rodata
msg:
    .asciz "Hello, world!\r\n"
