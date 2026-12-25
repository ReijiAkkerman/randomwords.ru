import {Interactable} from "/src/js/finances/modules/ActorEditor/Interactable.js";

class Actions extends Interactable {
    addNewActor;

    constructor(actionsBlock, actors_type) {
        super(actionsBlock);
        this.addNewActor = new Interactable(actionsBlock.querySelector(`.main-settings-parametersEditing-${actors_type}-actions_addNew`));
    }
}

export {Actions};