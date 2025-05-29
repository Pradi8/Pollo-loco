class Keyboard {
    world;

    constructor(world) {
        this.world = world;
        this.keyboardLEFT = false;
        this.keyboardRIGHT = false;
        this.keyboardUP = false;
        this.keyboardDOWN = false;
        this.keyboardD = false;

        window.addEventListener('keydown', (event) => this.handleKeyDown(event));
        window.addEventListener('touchstart', (event) => this.handleTouchStart(event));
        window.addEventListener('keyup', (event) => this.handleKeyUp(event));
        window.addEventListener('touchend', (event) => this.handleTouchEnd(event));
    }

    /**
    * Listens for keydown events to set keyboard state flags to true when keys are pressed.
    */
    handleKeyDown(event) {
        if(gameScreenActive) {
            if(event.code == 'ArrowRight') {
                this.keyboardRIGHT = true;
            }
            if(event.code == 'ArrowLeft') {
                this.keyboardLEFT = true;
    
            }
            if(event.code == 'ArrowUp') {
                this.keyboardUP = true;
            } 
            if(event.code == 'ArrowDown') {
                this.keyboardDOWN = true;
            }
            if(event.code == 'KeyD') {
                this.keyboardD = true;
            } 
        }
    }

    /**
    * Listens for touchstart events to set keyboard state flags to true.
    */
    handleTouchStart(event) {
        let left = document.getElementById('btn-move-left');
        let right = document.getElementById('btn-move-right');
        let jump = document.getElementById('btn-action-jump');
        let throwObject = document.getElementById('btn-action-throw');
        if(gameScreenActive) {
            if(event.target === left) {
                this.keyboardLEFT = true;
            }
            if(event.target === right) {
                this.keyboardRIGHT = true;
            }
            if(event.target === jump) {
                this.keyboardUP = true;
            }
            if(event.target === throwObject) {
                this.keyboardD = true;
            }
        }
    }


    /**
    * Listens for keyup events to reset keyboard state flags to false when keys are released.
    */
    handleKeyUp(event) {
        if(gameScreenActive) {
            if(event.code == 'ArrowRight') {
                this.keyboardRIGHT = false;
            }
            if(event.code == 'ArrowLeft') {
                this.keyboardLEFT = false;
            }
            if(event.code == 'ArrowUp') {
                this.keyboardUP = false;
            }
            if(event.code == 'ArrowDown') {
                this.keyboardDOWN = false;
            }
            if(event.code == 'KeyD') {
                this.keyboardD = false;
            }
        }
    }

    /**
    * Listens for touchend events to reset keyboard state flags to false.
    */
    handleTouchEnd(event) {
        let left = document.getElementById('btn-move-left');
        let right = document.getElementById('btn-move-right');
        let jump = document.getElementById('btn-action-jump');
        let throwObject = document.getElementById('btn-action-throw');
        if(gameScreenActive) {
            if(event.target === left) {
                this.keyboardLEFT = false;
            }
            if(event.target === right) {
                this.keyboardRIGHT = false;
            }
            if(event.target === jump) {
                this.keyboardUP = false;
            }
            if(event.target === throwObject) {
                this.keyboardD = false;
            } 
        }
    }
}