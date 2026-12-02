class Score {
    score = 0;

    constructor(ctx) {
      this.ctx = ctx;
      this.x = 300;
      this.y = 40;
    }

   // draws the score on the canvas
   drawScore() {
      let score = 'Score :  ' + this.score;
      this.ctx.font = "36px cowboy";
      this.ctx.fillStyle = "#f2a409";
      this.ctx.fillText(score, this.x, this.y);
    }
}
