class RadioItem {
    item;
    input;
    color;

    constructor(item, input) {
        this.item = item;
        this.input = input;
        this.color = item.dataset.color_when_active;
    }

    paintItem() {
        this.paintBorder(this.item);
        this.paintBackground(this.item);
    }

    resetPreviousItemColors(item) {
        this.resetBorder(item);
        this.resetBackground(item);
    }

    clickInput() {
        this.input.click();
    }

    paintBorder(item) {
        item.style.borderColor = this.color;
    }

    resetBorder(item) {
        item.style.borderColor = '';
    }

    paintBackground(item) {
        item.style.background = `linear-gradient(90deg, #0000, #0000, ${this.color}0a)`;
    }

    resetBackground(item) {
        item.style.background = '';
    }
}

export {RadioItem};