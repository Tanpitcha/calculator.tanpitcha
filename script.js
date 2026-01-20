function getNumbers() {
    let num1 = parseFloat(document.getElementById("input1").value);
    let num2 = parseFloat(document.getElementById("input2").value);

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("resultDisplay").innerHTML = "Please enter both numbers.";
        return null;
    }

    return [num1, num2];
}

function add() {
    let numbers = getNumbers();
    if (numbers) {
        let result = numbers[0] + numbers[1];
        document.getElementById("resultDisplay").innerHTML = "Result: " + result;
    }
}

function subtract() {
    let numbers = getNumbers();
    if (numbers) {
        let result = numbers[0] - numbers[1];
        document.getElementById("resultDisplay").innerHTML = "Result: " + result;
    }
}

function multiply() {
    let numbers = getNumbers();
    if (numbers) {
        let result = numbers[0] * numbers[1];
        document.getElementById("resultDisplay").innerHTML = "Result: " + result;
    }
}

function divide() {
    let numbers = getNumbers();
    if (numbers) {
        if (numbers[1] === 0) {
            document.getElementById("resultDisplay").innerHTML = "Error: Cannot divide by zero.";
        } else {
            let result = numbers[0] / numbers[1];
            document.getElementById("resultDisplay").innerHTML = "Result: " + result;
        }
    }
}
