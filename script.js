function mostrarSorpresa() {
  document.getElementById('sorpresa').classList.remove('hidden');
  document.getElementById('modal').classList.remove('hidden');
}

function cerrarModal() {
  document.getElementById('modal').classList.add('hidden');
}

// Corazones animados
const canvas = document.getElementById('corazones');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let corazones = [];

class Corazon {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + 10;
    this.size = Math.random() * 10 + 10;
    this.speedY = Math.random() * 1 + 0.5;
    this.opacity = Math.random();
    this.color = `rgba(255, 105, 180, ${this.opacity})`;
  }

  update() {
    this.y -= this.speedY;
  }

  draw() {
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.bezierCurveTo(this.x + this.size / 2, this.y - this.size / 2,
                      this.x + this.size, this.y + this.size / 3,
                      this.x, this.y + this.size);
    ctx.bezierCurveTo(this.x - this.size, this.y + this.size / 3,
                      this.x - this.size / 2, this.y - this.size / 2,
                      this.x, this.y);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

function handleCorazones() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (corazones.length < 100) {
    corazones.push(new Corazon());
  }

  for (let i = 0; i < corazones.length; i++) {
    corazones[i].update();
    corazones[i].draw();
    if (corazones[i].y < -20) {
      corazones.splice(i, 1);
      i--;
    }
  }
}

function animate() {
  handleCorazones();
  requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
