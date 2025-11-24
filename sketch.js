function setup() {
  createCanvas(400, 400);
  noLoop();
}

function draw() {
  background(20, 30, 60);

  randomSeed(42);
  for (let i = 0; i < 120; i++) {
    const sx = random(width);
    const sy = random(height);
    const sz = random(1, 3);
    noStroke();
    fill(255, 240, 200, random(180, 255));
    ellipse(sx, sy, sz, sz);
  }

  push();
  translate(width - 80, 80);
  noStroke();
  for (let g = 40; g > 0; g -= 8) {
    fill(220, 200, 140, map(g, 40, 0, 30, 200));
    ellipse(0, 0, 120 + g, 120 + g);
  }
  fill(240, 230, 180);
  ellipse(0, 0, 120, 120);
  fill(200, 180, 120);
  ellipse(25, -10, 90, 100);
  pop();

  push();
  translate(width / 2, height / 2 + 20);

  noStroke();
  fill(80, 200, 120); 
  ellipse(0, 50, 120, 140);

  ellipse(0, -20, 100, 90);

  fill(255);
  ellipse(-20, -30, 30, 20);
  ellipse(20, -30, 30, 20);
  fill(10);
  ellipse(-20, -30, 10, 10);
  ellipse(20, -30, 10, 10);

  fill(200, 80, 80);
  arc(0, -5, 40, 18, 0, PI);

  stroke(80, 200, 120);
  strokeWeight(6);
  strokeCap(ROUND);
  line(-20, -60, -30, -90);
  line(20, -60, 30, -90);
  noStroke();
  fill(255, 180, 180);
  ellipse(-30, -95, 14, 14);
  ellipse(30, -95, 14, 14);

  pop();
}
