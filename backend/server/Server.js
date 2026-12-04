import { WebSocketServer } from "ws";

export class Server {

    #wss;
    #chatUsers = new Map();
    #currentGame;

    constructor(port = 8080) {
        this.#wss = new WebSocketServer({ port });
    }

    start() {

        this.#wss.on("connection", (ws) => {

            console.log("Client connected");

            ws.on("message", (message) => {
            
                const data = JSON.parse(message.toString())

                console.log(`Received message: ${message.toString()}`)

                switch (data.type){

                    case "subscribe":

                    const game = new Game();

                    let user =  { username: data.content, ws: ws }
                        
                        this.#chatUsers.set(ws, user)
                       
                        console.log(`User subscribed: ${data.content}`)
                        ws.send(JSON.stringify({ type: "subscribed", content: data.content }))
                        break;

                    case "message":

                        console.log(`chat message was received from ${this.#chatUsers.get(ws).user} and the content is ${data.content}`)
                        this.broadcast(JSON.stringify({ type: "chat", user: this.#chatUsers.get(ws).user, content: data.content }))
                        break;

                    default:
                        console.log("Unknown message type")
                }
            });

            ws.on("close", () => {
                console.log("Client disconnected");
                this.#chatUsers.delete(ws);
            });

        });

        console.log("WebSocket server running on port " + this.#wss.options.port);
    }

    startGame() {
    
    }

    broadcast(message) {
        for (const user of this.#chatUsers.values()) {
            user.ws.send(message);
        }
    }
}