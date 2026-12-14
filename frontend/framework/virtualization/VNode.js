import { Framework } from "../Framework.js";

export class VNode {
    static #nextKey = 1;



    #isParent;
    #key;
    #tag;
    #properties;
    #events;
    #children;
    #text;


    constructor(
        tag,
        isParent = false,
        properties = {},
        events = {},
        children = [],
        text = ""
    ) {
        this.#key = `node-${VNode.#nextKey++}`;
        this.#tag = tag;
        this.#isParent = isParent;
        this.#properties = properties;
        this.#events = events;
        this.#children = children;
        this.#text = text;
    }

    // Getters
    get key() {
        return this.#key;
    }

    get tag() {
        return this.#tag;
    }

    get isParent() {
        return this.#isParent;
    }

    get properties() {
        return this.#properties;
    }

    get events() {
        return this.#events;
    }

    get children() {
        return this.#children;
    }

    get text() {
        return this.#text;
    }

    getChildByAttribute(attr, value) {
        for (const child of this.#children) {
            console.log(child);
            
            if (child.properties[attr] === value) {
                return child;
            }
        }
        return null;
    }




    // Setters
    set key(key) {
        this.#key = key;
    }

    set tag(tag) {
        this.#tag = tag
    }

    set isParent(value) {
        this.#isParent = value;
    }

    set children(childs){
        this.#children = childs;
    }

    addProperty(key, value) {
        this.#properties[key] = value;
    }

    addEvent(event, handler) {
        this.#events[event] = handler;
    }

    appendChild(child) {
        this.#children.push(child)
    }

    removeChild(child) {
        const index = this.#children.indexOf(child);

        if (index !== -1) {
            this.#children.splice(index, 1);
        }
    }
    set text(text) {
        this.#text = text;
    }

    /*
    <<The rendering system is the core engine of every frontend
    framework it's what turns your data components into real
    visible, HTML on the screen. >>
--> What is the rendering system?
    <1> Converts the virtual {tag, attrs, children} UI description into actual DOM nodes.
    <2> updates the DOM when data changes or state changes.
    <3> Does it so efficiently {only changes what's necessary}.

    ==> Rendering is about creating the UI from data:
        let user = {"div", {class:"user"}, [{"h1", {class:"name"}, ["name"]}, {"h1", {class:"age"}, ["34"]}]}
        ==> you want to display:
        <div class="user">
            <h1>name</h1>
            <p>Age: 34</p>
        </div>

    ==> In vanilla js the developer will have to do all the DOM work himself:
        let el = document.createElement("div");
        But, framework's rendering system automates that for you,
        render(virtualDOMObject, parent)
*/
    toHTMLElement() {
        if (this.#tag == null && this.#text.length > 0) {
            return this.#text;
        }
        let element = document.createElement(this.#tag);
        element.dataset.vNodeKey = this.#key;

        Framework.HTMLToVNodes.set(element, this);
        Framework.VNodeToHTML.set(this, element);
        // console.log("VNode key:", this.#key);
        // console.log("DOM key:", element.dataset.vNodeKey);
        // console.log("HTML:", element.outerHTML);

        // Properties:
        for (const [name, value] of Object.entries(this.#properties)) {
            element.setAttribute(name, value);
        }

        // Events
        for (const [event, handler] of Object.entries(this.#events)) {
            element.addEventListener(event, handler);
        }

        // Text
        if (this.#text) {
            element.textContent = this.#text;
        }

        // Children
        for (const child of this.#children) {
            element.appendChild(child.toHTMLElement());
        }

        return element;
    }
    /*
    * This mirrors the idea behind frameworks like React or Vue: separating the “description”
    * of the UI from the actual DOM, allowing us to reason about UI in pure JavaScript objects
    * rather than manipulating the DOM directly.
    */

    /**
     * create a new VNode that is a copy of the current one, including its tag, properties, events, children, and text.
     */
    clone(parent = false) {
        const cloned = new VNode(
            this.#tag,
            parent,
            { ...this.#properties },
            { ...this.#events },
            [],
            this.#text
        );

        for (const child of this.#children) {
            const clonedChild = child.clone(cloned);
            cloned.appendChild(clonedChild);
        }

        return cloned;
    }
}