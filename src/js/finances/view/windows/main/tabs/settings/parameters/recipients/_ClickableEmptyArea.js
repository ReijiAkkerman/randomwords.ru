import {ClickableEmptyArea} from "/src/js/finances/view/windows/main/tabs/ClickableEmptyArea.js";

document.addEventListener("DOMContentLoaded", function() {
    let recipient_items = document.querySelectorAll('.main-settings-parametersEditing-recipients-selectForDisplaying-items_item');
    recipient_items.forEach(item => {
        item.addEventListener("click", ClickableEmptyArea.clickInput);
    });
    let inputs = document.querySelectorAll('.main-settings-parametersEditing-recipients-selectForDisplaying-items__input');
    inputs.forEach(input => {
        input.addEventListener("click", ClickableEmptyArea.disableDoubleclick);
    });
    let labels = document.querySelectorAll('.main-settings-parametersEditing-recipients-selectForDisplaying-items__label');
    labels.forEach(label => {
        label.addEventListener("click", ClickableEmptyArea.disableDoubleclick);
    });
});