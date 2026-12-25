# 4BSD on the VAX, as: arguments go through the argument list
	.data
msg:	.ascii	"Hello, world!\n"
	.text
	.globl	_main
_main:	.word	0
	pushl	$14
	pushl	$msg
	pushl	$1
	calls	$3,_write
	clrl	r0
	ret
