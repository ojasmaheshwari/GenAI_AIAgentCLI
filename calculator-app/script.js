const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
let currentInput = "";
let operator = null;
let firstOperand = null;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        if (value === "C") {
            currentInput = "";
            display.value = "";
        } else if (value === "=") {
            if (operator && firstOperand !== null) {
                currentInput = eval(firstOperand + operator + currentInput).toString();
                display.value = currentInput;
                operator = null;
                firstOperand = null;
            }
        } else {
            if ("+-*/".includes(value)) {
                if (currentInput) {
                    firstOperand = currentInput;
                    operator = value;
                    currentInput = "";
                }
            } else {
                currentInput += value;
                display.value = currentInput;
            }
        }
    });
});
