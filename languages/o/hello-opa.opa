Server.start(
    Server.http,
    { title: "Greeting", page: function() { <>Hello, world!</> } }
);
