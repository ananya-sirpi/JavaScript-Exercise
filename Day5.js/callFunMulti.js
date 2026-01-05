function repeatFunction(fn, times) {
    for (let i = 1; i <= times; i++) {
        fn();
    }
}

function sayHello() {
    console.log("Hello!");
}

repeatFunction(sayHello, 3);
