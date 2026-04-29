let galeria = document.getElementById("paginas");
let siguienteBTN = document.getElementById("siguienteBTN");
let anteriorBTN = document.getElementById("anteriorBTN");
let numeros = [
    "./COMIC ELI_2.jpg",
    "./COMIC ELI_3.jpg",
    "./COMIC ELI_4.jpg",
    "./COMIC ELI_5.jpg",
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