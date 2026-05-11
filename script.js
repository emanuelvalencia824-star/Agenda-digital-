// Saludo
const usuario = localStorage.getItem("usuario");
document.getElementById("saludo").textContent = "Hola, " + usuario + " 👋";

// Tareas guardadas
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

const lista = document.getElementById("listaTareas");
const form = document.getElementById("tareaForm");
const input = document.getElementById("tarea");

// Mostrar tareas
function mostrarTareas() {
  lista.innerHTML = "";

  tareas.forEach((t, i) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${t}</span>
      <div>
        <button onclick="editarTarea(${i})">✏️</button>
        <button onclick="eliminarTarea(${i})">🗑️</button>
      </div>
    `;

    lista.appendChild(li);
  });
}

// Agregar tarea
form.addEventListener("submit", function(e) {
  e.preventDefault();

  tareas.push(input.value);
  input.value = "";

  guardarTareas();
});

// Guardar
function guardarTareas() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
  mostrarTareas();
}

// Editar
function editarTarea(i) {
  const nueva = prompt("Edita tu tarea:", tareas[i]);

  if (nueva !== null && nueva.trim() !== "") {
    tareas[i] = nueva.trim();
    guardarTareas();
  }
}

// Eliminar
function eliminarTarea(i) {
  tareas.splice(i, 1);
  guardarTareas();
}

// Inicializar
mostrarTareas();