// Continue: current iteration skip karta hai, loop agle number se continue karta hai.

for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log("Odd number:", i);
}

console.log("---");

// Break: condition milne par loop ko foran stop karta hai.

for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break;
    }
    console.log("Before 5:", i);
}
