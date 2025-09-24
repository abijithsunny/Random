const button = document.getElementById('button');
const number = document.getElementById('random');
let raNumber
 const max = 64;
 const min = 10;

button.onclick = function(){
    raNumber = Math.floor (Math.random() * max) + min;
    number.textContent = raNumber
    
}