const display = document.getElementById("display");
const history = document.getElementById("history");
const buttons = document.getElementById("buttons");
const scientificPanel = document.getElementById("scientificPanel");
const modeToggle = document.getElementById("modeToggle");

let isScientific = false;

// Toggle Scientific Mode
modeToggle.addEventListener("click", () => {
  isScientific = !isScientific;
  scientificPanel.classList.toggle("hidden");
  modeToggle.textContent = isScientific ? "Simple" : "Scientific";
});

// Handle Button Clicks
document.addEventListener("click", (e) => {
  if (!e.target.matches("button")) return;

  const value = e.target.dataset.value;
  const action = e.target.dataset.action;

  if (value) {
    display.value += value;
  }

  if (action === "clear") {
    display.value = "";
    history.textContent = "";
  }

  if (action === "delete") {
    display.value = display.value.slice(0, -1);
  }

  if (action === "equals") {
    calculate();
  }
});

// Calculation
function calculate() {
  try {
    let expression = display.value
      .replace(/sin\(/g, "Math.sin(")
      .replace(/cos\(/g, "Math.cos(")
      .replace(/tan\(/g, "Math.tan(");

    const result = Function("return " + expression)();

    history.textContent = display.value + " =";
    display.value = result;
  } catch {
    display.value = "Error";
  }
}
