import {DOMElement} from "/src/js/finances/modules/ActorEditor/DOMElement.js";

class Interactable extends DOMElement {
    constructor(DOMElement) {
        super(DOMElement);
    }

    enable() {
        this.DOMElement.style.display = '';
    }

    disable() {
        this.DOMElement.style.display = 'none';
    }

    switch() {
        this.DOMElement.style.display = (this.DOMElement.style.display === '') ? 'none' : '';
    }
}

export {Interactable};