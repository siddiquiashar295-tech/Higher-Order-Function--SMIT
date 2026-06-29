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
// const students = ["ali", "fatima", "zain", "aisha"];

// const uppercasedStudents = students.map(student => student.toUpperCase());

// uppercasedStudents.forEach(naam => console.log(naam));



// Question = 31
// JavaScript ka find() method array mein se pehla element dhoondne ke liye use hota hai jo aapki condition ko poora karta hai. Yeh method array ke har item ko check karta hai aur jaise hi pehla match milta hai, yeh loop rok kar woh item return kar deta hai. Agar koi match nahi milta, toh yeh undefined return karta hai



// question = 32
// const numbers = [10, 20, 30, 40];
// const pehlaBadaNumber = numbers.find(num => num > 25);

// console.log(pehlaBadaNumber);


// Question = 33
// const users = [
//   { id: 1, name: "Ahmed" },
//   { id: 2, name: "Ali" },
//   { id: 3, name: "Sara" }
// ];

// const foundUser = users.find(user => user.name === "Ali");

// console.log(foundUser); 



// Question = 34
// const products = [
//   { name: 'Laptop', price: 1200 },
//   { name: 'Smartphone', price: 800 },
//   { name: 'Tablet', price: 400 },
//   { name: 'Smartwatch', price: 250 }
// ];

// const expensiveProduct = products.reduce((prev, current) => {
//   return (prev.price > current.price) ? prev : current;
// });

// console.log(expensiveProduct); 



// question = 35
// const numbers = [3, 5, 7, 8, 12, 15];

// const firstEven = numbers.find(num => num % 2 === 0);

// console.log(firstEven); 




// Question = 36
// const students = [
//   { name: "Ali", score: 85 },
//   { name: "Sara", score: 42 },
//   { name: "Ahmed", score: 38 } 
// ];

// const passingScore = 50;
// const firstFailed = students.find(student => student.score < passingScore);

// console.log(firstFailed); 



// Question = 37
// JavaScript ka reduce() method array ki sab values ko mila kar ek single value (jese total sum) banata hai. Yeh har element par ek function run karta hai aur pichle result ko yaad rakhta hai



// Question = 38
// const numbers = [1, 2, 3, 4];
// const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);

// console.log(sum);




// Question = 39
// const prices = [10.99, 5.50, 20.00, 3.25];

// const total = prices.reduce((sum, price) => sum + price, 0);

// console.log(total);




// Question = 40
// const numbers =;
// const max = numbers.reduce((acc, curr) => (curr > acc ? curr : acc));

// console.log(max);




// Question = 41
// const words = ["Me", "ghar", "jaa", "raha", "hoon"];
// const sentence = words.join(" "); 

// console.log(sentence); 



// Question = 42
// const cart = [
//   { id: 1, name: 'Laptop', price: 1500, quantity: 1 },
//   { id: 2, name: 'Mouse', price: 50, quantity: 2 },
//   { id: 3, name: 'Keyboard', price: 120, quantity: 1 }
// ];

// const calculateTotal = (items) => {
//   return items.reduce((total, item) => {
//     return total + (item.price * item.quantity);
//   }, 0);
// };

// const totalBill = calculateTotal(cart);
// console.log(`Total Bill: $${totalBill}`); 




// Question = 43
// findLastIndex() JavaScript ka aik built-in array method hai. Yeh array ke elements ko akhir (end) se shuru (start) ki taraf check karta hai aur us pehle element ka index return karta hai jo di gayi condition ko pura kare. Agar koi match nahi milta, toh yeh -1 return karta hai


// Question = 44
// const arr = [1, 2, 3, 2, 4, 2];
// const lastIndex = arr.lastIndexOf(2);

// console.log(lastIndex);




// Question = 45
// const numbers = [3, 7, 12, 5, 8, 9];

// const lastEvenIndex = numbers.findLastIndex(num => num % 2 === 0);

// console.log(lastEvenIndex); 




// Question = 46
// const names = ["Ahmed", "Ali", "Sara", "Ali", "Bilal"];
// const lastIndex = names.lastIndexOf("Ali");

// console.log(lastIndex);




// Question = 47
// const products = [
//   { name: 'Mouse', price: 20 },
//   { name: 'Keyboard', price: 150 },
//   { name: 'Monitor', price: 300 }, 
//   { name: 'Mouse pad', price: 15 }
// ];

// const lastExpensiveIndex = products.findLastIndex(product => product.price >= 150);

// console.log(lastExpensiveIndex);




// Question = 48
// const numbers = [2, -5, 10, -3, 8, -1, 4];

// const lastNegativeIndex = numbers.findLastIndex(num => num < 0);

// console.log(lastNegativeIndex); 



// Question = 49
// JavaScript mein object ek data type hai jo bohot saari related cheezon aur un ke kaam (actions) ko ek hi jagah par store karta hai. Yeh key-value pairs ki shakal mein data rakhta hai.



// Question = 50
// Object ek non-primitive data type hai jo bohot saare related data (jaise properties aur methods) ko ek jagah key-value pairs (naam aur value ke jode) me store karta hai. Iska use real-world cheezon (jaise ek insaan, gaadi, ya kitab) ko programmatic tareeqe se represent karne ke liye kiya jata hai



// Question = 51
// const student = {
//     name: "Ali",
//     age: 20
// };
// console.log(student);



// Question = 52
// const student = {
//   naam: "Ali",
//   umar: 20
// };
// console.log(student.naam); 



// Question = 53
// const user = { name: "Ali", age: 25 };

// user.city = "Karachi"; 

// console.log(user); 




// Question = 54
// const car = {
//   brand: "Toyota",
//   model: "Corolla",
//   year: 2022
// };

