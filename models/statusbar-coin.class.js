class StatusbarCoin extends Statusbar {
    IMAGES_STATUS_COINS = [
        'img/7_statusbars/1_statusbar/1_statusbar_coin/blue/0.png',
        'img/7_statusbars/1_statusbar/1_statusbar_coin/blue/20.png',
        'img/7_statusbars/1_statusbar/1_statusbar_coin/blue/40.png',
        'img/7_statusbars/1_statusbar/1_statusbar_coin/blue/60.png',
        'img/7_statusbars/1_statusbar/1_statusbar_coin/blue/80.png',
        'img/7_statusbars/1_statusbar/1_statusbar_coin/blue/100.png'
    ];

    collectedCoins = 0;

    constructor() {
        super();
        this.loadImages(this.IMAGES_STATUS_COINS);
        this.x = 40;
        this.y = 100;
        this.width = 200;
        this.height = 60;
        this.setCollectedCoins(0);
    } 

     /**
     * Sets the number of collected coins and updates the image based on this value.
     * @param {number} collectedCoins - The current count of collected coins.
     */
     setCollectedCoins(collectedCoins) {
        this.collectedCoins = collectedCoins;
        this.setValueStatusBar(this.collectedCoins, this.IMAGES_STATUS_COINS)
    }
}