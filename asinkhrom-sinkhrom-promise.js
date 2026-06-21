
const qushiqchi = new Promise((resolve, reject) => {
    setTimeout((value) => {
        resolve ({  name: "Muso", sana: "01.11.3000", muzikanomi: "Jizzax" })
    }, 1000);
    
})
.then ((value) => {
    console.log(value);
    
}).catch((error) => {
 console.warn(error);
 
});


var muzajskajskjakjdskajskas = new Promise ((resolive, rejekt) => {
    setTimeout(() => {
        resolive("salom behruz yaxshi ishladi")
    },
)
}) .then((value) => {
    console.warn(value);
    
}) .finally(() => {
    console.error("qushiqchida yangilik bor ");
    
})


function delay(ms) {
  return  new Promise((resolive, rejact) => {
        setTimeout(() => {

            resolive()
        }, ms)
    })
    
}

delay(2000).then(() => alert('runs after 3 section'))
