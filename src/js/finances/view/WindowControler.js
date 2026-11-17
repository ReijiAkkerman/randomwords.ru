import {last_touch} from "/src/js/finances/view/TOUCH_LOGGER.js";
import {main, analitics} from "/src/js/finances/view/Window.js";

class WindowController {
    #shownWindowIndex;
    windows;

    constructor() {
        this.#shownWindowIndex = 0;
        this.windows = new Map([]);
    }

    showAnotherWindow(swipe_direction) {
        let next_window_index;
        let window;
        let title = document.querySelector('.title');
        switch(swipe_direction) {
            case 'right':
                next_window_index = this.#decrementIndex(this.#shownWindowIndex);
                if(this.windows.has(next_window_index)) {
                    window = this.windows.get(this.#shownWindowIndex);
                    window.title = title.textContent;
                    window.disable();
                    this.#shownWindowIndex = this.#decrementIndex(this.#shownWindowIndex);
                    window = this.windows.get(this.#shownWindowIndex);
                    title.textContent = window.title;
                    window.enable();
                }
                break;
            case 'left':
                next_window_index = this.#incrementIndex(this.#shownWindowIndex);
                if(this.windows.has(next_window_index)) {
                    window = this.windows.get(this.#shownWindowIndex);
                    window.title = title.textContent;
                    window.disable();
                    this.#shownWindowIndex = this.#incrementIndex(this.#shownWindowIndex);
                    window = this.windows.get(this.#shownWindowIndex);
                    title.textContent = window.title;
                    window.enable();
                }
                break;
        }
    }

    #incrementIndex(window_index) {
        return ++window_index;
    }

    #decrementIndex(window_index) {
        return --window_index;
    }
}

var window_controller = new WindowController();
// Установка окон и их индексов
window_controller.windows.set(0, main);
window_controller.windows.set(-1, analitics);

document.addEventListener("DOMContentLoaded", function() {
    last_touch.addEventListener('swipe', (event) => {
        window_controller.showAnotherWindow(event.detail.direction);
    });
});