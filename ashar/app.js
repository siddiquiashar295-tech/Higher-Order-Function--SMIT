console.log("js is running");

// Question = 1
// function processSalary(base, bonusCalculator) {
//   const bonus = bonusCalculator(base);
//   return base + bonus;
// };



// Question = 2

// Ye functions ya toh kisi doosre function ko argument (input) ke roop mein accept karte hain, ya fir ek naya function return (output) karte hain.


// Question = 3
// Higher-order function us function ko kehte hain jo ya toh ek function ko as an argument (parameter) leta hai, ya function ko return karta hai.
// const numbers = [1, 2, 3, 4];
// const doubled = numbers.map(num => num * 2); 
// console.log(doubled);


// Question = 4
// forEach() koi value return nahi karta. Yeh hamesha undefined return karta hai. Iska maqsad sirf array ke har element ko iterate (loop) karna aur us par koi action perform karna hota hai, naya array banana nahi.

// array.forEach(function(currentValue, index, array) {
//     console.log(array)
// });


// Question = 5
// function double(num) {
//     return num * 2;
// }
// const doubled = numbers.map(double);

// console.log(doubled); 


// Question = 6
// callback function ek aisa function hota hai jise kisi doosre parent function ke andar ek argument parameter ke taur par pass kiya jata hai. Parent function apna kaam ya task poora karne ke baad us callback function ko "call back" execute karta hai


// Question = 7
// function salam() {
//     return "Assalam-o-Alaikum!";
// }
// function displayGreeting(customFunction) {
//     console.log(customFunction()); 
// }
// displayGreeting(salam); 


// Question = 8
// filter() function ka bunyadi maqsad kisi array, list ya data table mein se sirf wo specific items ya rows nikaalna hai jo kisi khas condition ya test ko pora karti hain. Isay istemal karke na-pasandeeda data ko hata diya jata hai aur sirf kaam ka data ek nayi list mein hasil ho jata hai.


// question = 9 
// JavaScript mein reduce() ka basic purpose ek poori array ko ek single value mein convert (ya reduce) karna hota hai.Ye array ke har element par ek function (callback) chalata hai aur result ko ek "accumulator" (running total ya final result) mein save karta chala jata hai. 


// Question = 10 
// JavaScript mein find() aur filter() dono arrays me se items dhoondne ke liye use hote hain, lekin inke kaam karne ka tareeqa aur result kaafi alag hota hai



// Question = 11
// const numbers = [1, 2, 3];
// const doubled = numbers.map(num => num * 2);

// const numbers = [1, 2, 3];
// numbers.forEach(num => console.log(num * 2));


// Question = 12

// JavaScript mein higher-order array methods woh functions hotay hain jo kisi doosray function (callback function) ko bator argument accept kartay hain ya phir return kartay hain. Yeh methods loops (jaise for loop) ko likhay baghair arrays ka data bohot aasaani se transform, filter, aur manipulate karnay ke liye istemaal hotay hain


// Question = 13

// const newArray = oldArray.map((element, index, array) => {
//  console.log(newArray);
 
// });



// Question = 14 
// const numbers =;

// const doubledNumbers = numbers.map(num => num * 2);

// console.log(doubledNumbers);


// Question = 15
// const names = ['ali', 'fatima', 'zain', 'ayesha'];

// const uppercaseNames = names.map(name => name.toUpperCase());

// console.log(uppercaseNames); 


// Question = 16
// const prices = [10, 25, 50, 75];

// const updatedPrices = prices.map(price => price + 10);

// console.log(updatedPrices);


// question = 17
// const students = ["Ali", "Ahmed", "Faizan", "Bilal"];

// const studentsWithMr = students.map(name => `Mr. ${name}`);

// console.log(studentsWithMr);


// question = 18
// const numbers = [2, 4, 6, 8];
// const squared = numbers.map(num => num * num);

// console.log(squared); 


// Question = 19 
// JavaScript ka filter() method arrays me se specific condition k hisaab se elements ko nikal kar aik naya array banata hai. Yeh original array ko change nahi karta.



// question = 20
// const numbers = [1, 2, 3, 4, 5, 6];

// const evenNumbers = numbers.filter(num => num % 2 === 0);

// console.log(evenNumbers); 


// question = 21
// const names = ["Ali", "Ahmed", "Fatima", "Sara", "Abdullah", "Umar"];

// const filteredNames = names.filter(name => name.length > 5);

// console.log(filteredNames); 




// Question = 22
// const prices = [45, 120, 99, 150, 200, 85, 300];

// const filteredPrices = prices.filter(price => price > 100);

// console.log(filteredPrices); 


// Question = 23
// const students = [
//   { name: "Ali", marks: 75, status: "Pass" },
//   { name: "Sara", marks: 45, status: "Fail" },
//   { name: "Ahmed", marks: 82, status: "Pass" },
//   { name: "Fatima", marks: 60, status: "Fail" }
// ];

// const passedStudents = students.filter(student => student.marks > 50);

// console.log(passedStudents);



// question = 24
// const numbers = [10, -5, 3, -8, 0, 4];

// const positiveNumbers = numbers.filter(num => num >= 0);

// console.log(positiveNumbers); 



// question = 25
// The forEach() method in JavaScript is an array function used to loop through every item in a list. It performs a specific action on each element one by one without creating a new array



// question = 26
// const fruits = ['Apple', 'Banana', 'Mango', 'Orange'];

// fruits.forEach(function(element) {
//     console.log(element);
// });





// Question = 27
// const users = ["Ali", "Sara", "Ahmed"];

// users.forEach(function(user) {
//   console.log("Welcome " + user + "!");
// });



// Question = 29
// const numbers = [10, 20, 30, 40, 50];
// let total = 0; 

// numbers.forEach(function(num) {
//     total += num;
// });

// console.log(total); 



// Question = 30

