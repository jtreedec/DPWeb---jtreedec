
const leftNumber = document.getElementById("leftNumber");
const rightNumber = document.getElementById("rightNumber");
const operator = document.getElementById("operator");
const calculate = document.getElementById("calculate");

calculate.addEventListener("click", function() {
    const num1 = leftNumber.value;
    const num2 = rightNumber.value;
    const op = operator.value;

    if (num1 === "" || num2 === "" ||
        !/^\d+$/.test(num1) || !/^\d+$/.test(num2)) {
        alert("Error :(");
        return;
    }

    const a = Number(num1);
    const b = Number(num2);
    let result;

    if ((op === "/" || op === "%") && b === 0) {
        alert("It's over 9000!");
        return;
    }

    if (op === "+") {
        result = a + b;
    } else if (op === "-") {
        result = a - b;
    } else if (op === "*") {
        result = a * b;
    } else if (op === "/") {
        result = a / b;
    } else if (op === "%") {
        result = a % b;
    }

    alert(result);
    console.log(result);
});

setInterval(function() {
    alert("Please, use me...");
}, 30000);
