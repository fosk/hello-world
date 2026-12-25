import torch


@torch.jit.script
def hello() -> None:
    print("Hello, world!")


hello()
