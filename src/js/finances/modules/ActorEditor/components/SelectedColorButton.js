import {DOMElement} from "/src/js/finances/modules/ActorEditor/DOMElement.js";

class SelectedColorButton extends DOMElement {
    constructor(selectedColorButton) {
        super(selectedColorButton);
    }

    updateColor(clickedColorButton) {
        if(clickedColorButton.style.backgroundColor === '') this.DOMElement.style.background = '';
        else this.DOMElement.style.background = '#0000';
        this.DOMElement.style.backgroundColor = clickedColorButton.style.backgroundColor;
    }

    resetColor() {
        this.DOMElement.style.background = '';
        this.DOMElement.style.backgroundColor = '';
    }
}

export {SelectedColorButton};