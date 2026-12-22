.assembly extern mscorlib {}
.assembly Hello {}

.method static void Main() cil managed
{
    .entrypoint
    .maxstack 1
    ldstr "Hello, world!"
    call void [mscorlib]System.Console::WriteLine(string)
    ret
}
