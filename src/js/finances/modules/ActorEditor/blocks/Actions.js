import {Interactable} from "/src/js/finances/modules/ActorEditor/Interactable.js";
import {DOMElement} from "/src/js/finances/modules/ActorEditor/DOMElement.js";

class Actions extends Interactable {
    addNewActor;
    removeActor;
    changeActor;
    cancelEditing;

    constructor(actionsBlock, actors_type) {
        super(actionsBlock);
        this.addNewActor = new Interactable(actionsBlock.querySelector(`.main-settings-parametersEditing-${actors_type}-actions_addNew`));
        this.removeActor = new Interactable(actionsBlock.querySelector(`.main-settings-parametersEditing-${actors_type}-actions_remove`));
        this.changeActor = new Interactable(actionsBlock.querySelector(`.main-settings-parametersEditing-${actors_type}-actions_saveChanges`));
        this.cancelEditing = new DOMElement(actionsBlock.querySelector(`.main-settings-parametersEditing-${actors_type}-actions_close`));
    }

    deactivate() {
        this.addNewActor.disable();
        this.removeActor.disable();
        this.changeActor.disable();
    }
}

export {Actions};