let particles = [];
let stars = [];
let ripples = [];
let chime;

function setup() {
  createCanvas(windowWidth, windowHeight);

  colorMode(HSB);
  noStroke();

  // Background stars
  for (let i = 0; i < 250; i++) {

    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 3),
      brightness: random(60, 100)
    });
  }
  chime = loadSound(
  "https://cdn.freesound.org/previews/635/635107_11861866-lq.mp3"
);

  // Floating particles
  for (let i = 0; i < 120; i++) {

    particles.push({

      x: random(width),
      y: random(height),

      vx: random(-1.2, 1.2),
      vy: random(-1.2, 1.2),
      size: random(2, 5),

      hue: random(180, 260)
    });
  }
}

function draw() {

  background(230, 40, 5, 0.15);

  // Draw stars
  for (let star of stars) {

    fill(60, 10, star.brightness, 0.8);

    circle(star.x, star.y, star.size);
  }
for (let ripple of ripples) {

  noFill();

  stroke(200, 20, 100, ripple.alpha);

  circle(
    ripple.x,
    ripple.y,
    ripple.radius
  );

  ripple.radius += 6;

  ripple.alpha -= 0.3;
}

noStroke();
  ripples = ripples.filter(ripple => ripple.alpha > 0);
  
  // Draw particles
  for (let particle of particles) {

    // Cursor attraction
    let dx = mouseX - particle.x;
    let dy = mouseY - particle.y;

    particle.vx += dx * 0.00018;
    particle.vy += dy * 0.00018;

    // Friction for smooth motion
particle.vx *= 0.97;
particle.vy *= 0.97;

// Limit maximum speed
particle.vx = constrain(particle.vx, -4, 4);
particle.vy = constrain(particle.vy, -4, 4);
    // Movement
    particle.x += particle.vx;
    particle.y += particle.vy;

    // Screen wrapping
    if (particle.x > width) particle.x = 0;
    if (particle.x < 0) particle.x = width;

    if (particle.y > height) particle.y = 0;
    if (particle.y < 0) particle.y = height;

    
noStroke();
    // Soft glow
    fill(particle.hue, 40, 100, 0.08);
    circle(
      particle.x,
      particle.y,
      particle.size * 6
    );

    // Mid glow
    fill(particle.hue, 30, 100, 0.2);
    circle(
      particle.x,
      particle.y,
      particle.size * 3
    );

    // Bright center
    fill(particle.hue, 15, 100);

    circle(
      particle.x,
      particle.y,
      particle.size
    );
  }

  // Cursor glow
  fill(200, 20, 100, 0.08);
  circle(mouseX, mouseY, 120);

  fill(200, 10, 100, 0.15);
  circle(mouseX, mouseY, 40);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function mousePressed() {
ripples.push({
  x: mouseX,
  y: mouseY,
  radius: 0,
  alpha: 40
});
  for (let particle of particles) {

    let dx = particle.x - mouseX;
    let dy = particle.y - mouseY;

    let angle = atan2(dy, dx);

    // Soft outward drift
    let gentleForce = random(2, 5);

    particle.vx += cos(angle) * gentleForce;
    particle.vy += sin(angle) * gentleForce;
  }
}
