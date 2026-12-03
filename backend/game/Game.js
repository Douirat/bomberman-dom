export class Game {
    #socket;
    #timeOut;
    #battleField;
    #players = new Map();
    #users;
    
    constructor(socket, users) {
        this.#socket = socket;
        this.#timeOut = 0;
        this.#battleField = []
        this.#users = []
        for( let user of users){
            this.#users.push(user)
        }

        this.createBattleField();
        
    }

    setTimer() {
        const timer = setInterval(() => {
            this.#timeOut++;

            console.log(`time to start ${this.#timeOut}`);

            let message = {
                type: "time",
                content: `${this.#timeOut}`
            }

            this.broadcast(message)
            
            if (this.#timeOut === 10) {
                clearInterval(timer);
                console.log("Timer stopped");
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

    addUser(user) {
        const player = {
            username: user.username,
            // better create a class.
        }
    }

    
// create a game broadcaster:
    broadcast(message) {
        for (const user of this.#users.values()) {
            user.ws.send(message);
        }
    }
}