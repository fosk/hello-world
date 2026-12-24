#include <systemc.h>

SC_MODULE(Hello) {
    void greet() { cout << "Hello, world!" << endl; }

    SC_CTOR(Hello) { SC_METHOD(greet); }
};

int sc_main(int, char *[])
{
    Hello hello("hello");
    sc_start();
    return 0;
}
