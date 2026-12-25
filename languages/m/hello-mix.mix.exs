defmodule Hello.MixProject do
  use Mix.Project

  def project do
    [app: :hello, version: "0.1.0", aliases: [hello: &hello/1]]
  end

  defp hello(_), do: Mix.shell().info("Hello, world!")
end
