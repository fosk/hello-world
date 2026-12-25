lazy val hello = taskKey[Unit]("Prints a greeting")

hello := println("Hello, world!")
