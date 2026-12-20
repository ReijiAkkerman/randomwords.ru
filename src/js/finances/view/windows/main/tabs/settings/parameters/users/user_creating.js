import {ActorsManagement} from "/src/js/finances/modules/ActorsManagement.js";

document.addEventListener("DOMContentLoaded", function() {
    let actor_info = document.querySelector('.main-settings-parametersEditing-users-info');
    let addNew_button = document.querySelector('.main-settings-parametersEditing-users-actions_addNew');
    let actions_block = document.querySelector('.main-settings-parametersEditing-users-actions');
    let NewActorButton = document.querySelector('.main-settings-parametersEditing-users_newUser');
    let actorsManagement = new ActorsManagement();
    NewActorButton.addEventListener("click", actorsManagement.OpenForCreating.bind(NewActorButton, actor_info, addNew_button, actions_block));
});