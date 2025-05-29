class Gamescreen extends DrawableObject {
    world;

    IMAGES_BUTTONS = [
        'img/12_mobile_button/arrow-left.png',
        'img/12_mobile_button/arrow-right.png',
        'img/12_mobile_button/arrow-jump.png',
        'img/12_mobile_button/button-d.png',
        'img/9_intro_outro_screens/game_over/game over.png',
        'img/9_intro_outro_screens/win/won_2.png',
        'img/9_intro_outro_screens/win/won_1.png',
        'img/9_intro_outro_screens/game_over/lost_game_over.png'
    ]

    IMAGE_START_SCREEN = 'img/9_intro_outro_screens/start/startscreen_2.png';

    constructor(world) {
        super();
        this.world = world;
        this.loadImage(this.IMAGE_START_SCREEN);
        this.loadImages(this.IMAGES_BUTTONS);
    }

    /**
     * Draws text for the control buttons on the canvas.
     * @param {CanvasRenderingContext2D} ctx - The canvas context for drawing.
     */
    drawText(ctx) {
        ctx.fillStyle = '#FFCD19'; 
        ctx.font = '30px cowboy';
        ctx.fillText('walk left', 80, 44);
        ctx.fillText('walk right', 80, 88);
        ctx.fillText('jump', 300, 44);
        ctx.fillText('throw', 300, 88);
    }
}