document.addEventListener("DOMContentLoaded", () => {

/*==================================================
        EFECTO LIBRO 3D
==================================================*/

const libros=document.querySelectorAll(".card");

libros.forEach(libro=>{

    libro.innerHTML+="<span></span>";

    libro.addEventListener("mousemove",(e)=>{

        const rect=libro.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotY=(x-rect.width/2)/18;

        const rotX=(rect.height/2-y)/28;

        libro.style.transform=
        `perspective(1000px)
        rotateX(${rotX}deg)
        rotateY(${rotY}deg)
        translateY(-10px)`;

    });

    libro.addEventListener("mouseleave",()=>{

        libro.style.transform="perspective(1000px) rotateX(0) rotateY(0)";

    });

});

/*=========================================
        GALERÍA LIGHTBOX (mosaico de fotos)
=========================================*/

const fotos=document.querySelectorAll(".foto img");

let indice=0;

const light=document.createElement("div");

light.className="lightbox";

light.innerHTML=`

<span class="cerrar">&times;</span>

<button class="prev-img">&#10094;</button>

<img src="">

<button class="next-img">&#10095;</button>

`;

document.body.appendChild(light);

const imagen=light.querySelector("img");

const cerrar=light.querySelector(".cerrar");

const anterior=light.querySelector(".prev-img");

const siguiente=light.querySelector(".next-img");

function mostrar(i){

    indice=i;

    imagen.src=fotos[indice].src;

}

fotos.forEach((foto,i)=>{

    foto.addEventListener("click",()=>{

        light.classList.add("mostrar");

        mostrar(i);

    });

});

cerrar.onclick=()=>{

    light.classList.remove("mostrar");

};

light.addEventListener("click",(e)=>{

    if(e.target===light){

        light.classList.remove("mostrar");

    }

});

siguiente.onclick=()=>{

    indice++;

    if(indice>=fotos.length){

        indice=0;

    }

    mostrar(indice);

};

anterior.onclick=()=>{

    indice--;

    if(indice<0){

        indice=fotos.length-1;

    }

    mostrar(indice);

};

document.addEventListener("keydown",(e)=>{

    if(!light.classList.contains("mostrar")) return;

    if(e.key==="Escape"){

        light.classList.remove("mostrar");

    }

    if(e.key==="ArrowRight"){

        siguiente.click();

    }

    if(e.key==="ArrowLeft"){

        anterior.click();

    }

});

/*=========================================
        LIGHTBOX DE UBICACIÓN
=========================================*/

const imagenes = document.querySelectorAll(".galeria-ubicacion img");

const lightboxUbicacion = document.querySelector(".lightbox");

const imagenGrande = document.getElementById("imagen-grande");

const cerrarUbicacion = document.querySelector(".cerrar");

imagenes.forEach(img=>{

    img.addEventListener("click",()=>{

        imagenGrande.src = img.src;

        lightboxUbicacion.classList.add("activo");

    });

});

cerrarUbicacion.addEventListener("click",()=>{

    lightboxUbicacion.classList.remove("activo");

});

lightboxUbicacion.addEventListener("click",(e)=>{

    if(e.target===lightboxUbicacion){

        lightboxUbicacion.classList.remove("activo");

    }

});

});
