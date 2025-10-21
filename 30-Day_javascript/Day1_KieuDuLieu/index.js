//các chuỗi không thể sửa đổi hay nói cách khác là bất biến
let numOne = 3
let numTwo = 3

console.log(numOne == numTwo)      // true

let js = 'JavaScript'
let py = 'Python'

console.log(js == py)             //false 

let lightOn = true
let lightOff = false

console.log(lightOn == lightOff) // false

//array
let number = [1,2,3,4.2]
number[1] = 10 
console.log(number)
console.log(number.length)

//một kiểu dữ liệu không phải nguyên thủy có thể thay đổi được. Các kiểu dữ liệu không nguyên thủy không thể được so sánh theo giá trị.
let nums = [1, 2, 3]
let numbers = [1, 2, 3]

console.log(nums == numbers)  // false

let userOne = {
name:'Asabeneh',
role:'teaching',
country:'Finland'
}

let userTwo = {
name:'Asabeneh',
role:'teaching',
country:'Finland'
}

console.log(userOne == userTwo) // false

//muon no bang nhau phai cung tham chieu den mot tham chieu 
nums = numbers
userOne=userTwo
console.log(nums == numbers)
console.log(userOne == userTwo)

// doi tuong Math
const PI = Math.PI
console.log(PI)
console.log(Math.round(PI)) //lam tron chu so thap phan 

//ham random
let a = Math.random(); /// 0-0,999999999
let b = a *11
console.log(b)
console.log(Math.round(b))
const num = Math.floor(Math.random () * 11)
console.log(num)
let string = 'I love JavaScript. If you do not love JavaScript what else can you love.'
console.log(string.match('love'))
let pattern = /love/gi
console.log(string.match(pattern))   // ["love", "love", "love"]