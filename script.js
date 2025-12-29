document.addEventListener('DOMContentLoaded', () => {
    // Card Flip Logic
    const card = document.querySelector('.card');
    card.addEventListener('click', (e) => {
        if (window.getSelection().toString().length > 0) {
            return;
        }
        card.classList.toggle('is-flipped');
    });

    // Fireworks Logic
    const canvas = document.getElementById('fireworks-canvas');
    const ctx = canvas.getContext('2d');
    
    let w = window.innerWidth;
    let h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;

    const fireworks = [];
    const particles = [];

    class Firework {
        constructor() {
            this.x = Math.random() * w;
            this.y = h;
            this.sx = Math.random() * 3 - 1.5;
            this.sy = Math.random() * -3 - 4; // Initial upward speed
            this.size = 2;
            this.hue = Math.random() * 360;
            this.shouldExplode = false;
        }

        update() {
            this.x += this.sx;
            this.y += this.sy;
            this.sy += 0.05; // Gravity

            // Explode when it reaches peak or slows down enough
            if (this.sy >= -1) {
                this.shouldExplode = true;
            }
        }

        draw() {
            ctx.fillStyle = `hsl(${this.hue}, 100%, 50%)`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    class Particle {
        constructor(x, y, hue) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 2 + 1;
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 3 + 1;
            this.sx = Math.cos(angle) * speed;
            this.sy = Math.sin(angle) * speed;
            this.hue = hue;
            this.alpha = 1;
            this.decay = Math.random() * 0.015 + 0.01;
        }

        update() {
            this.x += this.sx;
            this.y += this.sy;
            this.sy += 0.05; // Gravity
            this.alpha -= this.decay;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = `hsl(${this.hue}, 100%, 50%)`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    function createParticles(x, y, hue) {
        const particleCount = 50;
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle(x, y, hue));
        }
    }

    function animate() {
        // Create trails effect
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // Semi-transparent black for trails
        ctx.fillRect(0, 0, w, h);

        // Add new firework randomly
        if (Math.random() < 0.05) {
            fireworks.push(new Firework());
        }

        // Update and draw fireworks
        for (let i = fireworks.length - 1; i >= 0; i--) {
            fireworks[i].update();
            fireworks[i].draw();

            if (fireworks[i].shouldExplode) {
                createParticles(fireworks[i].x, fireworks[i].y, fireworks[i].hue);
                fireworks.splice(i, 1);
            }
        }

        // Update and draw particles
        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();

            if (particles[i].alpha <= 0) {
                particles.splice(i, 1);
            }
        }

        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w;
        canvas.height = h;
    });

    animate();
});
