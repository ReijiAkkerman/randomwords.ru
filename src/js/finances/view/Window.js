class Window {
    #window;
    #tabBar;
    #title;

    constructor(name, title, tabBarExistent) {  // name - селектор относящийся к окну в html разметке 
        this.#window = document.querySelector('.' + name);
        if(tabBarExistent === true)
            this.#tabBar = document.querySelector('.switcherBar-' + name);
        else this.#tabBar = false;
        this.#title = title;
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

    set title(title) {
        this.#title = title;
    }

    get title() {
        return this.#title;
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

export var main = new Window('main', 'Цели', true);
export var analitics = new Window('analitics', 'Аналитика', false);