class Statusbar extends MovableObject {

    constructor() {
        super();
    }
   
     /**
     *  Sets the statusbar percentage and updates the image based on the statusbar level.
     * @param {number, array} percentage - The statusbar percentage to set, imageArray
     */
    setValueStatusBar(value, imgArray) {
        let path = imgArray[this.resolveImageIndex(value)];
        this.img = this.imageCache[path];
    } 
    
    /**
     * Resolves the index of the image based on the current percentage.
     * @param {number} value - The value (collectedBottles or percentage) to determine the index.
     * @returns {number} - The index corresponding to the to the value.
     */
    resolveImageIndex(imgValue) {
        if(imgValue == 10) {
            return 5;
        } else if(imgValue > 8) {
            return 4;
        } else if(imgValue > 6) {
            return 3;
        } else if(imgValue > 4) {
            return 2;
        } else if(imgValue > 2) {
            return 1;
        } else {
            return 0;
        }
    }
}