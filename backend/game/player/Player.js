export class player {
    #name;
    #position;
    #lifes;

    #positions =
        {
            0: [0, 0],
            1: [12, 12],
            2: [12, 0],
            3: [12, 12]
        }

    /**
     * @param {the player's name} name
     * @param {the base 0 index position modolus 4 to map the position of the user within the battle field} position
     * @param {number} [lifes=3]  
    */
    constructor(name, position, lifes = 3) {
        this.#name = name;
        this.position = this.#positions[position % 4];
        this.#lifes = lifes;
    }

    // getters

    get name(){
        return this.#name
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