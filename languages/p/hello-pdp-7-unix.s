" Unix on the PDP-7: two 9-bit characters in each 18-bit word
	lac d1
	sys write; msg; 7
	sys exit

d1:	1
" Hello, world!
msg:	110145; 154154; 157054; 040167; 157162; 154144; 041012
