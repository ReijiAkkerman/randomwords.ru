import {RadioItem} from "/src/js/finances/view/windows/main/tabs/RadioItem.js";

class GoalRadioItem extends RadioItem {
    static currentlySelected_item;
    static currentlySelected_input;
    static currentlySelected_label;

    constructor(item, input, label, setAsCurrentlySelected = false) {
        if(setAsCurrentlySelected === true) {
            GoalRadioItem.currentlySelected_item = item;
            GoalRadioItem.currentlySelected_input = input;
            GoalRadioItem.currentlySelected_label = label;
        }
        super(item, input, label);
    }

    paintItem() {
        this.resetPreviousItemColors(
            GoalRadioItem.currentlySelected_item,
            GoalRadioItem.currentlySelected_input,
            GoalRadioItem.currentlySelected_label
        );
        super.paintItem();
        GoalRadioItem.currentlySelected_item = this.item;
        GoalRadioItem.currentlySelected_input = this.input;
        GoalRadioItem.currentlySelected_label = this.label;
    }
}

document.addEventListener("DOMContentLoaded", function() {
    let items = document.querySelectorAll('.main-entries-entryForm-goals_item');
    let objectsForItems = new Array(items.length);
    let input, label;
    for(let i = 0; i < items.length; i++) {
        input = items[i].querySelector('.main-entries-entryForm-goals__input');
        label = items[i].querySelector('.main-entries-entryForm-goals__label');
        if(input.checked === true) objectsForItems[i] = new GoalRadioItem(items[i], input, label, true);
        else objectsForItems[i] = new GoalRadioItem(items[i], input, label);
        input.addEventListener('change', objectsForItems[i].paintItem.bind(objectsForItems[i]));
        items[i].addEventListener('click', objectsForItems[i].clickInput.bind(objectsForItems[i]));
    }
});