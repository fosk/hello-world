entity hello is
end entity hello;

architecture sim of hello is
begin
  process
  begin
    report "Hello world!";
    wait;
  end process;
end architecture sim;
