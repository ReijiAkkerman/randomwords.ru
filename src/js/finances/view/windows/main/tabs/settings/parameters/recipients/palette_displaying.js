import {ColorSelection} from "/src/js/finances/modules/ColorSelection.js";

document.addEventListener("DOMContentLoaded", function() {
    let SelectedColorButton = document.querySelector('.main-settings-parametersEditing-recipients-info_selectedColor');
    let palette = document.querySelector('.main-settings-parametersEditing-recipients-colors');
    let actions_block = document.querySelector('.main-settings-parametersEditing-recipients-actions');
    let colorSelection = new ColorSelection();
    SelectedColorButton.addEventListener('click', colorSelection.SwitchPaletteDisplaying.bind(this, palette, actions_block));
});