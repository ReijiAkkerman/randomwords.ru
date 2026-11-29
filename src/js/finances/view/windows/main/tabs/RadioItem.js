class RadioItem {
    item;
    input;
    label;
    color;

    constructor(item, input, label) {
        this.item = item;
        this.input = input;
        this.label = label;
        this.color = item.dataset.color_when_active;
    }

    paintItem() {
        this.paintBorder(this.item);
        this.paintBackground(this.item);
        this.paintInput(this.input);
        this.paintLabel(this.label);
    }

    resetPreviousItemColors(item, input, label) {
        this.resetBorder(item);
        this.resetBackground(item);
        this.resetInput(input);
        this.resetLabel(label);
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
        item.style.background = 'none';
        item.style.backgroundColor = this.color + 1;
    }

    resetBackground(item) {
        item.style.background = '';
        item.style.backgroundColor = '';
    }

    paintInput(input) {
        input.style.accentColor = this.color;
    }

    resetInput(input) {
        input.style.accentColor = '';
    }

    paintLabel(label) {
        label.style.color = this.color;
    }

    resetLabel(label) {
        label.style.color = '';
    }
}

export {RadioItem};