import {DOMElement} from "/src/js/finances/modules/ActorEditor/DOMElement.js";
import {ActorItem} from "/src/js/finances/modules/ActorEditor/components/ActorItem.js";

class ActorsList extends DOMElement {
    newActorItem;

    constructor(actorsList, actors_type) {
        super(actorsList);
        this.newActorItem = new ActorItem(actorsList.querySelector(`.main-settings-parametersEditing-${actors_type}_newUser`));
    }
}

export {ActorsList};