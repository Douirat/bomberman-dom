export class Player {
    #name;
    #socket;
    #position;
    #character;
    #lifes;



    /**
     * @param {the player's name} name
     * @param {the base 0 index position modolus 4 to map the position of the user within the battle field} position
     * @param {number} [lifes=3]  
    */
    constructor(name, socket, position = {}, character, lifes = 3) {
        this.#name = name;
        this.#socket = socket;
        this.#position = position;
        this.#character = character;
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

    get character(){
        return this.#character;
    }

    moveRight(){
        this.#position.y++;
    }

    moveLeft(){
        this.#position.y--;
    }

    moveUp() {
        this.#position.x--;
    }

    moveDown(){
        this.#position.x++;
    }

    getHurt(){
        this.#lifes--;
    }

    toString(){
        let str = `the player is: ${this.#name}, represented by the character '${this.#character}', his position vertically is [${this.#position.x}] and horizontally is [${this.#position.y}] and lifes --> {${this.#lifes}}`
        console.log(str);
    }

    broadcast(message){
        this.socket.send(message.toString());
    }

    objectify(){
    let player = {
            name: this.#name,
            position: this.#position,
            character: this.#character,
            lifes: this.#lifes
        }
        return player
    }
}