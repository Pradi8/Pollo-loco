class Character extends MovableObject {
    height = 290;
    width = 120;
    y = 95;
    speed = 5;
    IMAGES_WALKING = [
        'img/2_character_pepe/2_walk/W-21.png',
        'img/2_character_pepe/2_walk/W-22.png',
        'img/2_character_pepe/2_walk/W-23.png',
        'img/2_character_pepe/2_walk/W-24.png',
        'img/2_character_pepe/2_walk/W-25.png',
        'img/2_character_pepe/2_walk/W-26.png'
    ];

    IMAGES_JUMPING = [
        'img/2_character_pepe/3_jump/J-31.png',
        'img/2_character_pepe/3_jump/J-32.png',
        'img/2_character_pepe/3_jump/J-33.png',
        'img/2_character_pepe/3_jump/J-34.png',
        'img/2_character_pepe/3_jump/J-35.png',
        'img/2_character_pepe/3_jump/J-36.png',
        'img/2_character_pepe/3_jump/J-37.png',
        'img/2_character_pepe/3_jump/J-38.png',
        'img/2_character_pepe/3_jump/J-39.png'
    ];

    IMAGES_DEAD = [
        'img/2_character_pepe/5_dead/D-51.png',
        'img/2_character_pepe/5_dead/D-52.png',
        'img/2_character_pepe/5_dead/D-53.png',
        'img/2_character_pepe/5_dead/D-54.png',
        'img/2_character_pepe/5_dead/D-55.png',
        'img/2_character_pepe/5_dead/D-56.png',
        'img/2_character_pepe/5_dead/D-57.png'
    ]

    IMAGES_HURT = [
        'img/2_character_pepe/4_hurt/H-41.png',
        'img/2_character_pepe/4_hurt/H-42.png',
        'img/2_character_pepe/4_hurt/H-43.png'
    ];

    IMAGES_IDLE = [
        'img/2_character_pepe/1_idle/idle/I-1.png',
        'img/2_character_pepe/1_idle/idle/I-2.png',
        'img/2_character_pepe/1_idle/idle/I-3.png',
        'img/2_character_pepe/1_idle/idle/I-4.png',
        'img/2_character_pepe/1_idle/idle/I-5.png',
        'img/2_character_pepe/1_idle/idle/I-6.png',
        'img/2_character_pepe/1_idle/idle/I-7.png',
        'img/2_character_pepe/1_idle/idle/I-8.png',
        'img/2_character_pepe/1_idle/idle/I-9.png',
        'img/2_character_pepe/1_idle/idle/I-10.png',
    ];

    IMAGES_LONG_IDLE = [
        'img/2_character_pepe/1_idle/long_idle/I-11.png',
        'img/2_character_pepe/1_idle/long_idle/I-12.png',
        'img/2_character_pepe/1_idle/long_idle/I-13.png',
        'img/2_character_pepe/1_idle/long_idle/I-14.png',
        'img/2_character_pepe/1_idle/long_idle/I-15.png',
        'img/2_character_pepe/1_idle/long_idle/I-16.png',
        'img/2_character_pepe/1_idle/long_idle/I-17.png',
        'img/2_character_pepe/1_idle/long_idle/I-18.png',
        'img/2_character_pepe/1_idle/long_idle/I-19.png',
        'img/2_character_pepe/1_idle/long_idle/I-20.png',
    ];
    
    offset = {
        top: 120,
        left: 30,
        right: 30,
        bottom: 5
    };

    world;
    time;
    characterIsDeadGameOver = false;
    characterWinGame = false;
    lastActionTime;
    buttons = true;
    shortIdleCharacter = setInterval(this.shortIdleAnimation(), 500);
    longIdleCharacter = setInterval(this.longIdleAnimation(), 500);

    constructor(world) {
        super().loadImage('img/2_character_pepe/2_walk/W-21.png');
        this.world = world;
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.loadImages(this.IMAGES_DEAD);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_LONG_IDLE);
        this.applyGravity(140);
        this.animate();
        this.characterIdleAnimation();
        this.characterCheckTrue();
    }

    /**
     * Handles the animation cycle for the character.
     */
    animate() {
        this.keyEventAnimation();
        this.characterAnimation();
    }
    
    /**
     * Sets up an interval to handle key events for character movement and actions.
     */
    keyEventAnimation() {
        setStoppableInterval(() => {
            this.world.sound.walking_sound.pause();
            this.characterWalkRight();
            this.characterWalkLeft();
            this.characterJump();
            this.world.camera_x = -this.x + 100;
        }, 1000/60);
    }

    /**
     * Sets up an interval to update the character's animation states.
     */
    characterAnimation() {
        this.characterPepe = setStoppableInterval(() => {
            this.characterIsDead();
            this.characterIsHurt();
            this.characterIsAboveGround();
            this.characterIsWalking();
            this.getTimeIdle();
            this.getTimeAction();
            this.noButtonPressed();
        }, 50);
    }

    /**
     * Handles character idle function
     */
    characterIdleAnimation() {
        setInterval(() => {
            this.characterIdle();
        }, 500);
    }

    /**
     * Handles character movement to the right if the right key is pressed. 
     */
    characterWalkRight() {
        if(this.world.keyboard.keyboardRIGHT && this.x < this.world.level.level_end_x) {
            this.anotherDirection = false;
            this.moveRight();
            if(!this.world.sound.playSound) {
                this.world.sound.walking_sound.play();
            }
        }
    }

    /**
     * Handles character movement to the left if the left key is pressed.
     */
    characterWalkLeft() {
        if(this.world.keyboard.keyboardLEFT && this.x > 0) {
            this.anotherDirection = true;
            this.moveLeft(); 
            if(!this.world.sound.playSound) {
                this.world.sound.walking_sound.play();
            }
        }
    }    
    
    /**
     * Handles character jumping if the up key is pressed, the character is not above ground, and it has energy.
     * 
     */
    characterJump() {
        if(this.world.keyboard.keyboardUP && !this.isAboveGround() && this.energy > 0) {
            this.jump();
            if(!this.world.sound.playSound) {
                this.world.sound.jumping_sound.play();
            }
        }
    }

    /**
     * Checks if the character is dead. If so, it plays the dead animation and initiates falling.
     */
    characterIsDead() {
        if(this.isDead() ) {
            this.playAnimation(this.IMAGES_DEAD)
            this.fallDown();
            this.characterIsDeadGameOver = true;
        }
    }

    characterCheckTrue() {
        this.checkStatusAni = setInterval(() => {
            this.characterIsDeadGameOver;
            if(this.characterIsDeadGameOver) {
                clearInterval(this.checkStatusAni);
                this.world.gameOverScreen();
            }
        }, 200);
    }

    /**
     * Checks if the character is hurt. If so, it plays the hurt animation.
     */
    characterIsHurt() {
        if(this.isHurt()) {
            this.playAnimation(this.IMAGES_HURT);
            if(!this.world.sound.playSound) {
                this.world.sound.character_hurt.play();
            }
        }
    }

    /**
     * Checks if the character is above the ground. If so, it plays the jumping animation.
     */
    characterIsAboveGround() {
        if(this.isAboveGround()) {
            this.playAnimation(this.IMAGES_JUMPING);
            if(this.y > 95) {
                this.loadImage('img/2_character_pepe/3_jump/J-39.png');
            }
        }
    }

    /**
     * Checks if the character is walking (either left or right). If so, it plays the walking animation.
     */
    characterIsWalking() {
        if(this.world.keyboard.keyboardRIGHT || this.world.keyboard.keyboardLEFT) {
            clearInterval(this.shortIdleCharacter);
            clearInterval(this.longIdleCharacter);
            this.playAnimation(this.IMAGES_WALKING);
        } 
    }

    /**
     * Sets the initial time when no buttons are pressed.
     */
    getTimeIdle() {
        if(!this.buttons) {
            this.time = new Date().getTime();
        }
    }

    /**
     *  Sets the time of the last action when buttons are pressed.
     */
    getTimeAction() {
        if(this.buttons) {
            this.lastActionTime = new Date().getTime();
        }
    }

    /**
     * Checks if any movement buttons are pressed and updates the button status.
     */
    noButtonPressed() {
        if(!this.world.keyboard.keyboardRIGHT && !this.world.keyboard.keyboardLEFT && !this.world.keyboard.keyboardUP && !this.world.keyboard.keyboardD) {
            this.buttons = false;
        } else {
            this.buttons = true;
        }
    }

    /**
     * Determines if the character is idle and triggers idle animations based on time.
     */
    characterIdle() {
        if(this.time - this.lastActionTime < 7000 && this.time - this.lastActionTime > 4000) {
            this.shortIdleAnimation();
        } else if(this.time - this.lastActionTime > 8000) {
            this.longIdleAnimation();
        }
    }
    
    /**
     * This function plays the short idle animation.
     */
    shortIdleAnimation() {
        this.playAnimation(this.IMAGES_IDLE);
    }

    /**
     * This function plays the long idle animation.
     */
    longIdleAnimation() {
        clearInterval(this.shortIdleCharacter);
        this.playAnimation(this.IMAGES_LONG_IDLE);
    }
}