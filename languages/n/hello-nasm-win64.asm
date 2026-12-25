; Windows, 64-bit: nasm -f win64, then link with the C runtime
        global main
        extern puts
        section .text
main:   sub rsp, 40
        lea rcx, [rel msg]
        call puts
        xor eax, eax
        add rsp, 40
        ret
        section .data
msg:    db "Hello, world!", 0
