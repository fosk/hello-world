GREETING = Hello, world!

.MAIN: hello

hello: .PHONY .SILENT
	echo '${GREETING}'
