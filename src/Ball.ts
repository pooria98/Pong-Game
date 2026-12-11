export class Ball {
  positionX: number;
  positionY: number;
  radius: number;
  color: string = "#fff";
  velocityX: number = -300;
  velocityY: number = Math.floor(Math.random() * 300 - 150);

  constructor(x: number, y: number, radius: number) {
    this.positionX = x;
    this.positionY = y;
    this.radius = radius;
  }

  update(deltaTime: number, gameHeight: number) {
    this.positionX += this.velocityX * deltaTime;
    this.positionY += this.velocityY * deltaTime;

    if (this.positionY - this.radius <= 0) {
      this.positionY = this.radius;
      this.velocityY = Math.abs(this.velocityY);
    }
    if (this.positionY + this.radius >= gameHeight) {
      this.positionY = gameHeight - this.radius;
      this.velocityY = -Math.abs(this.velocityY);
    }
  }

  render(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.positionX, this.positionY, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ball.ts
  reset(x: number, y: number, direction: number) {
    this.positionX = x;
    this.positionY = y;
    this.velocityX = 300 * direction;
    this.velocityY = Math.floor(Math.random() * 300 - 150);
  }
}
