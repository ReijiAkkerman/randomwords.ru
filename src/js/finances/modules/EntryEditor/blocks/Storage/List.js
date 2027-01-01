import {Interactable} from "/src/js/finances/modules/Interactable.js";

class List extends Interactable {
    items;

    constructor(list) {
        super(list);
        this.items = new Array(list.children.length);
        for(let i = 0; i < this.items.length; i++) this.items[i] = new Item(list.children[i]); 
    }
}

export {List};