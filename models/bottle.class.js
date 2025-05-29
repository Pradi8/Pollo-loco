class Bottle extends MovableObject {
    IMAGES_SALSA_BOTTLE = [
        'img/6_salsa_bottle/1_salsa_bottle_on_ground.png',
        'img/6_salsa_bottle/2_salsa_bottle_on_ground.png'
    ];

    offset = {
        top: 5,
        left: 10,
        right: 15,
        bottom: 5
    };

    constructor(x, y) {
        super().loadImage('img/6_salsa_bottle/1_salsa_bottle_on_ground.png');
        this.loadImages(this.IMAGES_SALSA_BOTTLE);
        this.x = x;
        this.y = y;    
        this.width = 60;
        this.height = 60;
        this.animateSalsaBottle();
    }

    /**
     * Calls the animate method for the salsabottle object.
     */
    animateSalsaBottle() {
        this.salsaBottle = setStoppableInterval(() => {
            this.playAnimation(this.IMAGES_SALSA_BOTTLE);
        }, 300);
    }
}