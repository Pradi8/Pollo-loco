class Timer {

   // Stores the number of seconds that have passed
    secondsPassed = 0;

   constructor(ctx) {
      this.ctx = ctx;
      this.x = 450;
      this.y = 40;
    }

   // Starts the timer and increases secondsPassed every second
   startTimer() {
        this.timer = setInterval(() => {
            this.secondsPassed++;
        }, 1000);
     }

   // Stops the timer by clearing the interval
   stopTimer() {
        clearInterval(this.timer);
     }

   // draws the timer on the canvas in the format MM:SS  
   drawTimer() {
      let minutes = Math.floor(this.secondsPassed / 60);
      let seconds = this.secondsPassed % 60;
      let time = 'Time :  ' + `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
      this.ctx.font = "36px cowboy";
      this.ctx.fillStyle = "#f2a409";
      this.ctx.fillText(time, this.x, this.y);
    }
}