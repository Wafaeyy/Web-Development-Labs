
const display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (key === "Enter") {
    // Prevent Enter from activating the last focused button
    event.preventDefault();
    calculate();
  } else if (!isNaN(key) && key !== " ") {
    // Numbers
    appendValue(key);
  } else if (key === ".") {
    // Decimal point
    appendValue(key);
  } else if (["+", "-", "*", "/"].includes(key)) {
    // Mathematical operators
    appendValue(key);
  } else if (key === "Backspace") {
    // Delete last character
    event.preventDefault();
    deleteLast();
  } else if (key.toLowerCase() === "c") {
    // Clear display
    clearDisplay();
  }
});
