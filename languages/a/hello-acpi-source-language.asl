DefinitionBlock ("", "DSDT", 2, "HELLO", "HELLO", 1)
{
    Method (_WAK, 1)
    {
        Store ("Hello, world!", Debug)
        Return (Package () { 0, 0 })
    }
}
