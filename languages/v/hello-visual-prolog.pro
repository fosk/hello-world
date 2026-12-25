implement main
    open core

clauses
    run() :-
        console::init(),
        stdio::write("Hello, world!"),
        stdio::nl.

end implement main

goal
    mainExe::run(main::run).
