import {EntryEditor} from "/src/js/finances/modules/EntryEditor.js";
import {Item} from "/src/js/finances/modules/EntryEditor/components/Item.js";

var entry_editor = new EntryEditor(document.querySelector('.main-entries-entryForm'));

document.addEventListener("DOMContentLoaded", function() {
    /**
     * CATHEGORY
     */
    // Подготовить форму к данным о доходе и подсветить кнопку доходов
    let prepare_to_income = () => {
        entry_editor.cathegory.loss.unhighlight();
        entry_editor.cathegory.income.highlight();
    };
    entry_editor.cathegory.income.input.addEventListener('change', prepare_to_income);
    entry_editor.cathegory.income.DOMElement.addEventListener('click', () => {entry_editor.cathegory.income.input.click()});
    // Подготовить форму к данным о расходе и подсветить кнопку расходов
    let prepare_to_loss = () => {
        entry_editor.cathegory.income.unhighlight();
        entry_editor.cathegory.loss.highlight();
    };
    entry_editor.cathegory.loss.input.addEventListener('change', prepare_to_loss);
    entry_editor.cathegory.loss.DOMElement.addEventListener('click', () => {entry_editor.cathegory.loss.input.click()});
    /**
     * STORAGE INFO
     */
    // Отобразить фонды
    let show_funds = () => {
        event.preventDefault();
        entry_editor.storageInfo.goals.list.disable();
        entry_editor.storageInfo.goals.header.unhighlight();
        entry_editor.storageInfo.funds.list.enable();
        entry_editor.storageInfo.funds.header.highlight();
    };
    entry_editor.storageInfo.funds.header.DOMElement.addEventListener('click', show_funds);
    // Отобразить цели
    let show_goals = () => {
        event.preventDefault();
        entry_editor.storageInfo.funds.list.disable();
        entry_editor.storageInfo.funds.header.unhighlight();
        entry_editor.storageInfo.goals.list.enable();
        entry_editor.storageInfo.goals.header.highlight();
    };
    entry_editor.storageInfo.goals.header.DOMElement.addEventListener('click', show_goals);
    // Подсвечивать пункты целей
    {
        let currentlySelectedItem = new Item(document.querySelector('.main-entries-entryForm-goals_item[data-selected="true"]'));
        entry_editor.storageInfo.goals.list.items.forEach(item => {
            item.input.addEventListener('change', item.switch.bind(item, currentlySelectedItem));
        });
    }
});