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
});