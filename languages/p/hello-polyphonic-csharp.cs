using System;

class Greeter {
  // Chord: runs when both Hello and Greeting have been called
  static void Hello() & static async Greeting(string text) {
    Console.WriteLine(text);
  }

  static void Main() {
    Greeting("Hello, world!");
    Hello();
  }
}
