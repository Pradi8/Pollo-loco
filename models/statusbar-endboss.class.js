class StatusbarEndboss extends Statusbar {
    IMAGES_STATUS_ENDBOSS = [
         'img/7_statusbars/2_statusbar_endboss/blue/blue0.png',
         'img/7_statusbars/2_statusbar_endboss/blue/blue20.png',
         'img/7_statusbars/2_statusbar_endboss/blue/blue40.png',
         'img/7_statusbars/2_statusbar_endboss/blue/blue60.png',
         'img/7_statusbars/2_statusbar_endboss/blue/blue80.png',
         'img/7_statusbars/2_statusbar_endboss/blue/blue100.png'       
    ];

    percentageEndboss = 10;

    constructor() {
        super();
        this.loadImages(this.IMAGES_STATUS_ENDBOSS);
        this.x = 470;
        this.y = 55;
        this.width = 200;
        this.height = 60;
        this.setPercentageEndboss(10);
    }

    /**
     * Sets the health percentage of the endboss and updates the status bar.
     * @param {number} percentageEndboss - The new health percentage of the endboss.
     */
    setPercentageEndboss(percentageEndboss) {
        this.percentageEndboss = percentageEndboss;
        this.setValueStatusBar(this.percentageEndboss, this.IMAGES_STATUS_ENDBOSS);
    }
}