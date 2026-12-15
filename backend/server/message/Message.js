
export class Message {
    #type;
    #time;
    #username;
    #content;
    #now = new Date();
    constructor(type, content, username = "bomberman") {
        const time = this.#now.toLocaleTimeString("en-GB");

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

    setTime(){
        const time = this.#now.toLocaleTimeString("en-GB");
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
            content: this.#content
        }
        return JSON.stringify(obj);
    }

}