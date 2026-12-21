import { Framework } from "../framework/Framework.js"

export class Connector {
    #path;
    #socket;
    #framework;
    // players will have visual representation from a to c;
    #characters = new Map(
        [
            [0, "a"],
            [1, "b"],
            [2, 'c'],
            [3, "d"]
        ]
    );

    constructor(framework, path) {
        this.#framework = framework
        this.#path = path
    }

    connect() {

        this.#socket = new WebSocket(this.#path)
        this.#socket.onopen = () => {
            this.#framework.navigate("/")
        }

        let field = null;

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
                    // console.log("--->Received chat message at: ", data)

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
                    break;

                case "game":

                    // loop throght the filed and create.
                    field = this.updateField(data.content);
                    this.populate(field);
                    break
                case "move":

                    // loop throght the filed and create.
                    // console.log("  data movement ^-^ !!!", data);


                    field = this.updateField(data.content)


                    // console.log("the field after putting the the change to it");
                    let str = ""
                    for (let i = 0; i < field.length; i++) {
                        for (let j = 0; j < field.length; j++) {
                            if (j == 0) {
                                str += "["
                            }
                            str += field[i][j];
                            if (j == 12) {
                                str += "]\n"
                            }
                        }
                    }
                    console.log(str);

                    this.applyChange(field)




                    break;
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

    GameEventHandler() {
        document.addEventListener("keydown", (event) => {
            switch (event.key) {
                case "ArrowUp":
                    console.log("Move up");
                    this.sendMessage({ type: "move-up", content: "" });
                    break;

                case "ArrowDown":
                    console.log("Move down");
                    this.sendMessage({ type: "move-down", content: "" });
                    break;

                case "ArrowLeft":
                    console.log("Move left");
                    this.sendMessage({ type: "move-left", content: "" });
                    break;

                case "ArrowRight":
                    console.log("Move right");
                    this.sendMessage({ type: "move-right", content: "" });
                    break;

                case " ":
                    console.log("Place bomb");
                    this.sendMessage({ type: "drop-bomb", content: "" });
                    break;
            }
        });
    }

    updateField(content) {
        let field = content.field;
        let players = content.players;

        // loop throght the filed and create players.

        for (let i = 0; i < players.length; i++) {
            // console.log(`payer ${i}`, players[i]);
            let position = players[i].position;
            // console.log("position --> ", position);
            field[position.x][position.y] = this.#characters.get(i)
        }
        return field;
    }

    // populate the game for the start:
    populate(field) {
        let current = this.#framework.CurrentVNode;
        const battlefield = Framework.virtualize("div", false, { "id": "battlefied" }, []);

        for (let i = 0; i < field.length; i++) {
            for (let j = 0; j < field.length; j++) {

                let cross = field[i][j]

                switch (cross) {
                    case 0:
                        battlefield.appendChild(Framework.virtualize("div", false, { "class": "path", "id": `${i}-${j}` }, {}, [], cross.toString()));
                        break;
                    case 1:
                        battlefield.appendChild(Framework.virtualize("div", false, { "class": "fragile", "id": `${i}-${j}` }, {}, [], cross.toString()));

                        break;
                    case 2:
                        battlefield.appendChild(Framework.virtualize("div", false, { "class": "solid", "id": `${i}-${j}` }, {}, [], cross.toString()));
                        break;
                    default:
                        battlefield.appendChild(Framework.virtualize("div", false, { "class": "player", "id": `${i}-${j}` }, {}, [], cross.toString()));
                }
            }
        }

        this.#framework.bridge("append_child", current, { child: battlefield });
        this.GameEventHandler();
    }

    // apply the change the game goes through,
    applyChange(field) {
        let current = this.#framework.CurrentVNode;
        console.log("The field: ", field)
        console.log("The current vnode: ", current)
        let parent = current.children[0];
        console.log("the parent to pass to the be bridged: ", parent);

        let children = parent.children;
        console.log("the children that will have to suffer the change", children)
        let index = 0;

        console.log(
            "the field is compatible to the vnode",
            field[0][0]
        );


        for (let i = 0; i < field.length; i++) {
            for (let j = 0; j < field.length; j++) {

                let cross = field[i][j]

                let child = children.find(child => child.properties.id == `${i}-${j}`)
                console.log("the child --->", child);
                console.log(`the cross is ${cross} and the i-j is ${i}-${j}`);
                


                // switch (cross) {
                //     case 0:
                //         if (child.properties.class != "path") {
                //             console.log("the class ->>> ", child);
                            
                //             this.#framework.bridge("update_property", parent, { child: child, newProperty: "path" })
                //         }
                //         break;
                //     case 1:
                //         if (child.properties.class != "fragile") {
                //             console.log("fragile", child);
                //         }

                //         break;
                //     case 2:
                //         if (child.properties.class != "solid") {
                //             console.log("solid", child);
                //         }
                //         break;

                //     default:
                //         if (child.properties.class != "player") {
                //             console.log("player", child);
                //         }
                //         if (child.text != cross.toString()) {
                //             console.log("the result is ", "false");

                //         } else {
                //             console.log("the result is ", "true");
                //         }

                // }

                index++;

            }
        }


    }
}