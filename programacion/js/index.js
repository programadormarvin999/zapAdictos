function mostrarSeccion(id){

    // Ocultar sección principal
    document.getElementById("servicios").style.display = "none";

    // Ocultar todas las secciones detalle
    let detalles = document.querySelectorAll(".detalle");
    detalles.forEach(sec => sec.style.display = "none");

    // Mostrar la sección seleccionada
    document.getElementById(id).style.display = "flex";
}

function volver(){

    // Ocultar todas las secciones detalle
    let detalles = document.querySelectorAll(".detalle");
    detalles.forEach(sec => sec.style.display = "none");

    // Mostrar sección principal
    document.getElementById("servicios").style.display = "flex";

    // Año automático en footer
    document.getElementById("year").textContent = new Date().getFullYear();
}