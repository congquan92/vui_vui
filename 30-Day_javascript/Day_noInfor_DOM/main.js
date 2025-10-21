var testNode = document.querySelector('.heading')
console.log(testNode)

// obj
var listNodes = document.querySelectorAll('.box-1');
console.log(listNodes);
listNodes.forEach(n => {
    console.log(n.querySelectorAll('li'))
})

var boxnode = document.querySelector('.box-1')
console.log(boxnode.querySelectorAll('li'))

//class list
//cac property
console.log(document.querySelector('.box-1').classList.value)


//set time




//add
var red = document.querySelector('.box');
red.classList.add('red','blue')
//contain ktra co ton tai class ?
console.log(red.classList.contains('red'))
//remove       
setTimeout(()=> { 
    red.classList.remove('');   //sau 3s tu set ve
},3000)
//toggle      co thi xoa ko co thi them
setInterval(()=> { 
    red.classList.toggle('');   //sau 3s tu set ve
},500) //chu nhay lien tuc


//DOM event su kien 