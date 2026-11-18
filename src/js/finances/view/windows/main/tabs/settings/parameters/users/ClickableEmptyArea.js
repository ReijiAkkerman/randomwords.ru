class ClickableEmptyArea {
    static clickInput(event) {
        let input = this.querySelector('input');
        input.click();
    }

    static disableDoubleclick(event) {
        event.stopPropagation();
    }
}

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