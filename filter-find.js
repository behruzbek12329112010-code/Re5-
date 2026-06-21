//1. 18 dan katta
const users = [
  { name: "yusuf", age: 15 },
  { name: "Sarvar", age: 22 },
  { name: "isoq", age: 19 }
];
const brauzer = users.find((title, index, array) => {
 return title.age >= 18;
})

console.log(brauzer);



//2. 50000 dan kattalar
const products = [
  { name: "Daftar", price: 3000 },
  { name: "Telefon", price: 1500000 },
  { name: "Qalam", price: 1500 },
  { name: "Noutbuk", price: 8000000 }
];

const qimmat = products.filter(product => product.price > 50000)
 
qimmat.map(products => {
  console.log(`${products.name} narxi ${products.price} so'm`);
  
})





//3 salom karimov
const peoplel = [
  { firstName: "Jasur", lastName: "Karimov" },
  { firstName: "Malika", lastName: "Tosheva" },
  { firstName: "Bobur", lastName: "Yusupov" }
];

peoplel
.filter(({firstName, lastName}) => firstName === "Jasur" && lastName === "Karimov")
.map(({firstName,lastName}) => {
  console.log(`Assalomu Alaykum ${firstName} ${lastName}`);
  
})




//4





// 5
const students = [
  { name: "Zulfiya", grade: 85, isActive: true },
  { name: "Kamol", grade: 60, isActive: true },
  { name: "Dildora", grade: 90, isActive: false },
  { name: "Sherzod", grade: 75, isActive: true }
];

const saralash = students.filter(students => students.grade > 70 && students.isActive === true)
console.log(saralash);




//6







//7
const pro = [
  { name: "Kamera", price: 3000000 },
  { name: "Quloqchin", price: 500000 },
  { name: "Soat", price: 1200000 }
];

const discountedProductss = pro.map(pro => {
   return {
    ...pro,
    discountedPrice: pro.price * 0.8
   };
});

console.log(discountedProductss);




//8
const prime = [
  { name: "Olma", category: "meva", price: 5000 },
  { name: "Noutbuk", category: "texnika", price: 8000000 },
  { name: "Banan", category: "meva", price: 7000 },
  { name: "Telefon", category: "texnika", price: 3000000 },
  { name: "Gilos", category: "meva", price: 3000 }
];

const saralaymiz = prime.filter(item => item.category === "meva"  && item.price >= 3000); 
console.log(saralaymiz);






// 9
function capitalizeLetters(letters) {
  return letters.map (word => {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }) 

}

const ismlar = ["sarvar", "JASUR", "aLi", "vALI"];
const natija = capitalizeLetters(ismlar);

console.log(natija);

//10

