.include 'tao'

tool 'home/hello',VP,TF_MAIN,8192,0
	ent (-:-)
		qcall lib/print,(text.p : i~)
		ret ()
	entend

	data

text:
	dc.b "Hello, world!",ASCII_LF,0

toolend
