export class Game {
    #socket;
    #timeOut;
    #battleField;
    #players = new Map();
    #users;
    #size;
    #started;


    // the initial position for players.
    #positions =
        {
            0: [0, 0],
            1: [12, 12],
            2: [12, 0],
            3: [12, 12]
        }

    constructor(socket) {
        this.#socket = socket;
        this.#timeOut = 0;
        this.#battleField = []
        this.#users = []
        this.#size = 0;
        this.#started = false;
        // this.createBattleField();
    }


    startGame(){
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
        
        this.#users.push(user);
        this.#size++;

        console.log("called >>88+++>> ", this.#size);
        

        if(this.#size >= 2) {
            this.startTimer()
        }
        return this.#size < 4 && !this.#started;
    }


    // create a game broadcaster:
    broadcast(message) {
        for (const user of this.#users) {
            console.log(message);
            console.log(user.username);
            user.ws.send(JSON.stringify(message));
        }
    }
}