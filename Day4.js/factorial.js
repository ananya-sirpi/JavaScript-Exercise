let number = 5;
let fact = 1;
let n = number;

do {
    fact = fact * n;
    n--;
} while (n > 0);

console.log("Factorial of", number, "is", fact);
