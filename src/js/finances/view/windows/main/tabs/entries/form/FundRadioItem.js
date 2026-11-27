import {RadioItem} from "/src/js/finances/view/windows/main/tabs/RadioItem.js"

class FundRadioItem extends RadioItem {
    static currentlySelected_item;
    static currentlySelected_input;
    static currentlySelected_label;

    constructor(item, input, label, setAsCurrentlySelected = false) {
        if(setAsCurrentlySelected === true) {
            FundRadioItem.currentlySelected_item = item;
            FundRadioItem.currentlySelected_input = input;
            FundRadioItem.currentlySelected_label = label;
        }
        super(item, input, label);
    }

    paintItem() {
        this.resetPreviousItemColors(
            FundRadioItem.currentlySelected_item,
            FundRadioItem.currentlySelected_input,
            FundRadioItem.currentlySelected_label
        );
        super.paintItem();
        FundRadioItem.currentlySelected_item = this.item;
        FundRadioItem.currentlySelected_input = this.input;
        FundRadioItem.currentlySelected_label = this.label;
    }

    paintBackground(item) {
        item.style.background = 'none';
        super.paintBackground(item);
    }

    resetBackground(item) {
        super.resetBackground(item);
        item.style.background = '';
    }
}

document.addEventListener("DOMContentLoaded", function() {
    let items = document.querySelectorAll('.main-entries-entryForm-funds_item');
    let objectsForItems = new Array(items.length);
    let input, label;
    for(let i = 0; i < items.length; i++) {
        input = items[i].querySelector('.main-entries-entryForm-funds__input');
        label = items[i].querySelector('.main-entries-entryForm-funds__label');
        if(input.checked === true) objectsForItems[i] = new FundRadioItem(items[i], input, label, true);
        else objectsForItems[i] = new FundRadioItem(items[i], input, label);
        input.addEventListener('change', objectsForItems[i].paintItem.bind(objectsForItems[i]));
        items[i].addEventListener('click', objectsForItems[i].clickInput.bind(objectsForItems[i]));
    }
});