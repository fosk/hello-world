script {
    use std::string;
    use aptos_std::debug;

    fun main() {
        debug::print(&string::utf8(b"Hello, world!"));
    }
}
