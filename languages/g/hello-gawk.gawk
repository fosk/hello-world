#!/usr/bin/gawk -f
@namespace "hello"

BEGIN {
    greeting = "Hello, world!"
    print hello::greeting
}
