//c1   => nen dung 
var number = 18.3424; // kieu number

//c2 => ko nen 
var n2 = new Number(9); // kieu object
var i = 20/1;

let check = (x) =>{
    if(isNaN(x)) console.log('ko hop le')
    console.log('hop le')
};

check(number);

var myString = [32,13,324,number.toString]
var f = 'skdjkaj'
console.log(myString);
let array = (x) =>{
    return x.split('');
}
var t = '342 dadxc  323'
console.log(t.indexOf('c'))
console.log(number.toFixed(2))
console.log(array(f))

var s = '100'

console.log(isFinite(s) && s == 'number')