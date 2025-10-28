
let x = 200;
let spd = 3;

function setup() {
  createCanvas(400, 600);
}

function draw() {
  background(75, 80);
  circle(random(width),random(height),random(7));
  
  fill(255, 255, 255);
  triangle(100, 500, 300, 500, 200, x);
  
  fill(255, 255, 255)
  ellipse(200, x, 100);
  
  fill(255, 0, 0)
  ellipse(175, x, 30);
  ellipse(225, x, 30);
  
  
  fill(0, 0, 0)
  ellipse(175, x, 10);
  ellipse(225, x, 10);
  
  
  fill(255, 0, 0)
  ellipse(175, x, 10);
  ellipse(225, x, 10);
  
  
  fill(255, 0, 0)
  ellipse(105, x, 50);
  ellipse(295, x, 50);
  
  fill(0, 0, 0);
  triangle(150, 350, 250, 350, 200, x);
  
  rect(0, 500, 400, 500);
  
  
  x += spd;
  console.log(x);
  
  if (x > 300) {
    spd = -spd;
  }
  
  if (x < 200) {
    spd = -spd;
  }

}