let linkBTN = document.getElementById("link");
let galeria = document.getElementById("paginas");
let siguienteBTN = document.getElementById("siguienteBTN");
let anteriorBTN = document.getElementById("anteriorBTN");
let numeros = [
    "./comic/Laucomic1.jpg", 
    "./comic (3)/Abuela.jpg", 
    "./comic (4)/COMIC 1.jpg",
    "./comic (5)/PAGINA 1.jpg",
    "./comic (6)/David1.jpg",
    "./comic (7)/COMIC ELI_1.jpg",
    "./comic (8)/PORTADA Emilio.jpg",
    "./comic (9)/Gaby1.jpg",
    "./comic (10)/Comic Georgy 1.jpg",
    "./comic (11)/Pag 1.jpg",
    "./comic (12)/Comic-portada1.jpg",
    "./comic (13)/1_joss.jpg",
    "./comic (15)/LeonRugiente-1.jpg",
    "./comic (14)/La Ultima Migaja_AraiVazquez_Portada.jpg",
];

let links = [
    "./comic/comic.html",
    "./comic (3)/comic2.html",
    "./comic (4)/comic3.html",
    "./comic (5)/comic5.html",
    "./comic (6)/comic6.html",
    "./comic (7)/comic7.html",
    "./comic (8)/comic8.html",
    "./comic (9)/comic9.html",
    "./comic (10)/comic10.html",
    "./comic (11)/comic11.html",
    "./comic (12)/comic12.html",
    "./comic (13)/comic13.html",
    "./comic (15)/comic15.html",
    "./comic (14)/comic14.html",
];

let i = 0;


function siguiente(){
    anteriorBTN.disabled = false;
    i++;
    galeria.src = numeros[i];
    linkBTN.href = links[i];
    if (i == numeros.length-1){
        siguienteBTN.disabled = true;
    }
}

function anterior(){    
    siguienteBTN.disabled = false;
    i--;
    galeria.src = numeros[i];
    linkBTN.href = links[i];
    if (i == 0) {
        anteriorBTN.disabled = true;
    }
}