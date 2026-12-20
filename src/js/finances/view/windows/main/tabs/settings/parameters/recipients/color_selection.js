import {ColorSelection} from "/src/js/finances/modules/ColorSelection.js";
// import {ActorsManagement} from "/src/js/finances/modules/ActorsManagement.js";

document.addEventListener("DOMContentLoaded", function() {
    let selectedColor_button = document.querySelector('.main-settings-parametersEditing-recipients-info_selectedColor');
    let palette = document.querySelector('.main-settings-parametersEditing-recipients-colors');
    let actions_block = document.querySelector('.main-settings-parametersEditing-recipients-actions');
    let ColorButtons = document.querySelectorAll('.main-settings-parametersEditing-recipients-colors__button');
    let colorSelection = new ColorSelection();
    ColorButtons.forEach(color_button => {
        color_button.addEventListener('click', colorSelection.OnSelectedColorButton.bind(color_button, selectedColor_button, palette, actions_block));
    });
});