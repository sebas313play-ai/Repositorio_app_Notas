const formulario = document.getElementById("formulario");
const input = document.getElementById("inputRecordatorio");
const lista = document.getElementById("listaRecordatorios");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const texto = input.value.trim();


    if (texto === "") {
        alert("No puedes agregar un recordatorio vacío");
        return;
    }

    agregarRecordatorio(texto);
    input.value = "";
});

function agregarRecordatorio(texto) {

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = texto;

    const contenedorBotones = document.createElement("div");
    contenedorBotones.classList.add("botones");

    const btnRealizar = document.createElement("button");
    btnRealizar.textContent = "✔";
    btnRealizar.classList.add("btn-realizar");

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "🗑";
    btnEliminar.classList.add("btn-eliminar");

    btnRealizar.addEventListener("click", function () {
        span.classList.add("realizado");


        lista.appendChild(li);
    });


    btnEliminar.addEventListener("click", function () {
        li.remove();
    });

    contenedorBotones.appendChild(btnRealizar);
    contenedorBotones.appendChild(btnEliminar);

    li.appendChild(span);
    li.appendChild(contenedorBotones);

    lista.appendChild(li);
}