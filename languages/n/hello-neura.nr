import Std.Io.Console as console;
import Std.Program as program;

let HelloWorld = module:program.Entry (
    export override let main = func(args: string[]) -> program.ExitCode {
        console.println("Hello, world!");
        return program.ExitCode.Ok;
    };
);
