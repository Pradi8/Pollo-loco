class Chicken extends MovableObject {
    height = 70;
    width = 80;
    y = 360;

    IMAGES_WALKING = [  
        'img/3_enemies_chicken/chicken_normal/1_walk/1_w.png', 
        'img/3_enemies_chicken/chicken_normal/1_walk/2_w.png',
        'img/3_enemies_chicken/chicken_normal/1_walk/3_w.png'
    ];

    offset = {
        top: 5,
        left: 5,
        right: 5,
        bottom: 5
    };

    IMAGE_CHICKEN_DEAD = 'img/3_enemies_chicken/chicken_normal/2_dead/dead.png';

    constructor() {
        super().loadImage('img/3_enemies_chicken/chicken_normal/1_walk/1_w.png');
        this.loadImages(this.IMAGES_WALKING);
        this.x = 1400 + Math.random() * 500; 
        this.speed  = 0.15 + Math.random() * 0.25;
        this.animate();
        this.defeated = false;
    }

    /**
     * Calls the animate method for the chicken object.
     */
    animate() {
        this.moveLeftChicken();
        this.playAnimationChicken();
    }

    /**
     * Sets an interval to continuously move the chicken to the left.
     */
    moveLeftChicken() {
        this.moveChicken = setStoppableInterval(() => {
            this.moveLeft();
        }, 1000/60);
    }

    /**
     * Sets an interval to continuously play the chicken's walking animation.
     */
    playAnimationChicken() {
        this.animateChicken = setStoppableInterval(() => {
            this.playAnimation(this.IMAGES_WALKING);
        }, 100);
    }
 }