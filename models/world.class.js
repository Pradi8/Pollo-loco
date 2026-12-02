class World {
    startScreen = new Gamescreen();
    sound;
    timer;
    score;
    canvas;
    ctx;
    character;
    keyboard;
    camera_x = 0;
    statusBarHealth = new StatusbarHealth();
    bottles = new StatusbarBottles();
    healthEndboss = new StatusbarEndboss();
    throwableObjects = [];
    statusBarCoins = new StatusbarCoin();
    gameOver;
    stopGameMenuMusic = false;
    restartGame = false;

    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.score = new Score(this.ctx);
        this.keyboard = new Keyboard(this);  
        this.sound = new Sounds(this); 
        this.drawStartScreen();
    }

    /**
     * Associates the character with the current game world.
     */
    setWorld() {
        this.character = new Character(this.sound);
        this.character.world = this;
    }

    /**
     * this function clears the canvas and create the start-screen
     */
    drawStartScreen() {
        checkOrientation();       
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.drawImage(this.startScreen.img,0, 0, 720, 480);
        this.ctx.drawImage(this.startScreen.imageCache['img/12_mobile_button/arrow-left.png'], 40, 20, 30 ,30);
        this.ctx.drawImage(this.startScreen.imageCache['img/12_mobile_button/arrow-right.png'], 40, 65, 30 ,30);
        this.ctx.drawImage(this.startScreen.imageCache['img/12_mobile_button/arrow-jump.png'], 260, 20, 30 ,30);
        this.ctx.drawImage(this.startScreen.imageCache['img/12_mobile_button/button-d.png'], 260, 66, 35 ,35);
        this.startScreen.drawText(this.ctx);
        this.startScreenAnimationId = requestAnimationFrame(() => this.drawStartScreen());
    }

    /**
     * This function clears the canvas and draw the game over screen
     */
    drawGameOverScreen() {
        if(!this.stopGameMenuMusic) {
            this.sound.stopMenuMusic();
            this.stopGameMenuMusic = true;
        }
       this.drawGameOverAnimation();
        if(!this.restartGame) {
            setTimeout(() => {
                cancelAnimationFrame(this.gameOverScreeAnimationId);
                this.backtoHomeOrRestart(); 
                endScreen = true   
                this.gameOver = true;
                this.restartGame = true;
            }, 3000);
        }
    }

    /**
     * This function draws the game over animation.
     */
    drawGameOverAnimation() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.drawImage(this.startScreen.imageCache['img/9_intro_outro_screens/game_over/game over.png'], 0, 0, 720, 480);
        this.gameOverScreeAnimationId = requestAnimationFrame(() => this.drawGameOverAnimation());
    }

    /**
     * This function clears the canvas and draw the game win screen
     */
    drawWinGameScreen()  { 
        if(!this.stopGameMenuMusic) {
            this.sound.stopMenuMusic();
            this.stopGameMenuMusic = true;
        }
        this.drawGameWinAnimation();
        if(!this.restartGame) {
            setTimeout(() => {
                cancelAnimationFrame(this.winGameScreenAnimationId);
                this.backtoHomeOrRestart(); 
                endScreen = true   
                this.restartGame = true;
            }, 3000);
        }
    }

    /**
     * This function draws the win animation.
     */
    drawGameWinAnimation() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.drawImage(this.startScreen.imageCache['img/9_intro_outro_screens/win/won_2.png'], 0, 0, 720, 480);
        this.winGameScreenAnimationId = requestAnimationFrame(() => this.drawGameWinAnimation());
    }

    /**
     * This function starts the game.
     * Clears the canvas and begins the drawing loop and main game loop.
     */
    startGame() {
        if(!this.sound.playSound) {
            this.sound.playMenuMusic();
         }
        if(startScreenActive) {
            gameScreenActive = true;
            endScreen = false;
            this.stopGameMenuMusic = false;
            this.restartGame = false;
            this.gameOver = false;
            this.readyToStartGame();
            this.timer = new Timer(this.ctx);
            this.timer.startTimer();
            this.score = new Score(this.ctx);
            this.draw();
        }  else if (!startScreenActive) {
            this.gameanimationId = requestAnimationFrame(() => this.startGame());
        }
    }

    /**
     * Prepares the game to start by initializing necessary components and resetting game states.
     */
    readyToStartGame() {
        this.setWorld();
        initLevel();
        this.level = level1;
        this.collisions = new Collision(this);
        startScreenActive = false;
        this.startNewGame();
        this.iconsDisplayNone();
        checkOrientation();
        this.character.characterIsDeadGameOver = false;
        this.character.characterWinGame = false;
        cancelAnimationFrame(this.startScreenAnimationId);
    }

    /**
     * This function hides the icons.
     */
    iconsDisplayNone() { 
        document.getElementById('fullscreen-icon-content').style.display = 'none';
        document.getElementById('sound-icon').classList.remove('d-none');
    }

    /**
     * This function triggers the game-over sequence when the character dies.
     */
    gameOverScreen() {
        this.endscreenActions();
        if(this.character.characterIsDeadGameOver) {
            if(!this.sound.playSound) {
                this.sound.game_over.play();
            }      
            this.drawGameOverScreen();
            this.timer.stopTimer();
        }
    }

    /**
     * This function triggers the win sequence when the endboss dies.
     */
    winScreen() {
        this.endscreenActions();
        if(!this.sound.playSound) {
                this.sound.win_game.play();
        }      
        this.drawWinGameScreen();
        this.timer.stopTimer();
    }

    /**
     *  Ends the game screen actions and performs necessary cleanup.
     */
    endscreenActions() {
        gameScreenActive = false;
        document.getElementById('mobileBtn').classList.remove('mobile-btn');
        document.getElementById('mobileBtn').classList.add('d-none');
        this.sound.stopMenuMusic();
        cancelAnimationFrame(this.gameanimationId);
    }

    /**
     * This function clears the canvas, stops sound effects, updates the elements for homescreen or restart.
     */
    backtoHomeOrRestart() {
        checkOrientation();
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        if(this.gameOver) {
            this.ctx.drawImage(this.startScreen.imageCache['img/9_intro_outro_screens/game_over/lost_game_over.png'], 60, 100, 600, 200);
        } else {
            this.ctx.drawImage(this.startScreen.imageCache['img/9_intro_outro_screens/win/won_1.png'], 60, 100, 600, 200);
        }
        this.endGameScreenAnimationId = requestAnimationFrame(() => this.backtoHomeOrRestart());
    }


    /**
     * This function starts a new game by resetting the game state
     */
    startNewGame() {
        this.bottles = new StatusbarBottles();
        this.statusBarCoins = new StatusbarCoin();
        this.statusBarHealth = new StatusbarHealth();
        this.healthEndboss = new StatusbarEndboss();
    }

    /**
     * Clears the canvas and draws all game objects in the correct order.
     */
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.translate(this.camera_x, 0);  
        this.showBackgrounds();
        this.addToMap(this.character);
        this.ctx.translate(-this.camera_x, 0); 
        this.showStatusBars();
        this.ctx.translate(this.camera_x, 0); 
        this.showObjects();
        this.showEnemies();
        this.ctx.translate(-this.camera_x, 0); 
        this.timer.drawTimer();
        this.score.drawScore();
        this.animationId = requestAnimationFrame(() => this.draw());
    }

    /**
     * This functions shows the statusbars
     */
    showStatusBars() {
        this.addToMap(this.statusBarHealth); 
        this.addToMap(this.healthEndboss);
        this.addToMap(this.statusBarCoins);
        this.addToMap(this.bottles);
    }

    /**
     * This function shows the objects
     */
    showObjects() {
        this.addObjectsToMap(this.level.salsaBottle);
        this.addObjectsToMap(this.level.coin);
        this.addObjectsToMap(this.throwableObjects);
    }

    /**
     * this function shows the enemies
     */
    showEnemies() {
        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.level.smallEnemies);
        this.addToMap(this.level.endboss);
    }

    /**
     * this function shows the backgrounds
     */
    showBackgrounds() {
        this.addObjectsToMap(this.level.backgrounds);
        this.addObjectsToMap(this.level.clouds);
    }

    /**
     * Iterates through an array of objects and adds each one to the map by calling addToMap().
     * @param {Array} objects: An array of game objects to be added to the map. 
     */
    addObjectsToMap(objects) {
        objects.forEach(o => {
            this.addToMap(o);
        });
    }

    /**
     * Draws the object on the canvas and handles flipping the image if the object is facing another direction.
     * @param {String} mO: The game object to be added to the map.
     */
    addToMap(mO) {
        if(mO.anotherDirection) {
            this.flipImage(mO);
        }
        mO.draw(this.ctx);
        if(mO.anotherDirection) {
            this.flipImageBack(mO);       
        }
    }

    /**
     * These methods are responsible for flipping the object's image horizontally when it changes direction and restoring the canvas context afterward.
     * @param {Object} mO: The game object to be flipped.
     */
    flipImage(mO) {
        this.ctx.save();
        this.ctx.translate(mO.width, 0);
        this.ctx.scale(-1,1);
        mO.x = mO.x * -1;
    }

    /**
     * Flips the image horizontally by negating its x-coordinate.
     * @param {Object} mO  - The object representing the image to be flipped.
     */
    flipImageBack(mO) {
        mO.x = mO.x * -1;
        this.ctx.restore(); 
    }
}