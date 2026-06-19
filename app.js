/*
given x and y
get binary number for each
take the first d bits of each
- (that's the index into the grid at this level of resolution)

...

color in the square, of side-length 2^(10-d)  --(todo: check this)
  that contains it
*/

let slider;
let button;

function setup() {
  createCanvas(1024, 1024);
  slider = createSlider(0, 10, 0);
  slider.position(10, 10);
  button = createButton('clear selection');
  button.position(13, 40);
  button.mousePressed(clearSelection);
  button.hide();
}

trace = [];

let bg = 245;
let pix_color = [255, 0, 0, 255];
function draw() {
  background(bg);
  noStroke();
  rect(0, 0, 150, 80);
  if (x !== null) {
    set(x, y, pix_color);
  }
  updatePixels();

  let d = slider.value();
  fill(255, 0, 0);
  square(
    getLowerBound(x, d),
    getLowerBound(y, d),
    2 ** (10 - d)
  );

  trace.push({
    x: x,
    y: y,
    d: d,
  })

  stroke(0);
  strokeWeight(1);
  noFill(0)
  trace.forEach((sq) => {
    square(
      getLowerBound(sq.x, sq.d),
      getLowerBound(sq.y, sq.d),
      2 ** (10 - sq.d)
    )
  });

}

let x = null;
let y = null;
function mouseClicked() {
  if (mouseX < 150 && mouseY < 80) {
    return;
  }
  
  if (x !== null) {
    set(x, y, bg);
  }
  x = mouseX;
  y = mouseY;
  button.show();

  console.log(x, y);
  console.log(decimalToBinary(x));
  console.log(decimalToBinary(y));
  console.log(getLowerBound(x, slider.value()));
  console.log(getLowerBound(y, slider.value()));
}

function clearSelection() {
  if (x !== null) {
    set(x, y, bg);
  }
  x = null;
  y = null;
  button.hide();
}

// MSb to LSb order; length 10.
function decimalToBinary(x) {
  // hope and pray that x < 2^10.

  let out = [];

  while (x != 0) {
    let bit = x % 2; // 0 or 1
    out.push(bit);

    x = Math.floor(x / 2);
  }

  // Pad with zeros.
  while (out.length < 10) {
    out.push(0);
  }

  out.reverse();
  return out;
}

function getLowerBound(x, d) {
  let b = 1 << (10 - d);
  b -= 1;
  b = ~b;
  return x & b;
}
