/* Plan 9 on 386: 8a hello.s && 8l hello.8. Built with libc, calls print */
DATA	msg<>+0(SB)/8, $"Hello, w"
DATA	msg<>+8(SB)/7, $"orld!\n\z"
GLOBL	msg<>+0(SB), $15
/* The text above is Hello, world! split in two words */

TEXT	main(SB), $4
	MOVL	$msg<>+0(SB), AX
	MOVL	AX, 0(SP)
	CALL	print(SB)
	MOVL	$0, 0(SP)
	CALL	exits(SB)
	RET
