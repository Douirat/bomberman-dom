import { randomUUID } from 'node:crypto';
import { Player } from "./player/Player.js"
import { Message } from "../server/message/Message.js";

export class Game {
    #id;
    #server;
    #timeOut;
    #battleField;
    #players = new Map();
    #size;
    #isFull;
    #marker = 0;



    // the initial position for players.
    #positions =
        {
            0: { x: 0, y: 0 },
            1: { x: 0, y: 12 },
            2: { x: 12, y: 0 },
            3: { x: 12, y: 12 }
        }

    #characters = ["a", "b", "c", "d"]
    
    constructor(server) {
        this.#id = randomUUID();
        this.#server = server;
        this.#timeOut = 0;
        this.#size = 0;
        this.#battleField = []
        this.#isFull = false;
    }


    startGame() {
        // console.log("game has already started");
        // let message = new Message("chat", "Game has already started", "system")
        // this.broadcast(message);


        let game = this.objectify();

        let message = new Message("game", game, "system");

        this.broadcast(message);

        this.#server.beep();

    }


    // Set a timer to start a game.
    startTimer() {
        const timer = setInterval(() => {

            this.#timeOut++;

            let message = new Message("time", this.#timeOut.toString(), "system")

            this.broadcast(message)

            if (this.#timeOut === 10) {
                clearInterval(timer);
                this.#timeOut = 0;
                this.#isFull = true;
                message.type = "start";
                message.setTime();
                message.content = "load the game component.";
                this.broadcast(message);
                this.startGame()
            }

        }, 1000);

    }

    createBattleField() {
        for (let i = 0; i < 13; i++) {
            this.#battleField[i] = []
            for (let j = 0; j < 13; j++) {

                let r = Math.floor(Math.random() * 3)

                switch (true) {
                    case (i == 0 && j == 0 || i == 0 && j == 1 || i == 1 && j == 0):
                        this.#battleField[i][j] = 0
                        break
                    case (i == 0 && j == 11 || i == 0 && j == 12 || i == 1 && j == 12):
                        this.#battleField[i][j] = 0
                        break;
                    case (i == 11 && j == 0 || i == 12 && j == 0 || i == 12 && j == 1):
                        this.#battleField[i][j] = 0
                        break
                    case (i == 11 && j == 12 || i == 12 && j == 11 || i == 12 && j == 12):
                        this.#battleField[i][j] = 0
                        break;
                    default:
                        this.#battleField[i][j] = r
                }
            }
        }
    }

    addPlayer(user) {


        let player = new Player(
            user.username,
            user.ws,
            this.#positions[this.#marker++ % 4],
            this.#characters[this.#marker++ % 4]
        );

        player.toString()



        this.#players.set(player.socket, player);
        this.#size++;
        console.log('the size of the game is: ', this.#size);


        if (this.#size == 2) {
            this.startTimer();
        }

        if (this.#players.size == 4) {
            this.#isFull = true;
        }
    }


    // create a game broadcaster:
    broadcast(message) {
        for (const player of this.#players.values()) {
            player.broadcast(message)
        }
    }

    // getters
    get isFull() {
        return this.#isFull;
    }

    get id() {
        return this.#id;
    }

    getPlayer(ws) {
        return this.#players.get(ws);
    }

    moveLeft(ws) {
        console.log("called >++++++>>>");

        let player = this.getPlayer(ws);
        let position = player.position
        console.log(`${player.name} is at --->`, position);
        
        if (position.y > 0  ) {
            player.moveLeft();
            console.log(`${player.name} --> moved left to position (${position.x}, ${position.y})`);
            let obj = this.objectify()
            let message = new Message("move", obj, "system")
            this.broadcast(message.toString());
        }
    }

    moveRight(ws) {

    }

    moveUp(ws) {

    }

    moveDown(ws) {

    }

    dropBomb(ws) {

    }


    // game objectifier:
    objectify() {
        let participants = [];
        for (let participant of this.#players.values()) {
            participants.push(participant.objectify())
        }

        this.createBattleField();


        let obj = {
            players: participants,
            field: this.#battleField,
        }
        return obj;
    }

    // display the game with all the players' names and their positions on the battlefield.
    toString() {
        let str = `Game ID: ${this.#id}\n`;
        str += `Players:\n`;
        for (let player of this.#players.values()) {
            str += `- ${player.name} at position (${player.position.x}, ${player.position.y})\n`;
        }
        str += `Battlefield:\n`;
        for (let i = 0; i < this.#battleField.length; i++) {
            str += this.#battleField[i].join(' ') + '\n';
        }
        return str;
    }
}