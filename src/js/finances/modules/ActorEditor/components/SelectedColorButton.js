import {DOMElement} from "/src/js/finances/modules/DOMElement.js";

class SelectedColorButton extends DOMElement {
    constructor(selectedColorButton) {
        super(selectedColorButton);
    }

    updateColor(color) {
        if(color === '') this.DOMElement.style.background = '';
        else this.DOMElement.style.background = '#0000';
        this.DOMElement.style.backgroundColor = color;
    }

    resetColor() {
        this.DOMElement.style.background = '';
        this.DOMElement.style.backgroundColor = '';
    }
}

export {SelectedColorButton};