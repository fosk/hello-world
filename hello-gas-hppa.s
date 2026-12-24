; Linux on HP PA-RISC, GNU as
        .globl  _start

        .text
_start:
        ldi     1, %r26
        ldil    L%msg, %r25
        ldo     R%msg(%r25), %r25
        ldi     14, %r24
        ble     0x100(%sr2, %r0)
        ldi     4, %r20         ; sys_write, in the delay slot
        ldi     0, %r26
        ble     0x100(%sr2, %r0)
        ldi     1, %r20         ; sys_exit, in the delay slot

        .data
msg:    .ascii  "Hello, world!\n"
