# RARS simulator: service 4 writes a string, 10 exits
    .data
msg: .string "Hello, world!\n"
    .text
main:
    la a0, msg
    li a7, 4
    ecall
    li a7, 10
    ecall
