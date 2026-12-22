const code = "b1";
const money = 2.5;
let product;
let price;
if (code === "") {
  console.log("Enter a code");
} else {
  switch (code.toUpperCase()) {
    case "A1":
      product = "Water";
      price = 1;
      break;
    case "A2":
      product = "Water";
      price = 1;
      break;
    case "B1":
      product = "Juice";
      price = 2.5;
      break;
    case "C1":
      product = "Chocolate";
      price = 3;
      break;

    case "C2":
      product = "Chocolate";
      price = 3;
      break;
    default:
      console.log("Invalid code");
      break;
  }
  if (money === price) {
    console.log(`Here is your ${product}`);
  } else if (money < price) console.log("Not enough money");
  else if (money > price) {
    console.log(`Here is your ${product}`);
  }
}
