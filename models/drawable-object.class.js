class DrawableObject {
    x = 120;
    y = 280;
    img;
    imageCache = {};
    currentImage = 0;
    width = 100;
    height = 150;

    /**
     * Loads a single image from the specified path and assigns it to this.img.
     * @param {string} path - The path to the image file.
     */
    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    /**
     * Draw function
     * @param {CanvasRenderingContext2D} ctx - The canvas context for drawing.
     */
    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
    }

    /**
     * This function loads multiple images from an array of paths and stores them in an image cache.
     * @param {string} arr - An array of image file paths.
     */
    loadImages(arr) {
        arr.forEach(path => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }
}