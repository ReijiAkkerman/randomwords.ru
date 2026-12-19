import {ColorSelection} from "/src/js/finances/modules/ColorSelection.js";

document.addEventListener("DOMContentLoaded", function() {
    let selectedColorButton = document.querySelector('.main-settings-parametersEditing-recipients-info_selectedColor');
    let palette = document.querySelector('.main-settings-parametersEditing-recipients-colors');
    let actions_block = document.querySelector('.main-settings-parametersEditing-recipients-actions');
    let colorButtons = document.querySelectorAll('.main-settings-parametersEditing-recipients-colors__button');
    colorButtons.forEach(color_button => {
        color_button.addEventListener('click', ColorSelection.onColorButton.bind(color_button, selectedColorButton, palette, actions_block));
    });
});