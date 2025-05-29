class StatusbarBottles extends Statusbar {
    IMAGES_BOTTLE = [
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/0.png',
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/20.png',
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/40.png',
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/60.png',
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/80.png',
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/100.png'
    ];

    collectedBottles = 0;

    constructor() {
        super();
        this.loadImages(this.IMAGES_BOTTLE);
        this.x = 40;
        this.y = 50;
        this.width = 200;
        this.height = 60;
        this.setCollectedBottles(0);
    }

    /**
     * Sets the number of collected bottles and updates the image based on this value.
     * @param {number} collectedBottles - The current count of collected bottles.
     */
    setCollectedBottles(collectedBottles) {
        this.collectedBottles = collectedBottles;
        this.setValueStatusBar(this.collectedBottles, this.IMAGES_BOTTLE)
    }
}