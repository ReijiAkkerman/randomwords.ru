class ColorSelection {
    // view
    static onColorButton(selectedColorButton, palette) {
        if(this.style.backgroundColor === '') selectedColorButton.style.background = '';
        else selectedColorButton.style.background = '#0000';
        ColorSelection.#updateSelectedColor(selectedColorButton, this.style.backgroundColor);
        ColorSelection.switchPaletteDisplaying(palette);
    }

    static #updateSelectedColor(selectedColorButton, targetColor) {
        selectedColorButton.style.backgroundColor = targetColor;
    }

    static switchPaletteDisplaying(palette) {
        if(palette.style.display === 'none') palette.style.display = '';
        else palette.style.display = 'none';
    }
}

export {ColorSelection};