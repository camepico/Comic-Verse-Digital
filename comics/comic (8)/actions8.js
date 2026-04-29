let galeria = document.getElementById("paginas");
let siguienteBTN = document.getElementById("siguienteBTN");
let anteriorBTN = document.getElementById("anteriorBTN");
let numeros = [
    "./pagina emilio (1).jpg",
    "./pagina emilio (2).jpg",
    "./pagina emilio (3).jpg",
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