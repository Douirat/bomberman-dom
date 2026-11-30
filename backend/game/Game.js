export class Game {
    #counter;

    setTimer() {


        const timer = setInterval(() => {
            this.#counter++;

            console.log(`Execution ${counter}`);

            if (this.#counter === 5) {
                clearInterval(timer);
                console.log("Timer stopped");
            }

        }, 1000);
    }
}