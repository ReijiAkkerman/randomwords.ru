import {Storage} from "/src/js/finances/modules/EntryEditor/blocks/StorageInfo/Storage.js";

class StorageInfo {
    funds;
    lists;

    constructor() {
        this.funds = new Storage(
            document.querySelector('.main-entries-entryForm-storageInfo-headers_funds'),
            document.querySelector('.main-entries-entryForm-funds')
        );
        this.goals = new Storage(
            document.querySelector('.main-entries-entryForm-storageInfo-headers_goals'),
            document.querySelector('.main-entries-entryForm-goals')
        );
    }
}

export {StorageInfo};