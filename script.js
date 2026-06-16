console.log(" 1 Arrow funksiyalar ");
const add = (a, b) => a + b;
const greet = (name) => `Hello, ${name}`;
const square = (n) => n * n;

console.log("add(5, 7) ->", add(5, 7));
console.log(greet("ismigul"));
console.log("square(6) ->", square(6));



console.log("\n  2 Obyekt va Object Destructuring");
const user = {
  name: "Jasur",
  age: 22,
  city: "Tashkent",
  job: "Frontend Developer",
  hobby: "Football"
};


const { name, age, city } = user;
console.log(`${name} is ${age} ${city}.`);


console.log("\n  3 Array Destructuring O'tkazib yuborish ");
const students = ["Muhamademin", "Yusuf", "Sarvar", "Isoqjon", "Ozod"];

// 3-o'quvchini tashlab ketish uchun bo'sh joy qoldiramiz
const [gold, silver, , fourth] = students;
console.log(`Gold: ${gold} | Silver: ${silver} | 4th place: ${fourth}`);


console.log("\n  4 Array Metodlari map, filter, find");
const products = [
  { name: "Laptop",  price: 1200, inStock: true  },
  { name: "Phone",   price: 800,  inStock: false },
  { name: "Tablet",  price: 500,  inStock: true  },
  { name: "Monitor", price: 300,  inStock: true  },
];

// 1. Map yordamida nomlarini olish
const names = products.map(product => product.name);
// 2. Filter yordamida faqat inStock: true bo'lganlarni olish
const available = products.filter(product => product.inStock);
// 3. Find yordamida "Tablet"ni topish
const tablet = products.find(product => product.name === "Tablet");

console.log("Hamma mahsulotlar:", names);
console.log("Sotuvda borlar:", available);
console.log("Topilgan mahsulot:", tablet);


console.log("\n5 Ichma-ich Nested Destructuring ");
const employee = {
  name: "Nodira",
  department: "Design",
  address: {
    city: "Samarkand",
    zip: "777"
  }
};

// Ichma-ich destructuring
const { name: empName, address: { city: empCity, zip } } = employee;
console.log(`${empName}  in ${empCity}, ${zip}`);


console.log("\n  6 Destructuring va Nomlarni O'zgartirish ");
const apiResponse = {
  usr: "admin",
  pwd: "1234",
  tok: "abcnsjkandjkans"
};

// Kalit so'zlarni yangi o'zgaruvchilarga renamening qilish
const { usr: username, pwd: password, tok: token } = apiResponse;
console.log(`. ${username} , ${token}`);


console.log("\n 7 Return'siz Arrow Funksiyalar ");
const double = (n) => n * 2;
const fullName = (first, last) => `${first} ${last}`;
const isAdult = (age) => age >= 18;

console.log("double(10) ->", double(10));
console.log("fullName ->", fullName("John", "Doe"));
console.log("isAdult(20) ->", isAdult(20));


console.log("\n  8 Parametrda Destructuring qilish ");
const sing = {
  name: "Gaming Mouse",
  price: 45
};

// Funksiya kirish parametrining o'zidayoq obyektni parchalaymiz
const displayProduct = ({ name, price }) => {
  console.log(`${name} costs $${price}`);
};

displayProduct(sing);