class ThrowableObject extends MovableObject {
    IMAGES_FLYING_BOTTLE = [
        'img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png'
    ];

    IMAGE_SPLASH_BOTTLE = [
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/1_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/2_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/3_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/4_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/5_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/6_bottle_splash.png'
    ];

    offset = {
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
    };
    
    constructor(x,y) {
        super().loadImage('img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png');
        this.loadImages(this.IMAGES_FLYING_BOTTLE);
        this.loadImages(this.IMAGE_SPLASH_BOTTLE);
        this.x = x;
        this.y = y;
        this.height = 60;
        this.width = 60;
        this.throw();
        this.salsaBottleIsFlying();
        this.applyGravity(370);
    }

    /**
     * Initiates the throw action by setting upward speed and applying gravity.
     */
    throw() {
        this.speedY = 25;
        this.throwInterval();
    }

    /**
     * Handles the horizontal movement of the thrown bottle, moving it to the right (x).
     */
    throwInterval() {
        this.animateThrowBottle = setStoppableInterval(() => {
            if(this.y < 360) {
            this.x += 10;}
        }, 25); 
    }
    
    /**
     * Plays the animation for the flying bottle while it's still airborne.
     */
    salsaBottleIsFlying() {
        this.animateFlyingBottle = setStoppableInterval(() => {
            if(this.y < 360) {
             this.playAnimation(this.IMAGES_FLYING_BOTTLE);
            } 
        }, 100); 
    }

    /**
     * Plays the splash animation when the bottle hits the ground.
     */
    salsaBottleSplash() {
            this.playAnimation(this.IMAGE_SPLASH_BOTTLE);
    }
}