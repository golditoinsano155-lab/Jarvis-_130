
const CLAVE_MEMORIA = "jarvis_historial";

export function obtenerHistorial() {
  try {
    const datos = localStorage.getItem(CLAVE_MEMORIA);
    return datos ? JSON.parse(datos) : [];
  } catch (error) {
    console.error("Error al cargar memoria:", error);
    return [];
  }
}

export function guardarMensaje(role, content) {
  const historial = obtenerHistorial();

  historial.push({
    role,
    content,
    fecha: new Date().toISOString()
  });

  // Conserva los últimos 100 mensajes
  const recientes = historial.slice(-100);

  try {
    localStorage.setItem(
      CLAVE_MEMORIA,
      JSON.stringify(recientes)
    );
  } catch (error) {
    console.error("Error al guardar memoria:", error);
  }
}

export function borrarMemoria() {
  localStorage.removeItem(CLAVE_MEMORIA);
}
