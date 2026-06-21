//1
const ishla = new Promise ((resolive, rejakt) => {
    resolive("yuklab olindi")

}).then((value) => {
    console.log(value);
    

})

//2
 function checkAge(age) {
    return new Promise ((resolve, reject) => {
        if (age > 18) {
            resolve("yosh yetarli")
            
        }else{
            reject("yosh yetarlimas")
        }

    });
    
 }
 checkAge(2)
.then((result) => console.log(result))
.catch((error) => console.warn(error));
    
//3
function checkInternet(speed) {
    return new Promise((resolve, reject) => {
        if (speed > 10) {
            resolve(" tezligi yetarli");
        } else {
            reject(" nisbatan sekin");
        }
    });
}

checkInternet(1)
    .then((natija) => {
        console.log(natija); 
    })
    .catch((xato) => {
        console.warn(xato); 
    })
    .finally(() => {
        console.log("Tekshiruv tugadi"); 
    });

    //4

const qushiqchi = new Promise((resolve, reject) => {
    setTimeout((value) => {
        resolve ({  name: "Muso", age: "01.11.3000" })
    }, 1000);
    
})
.then ((value) => {
    console.log(value);
    
}).catch((error) => {
 console.warn(error);
 
});


//5
function checkPassword(password) {
    return new Promise ((resolve, rejact) => {
        if (checkPassword.length < 8) {
            resolve("parol kuchli")
            
        }else{
            rejact("parol yetarlicha kuchli emas")
        }

    })
    
}
checkPassword(9)
.then ((setr) => console.log(setr))
.catch ((nanx) => console.log(nanx))



//6
const products = [
  { id: 1, name: "Monitor", price: 2500000 },
  { id: 2, name: "Klaviatura", price: 150000 },
  { id: 3, name: "Sichqoncha", price: 80000 }
];

function getProduct(id) {
    return new Promise((resolve, reject) => {
        const top = products.find((topasan) => topasan.id === id);
        if (top) {
            resolve(top);
        } else {
            reject(`id topilmadi`);
        }
    });
}

getProduct(1)
    .then((setrr) => console.log(setrr))
    .catch((nanxx) => console.log(nanxx));



//7
function loginBek(email, password) {
    return new Promise((resolve, reject) => {
        if (email === "bek@gmail.com" && password === "12329112010") {
            resolve("Tizimga muvaffaqiyatli kirildi"); 
        } else {
            reject("Parol yoki gmail xato");
        }
    });
}

loginBek()
    .then((natija) => console.log(natija))
    .catch((xato) => console.error(xato)); 


    //8

const raqam = new Promise((resolve) => {
    resolve(5);
});
raqam.then((son) => {
    const natija = son * 3;
    console.log( natija);
});

//9
function getData() {
    console.log('Yuklanmoqda...'); 

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(['Ali', 'Vali', 'Guli']); 
        }, 1500);
    });
}

getData().then((massiv) => {
    console.log( massiv);
});

//10
function openFile(fileName) {
    return new Promise((resolve, reject) => {
        if (fileName === 'mavjud.txt') {
            resolve('Fayl ochildi!');
        } else {
            reject(new Error('Fayl topilmadi!')); 
        }
    });
}

openFile('mavjud.txt')
    .then((natija) => {
        console.log( natija); 
    })
    .catch((xato) => {
        console.error( "fayl topilmadi");
    });


    //11
function  isEvenOrAdd(number) {
        return new Promise ((resolve, rejact) => {
            if (number % 2 === 0) {
                resolve("juft son")
            }else{
                reject("toq son")
            }

        })
        
    }
    isEvenOrAdd(10)
    .then((M1) => console.log(M1))

    //12 

function transferMoney(balance, amount) {
return new Promise((resolve, reject) => {
        if (amount < 0) {
          
            reject("Miqdor noto'g'ri");
        } else {
   
            const yengi = balance - amount;
            resolve(yengi);
        }
    });
}

transferMoney(10,1)
    .then((natija) => console.log("o'tkazma", natija)) 
    .catch((xato) => console.error("Xatolik:", xato));


    

const parol = new Promise ((result, rejact) => {
    result("salomlar")

}).then((exe) => console.log(exe))

function paroll(pasword) {
    return new Promise ((resolve, reject) => {
        if (pasword > 8) {
            resolve("ishladi")
            
        }else{
            reject("ishlamadi")
        }

    })
    

}
paroll(100)
.then((w) => console.log(w)
)
.catch((ww) => console.log(ww)
)


