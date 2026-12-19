export class Player {
    #name;
    #socket;
    #position;
    #lifes;



    /**
     * @param {the player's name} name
     * @param {the base 0 index position modolus 4 to map the position of the user within the battle field} position
     * @param {number} [lifes=3]  
    */
    constructor(name, socket, position = {}, lifes = 3) {
        this.#name = name;
        this.#socket = socket;
        this.#position = position;
        this.#lifes = lifes;
    }

    // getters

    get name(){
        return this.#name;
    }

    get socket(){
        return this.#socket;
    }

    get lifes(){
        return this.#lifes;
    }

    get position(){
        return this.#position;
    }

    moveRight(){
        this.#position[1]++;
    }

    moveLeft(){
        this.#position[1]--;
    }

    moveUp() {
        this.#position[0]--;
    }

    moveDown(){
        this.position[0]++;
    }

    getHurt(){
        this.#lifes--;
    }

    toString(){
        let str = `the player is: ${this.#name}, his position vertically is [${this.#position.x}] and horizontally is [${this.#position.y} and lifes --> {${this.#lifes}`
        console.log(str);
    }

    broadcast(message){
        this.socket.send(message.toString());
    }

    objectify(){
    let player = {
            name: this.#name,
            position: this.#position,
            lifes: this.#lifes
        }
        return player
    }
}