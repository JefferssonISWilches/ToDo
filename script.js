
document.getElementById("titulo").innerHTML = "Mi Lista de Tareas";


const formulario = document.getElementById("formulario-tarea");
const input = document.getElementById("nueva-tarea");
const lista = document.getElementById("lista-tareas");
const alerta = document.getElementById("alerta");

formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    const texto = input.value.trim();
    if (texto === "") return;

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";
    li.innerHTML = `
        ${texto}
        <button class="btn btn-danger btn-sm eliminar">
            <i class="bi bi-x-lg"></i>
        </button>
    `;

    lista.appendChild(li);

    input.value = "";

    alerta.classList.remove("d-none");
    setTimeout(() => alerta.classList.add("d-none"), 2000);
});

lista.addEventListener("click", function(e) {
    if (e.target.closest(".eliminar")) {
        e.target.closest("li").remove();
    }
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function(e) {
        const destino = this.getAttribute("href");

        if (destino.startsWith("#")) {
            e.preventDefault();
            document.querySelector(destino).scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
