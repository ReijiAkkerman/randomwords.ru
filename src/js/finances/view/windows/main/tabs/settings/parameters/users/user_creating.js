import {ActorsManagement} from "/src/js/finances/modules/ActorsManagement.js";

document.addEventListener("DOMContentLoaded", function() {
    let actor_info = document.querySelector('.main-settings-parametersEditing-users-info');
    let addNew_button = document.querySelector('.main-settings-parametersEditing-users-actions_addNew');
    let actions_block = document.querySelector('.main-settings-parametersEditing-users-actions');
    let newActorButton = document.querySelector('.main-settings-parametersEditing-users_newUser');
    newActorButton.addEventListener("click", ActorsManagement.openForCreating.bind(newActorButton, actor_info, addNew_button, actions_block));
});