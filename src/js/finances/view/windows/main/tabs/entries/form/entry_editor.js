import {EntryEditor} from "/src/js/finances/modules/EntryEditor.js";

var entry_editor = new EntryEditor(document.querySelector('.main-entries-entryForm'));

document.addEventListener("DOMContentLoaded", function() {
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
});