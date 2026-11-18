class ClickableEmptyArea {
    static clickInput(event) {
        event.stopPropagation();
        let input = this.querySelector('input');
        input.click();
    }
}

document.addEventListener("DOMContentLoaded", function() {
    let user_items = document.querySelectorAll('.main-settings-parametersEditing-users-selectForDisplaying-items_item');
    user_items.forEach(item => {
        item.addEventListener("click", ClickableEmptyArea.clickInput);
    });
});