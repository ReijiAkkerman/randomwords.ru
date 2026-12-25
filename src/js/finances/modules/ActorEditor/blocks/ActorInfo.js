import {Interactable} from "/src/js/finances/modules/ActorEditor/Interactable.js";
import {Field} from "/src/js/finances/modules/ActorEditor/components/Field.js";
import {SelectedColorButton} from "/src/js/finances/modules/ActorEditor/components/SelectedColorButton.js";

class ActorInfo extends Interactable {
    nameField;
    selectedColor;

    constructor(infoBlock, actors_type) {
        super(infoBlock);
        this.nameField = new Field(infoBlock.querySelector(`.main-settings-parametersEditing-${actors_type}-info__input`));
        this.selectedColor = new SelectedColorButton(infoBlock.querySelector(`.main-settings-parametersEditing-${actors_type}-info_selectedColor`));
    }
}

export {ActorInfo};