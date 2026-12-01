export class player{
    #name;
    #position;
    #lifes;

    constructor(name,position, lifes=3){
        this.#name = name;
        this.position = position;
        this.#lifes = lifes;
    }

}