description = "Prints a greeting"
categories = {"safe"}

prerule = function() return true end

action = function()
  print("Hello, world!")
end
