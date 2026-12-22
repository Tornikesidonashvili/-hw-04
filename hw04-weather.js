const city = "Tbilisi";
const temp = 18;
let weather = "HOT";
const isRaining = true;
if (city === "") {
  console.log(`Please choose a city`);
} else if (temp < 0) {
  weather = "Freezing";
} else if (temp < 15) {
  weather = "Cold";
} else if (temp < 25) {
  weather = "Nice";
}
console.log(`${city}:${temp}°C, ${weather}`);
if (isRaining && temp < 0) {
  console.log("Snow is possible");
}
console.log(isRaining ? "Take an umbrella" : "No umbrella needed");
