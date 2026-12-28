
import { iniciarVoz } from "./voz.js";
import { procesarComando } from "./comandos.js";
import { enviarMensaje } from "./api.js";
import { obtenerHistorial, guardarMensaje } from "./memoria.js";

const $ = (id) => document.getElementById(id);

const chat = $("chat");
alert("JARVIS: app.js se está ejecutando");
const formulario = $("formulario");
const entrada = $("entrada");
const estado = $("estado");
const mic = $("mic");

function mostrarMensaje(texto, tipo = "jarvis") {
  const mensaje = document.createElement("div");
  mensaje.className = `msg ${tipo}`;
  mensaje.textContent = texto;
  chat.appendChild(mensaje);
  chat.scrollTop = chat.scrollHeight;
}

function cambiarEstado(nombre, texto) {
  document.body.classList.remove(
    "escuchando",
    "pensando",
    "hablando"
  );

  if (nombre) {
    document.body.classList.add(nombre);
  }

  if (estado) {
    estado.textContent = texto;
  }
}

async function hablar(texto) {
  if (!("speechSynthesis" in window)) return;

  cambiarEstado("hablando", "JARVIS RESPONDIENDO");

  window.speechSynthesis.cancel();

  const voz = new SpeechSynthesisUtterance(texto);
  voz.lang = "es-MX";
  voz.rate = 1;

  voz.onend = () => {
    cambiarEstado("", "EN LÍNEA");
  };

  window.speechSynthesis.speak(voz);
}

async function procesarMensaje(texto) {
  texto = texto.trim();

  if (!texto) return;

  mostrarMensaje(texto, "yo");
  guardarMensaje("user", texto);

  entrada.value = "";

  cambiarEstado("pensando", "PROCESANDO...");

  try {
    const comando = await procesarComando(texto);

    if (comando?.manejado) {
      mostrarMensaje(comando.respuesta);
      guardarMensaje("assistant", comando.respuesta);

      await hablar(comando.respuesta);
      return;
    }

    const historial = obtenerHistorial();
    const respuesta = await enviarMensaje(texto, historial);

    mostrarMensaje(respuesta);
    guardarMensaje("assistant", respuesta);

    await hablar(respuesta);

    cambiarEstado("", "EN LÍNEA");

  } catch (error) {
    console.error("Error de JARVIS:", error);

    mostrarMensaje(
      "No pude conectarme con mi servidor. Revisa la configuración y tu conexión."
    );

    cambiarEstado("", "ERROR DE CONEXIÓN");
  }
}

// EVENTO PRINCIPAL: EVITA QUE SE RECARGUE LA PÁGINA
if (formulario) {
  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    evento.stopPropagation();

    await procesarMensaje(entrada.value);
  });
} else {
  console.error("No se encontró el formulario de JARVIS.");
}

// BOTÓN DEL MICRÓFONO
mic?.addEventListener("click", () => {
  iniciarVoz((texto) => {
    procesarMensaje(texto);
  });
});

// INICIO DE JARVIS
cambiarEstado("", "EN LÍNEA");

mostrarMensaje("Sistemas iniciados. A tu servicio.");

// RECUPERAR CONVERSACIÓN ANTERIOR
for (const mensaje of obtenerHistorial()) {
  if (
    mensaje.role === "user" ||
    mensaje.role === "assistant"
  ) {
    mostrarMensaje(
      mensaje.content,
      mensaje.role === "user" ? "yo" : "jarvis"
    );
  }
}
