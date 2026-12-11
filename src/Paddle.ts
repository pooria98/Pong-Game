export class Paddle {
  positionX: number;
  positionY: number;
  width: number;
  height: number;
  color: string = "#fff";
  speed: number = 400;
  score: number = 0;

  constructor(x: number, y: number, width: number, height: number) {
    this.positionX = x;
    this.positionY = y;
    this.width = width;
    this.height = height;
  }

  update(deltaTime: number, direction: number, gameHeight: number): void {
    this.positionY += direction * this.speed * deltaTime;
    const minY = 0;
    const maxY = gameHeight - this.height;
    this.positionY = Math.max(minY, Math.min(this.positionY, maxY));
  }

  render(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.positionX, this.positionY, this.width, this.height);
  }
}
