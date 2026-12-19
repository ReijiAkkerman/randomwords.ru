import {ActorsManagement} from "/src/js/finances/modules/ActorsManagement.js";

document.addEventListener("DOMContentLoaded", function() {
    let actor_info = document.querySelector('.main-settings-parametersEditing-recipients-info');
    let addNew_button = document.querySelector('.main-settings-parametersEditing-recipients-actions_addNew');
    let actions_block = document.querySelector('.main-settings-parametersEditing-recipients-actions');
    let newActorButton = document.querySelector('.main-settings-parametersEditing-recipients_newRecipient');
    newActorButton.addEventListener("click", ActorsManagement.openForCreating.bind(newActorButton, actor_info, addNew_button, actions_block));
});