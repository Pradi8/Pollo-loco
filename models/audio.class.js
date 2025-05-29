class Sounds {
    world;
    playSound;

    constructor(world) {
        this.world = world;
        this.walking_sound = new Audio('audio/pollo_walk.mp3');
        this.jumping_sound = new Audio('audio/jump.mp3');
        this.character_hurt = new Audio('audio/character-hurt.mp3'); 
        this.menu_sound = new Audio('audio/menu-music.mp3');
        this.level_sound = new Audio('audio/sound_level.mp3');
        this.start_game_sound = new Audio('audio/start-game.mp3');
        this.chicken_colliding_sound = new Audio('audio/chicken_collision.mp3');
        this.chicken_endboss_sound = new Audio('audio/chicken_endboss.mp3');
        this.chicken_small_sound = new Audio('audio/chicken_small_collision.mp3');
        this.coin_sound = new Audio('audio/coin.mp3');
        this.bottle_smash = new Audio('audio/bottle-smash.mp3');
        this.bottle_collect = new Audio('audio/bottle-collect.mp3');
        this.game_over = new Audio('audio/game-over.mp3');
        this.win_game = new Audio('audio/win-game.mp3');
    }

     /**
     * this function play the menu music
     */
     playMenuMusic() {
        if(!this.playSound) {
            this.menuMusicInterval = setInterval(() => {
                this.menu_sound.play();
            }, 1000 / 60); 
        } 
    } 

    /**
     * this function stop the menu music
     */
    stopMenuMusic() {
        clearInterval(this.menuMusicInterval);
        this.menu_sound.pause(); 
    }

    /**
     * This function save the sound mode in the local storage.
     */
    saveSoundMode() {
        localStorage.setItem('soundMode', JSON.stringify(this.playSound));
    }

    /**
     * This function load the sound mode from the local storage.
     */
    loadSoundMode() {
        let storedSoundMode = localStorage.getItem('soundMode');
        if (storedSoundMode === null) {
            this.playSound = false; 
        } else {
            this.playSound = JSON.parse(storedSoundMode);
        }
    }
}