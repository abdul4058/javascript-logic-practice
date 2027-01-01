// function countEvenOdd(limit) {
//   let evenCount = 0;
//   let oddCount = 0;

//   for (let i = 1; i <= limit; i++) {
//     if (i % 2 === 0) {
//       evenCount++;
//     } else {
//       oddCount++;
//     }
//   }

//   return { even: evenCount, odd: oddCount };
// }

// // Example usage:
// const result = countEvenOdd(10);
// console.log(result); // Output: { even: 5, odd: 5 }
// console.log("Even:", result.even, "Odd:", result.odd);

function findLargest(a, b, c){
    if (a === b && b === c && a === c) {
        return "All numbers are equal";
    }else if(a > b && a > c){
        return a + " is the largest number";
    } else if(b > a && b > c){
        return b + " is the largest number";
    }else{
        return c + " is the largest number";
    }
}
console.log(findLargest(25, 80, 45)); // 80
console.log(findLargest(90, 40, 20)); // 90
console.log(findLargest(15, 30, 75)); // 75
console.log(findLargest(10, 10, 10)); // All are equal