
import { manejarSolicitud } from "./ia.js";

export default {
  async fetch(request, env) {
    const origen = request.headers.get("Origin");

    const headers = {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": origen || "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers });
    }

    if (request.method !== "POST") {
      return Response.json(
        { error: "Método no permitido" },
        { status: 405, headers }
      );
    }

    try {
      const resultado = await manejarSolicitud(request, env);

      return Response.json(resultado, { headers });
    } catch (error) {
      return Response.json(
        { error: "Error interno del servidor" },
        { status: 500, headers }
      );
    }
  }
};
