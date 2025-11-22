console.log("JS loaded");

function calculate() {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const op = document.getElementById("operation").value;

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("result").innerText = "Enter valid numbers.";
        return;
    }

    let result;

    switch (op) {
        case "+": result = num1 + num2; break;
        case "-": result = num1 - num2; break;
        case "*": result = num1 * num2; break;
        case "/":
            if (num2 === 0) {
                document.getElementById("result").innerText = "Cannot divide by zero.";
                return;
            }
            result = num1 / num2;
            break;
    }

    document.getElementById("result").innerText = "Result: " + result;
}
