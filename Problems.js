function shoppingBill() {
  let notebook = 3 * 40;
  let pen = 2 * 15;

  let total = notebook + pen;

  console.log("1. Shopping Bill");
  console.log("Total Bill: Rs.", total);
}

function discountCalculation() {
  let price = 1200;
  let discount = (price * 20) / 100;
  let finalPrice = price - discount;

  console.log("\n2. Discount Calculation");
  console.log("Discount: Rs.", discount);
  console.log("Final Price: Rs.", finalPrice);
}

function gstCalculation() {
  let price = 15000;
  let gst = (price * 18) / 100;
  let finalPrice = price + gst;

  console.log("\n3. GST Calculation");
  console.log("GST Amount: Rs.", gst);
  console.log("Final Price: Rs.", finalPrice);
}

function restaurantBill() {
  let bill = 1800;
  let tip = (bill * 10) / 100;
  let total = bill + tip;

  console.log("\n4. Restaurant Bill");
  console.log("Tip: Rs.", tip);
  console.log("Total Amount: Rs.", total);
}

function onlineShopping() {
  let shoes = 2000;
  let shirt = 800;
  let jeans = 1500;
  let discount = 500;

  let total = shoes + shirt + jeans;
  let finalBill = total - discount;

  console.log("\n5. Online Shopping");
  console.log("Total Price: Rs.", total);
  console.log("Discount: Rs.", discount);
  console.log("Final Bill: Rs.", finalBill);
}

function supermarketBilling() {
  let apples = 2 * 120;
  let oranges = 3 * 80;
  let grapes = 1 * 150;

  let total = apples + oranges + grapes;

  console.log("\n6. Supermarket Billing");
  console.log("Total Bill: Rs.", total);
}

function multipleDiscount() {
  let laptop = 50000;

  let discount1 = (laptop * 10) / 100;
  let priceAfterFirstDiscount = laptop - discount1;

  let discount2 = (priceAfterFirstDiscount * 5) / 100;
  let finalPrice = priceAfterFirstDiscount - discount2;

  console.log("\n7. Multiple Discount");
  console.log("First Discount: Rs.", discount1);
  console.log("Second Discount: Rs.", discount2);
  console.log("Final Price: Rs.", finalPrice);
}

function electricityBill() {
  let units = 250;
  let rate = 8;

  let totalBill = units * rate;

  console.log("\n8. Electricity Bill");
  console.log("Total Electricity Bill: Rs.", totalBill);
}

shoppingBill();
discountCalculation();
gstCalculation();
restaurantBill();
onlineShopping();
supermarketBilling();
multipleDiscount();
electricityBill();
