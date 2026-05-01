// Cambiar color del título al cargar
document.querySelector("h1").style.color = "#00e5c4";

// Mostrar hora de visita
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

// Lista de tareas
function agregarTarea() {
  let input = document.querySelector("#nueva-tarea");
  let texto = input.value;

  if (texto === "") {
    alert("¡Escribe una tarea primero!");
    return;
  }

  let lista = document.querySelector("#lista-tareas");
  let item = document.createElement("li");
  item.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:10px; margin-bottom:8px; background:#f0f0f0; border-radius:6px;";

  let span = document.createElement("span");
  span.textContent = texto;

  let boton = document.createElement("button");
  boton.textContent = "✓ Listo";
  boton.style.cssText = "background:#2c3e50; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;";
  boton.onclick = function() {
    item.remove();
  };

  item.appendChild(span);
  item.appendChild(boton);
  lista.appendChild(item);
  input.value = "";
}

document.querySelector("#nueva-tarea").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    agregarTarea();
  }
});