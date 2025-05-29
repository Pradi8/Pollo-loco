class StatusbarHealth extends Statusbar {
     IMAGES_HEALTH = [
        'img/7_statusbars/1_statusbar/2_statusbar_health/blue/0.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/blue/20.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/blue/40.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/blue/60.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/blue/80.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/blue/100.png'
    ];

    percentage = 10;

    constructor() {
        super();
        this.loadImages(this.IMAGES_HEALTH);
        this.x = 40;
        this.y = 0;
        this.width = 200;
        this.height = 60;
        this.setPercentage(10);
    }

    /**
     * Updates the health percentage and adjusts the status bar display accordingly.
     * @param {number} percentage - The new percentage value to be set for the health status.
     */
    setPercentage(percentage) {
        this.percentage = percentage;
        this.setValueStatusBar(this.percentage, this.IMAGES_HEALTH)
    }
}