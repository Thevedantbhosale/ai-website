const text = "AI • WEB DEV • FUTURE TECH";

let i = 0;

function typeWriter(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter,100);

}

}

typeWriter();