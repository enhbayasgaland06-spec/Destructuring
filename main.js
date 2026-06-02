// Variables & Functions 

const name = "Bat"
const greet = (name) => `Сайн уу, ${name}!`
console.log(greet(name));

// Array Methods - Хамгийн чухал 
const users = [
    {name: 'Dorj', age: 22},
    {name: 'Bold', age: 27},
    {name: 'Orgil', age: 26},
]

// map - өөрчлөх
console.log(users.map(user => user.name))

// filter - шүүх
console.log(users.filter(user => user.age >= 18))

// find - нэгийг олох 
console.log(users.find(user => user.name === "Orgil"))

// reduce - нэгтгэх
console.log(users.reduce((total, user) => total + user.age, 0))

