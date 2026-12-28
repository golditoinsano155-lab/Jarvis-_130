
import { iniciarVoz } from "./voz.js";
import { procesarComando } from "./comandos.js";
import { enviarMensaje } from "./api.js";
import { obtenerHistorial, guardarMensaje } from "./memoria.js";

const $ = (id) => document.getElementById(id);

const formulario = $("formulario");
const entrada = $("entrada");
const chat = $("chat");
const estado = $("estado");
const mic = $("mic");

function mostrarMensaje(texto, clase) {
  const mensaje = document.createElement("div");
  mensaje.className = `msg ${clase}`;
  mensaje.textContent = texto;
  chat.appendChild(mensaje);
  chat.scrollTop = chat.scrollHeight;
}

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const texto = entrada.value.trim();
  if (!texto) return;

  entrada.value = "";
  mostrarMensaje(texto, "yo");
  guardarMensaje("usuario", texto);

  estado.textContent = "PROCESANDO...";
  document.body.classList.add("pensando");

  try {
    const comando = procesarComando(texto);

    let respuesta;

    if (comando) {
      respuesta = comando;
    } else {
      respuesta = await enviarMensaje(texto, obtenerHistorial());
    }

    mostrarMensaje(respuesta, "jarvis");
    guardarMensaje("jarvis", respuesta);
    estado.textContent = "EN LÍNEA";

  } catch (error) {
    mostrarMensaje(
      "Error: " + error.message,
      "jarvis"
    );
    estado.textContent = "ERROR DE CONEXIÓN";
  } finally {
    document.body.classList.remove("pensando");
  }
});

mic.addEventListener("click", () => {
  iniciarVoz((texto) => {
    entrada.value = texto;
  });
});

estado.textContent = "JARVIS INICIADO";
