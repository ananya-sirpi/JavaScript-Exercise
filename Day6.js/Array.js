let numbers = [1, 2, 3, 4, 5];
console.log(numbers);
console.log("First element:", numbers[0]);
console.log("Last element:", numbers[numbers.length - 1]);


numbers.push(6);
console.log(numbers);

numbers.pop();
console.log(numbers);

numbers.shift();
console.log(numbers);

numbers.unshift(1);
console.log(numbers);

let doubledNumbers = numbers.map(function(num) {
    return num * 2;
});

console.log(doubledNumbers);

let evenNumbers = numbers.filter(function(num) {
    return num % 2 === 0;
});

console.log(evenNumbers);



let sum = numbers.reduce(function(total, num) {
    return total + num;
}, 0);

console.log("Sum:", sum);

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

numbers.forEach(function(value) {
    console.log(value);
});
