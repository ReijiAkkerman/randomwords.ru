import {DOMElement} from "/src/js/finances/modules/DOMElement.js";

class Field extends DOMElement {
    constructor(field) {
        super(field);
    }

    clear() {
        this.DOMElement.value = '';
    }
}

export {Field};