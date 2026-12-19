import { Game } from "../../game/Game.js";

export class GameObserver {

    #games;

    constructor() {
        this.#games = new Map();
        console.log("observer hehhhhhho!");

    }

    subscribe(game) {

        console.log("SUBSCRIBE CALLED:", game.id);

        if (game instanceof Game) {
            this.#games.set(game.id, game);
            console.log("GAME REGISTERED:", game.id);
        }
    }

    notify(id, metadata) {


        if (!this.#games.has(id)) {
            console.log("GAME NOT FOUND");
            return;
        }

        const game = this.#games.get(id);

        console.log(game.toString());


        const player = game.getPlayer(metadata.ws);

        if (!player) {
            console.log("PLAYER NOT FOUND");
            return;
        }

        console.log("PLAYER FOUND:", player.name);
        switch (metadata.type) {

            case "move-up":

                console.log(`${player.name}" --> wants to move up"`);

                game.

                break;
            case "move-down":
                console.log(`${player.name}" --> wants to move down"`);

                break;
            case "move-left":
                console.log(`${player.name}" --> wants to move left"`);

                break;
            case "move-right":
                console.log(`${player.name}" --> wants to move right"`);
                break;
            case "drop-bomb":
                console.log(`${player.name}" --> wants to drop a bomb in his postion"`);

                break;
            default:
                console.log("unknown message type!")
        }

    }

}