// delete car.year;

// console.log(car); 




// Question = 55
// const car = {
//   brand: "Toyota",
//   model: "Corolla"
// };

// console.log(car.brand);
// console.log(car.model);




// Question = 56
// const car = {
//   brand: "Toyota",
//   model: "Corolla",
//   year: 2024,
  
//   startEngine: function() {
//     console.log("Vroom! The engine has started.");
//   }
// };

// console.log(car.brand); 

// car.startEngine(); 



// Question = 57
// JavaScript mein this keyword ek special keyword hai jo us object ko refer karta hai jisne kisi function ko call kiya hai. Yeh humein ek object ke andar maujud data (properties) ko ussi object ke method (functions) se access karne ki sahoolat deta hai



// Question = 58
// const user = {
//   name: "Ali",
//   age: 25,
//   city: "Karachi"
// };

// const keysArray = Object.keys(user);
// console.log(keysArray); 


// qUESTION = 59
// const user = { 
//     name: 'Ali', 
//     age: 25, 
//     city: 'Karachi' 
// };

// const result = Object.values(user);
// console.log(result); 



// Question = 60
// JavaScript mein nested object ka matlab hota hai ek object ke andar doosra object. Jab aapko aisi information store karni ho jo aapas mein judi hui ho, toh hum objects ko nest karte hain



// Question = 61
// const employee = {
//   name: "Ahmed",
//   age: 28,
//   department: "IT",
//   address: {
//     city: "Karachi",
//     area: "PECHS",
//     street: "Street No. 3"
//   }
// };
// console.log(employee.name);       
// console.log(employee.address.city);




// Question = 62
// const user = {
//   name: "Ali Khan",
//   email: "ali@example.com",
//   address: {
//     city: "Karachi",
//     area: "PECHS",
//     zipCode: "75400"
//   }
// };

// console.log(user.address.city);





// Question = 63
// const user = {
//   name: "Ali",
//   age: 25,
//   address: {
//     city: "Karachi",
//     country: "Pakistan"
//   }
// };

// console.log(user.address.city); 

// console.log(user["address"]["city"]);





// Question = 64
// let student = {
//   name: "Ali",
//   age: 20
// };

// student.marks = {
//   math: 85,
//   science: 90,
//   english: 78
// };

// console.log(student);






// Question = 65
// const company = {
//   name: "Tech Corp",
//   location: "Karachi",
//   employee: {
//     id: 101,
//     name: "Ahmed",
//     role: "Developer",
//     salary: 80000
//   }
// };

// console.log(company.employee.name); 




// Question = 66
// Ek Array of Objects JavaScript mein bohot zaroori concept hai. Yeh data ko structured (tarteebwar) tarike se save aur manage karne ke liye use hota hai.Iska matlab hai ek box (array) ke andar bohat saare chote boxes (objects) rakhna, jahan har object ke andar key-value pairs hote hain




// Question = 67
// JavaScript mein Array of Objects ek aisi list hoti hai jiske andar bohot saare Objects store kiye jaate hain. Yeh JavaScript Arrays ka ek bahut powerful concept hai jisme har element ek complex object hota hai. Iska sabse zyada istemal real-world data (jaise users ki list, products ki catalogue, ya students ke records) ko manage karne ke liye kiya jata hai.



// Question = 68
// const students = [
//   { name: "Ali", marks: 85 },
//   { name: "Sara", marks: 92 },
//   { name: "Ahmed", marks: 78 }
// ];

// console.log(students);



// Question = 69
// const users = [
//   { name: 'Ali', age: 25 },
//   { name: 'Sara', age: 22 },
//   { name: 'Ahmed', age: 30 }
// ];

// console.log(users);



// Question = 70
// const students = [
//   { name: 'Ali', passed: true },
//   { name: 'Sara', passed: false },
//   { name: 'Ahmed', passed: true }
// ];

// const passedStudents = students.filter(student => student.passed);

// console.log(passedStudents);



// Question = 71
// const students = ["ali", "sara", "bilal", "fatima"];

// const upperCaseStudents = students.map(student => student.toUpperCase());

// console.log(upperCaseStudents); 



// Question = 72
// const students = [
//   { name: "Ali", marks: 85 },
//   { name: "Sara", marks: 95 },
//   { name: "Bilal", marks: 91 }
// ];

// const topper = students.reduce((max, student) => {
//   return student.marks > max.marks ? student : max;
// });

// console.log(`Highest marks wala student is ${topper.name} with ${topper.marks} marks.`);



// Question = 73
// const products = [
//   { id: 1, name: 'Laptop', stock: 10 },
//   { id: 2, name: 'Mouse', stock: 25 },
//   { id: 3, name: 'Keyboard', stock: 15 }
// ];

// const totalStock = products.reduce((accumulator, currentProduct) => {
//   return accumulator + currentProduct.stock;
// }, 0);

// console.log(totalStock); 



// Question =74
// let users = [
//     { id: 1, name: "Ali" },
//     { id: 2, name: "Sara" }
// ];

// users.push({ id: 3, name: "Zain" });

// console.log(users);



// Question = 75
// const users = [
//   { id: 1, name: "Ali", role: "admin" },
//   { id: 2, name: "Sara", role: "user" },
//   { id: 3, name: "Ahmed", role: "moderator" }
// ];

// const foundUser = users.find(user => user.id === 2);

// console.log(foundUser); 



// Question = 76
// const users = [
//   { name: "Ali", age: 25 },
//   { name: "Sara", age: 22 },
//   { name: "Ahmed", age: 28 }
// ];
// for (const users of users) {
//   console.log(`Naam: ${users.name}, Umar: ${users.age}`);
// }

