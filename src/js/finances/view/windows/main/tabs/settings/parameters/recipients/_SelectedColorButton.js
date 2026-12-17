import {SelectedColorButton} from "/src/js/finances/view/windows/main/tabs/settings/parameters/SelectedColorButton.js";

document.addEventListener("DOMContentLoaded", function() {
    let selectedColorButton = document.querySelector('.main-settings-parametersEditing-recipients-info_selectedColor');
    let colorButtons = document.querySelectorAll('.main-settings-parametersEditing-recipients-colors__button');
    colorButtons.forEach(color_button => {
        color_button.addEventListener('click', SelectedColorButton.setColor.bind(color_button, selectedColorButton));
    });
});