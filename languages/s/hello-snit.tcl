package require snit

snit::type Greeter {
    option -text "Hello, world!"

    method greet {} {
        puts $options(-text)
    }
}

Greeter g
g greet
