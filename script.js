const resultDiv = document.getElementById('result');

// Odd or Even Checker
function checkOddEven() {
    let num = document.getElementById('numInput').value;
    
    if (num === "") {
        resultDiv.innerText = "Please enter a number!";
        return;
    }

    if (num % 2 === 0) {
        resultDiv.innerText = ${num} is an EVEN number.;
    } else {
        resultDiv.innerText = ${num} is an ODD number.;
    }
}

// Prime Number Checker
function checkPrime() {
    let num = parseInt(document.getElementById('numInput').value);
    
    if (isNaN(num)) {
        resultDiv.innerText = "Please enter a valid number!";
        return;
    }

    if (num <= 1) {
        resultDiv.innerText = ${num} is NOT a Prime number.;
        return;
    }

    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        resultDiv.innerText = ${num} is a PRIME number!;
    } else {
        resultDiv.innerText = ${num} is NOT a Prime number.;
    }
}