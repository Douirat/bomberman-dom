import { WebSocketServer } from "ws";
import { Game } from "../game/Game.js"
import { Message } from "./message/Message.js";
import { exec } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { lookup } from "node:dns/promises";

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export class Server {

    #wss;
    #chatUsers = new Map();
    #currentGame;
    #games = []

    constructor(port = 8080) {
        this.#wss = new WebSocketServer({ port });
    }

    start() {

        this.#wss.on("connection", (ws) => {

            console.log("Client connected");

            ws.on("message", (message) => {

                const data = JSON.parse(message.toString())

                console.log(`Received message: ${message.toString()}`)

                switch (data.type) {

                    case "subscribe":

                        // extract the user data.
                        let user = { username: data.content, ws: ws };

                        // if the game is already started or no game is initiated  i will instantiate one.
                        if (this.#currentGame == null) {
                            this.#currentGame = new Game(this);
                        }

                        // add the user to the chat lost to ease chat.
                        const isFullOrStarted = this.#currentGame.addPlayer(user)


                        this.#chatUsers.set(ws, user)

                        console.log("--------------------");
                        for (const user of this.#chatUsers.values()) {
                            console.log(">>------->>", user.username);
                        }
                        console.log("--------------------");


                        // if the game is full or the game has already started empty the variable for others to use it.
                        if (isFullOrStarted) { // the game has no 
                            console.log("The game has already started.");
                            const cur = this.#currentGame
                            this.#games.push(cur)
                            this.#currentGame = new Game(this);
                        }

                        // console.log(`User subscribed: ${data.content}`)

                        let message = new Message("subscribed", data.content);

                        console.log(message.toString());


                        ws.send(message.toString());

                        break;

                    case "message":

                        console.log(`chat message was received from ${this.#chatUsers.get(ws).username} and the content is ${data.content}`)
                        let username =  this.#chatUsers.get(ws).username;
                        let chatMessage = new Message("chat", data.content, username)
                        console.log(chatMessage.toString());

                        this.broadcast(chatMessage.toString())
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


    beep() {
        const file = path.join(__dirname, 'test.ogg')
        exec(`pw-play "${file}"`, (err) => {
            if (err) console.log('sound error:', err.message)
        })
    }

}