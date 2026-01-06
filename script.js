/***********************
 * 1. Localizar elementos
 ***********************/
const span = document.getElementById("mi-span");
const h2s = document.getElementsByTagName("h2");
const parrafos = document.getElementsByClassName("parrafo");
const boton = document.querySelector("#btn-saludar");
const divSaludar = document.querySelector("#div-saludar");
const todosParrafos = document.querySelectorAll(".parrafo");

console.log("getElementById:", span);
console.log("getElementsByTagName:", h2s);
console.log("getElementsByClassName:", parrafos);
console.log("querySelector:", boton);
console.log("querySelectorAll:", todosParrafos);

/********************************
 * 2. Trabajar con listas
 ********************************/
const parrafosArray = Array.from(parrafos);

parrafosArray.forEach((p, index) => {
    console.log(`Párrafo ${index + 1}:`, p.textContent);
});

/********************************
 * 3. Responder a acciones del usuario
 ********************************/

// a) Click en div
divSaludar.addEventListener("click", () => {
    alert("¡Hola usuario!");
    console.log("Ancho del div:", divSaludar.offsetWidth);
});

// b) Validar password
const inputPassword = document.getElementById("input-nombre");

inputPassword.addEventListener("input", () => {
    if (inputPassword.value.length >= 8) {
        console.log("La contraseña cumple con el mínimo de 8 caracteres");
    } else {
        console.log("La contraseña NO cumple con el mínimo de 8 caracteres");
    }
});

/********************************
 * 4. Procesar formulario con FormData
 ********************************/
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const datos = Object.fromEntries(formData.entries());

    console.log("Datos del formulario:", datos);
});

/********************************
 * 5. Crear y agregar elementos
 ********************************/
const contenedorTitulo = document.getElementById("contenedor-titulo-imagen");
const contenedorImagen = document.getElementById("contenedor-imagen");

// a) Crear h3
const titulo = document.createElement("h3");
titulo.textContent = "Título creado dinámicamente";
titulo.classList.add("titulo-imagen", "bold");

// b) Insertarlo
contenedorTitulo.appendChild(titulo);

// c) Crear imagen
const imagen = document.createElement("img");
imagen.src = "https://picsum.photos/200";
imagen.alt = "Imagen de ejemplo";
imagen.width = 200;

contenedorImagen.appendChild(imagen);

/********************************
 * 6. Modificar clases y estilos
 ********************************/
titulo.classList.add("bold");
titulo.classList.remove("titulo-imagen");

titulo.style.color = "blue";
titulo.style.marginTop = "10px";

/********************************
 * 7. Eliminar elementos del DOM
 ********************************/
setTimeout(() => {
    if (imagen) {
        imagen.remove();
        console.log("Imagen eliminada del DOM");
    }
}, 5000);
