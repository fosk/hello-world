grammar Hello;

hello : EOF { System.out.println("Hello, world!"); } ;

ANY : . ;
