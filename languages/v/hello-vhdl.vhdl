use std.textio.all;

entity hello is
end entity hello;

architecture sim of hello is
begin
  process
    variable l : line;
  begin
    write(l, string'("Hello, world!"));
    writeline(output, l);
    wait;
  end process;
end architecture sim;
