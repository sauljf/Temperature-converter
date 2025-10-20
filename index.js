function convertToCelsius(farenheit) {
  return ((farenheit - 32) * 5) / 9;
}
function describeTemperature(farenheit) {
  const Celsius = convertToCelsius(farenheit);

  let description;

  if (Celsius < 0) {
    description = "very cold";
  } else if (Celsius < 20) {
    description = "cold";
  } else if (Celsius < 30) {
    description = "warm";
  } else if (Celsius < 40) {
    description = "hot";
  } else {
    description = "very hot";
  }

  return `${farenheit} Farenheit is ${Celsius} Celsius. That is ${description}.`;
}

const farenheit = prompt("Please enter a temperature in Farenheit");
const description = describeTemperature(farenheit);
alert(description);
