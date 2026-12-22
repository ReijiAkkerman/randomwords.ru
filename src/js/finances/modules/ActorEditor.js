import {Interactable} from "/src/js/finances/modules/ActorEditor/Interactable.js";
import {SelectedColorButton} from "/src/js/finances/modules/ActorEditor/SelectedColorButton.js";
import {Field} from "/src/js/finances/modules/ActorEditor/Field.js";

class ActorEditor {
    // содержащиеся в редакторе элементы
    newActor_button;
    actorInfo_block;
        name_field;
        selectedColor_button;
    palette_block;
    actions_block;
        remove_button;
        saveChanges_button;
        addNew_button;
        close_button;
    
    constructor(actors_type) {
        this.newActor_button = new Interactable(document.querySelector(`.main-settings-parametersEditing-${actors_type}_newUser`));
        this.actorInfo_block = new Interactable(document.querySelector(`.main-settings-parametersEditing-${actors_type}-info`));
            this.name_field = new Field(document.querySelector(`.main-settings-parametersEditing-${actors_type}-info__input`));
            this.selectedColorButton = new SelectedColorButton(document.querySelector(`.main-settings-parametersEditing-${actors_type}-info_selectedColor`));
        this.palette_block = new Interactable(document.querySelector(`.main-settings-parametersEditing-${actors_type}-colors`));
        this.actions_block = new Interactable(document.querySelector(`.main-settings-parametersEditing-${actors_type}-actions`));
            this.remove_button = new Interactable(document.querySelector(`.main-settings-parametersEditing-${actors_type}-actions_remove`));
            this.saveChanges_button = new Interactable(document.querySelector(`.main-settings-parametersEditing-${actors_type}-actions_saveChanges`));
            this.addNew_button = new Interactable(document.querySelector(`.main-settings-parametersEditing-${actors_type}-actions_addNew`));
            this.close_button = document.querySelector(`.main-settings-parametersEditing-${actors_type}-actions_close`);
    }

    Create() {
        this.newActor_button.disable();
        this.actorInfo_block.enable();
        this.addNew_button.enable();
        this.actions_block.enable();
    }

    Edit() {
        this.newActor_button.disable();
        this.actorInfo_block.enable();
        this.remove_button.disable();
        this.saveChanges_button.enable();
        this.actions_block.enable();
    }

    Cancel() {
        this.actorInfo_block.disable();
        this.actions_block.disable();
        this.deactivateActions();
        this.newActor_button.enable();
    }





    deactivateActions() {
        this.remove_button.disable();
        this.saveChanges_button.disable();
        this.addNew_button.disable();
    }
}

export {ActorEditor};