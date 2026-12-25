object "Hello" {
    code {
        // returns the text to the caller
        mstore(0, 0x20)
        mstore(0x20, 13)
        mstore(0x40, "Hello, world!")
        return(0, 0x60)
    }
}
