import {Interactable} from "/src/js/finances/modules/ActorEditor/Interactable.js";

class SelectedColorButton extends Interactable {
    constructor(element) {
        super(element);
    }

    setColor(color) {
        this.style.background = '#0000';
        this.style.backgroundColor = color;
    }

    resetColor() {
        this.style.backgroundColor = '';
        this.style.background = ''
    }
}

export {SelectedColorButton};