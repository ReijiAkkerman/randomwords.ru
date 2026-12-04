import {RadioItem} from "/src/js/finances/view/windows/main/tabs/RadioItem.js";

document.addEventListener("DOMContentLoaded", function() {
    let items = document.querySelectorAll('.main-entries-entryForm-cathegory_item');
    let objectsForItems = new Array(items.length);
    let input, label, selected;
    for(let i = 0; i < items.length; i++) {
        input = items[i].querySelector('.main-entries-entryForm-cathegory__input');
        label = items[i].querySelector('.main-entries-entryForm-cathegory__label');
        objectsForItems[i] = new RadioItem(items[i], input, label);
        if(input.checked === true) {
            selected = {
                item: items[i],
                input: input,
                label: label,
            };
        }
        input.addEventListener('change', objectsForItems[i].switchItem.bind(objectsForItems[i], selected));
        items[i].addEventListener('click', objectsForItems[i].clickInput.bind(objectsForItems[i]));
    }
});