import {ActorEditor} from "/src/js/finances/modules/ActorEditor.js";

var recipient_editor = new ActorEditor('recipients');

document.addEventListener("DOMContentLoaded", function() {
    // Открытие формы
    let form_opening = () => {
        recipient_editor.actorInfo.enable();
        recipient_editor.actions.addNewActor.enable();
        recipient_editor.actions.enable();
        recipient_editor.actorsList.newActorItem.disable();
    };
    recipient_editor.actorsList.newActorItem.DOMElement.addEventListener('click', form_opening);
    // Открытие палитры
    let palette_opening = () => {
        recipient_editor.palette.switch();
        if(recipient_editor.actions.DOMElement.style.display === '') recipient_editor.actions.disable();
        else recipient_editor.actions.enable();
    };
    recipient_editor.actorInfo.selectedColor.DOMElement.addEventListener('click', palette_opening);
    // Выбор цвета по клику на соответствующую кнопку
    let selected_color_assigning = (event) => {
        recipient_editor.actorInfo.selectedColor.updateColor(event.currentTarget.style.backgroundColor);
        recipient_editor.palette.disable();
        recipient_editor.actions.enable();
    };
    recipient_editor.palette.colorButtons.forEach(color_button => {
        color_button.addEventListener('click', (event) => selected_color_assigning(event));
    });
    // Отмена изменений
    let changes_canceling = () => {
        recipient_editor.actorInfo.nameField.clear();
        recipient_editor.actorInfo.selectedColor.resetColor();
        recipient_editor.actions.deactivate();
        recipient_editor.actorInfo.disable();
        recipient_editor.actions.disable();
        recipient_editor.actorsList.newActorItem.enable();
    };
    recipient_editor.actions.cancelEditing.DOMElement.addEventListener('click', changes_canceling);
});