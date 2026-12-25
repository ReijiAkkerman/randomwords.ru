import {ActorsList} from "/src/js/finances/modules/ActorEditor/blocks/ActorsList.js";
import {ActorInfo} from "/src/js/finances/modules/ActorEditor/blocks/ActorInfo.js";
import {Actions} from "/src/js/finances/modules/ActorEditor/blocks/Actions.js";

class ActorEditor {
    actorsList;
    actorInfo;
    actions;

    constructor(actors_type) {
        this.actorsList = new ActorsList(document.querySelector(`.main-settings-parametersEditing-${actors_type}-selectForDisplaying-items`), actors_type);
        this.actorInfo = new ActorInfo(document.querySelector(`.main-settings-parametersEditing-${actors_type}-info`), actors_type);
        this.actions = new Actions(document.querySelector(`.main-settings-parametersEditing-${actors_type}-actions`), actors_type);
    }
}

export {ActorEditor};