class ActorsManagement {
    // view
    static openForCreating(actor_info, addNew_button, actions_block) {
        ActorsManagement.#showActorInfo(actor_info);
        ActorsManagement.#showActions(actions_block);
        ActorsManagement.#showActionButton(addNew_button);
        ActorsManagement.#hideNewActorButton(this);
    }

    static closeCreating() {

    }

    static #showActions(actions_block) {
        actions_block.style.display = '';
    }

    static #hideActions(actions_block) {
        actions_block.style.display = 'none';
    }

    static #showActorInfo(actor_info) {
        actor_info.style.display = '';
    }

    static #hideActorInfo() {
        actor_info.style.display = 'none';
    }

    static #showNewActorButton(newActorButton) {
        newActorButton.style.display = '';
    }

    static #hideNewActorButton(newActorButton) {
        newActorButton.style.display = 'none';
    }

    static #showActionButton(action_button) {
        action_button.style.display = '';
    }
    /**
     * Для работы этого метода важно чтобы кнопка закрытия режима редактирования была последней
     */
    static #hideActionButtons(actions_block) {
        let action_buttons = document.querySelector('.main-settings-parametersEditing__button');
        for(let i = 0; i < action_buttons.length - 1; i++)
            action_buttons[i].style.display = 'none';
    }
}

export {ActorsManagement};