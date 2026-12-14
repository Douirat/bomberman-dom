
export class Message {
    #type;
    #time;
    #username;
    #content;

    constructor(type, content, username = "bomberman") {
        const now = new Date();
        const time = now.toLocaleTimeString("en-GB");

        this.#type = type;
        this.#time = time;
        this.#username = username;
        this.#content = content;
    }

    // getters:

    get type() {
        return this.#type;
    }

    get time() {
        return this.#time;
    }

    get username() {
        return this.#username;
    }

    get content() {
        return this.#content;
    }

    // setters
    set type(type){
        this.#type = type;
    }

    set time(time){
        this.#time = time;
    }

    set username(username){
        this.#username = this.#username;
    }

    set content(content){
        this.#content = content;
    }

    toString() {
       let obj = {
            type: this.#type,
            time: this.#time,
            username: this.#username,
            content: this.content
        }

        JSON.stringify(obj)
        console.log("stringified message %s\n", JSON.stringify(obj));
        return obj;
    }

}