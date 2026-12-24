class Greeting {
    public static void main(String[] args) {
    }
}

aspect Hello {
    before(): execution(* Greeting.main(..)) {
        System.out.println("Hello, world!");
    }
}
