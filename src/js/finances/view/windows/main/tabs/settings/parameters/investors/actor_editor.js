import {ActorEditor} from "/src/js/finances/modules/ActorEditor.js";

var investor_editor = new ActorEditor('investors');

document.addEventListener("DOMContentLoaded", function() {
    // Открытие формы
    let form_opening = () => {
        investor_editor.actorInfo.enable();
        investor_editor.actions.addNewActor.enable();
        investor_editor.actions.enable();
        investor_editor.actorsList.newActorItem.disable();
    };
    investor_editor.actorsList.newActorItem.DOMElement.addEventListener('click', form_opening);
    // Открытие палитры
    let palette_opening = () => {
        investor_editor.palette.switch();
        if(investor_editor.actions.DOMElement.style.display === '') investor_editor.actions.disable();
        else investor_editor.actions.enable();
    };
    investor_editor.actorInfo.selectedColor.DOMElement.addEventListener('click', palette_opening);
    // Выбор цвета по клику на соответствующую кнопку
    let selected_color_assigning = (event) => {
        investor_editor.actorInfo.selectedColor.updateColor(event.currentTarget.style.backgroundColor);
        investor_editor.palette.disable();
        investor_editor.actions.enable();
    };
    investor_editor.palette.colorButtons.forEach(color_button => {
        color_button.addEventListener('click', (event) => selected_color_assigning(event));
    });
    // Отмена изменений
    let changes_canceling = () => {
        investor_editor.actorInfo.nameField.clear();
        investor_editor.actorInfo.selectedColor.resetColor();
        investor_editor.actions.deactivate();
        investor_editor.actorInfo.disable();
        investor_editor.actions.disable();
        investor_editor.actorsList.newActorItem.enable();
    };
    investor_editor.actions.cancelEditing.DOMElement.addEventListener('click', changes_canceling);
});