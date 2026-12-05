export class player {
    #name;
    #socket;
    #position;
    #lifes;



    /**
     * @param {the player's name} name
     * @param {the base 0 index position modolus 4 to map the position of the user within the battle field} position
     * @param {number} [lifes=3]  
    */
    constructor(name, socket, position, lifes = 3) {
        this.#name = name;
        this.socket = socket;
        this.position = position;
        this.#lifes = lifes;
    }

    // getters

    get name(){
        return this.#name
    }

    get socket(){
        return this.#socket;
    }

    get lifes(){
        return this.#lifes
    }

    get position(){
        return this.#position
    }

    moveRight(){
        this.#position[1]++
    }

    moveLeft(){
        this.#position[1]--
    }

    moveUp() {
        this.#position[0]--
    }

    moveDown(){
        this.position[0]++
    }

    getHurt(){
        this.#lifes--
    }
}