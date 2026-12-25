import Toybox.Application;
import Toybox.System;

class HelloApp extends Application.AppBase {
    function initialize() {
        AppBase.initialize();
        System.println("Hello, world!");
    }
}
