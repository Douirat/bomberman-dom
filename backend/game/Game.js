export class Game {
    #counter;
    #players = new Map();
     constructor(){
        this.#counter = 0; 
     }

    addUser(user){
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