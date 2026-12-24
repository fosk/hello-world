.orig x3000
LEA R0, hello    ; R0 = &hello
TRAP x22         ; PUTS (print the string at the address in R0)
HALT
hello .stringz "Hello, world!"
.end
