// // Variables & Functions 

// const name = "Bat"
// const greet = (name) => `Сайн уу, ${name}!`
// console.log(greet(name));

// // Array Methods - Хамгийн чухал 
// const users = [
//     {name: 'Dorj', age: 22},
//     {name: 'Bold', age: 27},
//     {name: 'Orgil', age: 26},
// ]

// // map - өөрчлөх
// console.log(users.map(user => user.name))

// // filter - шүүх
// console.log(users.filter(user => user.age >= 18))

// // find - нэгийг олох 
// console.log(users.find(user => user.name === "Orgil"))

// // reduce - нэгтгэх
// console.log(users.reduce((total, user) => total + user.age, 0))

// Variables
// const name = "Enhbayasglan"
// const age = 19
// const isStudent = true

// console.log(`My name ${name}, I ${age} years old.`);

// // Function
// const add = (a,b) => a + b
// const multiply = (a,b) => a * b

// console.log(add(5, 3));
// console.log(multiply(3, 7));


//     const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

//     console.log(numbers.filter(num => num % 2 === 0));

//     console.log(numbers.map(numbers => numbers * 2));

//     console.log(numbers.reduce((total, numbers) => total + numbers, 0))


//  Дараагийн topic: Destructuring
// Object Destructuring

// const user = {name: 'Bat', age: 21, city: 'Los Angeles'}

// const {name, age, city} = user
// console.log(name);
// console.log(age);

// Array Destructuring
const colors = ['red', 'blue', 'yellow']

const [first, second, third] = colors
console.log(first);
console.log(third);

// Spread Operator
const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]

const combined = [...arr1, ...arr2]
console.log(combined);

// Object-д
const user = {name: "Bat", age: 26}
const updated = { ...user, age: 27, city: 'New York'}
console.log(updated);

// Даалгавар
const product = {
    title: 'Phone',
    price: 100,
    brand: "Samsung",
    inStock: true
}

const fruit = ["apple", 'banana', 'orange', 'mango', ]

// 1.  console.log(product);

// 2. const [apple, banana] = fruit
// console.log(apple);
// console.log(banana);

// 3. const products = {title: 'Phone', price: 100}
// const updateds = {...product, color: 'black', brand: 'Samsung'}
// console.log(updateds);


// 4. const newfruit = ["grape", 'melon']
// const newfruitUpdated = [...newfruit]
// console.log(newfruitUpdated);




