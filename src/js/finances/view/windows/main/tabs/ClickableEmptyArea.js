class ClickableEmptyArea {
    static clickInput(event) {
        let input = this.querySelector('input');
        input.click();
    }

    static disableDoubleclick(event) {
        event.stopPropagation();
    }
}

export {ClickableEmptyArea};