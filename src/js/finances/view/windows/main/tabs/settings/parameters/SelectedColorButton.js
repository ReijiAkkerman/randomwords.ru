class SelectedColorButton {
    static setColor(selectedColorButton) {
        if(this.style.backgroundColor === '') selectedColorButton.style.background = '';
        else selectedColorButton.style.background = '#0000';
        selectedColorButton.style.backgroundColor = this.style.backgroundColor;
    }
}

export {SelectedColorButton};