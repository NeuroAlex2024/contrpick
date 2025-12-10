(function() {
  const canvas = document.createElement('canvas');
  canvas.id = 'theme-bg-canvas';
  document.body.appendChild(canvas);

  const overlay = document.createElement('div');
  overlay.id = 'theme-bg-overlay';
  document.body.appendChild(overlay);

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let lastScrollY = window.scrollY;
  let scrollSpeed = 0;

  // Configuration
  const particleCount = 100;
  const colors = ['#b73a3a', '#ff4d4d', '#c9a86a', '#ff9900']; // Dota Red & Gold

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.reset();
      // Start at random positions initially
      this.y = Math.random() * height;
    }

    reset() {
      this.x = Math.random() * width;
      this.y = height + Math.random() * 100;
      this.size = Math.random() * 3 + 1;
      this.speedY = Math.random() * 1 + 0.2;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.opacity = Math.random() * 0.5 + 0.1;
      this.fade = Math.random() * 0.01 + 0.002;
    }

    update() {
      // Natural rising
      this.y -= this.speedY;
      this.x += this.speedX;

      // Scroll interaction: Parallax
      // If we scroll down (current > last), we are moving "down" the page.
      // Visual effect: The background should move up slightly (or down?).
      // Usually background moves slower. content moves up.
      // So if content moves up by delta, background should move up by delta * 0.5.
      // Since canvas is fixed, we simulate this by shifting particles.

      // Let's make it simple: Velocity based on scroll speed
      // If we scroll fast, particles streak?
      // Or just simple parallax shift.

      // We will handle parallax in the global draw or just let them rise and add a small scroll offset factor

      this.opacity -= this.fade;

      if (this.y < -50 || this.opacity <= 0) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function init() {
    resize();
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
    animate();
  }

  function animate() {
    // Calculate scroll speed for dynamic effects
    const currentScrollY = window.scrollY;
    const delta = currentScrollY - lastScrollY;
    scrollSpeed = delta;
    lastScrollY = currentScrollY;

    // Clear and draw background
    ctx.clearRect(0, 0, width, height);

    // Draw base gradient (Dota style dark radial)
    // We recreate the CSS gradient here for smoother blending
    const gradient = ctx.createRadialGradient(width/2, height * 0.4, 0, width/2, height * 0.8, width);
    gradient.addColorStop(0, '#1b2228');
    gradient.addColorStop(0.6, '#0e1012');
    gradient.addColorStop(1, '#000000');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Draw Particles
    particles.forEach(p => {
      // Apply parallax shift to position for this frame
      // When scrolling down (delta > 0), everything moves up.
      // We want background to move up slower.
      // So effectively we shift particles DOWN relative to their "world" position?
      // No, if the canvas is fixed, the particles are "fixed" in viewport.
      // To simulate them being "behind", when we scroll down, they should move UP but slower than text.
      // Text moves up at speed of scroll.
      // So particles should move up at speed * 0.5.
      // Since they are fixed, they don't move at all.
      // So we need to manually move them UP by scroll * 0.5.
      // Wait, if they are fixed, they stay on screen.
      // To simulate parallax depth, they should appear to scroll.

      // Actually, a cool "scrolling animation" might mean they react to the movement.
      // Let's add the scrollSpeed to the y position temporarily or permanently?

      // Let's just make them rise. And maybe wind blows them?

      // Simple parallax: Shift all particles based on total scrollY
      // But we need to be careful about wrapping.

      // Let's try just modifying speed based on scroll speed.
      // If scrolling down, particles appear to move up faster.
      p.y -= scrollSpeed * 0.2; // Parallax factor

      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  init();

})();
