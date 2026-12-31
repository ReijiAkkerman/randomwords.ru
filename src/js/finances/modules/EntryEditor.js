import {Interactable} from "/src/js/finances/modules/Interactable.js";
import {Cathegory} from "/src/js/finances/modules/EntryEditor/blocks/Cathegory.js";

class EntryEditor extends Interactable {
    cathegory;

    constructor(editor) {
        super(editor);
        this.cathegory = new Cathegory(editor.querySelector('.main-entries-entryForm-cathegory'));
    }
}

export {EntryEditor};