import {CSS_STYLES} from "/src/js/finances/view/CSS_STYLES.js";
import {DOMElement} from "/src/js/finances/modules/DOMElement.js";

class Header extends DOMElement {
    constructor(header) {
        super(header);
    }

    highlight() {
        this.DOMElement.style.color = CSS_STYLES.getMainTextColor();
        this.DOMElement.style.borderColor = CSS_STYLES.getMainBorderColor();
    }

    unhighlight() {
        this.DOMElement.style.color = '';
        this.DOMElement.style.borderColor = '';
    } 
}

export {Header};