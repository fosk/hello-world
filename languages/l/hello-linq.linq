<Query Kind="Statements" />

var hello = from text in new[] { "Hello, world!" }
            select text;
foreach (var line in hello) Console.WriteLine(line);
