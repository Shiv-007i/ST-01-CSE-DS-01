function checkPrime() {
    let num = parseInt(document.getElementById("num").value);
    let isPrime = true;
    let sum = 0;

    if (num <= 1) {
        isPrime = false;
    } else {
        for (let i = 1; i <= num; i++) {
            if (num % i === 0) {
                sum++;
            }
        }
    }

    if (sum === 2) {
        isPrime = true;
    } else {
        isPrime = false;
    }

    let result = document.getElementById("result");

    if (isPrime) {
        result.innerText = num + " is a Prime Number";
    } else {
        result.innerText = num + " is not a Prime Number";
    }
}