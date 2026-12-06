class FundGoalSwitcher {
    static currentlySelected_section;
    static highlighted_sectionButton;

    #section;
    #button;

    constructor(section, button) {
        this.#section = section;
        this.#button = button;
        if(button.style.color) {
            FundGoalSwitcher.currentlySelected_section = section;
            FundGoalSwitcher.highlighted_sectionButton = button;
        }
    }

    enableSection(event) {
        event.preventDefault();
        this.disableSelectedSection();
        this.#enableSection(this.#section);
        this.#highlightSectionButton(this.#button);
        FundGoalSwitcher.currentlySelected_section = this.#section;
        FundGoalSwitcher.highlighted_sectionButton = this.#button;
    }

    disableSelectedSection() {
        this.#disableSection(FundGoalSwitcher.currentlySelected_section);
        this.#unhighlightSectionButton(FundGoalSwitcher.highlighted_sectionButton);
    }

    #disableSection(section) {
        section.style.display = 'none';
    }

    #enableSection(section) {
        section.style.display = '';
    }

    #highlightSectionButton(button) {
        button.style.color = '#000';
        button.style.borderColor = '#000';
    }

    #unhighlightSectionButton(button) {
        button.style.color = '';
        button.style.borderColor = '';
    }
}

document.addEventListener("DOMContentLoaded", function() {
    let buttons = document.querySelectorAll(".main-entries-entryForm-groupBar_switcher");
    let sections = document.querySelectorAll(".main-entries-entryForm-fundOrGoal_section");
    let objectsForButtons = new Array(buttons.length);
    for(let i = 0; i < buttons.length; i++) {
        objectsForButtons[i] = new FundGoalSwitcher(sections[i], buttons[i]);
        buttons[i].addEventListener('click', objectsForButtons[i].enableSection.bind(objectsForButtons[i]));
    }
});