const bexas = document.getElementById(`bexa`)
const users = fetch("https://jsonplaceholder.typicode.com/posts")
.then((Response) => {
    return Response.json()
})
.then((res) => {
    return res.map(({title, body}) => {
        bexas.innerHTML += `
         <h1>${title}</h1>
         <h4>${body}</h4>
         <h2>${""}</h2>
        `
    })
})

