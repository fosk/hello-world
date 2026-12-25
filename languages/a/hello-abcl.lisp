;; Common Lisp on the Java virtual machine
(java:jcall "println"
            (java:jfield "java.lang.System" "out")
            "Hello, world!")
(ext:quit)
