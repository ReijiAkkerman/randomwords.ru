import {ActorsManagement} from "/src/js/finances/modules/ActorsManagement.js";

class ColorSelection {
    // view
    static onColorButton(selectedColorButton, palette, actions_block) {
        if(this.style.backgroundColor === '') selectedColorButton.style.background = '';
        else selectedColorButton.style.background = '#0000';
        ColorSelection.#updateSelectedColor(selectedColorButton, this.style.backgroundColor);
        ColorSelection.switchPaletteDisplaying(palette, actions_block);
    }

    static #updateSelectedColor(selectedColorButton, targetColor) {
        selectedColorButton.style.backgroundColor = targetColor;
    }

    static switchPaletteDisplaying(palette, actions_block) {
        if(palette.style.display === 'none') {
            ActorsManagement.hideActions(actions_block);
            palette.style.display = '';
        }
        else {
            palette.style.display = 'none';
            ActorsManagement.showActions(actions_block);
        }
    }
}

export {ColorSelection};