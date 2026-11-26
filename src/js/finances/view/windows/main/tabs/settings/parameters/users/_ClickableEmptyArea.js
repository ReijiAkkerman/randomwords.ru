import {ClickableEmptyArea} from "/src/js/finances/view/windows/main/tabs/ClickableEmptyArea.js";

document.addEventListener("DOMContentLoaded", function() {
    // Имя пользователя во всю ширину
    let user_items = document.querySelectorAll('.main-settings-parametersEditing-users-selectForDisplaying-items_item');
    user_items.forEach(item => {
        item.addEventListener("click", ClickableEmptyArea.clickInput);
    });
    // input пользователя
    let inputs = document.querySelectorAll('.main-settings-parametersEditing-users-selectForDisplaying-items_input');
    inputs.forEach(input => {
        input.addEventListener("click", ClickableEmptyArea.disableDoubleclick);
    });
    // label пользователя
    let labels = document.querySelectorAll('.main-settings-parametersEditing-users-selectForDisplaying-items_label');
    labels.forEach(label => {
        label.addEventListener("click", ClickableEmptyArea.disableDoubleclick);
    });
});