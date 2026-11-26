import {RadioItem} from "/src/js/finances/view/windows/main/tabs/RadioItem.js";

class CathegoryRadioItem extends RadioItem {
    static currentlySelected_item;
    static currentlySelected_input;
    static currentlySelected_label;
    
    constructor(item, input, label, setAsCurrentlySelected = false) {
        if(setAsCurrentlySelected === true) {
            CathegoryRadioItem.currentlySelected_item = item;
            CathegoryRadioItem.currentlySelected_input = input;
            CathegoryRadioItem.currentlySelected_label = label;
        }
        super(item, input, label);
    }

    paintItem() {
        this.resetPreviousItemColors(
            CathegoryRadioItem.currentlySelected_item,
            CathegoryRadioItem.currentlySelected_input,
            CathegoryRadioItem.currentlySelected_label
        );
        super.paintItem();
        CathegoryRadioItem.currentlySelected_item = this.item;
        CathegoryRadioItem.currentlySelected_input = this.input;
        CathegoryRadioItem.currentlySelected_label = this.label;
    }
}

document.addEventListener("DOMContentLoaded", function() {
    let items = document.querySelectorAll('.main-entries-entryForm-cathegory_item');
    let objectsForItems = new Array(items.length);
    let input, label;
    for(let i = 0; i < items.length; i++) {
        input = items[i].querySelector('.main-entries-entryForm-cathegory__input');
        label = items[i].querySelector('.main-entries-entryForm-cathegory__label');
        if(input.checked === true) objectsForItems[i] = new CathegoryRadioItem(items[i], input, label, true);
        else objectsForItems[i] = new CathegoryRadioItem(items[i], input, label);
        input.addEventListener('change', objectsForItems[i].paintItem.bind(objectsForItems[i]));
        items[i].addEventListener('click', objectsForItems[i].clickInput.bind(objectsForItems[i]));
    }
});