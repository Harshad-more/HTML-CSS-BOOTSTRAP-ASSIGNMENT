
const display = document.getElementById("display");

// Add value to display
function appendValue(value) {
    display.value += value;
}

// Clear complete display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        if (display.value === "") {
            return;
        }

        const result = eval(display.value);

        if (!Number.isFinite(result)) {
            display.value = "Error";
            return;
        }

        display.value = result;

    } catch (error) {
        display.value = "Error";
    }
}
