; UEFI application, 64-bit, flat assembler
format PE64 EFI
entry main

section '.text' code readable executable
main:
  sub rsp, 40
  mov rcx, [rdx + 64]           ; SystemTable->ConOut
  lea rdx, [msg]
  call qword [rcx + 8]          ; ConOut->OutputString
  xor eax, eax
  add rsp, 40
  ret

section '.data' data readable writeable
  msg du 'Hello, world!', 13, 10, 0
