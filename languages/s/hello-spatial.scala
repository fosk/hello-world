import spatial.dsl._

@spatial object Hello extends SpatialApp {
  def main(args: Array[String]): Void = {
    Accel { }
    println("Hello, world!")
  }
}
