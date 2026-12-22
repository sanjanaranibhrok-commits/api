// 1. Sum of Two Numbers
let a = 10, b = 20;
console.log(a + b);

// 2. Even or Odd
let n = 7;
console.log(n % 2 == 0 ? "Even" : "Odd");

// 3. Largest of Two Numbers
let x = 15, y = 25;
console.log(x > y ? x : y);

// 4. Swap Two Numbers
let p = 10, q = 20, temp = p;
p = q;
q = temp;
console.log(p, q);

// 5. Factorial
let num = 5, fact = 1;
for (let i = 1; i <= num; i++) 
fact = fact * i;
console.log(fact);

// 6. Multiplication Table
let table = 5, result = "";
for (let i = 1; i <= 10; i++) 
result = result + (table * i) + " ";
console.log(result);

// 7. Reverse a Number
let number = 1234, rev = 0;
while (number > 0) {
    rev = rev * 10 + number % 10;
    number = Math.floor(number / 10);
}
console.log(rev);

// 8. Positive, Negative or Zero
let value = -5;
console.log(value > 0 ? "Positive" : value < 0 ? "Negative" : "Zero");

// 9. Sum of Array Elements
let arr = [10, 20, 30, 40], sum = 0;
for (let item of arr) 
sum = sum + item;
console.log(sum);

// 10. Leap Year
let year = 2024;
console.log(year % 400 == 0 || (year % 4 == 0 && year % 100 != 0) ? "Leap Year" : "Not Leap Year");

// 11. Prime Number
let primeNum = 7, prime = primeNum > 1;
for (let i = 2; i < primeNum; i++) {
    if (primeNum % i == 0) prime = false;
}
console.log(prime ? "Prime" : "Not Prime");

// 12. Fibonacci Series
let f1 = 0, f2 = 1, fib = "";
for (let i = 1; i <= 7; i++) {
    fib = fib + f1 + " ";
    let next = f1 + f2;
    f1 = f2;
    f2 = next;
}
console.log(fib);

// 13. Palindrome Number
let palNum = 121, original = palNum, palindromeRev = 0;
while (palNum > 0) {
    palindromeRev = palindromeRev * 10 + palNum % 10;
    palNum = Math.floor(palNum / 10);
}
console.log(original == palindromeRev ? "Palindrome" : "Not Palindrome");

// 14. Largest of Three Numbers
let first = 10, second = 30, third = 20;
console.log(Math.max(first, second, third));

// 15. Sum of Digits
let digits = 1234, digitSum = 0;
while (digits > 0) {
    digitSum = digitSum + digits % 10;
    digits = Math.floor(digits / 10);
}
console.log(digitSum);

// 16. String Length
let str = "JavaScript";
console.log(str.length);

// 17. Uppercase String
let text = "hello";
console.log(text.toUpperCase());

// 18. Reverse a String
let word = "Hello";
console.log(word.split("").reverse().join(""));

// 19. Smallest Element in Array
let numbers = [25, 10, 40, 5, 30];
console.log(Math.min(...numbers));

// 20. Print Numbers 1 to 10
let nums = "";
for (let i = 1; i <= 10; i++) 
nums = nums + i + " ";
console.log(nums);
