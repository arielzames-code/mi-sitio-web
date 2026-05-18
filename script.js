// Cambiar color del título al cargar
document.querySelector("h1").style.color = "#00e5c4";

// Mostrar saludo según hora
let ahora = new Date();
let hora = ahora.getHours();
let saludo;

if (hora < 12) {
  saludo = "¡Buenos días!";
} else if (hora < 18) {
  saludo = "¡Buenas tardes!";
} else {
  saludo = "¡Buenas noches!";
}

let footer = document.querySelector("footer p");
footer.textContent = "© 2026 Ariel Zambrana — " + saludo + " 👋";

// Cargar tareas guardadas al abrir la página
cargarTareas();

function cargarTareas() {
  let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
  tareas.forEach(texto => crearElementoTarea(texto));
}

function guardarTareas() {
  let items = document.querySelectorAll(".texto-tarea");
  let tareas = [];
  items.forEach(item => tareas.push(item.textContent));
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function agregarTarea() {
  let input = document.querySelector("#nueva-tarea");
  let texto = input.value;

  if (texto === "") {
    alert("¡Escribe una tarea primero!");
    return;
  }

  crearElementoTarea(texto);
  guardarTareas();
  input.value = "";
}

function crearElementoTarea(texto) {
  let lista = document.querySelector("#lista-tareas");

  let item = document.createElement("li");
  item.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:10px; margin-bottom:8px; background:#f0f0f0; border-radius:6px;";

  let span = document.createElement("span");
  span.textContent = texto;
  span.className = "texto-tarea";

  let boton = document.createElement("button");
  boton.textContent = "✓ Listo";
  boton.style.cssText = "background:#2c3e50; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;";
  boton.onclick = function() {
    item.remove();
    guardarTareas();
  };

  item.appendChild(span);
  item.appendChild(boton);
  lista.appendChild(item);
}

document.querySelector("#nueva-tarea").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    agregarTarea();
  }
});
