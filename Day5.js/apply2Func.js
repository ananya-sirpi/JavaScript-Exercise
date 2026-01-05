function double(x) {
    return x * 2;
}

function squareNum(x) {
    return x * x;
}

function applyFunctions(fn1, fn2, value) {
    let firstResult = fn1(value);
    let finalResult = fn2(firstResult);
    return finalResult;
}

console.log(applyFunctions(double, squareNum, 3));
