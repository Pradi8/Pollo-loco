class Smallchicken extends MovableObject {
    height = 50;
    width = 60;
    y = 380;

    IMAGES_WALKING_SMALL = [
                                'img/3_enemies_chicken/chicken_small/1_walk/1_w.png',
                                'img/3_enemies_chicken/chicken_small/1_walk/2_w.png',
                                'img/3_enemies_chicken/chicken_small/1_walk/3_w.png'
    ];

    IMAGES_SMALL_CHICKEN_DEAD = [
                                'img/3_enemies_chicken/chicken_small/2_dead/dead.png'
                            
    ];

    constructor() {
        super().loadImage('img/3_enemies_chicken/chicken_small/1_walk/1_w.png');
        this.loadImages(this.IMAGES_WALKING_SMALL);
        this.x = 1900 + Math.random() * 500; 
        this.speed = 0.11 + Math.random() * 0.20;
        this.applyGravity(370);
        this.animateSmallChicken();
        this.smallChickenDefeated = false;
    }

    /**
     * Animates the small chicken by playing its animation, moving it to the left, and allowing it to jump.
     */
    animateSmallChicken() {
        this.playAnimationSmallChicken();
        this.moveLeftSmallChicken();
        this.jumpChicken();
    }

    /**
     * Initiates the jumping behavior for the small chicken.
     */
    jumpChicken() {
        this.smallChickenJump = setStoppableInterval(() => {
            setTimeout(() => {
                this.speedY = 40;
            }, 3000);
        }, 2000);
    }

    /**
     * Moves the small chicken to the left by repeatedly calling the moveLeft function.
     */
    moveLeftSmallChicken() {
        this.moveSmallChicken = setStoppableInterval(() => {
            this.moveLeft();
        }, 1000/60);
    }

    /**
     * Plays the walking animation for the small chicken.
     */
    playAnimationSmallChicken() {
        this.animateSmallChicken = setStoppableInterval(() => {
            this.playAnimation(this.IMAGES_WALKING_SMALL);
        }, 100);
    }
}