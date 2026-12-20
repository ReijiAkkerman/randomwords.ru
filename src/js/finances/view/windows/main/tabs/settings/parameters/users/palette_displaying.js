import {ColorSelection} from "/src/js/finances/modules/ColorSelection.js";

document.addEventListener("DOMContentLoaded", function() {
    let SelectedColorButton = document.querySelector('.main-settings-parametersEditing-users-info_selectedColor');
    let palette = document.querySelector('.main-settings-parametersEditing-users-colors');
    let actions_block = document.querySelector('.main-settings-parametersEditing-users-actions');
    let colorSelection = new ColorSelection();
    SelectedColorButton.addEventListener('click', colorSelection.SwitchPaletteDisplaying.bind(this, palette, actions_block));
});