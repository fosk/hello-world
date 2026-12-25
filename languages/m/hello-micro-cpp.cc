#include <iostream>

_Task Greeter {
    void main() { std::cout << "Hello, world!" << std::endl; }
};

int main() {
    Greeter task;       // the destructor waits for the task
}
