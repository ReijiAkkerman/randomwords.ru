class Item extends DOMElement {
    label;

    constructor(item) {
        super(item);
        this.label = item.querySelector('label');
    }

    highlightSelf() {
        this.DOMElement.style.background = '#0000';
        this.DOMElement.style.backgroundColor = this.DOMElement.dataset.color_when_active + '1';
        this.DOMElement.style.borderColor = this.DOMElement.dataset.color_when_active;
        this.label.style.color = this.DOMElement.dataset.color_when_active;
    }

    unhighlightSelf() {

    }
}