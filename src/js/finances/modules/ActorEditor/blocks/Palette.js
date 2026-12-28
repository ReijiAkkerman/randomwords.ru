import {Interactable} from "/src/js/finances/modules/ActorEditor/Interactable.js";

class Palette extends Interactable {
    colorButtons;

    constructor(palette, actors_type) {
        super(palette);
        this.colorButtons = palette.querySelectorAll(`.main-settings-parametersEditing-${actors_type}-colors__button`);
    }
}

export {Palette};