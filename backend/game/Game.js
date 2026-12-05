import {Player} from "./player/Player.js"

export class Game {
    #socket;
    #timeOut;
    #battleField;
    #players = new Map();
    #size;
    #started;
    #server;
    #marker = 0;


    // the initial position for players.
    #positions =
        {
            0: [0, 0],
            1: [12, 12],
            2: [12, 0],
            3: [12, 12]
        }

    constructor(socket, server) {
        this.#socket = socket;
        this.#timeOut = 0;
        this.#battleField = []
        this.#size = 0;
        this.#started = false;
        this.#server = server;
    }


    startGame(){
        console.log("game has already started");

        let message = {
            type: "chat",
            content: "game has already started"
        }

        this.broadcast(message)

        
        this.#socket.onmessage("message", (data)=>{
            switch(data.type){
                // handle game actions here.
            }
        })
    }

    
    // Set a timer to start a game.
    startTimer() {
        const timer = setInterval(() => {
         

            console.log(`time to start ${this.#timeOut++}`);

            let message = {
                type: "time",
                content: `${this.#timeOut}`
            }

            this.broadcast(message)

            if (this.#timeOut === 10) {
                clearInterval(timer);
                console.log("Timer stopped time to start the game.");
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
        console.log(this.#battleField);
    }

    addPlayer(user) {
        
        
        console.log("called >>88+++>> ", this.#size);
        
        let player = new Player(user.username, user.ws, this.#positions[this.#marker++ % 4]);
        
        player.toString()
        this.#players.set(player.name , player);
        this.#size++;

        if(this.#size >= 2) {
            this.startTimer()
        }

        return this.#size < 4 && !this.#started;
    }


    // create a game broadcaster:
    broadcast(message) {
        for (const player of this.#players.values()) {
            console.log(message);
            console.log(player.name);
            player.broadcast(message)
        }
    }
}