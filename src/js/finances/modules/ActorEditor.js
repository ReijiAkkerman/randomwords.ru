import {ActorsList} from "/src/js/finances/modules/ActorEditor/blocks/ActorsList.js";
import {ActorInfo} from "/src/js/finances/modules/ActorEditor/blocks/ActorInfo.js";
import {Palette} from "/src/js/finances/modules/ActorEditor/blocks/Palette.js";
import {Actions} from "/src/js/finances/modules/ActorEditor/blocks/Actions.js";

class ActorEditor {
    actorsList;
    actorInfo;
    palette;
    actions;

    constructor(actors_type) {
        this.actorsList = new ActorsList(document.querySelector(`.main-settings-parametersEditing-${actors_type}-selectForDisplaying-items`), actors_type);
        this.actorInfo = new ActorInfo(document.querySelector(`.main-settings-parametersEditing-${actors_type}-info`), actors_type);
        this.palette = new Palette(document.querySelector(`.main-settings-parametersEditing-${actors_type}-colors`), actors_type);
        this.actions = new Actions(document.querySelector(`.main-settings-parametersEditing-${actors_type}-actions`), actors_type);
    }
}

export {ActorEditor};