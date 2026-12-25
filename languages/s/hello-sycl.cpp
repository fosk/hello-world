#include <sycl/sycl.hpp>

int main() {
  sycl::queue queue;
  queue.submit([&](sycl::handler &handler) {
    sycl::stream out(256, 64, handler);
    handler.single_task([=] { out << "Hello, world!\n"; });
  }).wait();
}
