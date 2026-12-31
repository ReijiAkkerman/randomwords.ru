import {Item} from "/src/js/finances/modules/EntryEditor/components/Item.js";

class Cathegory {
    income;
    loss;

    constructor(cathegory) {
        this.income = new Item(cathegory.querySelector('.main-entries-entryForm-cathegory_income'));
        this.loss = new Item(cathegory.querySelector('.main-entries-entryForm-cathegory_loss'));
    }
}

export {Cathegory};