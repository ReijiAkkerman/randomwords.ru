import {RadioItem} from "/src/js/finances/view/windows/main/tabs/RadioItem.js";

class CathegoryRadioItem extends RadioItem {
    static currentlySelectedItem;
    
    constructor(item, input, setAsCurrentlySelected = false) {
        if(setAsCurrentlySelected === true) CathegoryRadioItem.currentlySelectedItem = item;
        super(item, input);
    }

    paintItem() {
        this.#resetPreviousItemColors(CathegoryRadioItem.currentlySelectedItem);
        this.paintBorder(this.item);
        this.paintBackground(this.item);
        CathegoryRadioItem.currentlySelectedItem = this.item;
    }

    clickInput() {
        this.input.click();
    }

    #resetPreviousItemColors(item) {
        this.resetBorder(item);
        this.resetBackground(item);
    }

    paintBackground(item) {
        item.style.backgroundColor = this.color + 1;
    }

    resetBackground(item) {
        item.style.backgroundColor = '';
    }
}

document.addEventListener("DOMContentLoaded", function() {
    let items = document.querySelectorAll('.main-entries-entryForm-cathegory_item');
    let objectsForItems = new Array(items.length);
    let input;
    for(let i = 0; i < items.length; i++) {
        input = items[i].querySelector('.main-entries-entryForm-cathegory__input');
        if(input.checked === true) objectsForItems[i] = new CathegoryRadioItem(items[i], input, true);
        else objectsForItems[i] = new CathegoryRadioItem(items[i], input);
        input.addEventListener('change', objectsForItems[i].paintItem.bind(objectsForItems[i]));
        items[i].addEventListener('click', objectsForItems[i].clickInput.bind(objectsForItems[i]));
    }
});