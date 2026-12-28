
console.log("JARVIS: app.js iniciado");

const formulario = document.getElementById("formulario");
const entrada = document.getElementById("entrada");
const chat = document.getElementById("chat");
const estado = document.getElementById("estado");

alert("JARVIS: app.js se está ejecutando correctamente");

if (!formulario) {
  alert("ERROR: No encuentro el formulario");
} else {
  formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const texto = entrada.value.trim();

    if (!texto) return;

    const mensaje = document.createElement("div");
    mensaje.className = "msg yo";
    mensaje.textContent = texto;
    chat.appendChild(mensaje);

    const respuesta = document.createElement("div");
    respuesta.className = "msg jarvis";
    respuesta.textContent = "¡Te recibo! El sistema de pruebas funciona.";
    chat.appendChild(respuesta);

    entrada.value = "";
    chat.scrollTop = chat.scrollHeight;

    estado.textContent = "PRUEBA COMPLETADA";
  });

  console.log("JARVIS: formulario conectado");
}
