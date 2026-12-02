export class Game {
    #counter;
    #battleField;
    #position = 0;
    #players = new Map();
    
    constructor() {
        this.#counter = 0;
        this.#battleField = []
        this.createBattleField;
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


    setTimer() {
        const timer = setInterval(() => {
            this.#counter++;

            console.log(`time to start ${counter}`);

            if (this.#counter === 10) {
                clearInterval(timer);
                console.log("Timer stopped");
            }

        }, 1000);
    }
}