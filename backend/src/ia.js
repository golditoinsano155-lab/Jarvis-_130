
import { PERSONALIDAD_JARVIS } from "./personalidad.js";

export async function manejarSolicitud(request, env) {
  const autorizacion = request.headers.get("Authorization");

  if (
    !env.CLAVE_ACCESO ||
    autorizacion !== `Bearer ${env.CLAVE_ACCESO}`
  ) {
    throw new Error("Acceso no autorizado");
  }

  if (!env.ANTHROPIC_API_KEY) {
    throw new Error("Falta configurar la API");
  }

  const datos = await request.json();

  if (!datos.message || typeof datos.message !== "string") {
    throw new Error("Mensaje inválido");
  }

  const historial = Array.isArray(datos.history)
    ? datos.history
        .filter(m => ["user", "assistant"].includes(m.role))
        .slice(-20)
        .map(m => ({
          role: m.role,
          content: String(m.content).slice(0, 4000)
        }))
    : [];

  const mensajes = [
    ...historial,
    { role: "user", content: datos.message.slice(0, 4000) }
  ];

  const respuesta = await fetch(
    "https://api.anthropic.com/v1/messages",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 1000,
        system: PERSONALIDAD_JARVIS,
        messages: mensajes
      })
    }
  );

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error("Error al comunicarse con Claude");
  }

  return {
    response: resultado.content
      ?.filter(item => item.type === "text")
      .map(item => item.text)
      .join("\n") || "No recibí una respuesta."
  };
}
