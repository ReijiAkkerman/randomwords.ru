import {RadioItem} from "/src/js/finances/view/windows/main/tabs/RadioItem.js";

class FundRadioItem extends RadioItem {
    static currentlySelectedItem;

    constructor(item, input, setAsCurrentlySelected = false) {
        if(setAsCurrentlySelected === true) FundRadioItem.currentlySelectedItem = item;
        super(item, input);
    }

    paintItem() {
        this.resetPreviousItemColors(FundRadioItem.currentlySelectedItem);
        super.paintItem();
        FundRadioItem.currentlySelectedItem = this.item;
    }
}

document.addEventListener("DOMContentLoaded", function() {
    let items = document.querySelectorAll('.main-entries-entryForm-funds_item');
    let objectsForItems = new Array(items.length);
    let input;
    for(let i = 0; i < items.length; i++) {
        input = items[i].querySelector('.main-entries-entryForm-funds__input');
        if(input.checked === true) objectsForItems[i] = new FundRadioItem(items[i], input, true);
        else objectsForItems[i] = new FundRadioItem(items[i], input);
        input.addEventListener('change', objectsForItems[i].paintItem.bind(objectsForItems[i]));
        items[i].addEventListener('click', objectsForItems[i].clickInput.bind(objectsForItems[i]));
    }
});