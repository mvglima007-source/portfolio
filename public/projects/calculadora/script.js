const display = document.getElementById("display");
atLeastOneChar();

function atLeastOneChar() {
    if (display.textContent === "") {
        display.textContent = "0"
    }
}

function clearAll() {
    display.textContent = "";
    atLeastOneChar();
}

function backspace() {
    display.textContent = display.textContent.slice(0, -1);
    atLeastOneChar();
}

function pressed(val) {
    if (display.textContent === "0" && !isNaN(Number(val))) {
        display.textContent = "";
    }

    display.textContent = display.textContent + val;
}

function calculate() {
    try {
        const result = eval(display.textContent);
        display.textContent = isNaN(result) ? "Error" : Number.isInteger(result) ? result : result.toFixed(2);
    } catch (error) {
        display.textContent = "Error"
    }
}