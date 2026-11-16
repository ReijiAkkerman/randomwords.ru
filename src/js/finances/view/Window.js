class Window {
    #window;
    #tabBar;

    constructor(name, tabBarExistent = false) {
        this.#window = document.querySelector('.' + name);
        if(tabBarExistent === true)
            this.#tabBar = document.querySelector('.switcherBar-' + name);
        else this.#tabBar = false;
    }

    disable() {
        this.#disableWindow();
        if(this.#tabBar !== false)
            this.#disableTabBar();
    }

    enable() {
        this.#enableWindow();
        if(this.#tabBar !== false)
            this.#enableTabBar();
    }

    #disableWindow() {
        this.#window.style.display = 'none';
    }

    #enableWindow() {
        this.#window.style.display = '';
    }

    #disableTabBar() {
        this.#tabBar.style.display = 'none';
    }

    #enableTabBar() {
        this.#tabBar.style.display = '';
    }
}

export var main = new Window('main', true);
export var analitics = new Window('analitics');