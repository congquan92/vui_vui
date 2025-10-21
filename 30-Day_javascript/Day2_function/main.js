function showDigtal() {
    alert("hi");    
};
//call();
//showDigtal();
function read(){
    console.log(arguments);
}
read('Anh','Quan',18);
function read2(){
    var string =''
    for(var t of arguments ){
        string += `${t} - `
    }
    console.log(string)
}
read2(2,'quan')

//cach viet khac
let sum1 = (a,b)=>a+b;
console.log(sum1(2,9))

//hoisting
function declarationFunction(a,b){
    return a+b;
}
let expressionFunction = function (a,b){
    return a+b
}
var f1 = function m(a,b){
    return a+b
};
console.log(f1(2,3))

console.log('Anh \'q\'')

var l = 1
console.log(`toi la : ${l}`)

// -------------------------------

var myS = 'Anh cong quan js js js '
// lenght
console.log(myS.length)
//find index
console.log(myS.indexOf('quan',6))
console.log(myS.search('quan'))
//cut string
console.log(myS.slice(4,8))
console.log(myS.slice(8))
//replace
console.log(myS.replace('js','Javaspcrite'))
console.log(myS.replace(/js/g, 'java')) // bieu thuc chinh qui
//trim
console.log(myS.trim())
//split    tach ra thanh array
var ja = 'Quan ne'
console.log(ja.split(''))

console.log(ja.charAt())
