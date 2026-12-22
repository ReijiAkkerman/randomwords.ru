class Interactable {
    element;

    constructor(element) {
        this.element = element;
    }

    enable() {
        this.element.style.display = '';
    }

    disable() {
        this.element.style.display = 'none';
    }

    switch() {
        this.element.style.display = (this.element.style.display === '') ? 'none' : '';
    }
}

export {Interactable};