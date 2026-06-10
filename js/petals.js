/* js/petals.js */

class FlowerPetals {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    
    this.ctx = this.canvas.getContext('2d');
    this.petals = [];
    this.maxPetals = 45; // balanced for aesthetic beauty and high performance
    
    this.colors = {
      rose: [
        { r: 128, g: 0, b: 32, a: 0.8 },      /* maroon */
        { r: 165, g: 42, b: 42, a: 0.7 },     /* reddish brown */
        { r: 78, g: 0, b: 16, a: 0.85 }       /* deep maroon */
      ],
      marigold: [
        { r: 212, g: 175, b: 55, a: 0.85 },   /* metallic gold */
        { r: 230, g: 140, b: 10, a: 0.8 },    /* orange */
        { r: 243, g: 229, b: 171, a: 0.85 }   /* light gold */
      ]
    };

    this.init();
  }

  init() {
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());

    // Populate initial petals
    for (let i = 0; i < this.maxPetals; i++) {
      this.petals.push(this.createPetal(true));
    }

    this.animate();
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createPetal(randomY = false) {
    const isRose = Math.random() > 0.5;
    const colorOptions = isRose ? this.colors.rose : this.colors.marigold;
    const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];

    return {
      x: Math.random() * this.canvas.width,
      y: randomY ? Math.random() * this.canvas.height : -20,
      size: Math.random() * 8 + 6,
      speedY: Math.random() * 1.2 + 0.6,
      speedX: Math.random() * 0.8 - 0.4,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 1.5 - 0.75,
      windOscillation: Math.random() * 2 + 1,
      windFrequency: Math.random() * 0.005 + 0.002,
      time: Math.random() * 100,
      type: isRose ? 'rose' : 'marigold',
      color: `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`
    };
  }

  drawPetal(petal) {
    this.ctx.save();
    this.ctx.translate(petal.x, petal.y);
    this.ctx.rotate((petal.rotation * Math.PI) / 180);
    this.ctx.fillStyle = petal.color;
    
    // Draw organic leaf shape
    this.ctx.beginPath();
    if (petal.type === 'rose') {
      // Rose petal (rounder oval base with small tip)
      this.ctx.moveTo(0, -petal.size);
      this.ctx.bezierCurveTo(petal.size * 1.2, -petal.size * 0.6, petal.size * 1.2, petal.size * 0.6, 0, petal.size);
      this.ctx.bezierCurveTo(-petal.size * 1.2, petal.size * 0.6, -petal.size * 1.2, -petal.size * 0.6, 0, -petal.size);
    } else {
      // Marigold petal (slender flower leaf shape)
      this.ctx.moveTo(0, -petal.size);
      this.ctx.quadraticCurveTo(petal.size * 0.6, -petal.size * 0.2, petal.size * 0.3, petal.size);
      this.ctx.quadraticCurveTo(0, petal.size * 1.2, -petal.size * 0.3, petal.size);
      this.ctx.quadraticCurveTo(-petal.size * 0.6, -petal.size * 0.2, 0, -petal.size);
    }
    
    this.ctx.fill();
    this.ctx.restore();
  }

  updatePetal(petal) {
    petal.time += petal.windFrequency;
    
    // Fall and wind drift
    petal.y += petal.speedY;
    petal.x += petal.speedX + Math.sin(petal.time) * (petal.windOscillation / 2);
    petal.rotation += petal.rotationSpeed;

    // Reset petal if off screen
    if (petal.y > this.canvas.height + 20 || petal.x < -20 || petal.x > this.canvas.width + 20) {
      Object.assign(petal, this.createPetal(false));
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = 0; i < this.petals.length; i++) {
      const petal = this.petals[i];
      this.updatePetal(petal);
      this.drawPetal(petal);
    }

    requestAnimationFrame(() => this.animate());
  }
}

// Instantiate falling petals on page load
document.addEventListener('DOMContentLoaded', () => {
  new FlowerPetals('petals-canvas');
});
