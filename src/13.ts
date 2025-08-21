enum Color {
  Red = "Red",
  Green = "Green",
  Blue = "Blue"
}

function showColor(color: Color): string {
  return `The selected color is ${color}`;
}

console.log(showColor(Color.Green));
