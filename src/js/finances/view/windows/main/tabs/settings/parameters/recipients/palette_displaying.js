import {ColorSelection} from "/src/js/finances/modules/ColorSelection.js";

document.addEventListener("DOMContentLoaded", function() {
    let user_color_button = document.querySelector('.main-settings-parametersEditing-recipients-info_selectedColor');
    let palette = document.querySelector('.main-settings-parametersEditing-recipients-colors');
    user_color_button.addEventListener('click', ColorSelection.switchPaletteDisplaying.bind(this, palette));
});