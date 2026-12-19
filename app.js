/*
=========================================
MCQs - Right Answers
=========================================

1. What is the output?
   let greet = function() { console.log('Hello'); }; greet();
   Answer: Hello

2. Which statement is correct about First-Class Functions?
   Answer: Functions can be treated like values

3. What is the output?
   function add(a, b) { return a + b; } function run(fn) { return fn(4, 5); } console.log(run(add));
   Answer: 9

4. Which one is a Higher-Order Function?
   Answer: function run(fn) { fn(); }

5. What does this pass?
   runFunction(greet);
   Answer: Function reference

6. A Higher-Order Function can...
   Answer: Receive or return a function, or both
*/


// =========================================
// Task: Smart Shopping Discount System
// =========================================

// // 1 & 2. Higher-Order Function: calculateFinalPrice()
// function calculateFinalPrice(price, discountFunction) {
//     return discountFunction(price);
// }

// // 3. 10% discount function
// function applyTenPercentDiscount(price) {
//     return price - (price * 0.10);
// }

// // 4. 20% discount function
// function applyTwentyPercentDiscount(price) {
//     return price - (price * 0.20);
// }

// // Original product price
// let originalPrice = 1000;

// // 5. Passing both discount functions into calculateFinalPrice()
// let finalPrice10 = calculateFinalPrice(originalPrice, applyTenPercentDiscount);
// let finalPrice20 = calculateFinalPrice(originalPrice, applyTwentyPercentDiscount);

// // 6. Display final prices in the console
// console.log("Original Price: " + originalPrice);
// console.log("Final Price (after 10% discount): " + finalPrice10);
// console.log("Final Price (after 20% discount): " + finalPrice20);
