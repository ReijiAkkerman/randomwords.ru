import {ActorEditor} from "/src/js/finances/modules/ActorEditor.js";

var user_editor = new ActorEditor('users');

document.addEventListener("DOMContentLoaded", function() {
    // Открытие формы
    user_editor.newActor_button.element.addEventListener('click', user_editor.Create.bind(user_editor));
    // Показ патитры
    user_editor.selectedColorButton.element.addEventListener('click', user_editor.palette_block.switch.bind(user_editor.palette_block));
    // Отмена
    user_editor.close_button.addEventListener('click', user_editor.Cancel.bind(user_editor));
});