FIRRTL version 2.0.0
circuit Hello :
  module Hello :
    input clock : Clock
    input reset : UInt<1>

    printf(clock, UInt<1>(1), "Hello, world!\n")
    stop(clock, UInt<1>(1), 0)
