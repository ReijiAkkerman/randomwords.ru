import {DOMElement} from "/src/js/finances/modules/DOMElement.js";

class StorageInfo {
    funds;
    lists;

    constructor() {
        this.funds = new Storage(
            
        );
        this.lists = new Storage();
    }
}