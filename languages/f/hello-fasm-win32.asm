; Windows, 32-bit, flat assembler with its standard include files
format PE console
entry start
include 'win32a.inc'

section '.data' data readable writeable
  msg db 'Hello, world!', 13, 10, 0

section '.text' code readable executable
start:
  cinvoke printf, msg
  invoke ExitProcess, 0

section '.idata' import data readable
  library kernel32, 'kernel32.dll', msvcrt, 'msvcrt.dll'
  import kernel32, ExitProcess, 'ExitProcess'
  import msvcrt, printf, 'printf'
