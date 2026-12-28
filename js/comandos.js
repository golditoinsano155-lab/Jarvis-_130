
export async function procesarComando(texto) {
  const comando = texto.toLowerCase().trim();

  if (
    comando.includes("qué hora") ||
    comando.includes("dime la hora")
  ) {
    return {
      manejado: true,
      respuesta: `Son las ${new Date().toLocaleTimeString("es-MX", {
        hour: "2-digit",
        minute: "2-digit"
      })}.`
    };
  }

  if (
    comando.includes("qué fecha") ||
    comando.includes("qué día es hoy")
  ) {
    return {
      manejado: true,
      respuesta: `Hoy es ${new Date().toLocaleDateString("es-MX", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      })}.`
    };
  }

  if (
    comando.includes("abre google") ||
    comando.includes("abrir google")
  ) {
    window.open("https://www.google.com", "_blank");

    return {
      manejado: true,
      respuesta: "Abriendo Google."
    };
  }

  if (comando.startsWith("busca ")) {
    const consulta = texto.slice(6).trim();

    if (consulta) {
      window.open(
        "https://www.google.com/search?q=" +
        encodeURIComponent(consulta),
        "_blank"
      );

      return {
        manejado: true,
        respuesta: `Buscando ${consulta} en Google.`
      };
    }
  }

  return {
    manejado: false,
    respuesta: ""
  };
}
