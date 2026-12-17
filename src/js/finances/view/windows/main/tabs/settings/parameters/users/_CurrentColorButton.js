import {CurrentColorButton} from "/src/js/finances/view/windows/main/tabs/settings/parameters/CurrentColorButton.js";

document.addEventListener("DOMContentLoaded", function() {
    let selectedColorButton = document.querySelector('.main-settings-parametersEditing-users-colorInfo__button');
    var users_currentColorButton = new CurrentColorButton();
    let users_colorButtons = document.querySelectorAll(".main-settings-parametersEditing-users-colors__button");
    users_colorButtons.forEach(color_button => {
        color_button.addEventListener('click',  users_currentColorButton.setColor.bind(color_button, users_currentColorButton));
    });
})