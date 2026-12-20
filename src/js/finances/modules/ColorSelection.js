import {ActorsManagement} from "/src/js/finances/modules/ActorsManagement.js";

class ColorSelection {
    OnSelectedColorButton(selectedColorButton, palette, actions_block) {
        if(this.style.backgroundColor === '') ColorSelection.enableBackground(selectedColorButton);
        else ColorSelection.disableBackground(selectedColorButton);
        ColorSelection.updateSelectedColor(selectedColorButton, this.style.backgroundColor);
        ColorSelection.disablePalette(palette);
        ActorsManagement.showActions(actions_block);
    }

    SwitchPaletteDisplaying(palette, actions_block) {
        if(palette.style.display === '') {
            ColorSelection.disablePalette(palette);
            ActorsManagement.showActions(actions_block);
        }
        else {
            ColorSelection.enablePalette(palette);
            ActorsManagement.hideActions(actions_block);
        }
    }

    static enableBackground(button) {
        button.style.background = '';
    }

    static disableBackground(button) {
        button.style.background = '#0000';
    }

    static updateSelectedColor(selectedColorButton, targetColor) {
        selectedColorButton.style.backgroundColor = targetColor;
    }

    static enablePalette(palette) {
        palette.style.display = '';
    }

    static disablePalette(palette) {
        palette.style.display = 'none';
    }
}

export {ColorSelection};