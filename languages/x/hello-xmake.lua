task("hello")
    on_run(function ()
        print("Hello, world!")
    end)
    set_menu {usage = "xmake hello", description = "Prints a greeting"}
