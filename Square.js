function square(side) {
  let area = side * side;
  let perimeter = 4 * side;

  console.log("1. Square");
  console.log("Area:", area);
  console.log("Perimeter:", perimeter);
}

function triangle(a, b, c, height) {
  let perimeter = a + b + c;
  let area = (b * height) / 2;

  console.log("\n2. Triangle");
  console.log("Area:", area);
  console.log("Perimeter:", perimeter);
}

function circle(radius) {
  let area = Math.PI * radius * radius;
  let circumference = 2 * Math.PI * radius;

  console.log("\n3. Circle");
  console.log("Area:", area.toFixed(2));
  console.log("Circumference:", circumference.toFixed(2));
}

function average(a, b, c, d, e) {
  let avg = (a + b + c + d + e) / 5;

  console.log("\n4. Average of Five Numbers");
  console.log("Average:", avg);
}

function box(length, breadth, height) {
  let volume = length * breadth * height;

  console.log("\n5. Volume of Box");
  console.log("Volume:", volume);
}

square(5);

triangle(3, 4, 5, 4);

circle(7);

average(10, 20, 30, 40, 50);

box(5, 4, 3);
