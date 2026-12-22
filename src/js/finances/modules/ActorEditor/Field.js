import {Interactable} from "/src/js/finances/modules/ActorEditor/Interactable.js";

class Field extends Interactable {
    constructor(element) {
        super(element);
    }

    clear() {
        this.element.value = '';
    }

    getValue() {
        return this.element.value;
    }
}

export {Field};