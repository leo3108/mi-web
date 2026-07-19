function mostrarMensaje() {
    const respuesta = confirm(
        "¿Deseas ver nuestros paquetes turísticos?"
    );

    if (respuesta) {
        window.location.href = "paquetes.html";
    }
}

function verDestino(destino){

    switch(destino){

        case "ica":
            window.location.href="destinos.html#ica";
            break;

        case "cusco":
            window.location.href="destinos.html#cusco";
            break;

        case "arequipa":
            window.location.href="destinos.html#arequipa";
            break;

    }

}

function enviarFormulario(){

    alert("Gracias por contactarnos. Pronto responderemos.");

}

const boton = document.getElementById("subir");

boton.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

function irPagina(pagina) {
    window.location.href = pagina;
}