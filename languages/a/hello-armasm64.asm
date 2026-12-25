; Windows on ARM64: armasm64 hello.asm, then link with the C runtime
        AREA    |.rdata|, DATA, READONLY
msg     DCB     "Hello, world!", 0

        AREA    |.text|, CODE, READONLY
        EXPORT  main
        IMPORT  puts
main    PROC
        stp     fp, lr, [sp, #-16]!
        mov     fp, sp
        adrp    x0, msg
        add     x0, x0, msg
        bl      puts
        mov     w0, #0
        ldp     fp, lr, [sp], #16
        ret
        ENDP
        END
