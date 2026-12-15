import { Framework } from "../framework/Framework.js"

export class Connector {
    #path;
    #socket;
    #framework;

    constructor(framework, path) {
        this.#framework = framework
        this.#path = path
    }

    connect() {

        this.#socket = new WebSocket(this.#path)
        this.#socket.onopen = () => {
            this.#framework.navigate("/")
        }

        this.#socket.onmessage = (e) => {
            const data = JSON.parse(e.data)
            // console.log("----->> ", data);

            switch (data.type) {
                case "subscribed":
                    // console.log("Subscribed as", data)
                    this.#framework.navigate("/chat")
                    break;
                case "chat":

                    /**
                    * data will arrive as such:
                    * return JSON.stringify({
                    * type: this.#type,
                    * time: this.#time,
                    * username: this.#username,
                    * content: this.content
                    * })
                     */
                    console.log("--->Received chat message at: ", data)

                    const parent = this.#framework.CurrentVNode.children.find(child => child.tag === "div" && child.properties.id === "chat-messages");

                    // console.log("Parent node: -----> ", parent);

                    const message = Framework.virtualize("div", false, { "class": "message" }, {}, [
                        Framework.virtualize("strong", false, {}, {}, [], `${data.time}: `),
                        Framework.virtualize("span", false, {}, {}, [], `${data.username}: `),
                        Framework.virtualize("span", false, {}, {}, [], data.content)
                    ])

                    this.#framework.bridge("append_child", parent, { child: message });
                    break
                case "time":

                    // console.log("time to start: --->", data.content);

                    let par = this.#framework.CurrentVNode;
                    let child = par.children.find(child => child.tag == "div" && child.properties.id == "timer");
                    let newChild = Framework.virtualize("div", false, { "id": "timer" }, {}, [], data.content);

                    this.#framework.bridge("replace_child", par, { child: child, newChild: newChild })

                    if (data.content == 10) {
                        child = par.children.find(child => child.tag == "div" && child.properties.id == "timer");
                        this.#framework.bridge("remove_child", par, { child: child, newChild: {} })
                    }
                    break;
                case "start":

                    this.#framework.navigate('/game');

                case "game":

                    const gameParentNode = this.#framework.CurrentVNode;
                    let game = data;
                    // loop throght the filed and create.
                    let field = data.game.field;
                    console.log("[][]][][][]");
                    
                    for (let i = 0; i < field.length; i++) {
                        for (let j = 0; j < field.length; j++) {
                            console.log(field[i][j]);
                        }
                    }

                    console.log("[][]][][][]");

                    console.log("game data: ", game);

                default:
                    console.log("socket'smessage not recognized.");

            }
        }

        this.#socket.onerror = (e) => {
            console.error(`WebSocket error: ${e.message}`)
        }

        this.#socket.onclose = (e) => {
            console.log(`WebSocket closed: ${e.code} - ${e.reason}`)
        }
    }

    sendMessage(message) {
        if (this.#socket && this.#socket.readyState === WebSocket.OPEN) {
            this.#socket.send(JSON.stringify({ type: message.type, content: message.content }))
        } else {
            console.error("WebSocket is not open. Unable to send message.")
        }
    }

    subscribe(username) {
        const message = {
            type: "subscribe",
            content: username
        }
        this.sendMessage(message)
    }
}



