service HelloWorld {
  include "Birth"

  Birth -> "Hello, world!"
}
