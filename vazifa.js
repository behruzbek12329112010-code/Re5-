//1
var beka = (a, b) => a + b;



//2
const user = {
   name: "behzod",
   age: "12",
   hobby: "pubg mobile",
   city: "jizzax"
}
const { name, age, hobby, city } = user;
console.log(user);

//3
const students = ["Muhamademin", "Yusuf", "Sarvar", "Isoqjon", "Ozod"];

const [gold, silver, , fourth] = students;
console.log(`Gold: ${gold} | Silver: ${silver} | 4th place: ${fourth}`);


//4
const metothlar = [
   {name: "behzod"},
   {age: "12"},
   {hobby: "pubg mobile"},
   {city: "jizzax"}
]

const names = metothlar.map(metothlar => metothlar.name);`

`
const available = metothlar.filter(metothlar => metothlar.inStock);
const tablet = metothlar.find(metothlar => metothlar.name === "Tablet");

//5
const ichmaIchNesed = {
   name: "behzod",
   age: "12",
   hobby: {
      pubg: "stim",
      koryera: "janubiy koreya"
   },
   city: "jizzax"
}
const { name: empName, hobby: { pubg: pubgMobile, koryera} } = ichmaIchNesed;
console.log(`${empName}, is ${pubgMobile}, ${koryera}`);





//6
const nomlar = {
    name: "behzod",
    ag: "12",
    ct: "jizzax",

    tk: "biliman"
}
    
const {name: username, ag: agessssss, ct: cityy, tk: token} = nomlar;

//7
const double = (n) => n * 2;
const fullName = (first, last) => `${first} ${last}`;
const isAdult = (age) => age >= 18;

//8
const fn = {
  name: "function",
  age: "12"
}

const fan = ({name, age}) => {
    console.log(`${name} const $${age}`);
    

}

fan(fn)