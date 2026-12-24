module hello::hello;

use std::string::String;

public fun hello(): String {
    b"Hello, world!".to_string()
}
