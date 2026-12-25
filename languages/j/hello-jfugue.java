import org.jfugue.player.Player;

public class Hello {
    public static void main(String[] args) {
        // The melody carries the greeting as a lyric event
        new Player().play("C5q '(Hello, world!) E5q G5h");
    }
}
