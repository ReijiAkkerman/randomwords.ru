import {Header} from "/src/js/finances/modules/EntryEditor/blocks/StorageInfo/Storage/Header.js";
import {List} from "/src/js/finances/modules/EntryEditor/blocks/StorageInfo/Storage/List.js";

class Storage {
    header;
    list;

    constructor(header, list) {
        this.header = new Header(header);
        this.list = new List(list);
    }

    show() {
        this.list.enable();
        this.header.highlight();
    }

    hide() {
        this.list.disable();
        this.header.unhighlight();
    }
}

export {Storage};