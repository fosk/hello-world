class HelloWorld extends GameInfo;

event InitGame(string Options, out string ErrorMessage)
{
    Super.InitGame(Options, ErrorMessage);
    `log("Hello, world!");
}
