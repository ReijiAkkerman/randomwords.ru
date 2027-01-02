import {DOMElement} from "/src/js/finances/modules/DOMElement.js";

class Item extends DOMElement {
    label;
    input;

    constructor(item) {
        super(item);
        this.label = item.querySelector('label');
        this.input = item.querySelector('input');
    }

    switch(currentlySelectedItem) {
        currentlySelectedItem.unhighlight();
        this.highlight();
        currentlySelectedItem.update(this.DOMElement);
    }

    highlight(currentlySelectedItem) {
        this.DOMElement.style.borderColor = this.DOMElement.dataset.color_when_active;
        this.DOMElement.style.background = '#0000';
        this.DOMElement.style.backgroundColor = this.DOMElement.dataset.color_when_active + '1';
        this.label.style.color = this.DOMElement.dataset.color_when_active;
        this.input.style.accentColor = this.DOMElement.dataset.color_when_active;
        this.input.checked = true;
        this.DOMElement.dataset.selected = 'true';
    }

    unhighlight() {
        this.DOMElement.style.borderColor = '';
        this.DOMElement.style.background = '';
        this.DOMElement.style.backgroundColor = '';
        this.label.style.color = '';
        this.input.style.accentColor = this.DOMElement.dataset.color_when_active;
        this.input.checked = false;
        this.DOMElement.dataset.selected = 'false';
    }

    update(DOMElement) {
        this.DOMElement = DOMElement;
        this.label = DOMElement.querySelector('label');
        this.input = DOMElement.querySelector('input');
    }

    assignColor(color) {
        this.DOMElement.dataset.color_when_active = color;
    }
}

export {Item};