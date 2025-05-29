class Coin extends MovableObject {
    IMAGES_COIN = [
        'img/8_coin/coin_1.png',
        'img/8_coin/coin_2.png'
    ];

    offset = {
        top: 45,
        left: 40,
        right: 40,
        bottom: 45
    };

    constructor(x, y) {
        super().loadImage('img/8_coin/coin_1.png');
        this.loadImages(this.IMAGES_COIN);
        this.x = x;
        this.y = y;    
        this.width = 130;
        this.height = 130;
        this.animateCoins();
    }

    /**
     * Calls the animate method for the coin object.
     */
    animateCoins() {
        this.showCoins = setStoppableInterval(() => {
            this.playAnimation(this.IMAGES_COIN);
        }, 300);
    }
}