let galeria = document.getElementById("paginas");
let siguienteBTN = document.getElementById("siguienteBTN");
let anteriorBTN = document.getElementById("anteriorBTN");
let numeros = [
    "./Gaby2.jpg",
    "./Gaby3.jpg",
    "./Gaby4.jpg",
    "./Gaby5.jpg",
    "./Gaby6.jpg",
];
let i = 0;


function siguiente(){
    anteriorBTN.disabled = false;
    i++;
    galeria.src = numeros[i];
    if (i == numeros.length-1){
        siguienteBTN.disabled = true;
    }
}

function anterior(){    
    i--;
    galeria.src = numeros[i];
    siguienteBTN.disabled = false;
    if (i == 0) {
        anteriorBTN.disabled = true;
    }
}