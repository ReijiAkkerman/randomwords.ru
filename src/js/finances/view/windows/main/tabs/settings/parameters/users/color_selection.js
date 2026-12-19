import {ColorSelection} from "/src/js/finances/modules/ColorSelection.js";

document.addEventListener("DOMContentLoaded", function() {
    let selectedColorButton = document.querySelector('.main-settings-parametersEditing-users-info_selectedColor');
    let palette = document.querySelector('.main-settings-parametersEditing-users-colors');
    let actions_block = document.querySelector('.main-settings-parametersEditing-users-actions');
    let colorButtons = document.querySelectorAll(".main-settings-parametersEditing-users-colors__button");
    colorButtons.forEach(color_button => {
        color_button.addEventListener('click', ColorSelection.onColorButton.bind(color_button, selectedColorButton, palette, actions_block));
    });
})