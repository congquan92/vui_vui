var myArray = [2,32,{}]
var obj = {myArray}
console.log(obj)


var A = [ 
    'PHP',
    'Java',
    'Node.js',
    9,
    'Anh la ai'

];

//toString
console.log(A.toString())
//join
console.log(A.join('  - '))
//pop
console.log(A.pop()) // xoa cuoi va lay ptu cuoi
console.log(A)
//push
console.log(A.push('My Love',98)) // them cuoi va in ra so ptu cua mang
console.log(A)
//shift
console.log(A.shift()) // xoa dau va lay ptu dau
console.log(A)
//unshift
console.log(A.unshift('Love',8)) // them cuoi va in ra so ptu cua mang
console.log(A)
//splice
console.log(A.splice(0,2)) //splice(tro dat , xoa bao nhieu  )
A.splice(2,0,'9') // chen vi tri bat ki (vitri, 0 , chen)
console.log(A)
//concat
let aaa = ['sajdh','sadha']
var ll = A.concat(aaa)
console.log(ll)
//slice     
var c = A.slice(0,3) // slice no copy no ko thay doi mang goc   (vi tri, viti cat)
console.log(c)
console.log(A)