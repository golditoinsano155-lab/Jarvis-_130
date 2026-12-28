
let reconocimiento = null;
let escuchando = false;

export function iniciarVoz(al recibirTexto) {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Tu navegador no admite reconocimiento de voz. Prueba con Chrome.");
    return;
  }

  if (escuchando) {
    reconocimiento?.stop();
    escuchando = false;
    return;
  }

  reconocimiento = new SpeechRecognition();
  reconocimiento.lang = "es-MX";
  reconocimiento.continuous = false;
  reconocimiento.interimResults = false;
  reconocimiento.maxAlternatives = 1;

  reconocimiento.onstart = () => {
    escuchando = true;
    document.body.classList.add("escuchando");

    const estado = document.getElementById("estado");
    if (estado) estado.textContent = "ESCUCHANDO...";
  };

  reconocimiento.onresult = (evento) => {
    const texto = evento.results[0][0].transcript.trim();

    if (texto) {
      recibirTexto(texto);
    }
  };

  reconocimiento.onerror = (evento) => {
    console.error("Error de voz:", evento.error);

    const estado = document.getElementById("estado");
    if (estado) {
      estado.textContent =
        evento.error === "not-allowed"
          ? "PERMISO DE MICRÓFONO DENEGADO"
          : "ERROR DE RECONOCIMIENTO";
    }
  };

  reconocimiento.onend = () => {
    escuchando = false;
    document.body.classList.remove("escuchando");
  };

  try {
    reconocimiento.start();
  } catch (error) {
    console.error("No se pudo iniciar el micrófono:", error);
    escuchando = false;
  }
}

export function detenerVoz() {
  if (reconocimiento && escuchando) {
    reconocimiento.stop();
    escuchando = false;
  }
}
