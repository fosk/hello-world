version "4.10"

class HelloHandler : StaticEventHandler
{
    override void OnRegister()
    {
        Console.Printf("Hello, world!");
    }
}
