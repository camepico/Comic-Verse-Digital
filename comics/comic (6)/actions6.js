let galeria = document.getElementById("paginas");
let siguienteBTN = document.getElementById("siguienteBTN");
let anteriorBTN = document.getElementById("anteriorBTN");
let numeros = [
    "./David2.jpg", 
    "./David3.jpg",
    "./David4.jpg", 
    "./David5.jpg", 
    "./David6.jpg", 
    "./David7.jpg",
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