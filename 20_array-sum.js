let numbers = [70, 85, 60, 90, 75];
function calculateSum(numbers) {
    let sum = 0;
    for(let i =0; i<numbers.length; i++){
        sum += numbers[i];
    }
    return sum;
}

console.log(calculateSum(numbers));