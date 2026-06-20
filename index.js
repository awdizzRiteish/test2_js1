// For Loop Questions
// Question 1
// Print numbers from 100 to 1 using a for loop.

// for(let i=1;i<=100;i++){
//     console.log(i)
// }

// Question 2
// Print all numbers between 1 and 100 that are divisible by 7.

// for(let i=1;i<=100;i++){
//     i%7===0? console.log(i) : ""
// }

// Question 3
// Find the sum of all odd numbers between 1 and 50.

// let sum = 0
// for(let i=1;i<=50;i++){
//     i%2===1? sum+=i : ""
// }
// console.log(sum)

// Question 4
// Print the multiplication table of a user-given number.
// Example:

// Enter: 5

// 5 x 1 = 5
// 5 x 2 = 10
// ...
// 5 x 10 = 50

// const multiplication = (num) => {
//     for(let i=1;i<=10;i++){
//         console.log(num,"X",i,"=",num*i)
//     }
// }

// multiplication(7)

// Question 5
// Count how many numbers between 1 and 500 are divisible by 10.

// let count = 0;
// for(let i=1;i<=500;i++){
//     i%10===0? count++ : ""
// }
// console.log(count)

// Question 6
// Print numbers from 1 to 100 but skip numbers divisible by 3.
// Example:

// 1
// 2
// 4
// 5
// ...

// for(let i=1;i<=100;i++){
//     i%3===0? "" : console.log(i)
// }

// Question 7
// Find the factorial of a number using a for loop.
// Example:

// 5! = 120

// const factorial = (num) => {
//     let fact = 1;
//     for(let i = num;i>=1;i--){
//         fact*=i
//     }
//     return fact;
// }

// const value = factorial(5)
// console.log(value)

// Question 8
// Print this pattern using loops:

// *
// **
// ***
// ****
// *****

// let str = "*"
// for(let i = 1;i<=5;i++){
//     console.log(str)
//     str+="*"
// }

// Question 9
// Find the sum of digits of a number using a loop.
// Example:

// Input: 1234

// Output: 10

// const sumOfDigits = (nums) => {
//     str = nums.toString();
//     let arr = str.split("")
//     let sum = 0

//     for(let i=0;i<arr.length;i++){
//         let num = Number(arr[i]);
//         sum += num
//     }

//     console.log(sum)
// }

// sumOfDigits(1234)

// Question 10
// Reverse a number using a loop.
// Example:

// Input: 12345

// Output: 54321

// const reverseNumber = (nums) => {
//     str = nums.toString();
//     let arr = str.split("")
//     let newArr = [] 
//     for(let i=arr.length-1;i>=0;i--){
//         newArr.push(arr[i]);
//     }
//     let reverseNum =  Number(newArr.join(""))
//     console.log(reverseNum)
// }

// reverseNumber(1234)

// If-Else Questions
// Question 11
// Check whether a number is:
// Divisible by 2
// Divisible by 3
// Divisible by both
// Not divisible by both

// let number = 2

// if(number%2===0 && number%3===0){
//     console.log("Divisible by both");
// }else if(number%2===0){
//     console.log("Divisible by 2")
// }else if(number%3===0){
//     console.log("Divisible by 3")
// }else{
//     console.log("Not divisible by both")
// }

// Question 12
// Create a grading system:

// 90+  → A Grade
// 75-89 → B Grade
// 50-74 → C Grade
// 35-49 → D Grade
// Below 35 → Fail

// let gradeCalc = (marks) => {
//   let grade = "";
//   if (marks > 90) {
//     grade = "A Grade";
//   } else if (marks < 90 && marks >= 75) {
//     grade = "B Grade";
//   } else if (marks < 75 && marks >= 50) {
//     grade = "C Grade";
//   } else if (marks < 50 && marks >= 35) {
//     grade = "D Grade";
//   }
//   return grade;
// };

// const grade = gradeCalc(67)
// console.log(grade)

// Question 13
// Check whether a person is eligible for marriage:

// Age >= 21 → Eligible
// Age < 21 → Not Eligible

// let age = 20
// if(age>=21){
//     console.log("person is eligible for marriage");
// }else if(age<21){
//     console.log("person is Ineligible for marriage")
// }

// Question 14
// Find the largest number among three numbers.
// Example:

// 10, 50, 30

// Output: 50

// let arr = [10, 50, 30];

// const value = arr.reduce((acc,curr)=>{
//     return acc>curr? acc : curr
// },0)
// console.log(value)

// Question 15
// Check username and password:

// username = admin
// password = 12345

// Correct → Login Successful
// Wrong → Invalid Login

// let username = "admin"
// let password = 12345

// if(username==="admin" && password===12345){
//     console.log("Login Successfull")
// }else{
//     console.log("Invalid Login")
// }

// Switch Questions
// Question 16
// Create a calculator using switch:

// +
// -
// *
// /
// Example:

// 10 + 5 = 15

// const calc = (num1, num2, operand) => {
//   switch (operand) {
//     case "+":
//       console.log(num1, "+", num2, "=", num1 + num2);
//       break;
//     case "-":
//       console.log(num1, "-", num2, "=", num1 - num2);
//       break;
//     case "*":
//       console.log(num1, "*", num2, "=", num1 * num2);
//       break;
//     case "/":
//       console.log(num1, "/", num2, "=", num1 / num2);
//   }
// };

// calc(4,5,"/")

// Question 17
// Create switch for mobile brands:

// Apple → iPhone
// Samsung → Galaxy
// OnePlus → Android Phone
// Default → Brand Not Found

// let brand = "Apple"
// switch (brand) {
//     case "Apple":
//       console.log("iPhone");
//       break;
//     case "Samsung":
//       console.log("Galaxy");
//       break;
//     case "OnePlus":
//       console.log("Android Phone");
//       break;
//     default:
//       console.log("Brand Not Found");
//   }

// Question 18
// Create switch for user roles:

// admin → Full Access
// teacher → Manage Students
// student → View Courses
// Default → Access Denied


// let role = "admin"

// switch (role) {
//     case "admin":
//       console.log("Full Access");
//       break;
//     case "teacher":
//       console.log("Manage Students");
//       break;
//     case "student":
//       console.log("View Courses");
//       break;
//     default:
//       console.log("Access Denied");
//   }


// Mixed Loop + Condition Questions
// Question 19
// Print numbers from 1 to 100:
// If number is:
// divisible by 3 → "Fizz"
// divisible by 5 → "Buzz"
// divisible by both → "FizzBuzz"
// otherwise print number

// for(let i=1;i<=100;i++){
//     if(i%3==0 && i%5===0){
//         console.log("FizzBuzz")
//     }else if(i%3==0){
//         console.log("Fizz")
//     }else if(i%5==0){
//         console.log("Buzz")
//     }
//     else{
//         console.log(i)
//     }
// }


// Question 20
// Find how many numbers between 1 and 200 are:
// Even
// Odd
// Divisible by 5
// Print final counts.

// let even = 0;
// let odd = 0;
// let divisibleBy5 = 0;
// for(let i = 1;i<=200;i++){
//     if(i%2===0){
//         even++
//     }
//     if(i%2===1){
//         odd++
//     }
//     if(i%5===0){
//         divisibleBy5++
//     }
// }
// console.log(even,odd,divisibleBy5)