#include <core.p4>
#include <v1model.p4>

struct headers_t { }
struct metadata_t { }

parser MyParser(packet_in pkt, out headers_t h, inout metadata_t m, inout standard_metadata_t s) {
    state start { transition accept; }
}
control MyVerify(inout headers_t h, inout metadata_t m) { apply { } }
control MyIngress(inout headers_t h, inout metadata_t m, inout standard_metadata_t s) {
    apply { log_msg("Hello, world!"); }
}
control MyEgress(inout headers_t h, inout metadata_t m, inout standard_metadata_t s) { apply { } }
control MyCompute(inout headers_t h, inout metadata_t m) { apply { } }
control MyDeparser(packet_out pkt, in headers_t h) { apply { } }

V1Switch(MyParser(), MyVerify(), MyIngress(), MyEgress(), MyCompute(), MyDeparser()) main;
