class Endboss extends MovableObject {
    height = 400;
    width = 300;
    y = 50;

    IMAGES_ENDBOSS_WALK = [
        'img/4_enemie_boss_chicken/1_walk/G1.png',
        'img/4_enemie_boss_chicken/1_walk/G2.png',
        'img/4_enemie_boss_chicken/1_walk/G3.png',
        'img/4_enemie_boss_chicken/1_walk/G4.png',
    ]
    
    IMAGES_ENDBOSS_HURT = [
        'img/4_enemie_boss_chicken/4_hurt/G21.png',
        'img/4_enemie_boss_chicken/4_hurt/G22.png',
        'img/4_enemie_boss_chicken/4_hurt/G23.png'
    ];

    IMAGES_ENDBOSS_ALERT = [
        'img/4_enemie_boss_chicken/2_alert/G5.png',
        'img/4_enemie_boss_chicken/2_alert/G6.png',
        'img/4_enemie_boss_chicken/2_alert/G7.png',
        'img/4_enemie_boss_chicken/2_alert/G8.png',
        'img/4_enemie_boss_chicken/2_alert/G9.png',
        'img/4_enemie_boss_chicken/2_alert/G10.png',
        'img/4_enemie_boss_chicken/2_alert/G11.png',
        'img/4_enemie_boss_chicken/2_alert/G12.png'
    ]

    IMAGES_ENDBOSS_ATTACK = [
        'img/4_enemie_boss_chicken/3_attack/G13.png',
        'img/4_enemie_boss_chicken/3_attack/G14.png',
        'img/4_enemie_boss_chicken/3_attack/G15.png',
        'img/4_enemie_boss_chicken/3_attack/G16.png',
        'img/4_enemie_boss_chicken/3_attack/G17.png',
        'img/4_enemie_boss_chicken/3_attack/G18.png',
        'img/4_enemie_boss_chicken/3_attack/G19.png',
        'img/4_enemie_boss_chicken/3_attack/G20.png',
    ];

    IMAGE_ENDBOSS_DEAD = [
        'img/4_enemie_boss_chicken/5_dead/G24.png',
        'img/4_enemie_boss_chicken/5_dead/G25.png',
        'img/4_enemie_boss_chicken/5_dead/G26.png'
    ]

    offset = {
        top: 65,
        left: 30,
        right: 30,
        bottom: 10
    };

    bottleHit = false;
    endbossDead = false;

    constructor() {
        super().loadImage('img/4_enemie_boss_chicken/2_alert/G5.png');
        this.loadImages(this.IMAGES_ENDBOSS_ALERT);
        this.loadImages(this.IMAGES_ENDBOSS_HURT);
        this.loadImages(this.IMAGES_ENDBOSS_ATTACK);
        this.loadImages(this.IMAGE_ENDBOSS_DEAD);
        this.loadImages(this.IMAGES_ENDBOSS_WALK);
        this.x = 2500; 
        this.speed = 0.11 + Math.random() * 0.60;
        this.applyGravity(40);
        this.jumpEndboss();
    }

     /**
     * Checks if the endboss is hurt. If so, it plays the hurt animation.
     */
     endbossIsHurt() {
        if(this.isHurt()) {
            this.playAnimation(this.IMAGES_ENDBOSS_HURT);
        }
    }
    
    /**
     * Endboss move left function
     */
    endbossMoveLeft() {
        this.x -= 80;
        setTimeout(() => {
            this.x += 15;
        }, 2000);
    }

     /**
     * Initiates the jumping behavior for the small chicken.
     */
     jumpEndboss() {
        this.endbossJump = setStoppableInterval(() => {
            setTimeout(() => {
                this.speedY = 35;
            }, 2000);
        }, 5000);
    }

    /**
     * Endboss dead animation
     */
    endbossDeadAnimation() {
        this.playAnimation(this.IMAGE_ENDBOSS_DEAD);
    }
}