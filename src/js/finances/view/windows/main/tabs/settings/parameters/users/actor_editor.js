import {ActorEditor} from "/src/js/finances/modules/ActorEditor.js";

var user_editor = new ActorEditor('users');

document.addEventListener("DOMContentLoaded", function() {
    // Открытие формы
    let form_opening = () => {
        user_editor.actorInfo.enable();
        user_editor.actions.addNewActor.enable();
        user_editor.actions.enable();
        user_editor.actorsList.newActorItem.disable();
    };
    user_editor.actorsList.newActorItem.DOMElement.addEventListener('click', form_opening);
    // Открытие палитры
    let palette_opening = () => {
        user_editor.palette.switch();
        if(user_editor.actions.DOMElement.style.display === '') user_editor.actions.disable();
        else user_editor.actions.enable();
    };
    user_editor.actorInfo.selectedColor.DOMElement.addEventListener('click', palette_opening);
    // Выбор цвета по клику на соответствующую кнопку
    let selected_color_assigning = (event) => {
        user_editor.actorInfo.selectedColor.updateColor(event.currentTarget.style.backgroundColor);
        user_editor.palette.disable();
        user_editor.actions.enable();
    };
    user_editor.palette.colorButtons.forEach(color_button => {
        color_button.addEventListener('click', (event) => selected_color_assigning(event));
    });
    // Отмена изменений
    let changes_canceling = () => {
        user_editor.actorInfo.nameField.clear();
        user_editor.actorInfo.selectedColor.resetColor();
        user_editor.actions.deactivate();
        user_editor.actorInfo.disable();
        user_editor.actions.disable();
        user_editor.actorsList.newActorItem.enable();
    };
    user_editor.actions.cancelEditing.DOMElement.addEventListener('click', changes_canceling);
});