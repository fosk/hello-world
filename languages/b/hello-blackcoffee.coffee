# CoffeeScript with hygienic macros
macro greet -> macro.valToNode "Hello, world!"

console.log greet()
