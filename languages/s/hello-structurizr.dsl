workspace {
    model {
        user = person "World"
        system = softwareSystem "Hello, world!"
        user -> system "Greets"
    }
    views {
        systemContext system {
            include *
        }
    }
}
