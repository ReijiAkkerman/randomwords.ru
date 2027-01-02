import {Interactable} from "/src/js/finances/modules/Interactable.js";
import {Cathegory} from "/src/js/finances/modules/EntryEditor/blocks/Cathegory.js";
import {StorageInfo} from "/src/js/finances/modules/EntryEditor/blocks/StorageInfo.js";

class EntryEditor extends Interactable {
    cathegory;
    storageInfo;

    constructor(editor) {
        super(editor);
        this.cathegory = new Cathegory(editor.querySelector('.main-entries-entryForm-cathegory'));
        this.storageInfo = new StorageInfo(editor.querySelector('.main-entries-entryForm-storageInfo'));
    }
}

export {EntryEditor};