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

                        const user = {
                            username: data.content,
                            ws
                        };

                        if (!this.#currentGame) {
                            this.#currentGame = new Game(this);
                        }

                        this.#currentGame.addPlayer(user);


                        this.#chatUsers.set(ws, user);

                        if (this.#currentGame.isFull) {

                            const completedLobby = this.#currentGame;

                            this.#games.push(completedLobby);

                            this.#currentGame = null;
                        }

                        ws.send(new Message("subscribed", data.content).toString());

                        break;


                    case "message":

                        console.log(`chat message was received from ${this.#chatUsers.get(ws).username} and the content is ${data.content}`)
                        let username = this.#chatUsers.get(ws).username;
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