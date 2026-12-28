
export function verificarAcceso(request, env) {
  const claveConfigurada = env.CLAVE_ACCESO;

  if (!claveConfigurada) {
    return false;
  }

  const autorizacion = request.headers.get("Authorization");

  if (!autorizacion) {
    return false;
  }

  return autorizacion === `Bearer ${claveConfigurada}`;
}

export function respuestaNoAutorizada() {
  return new Response(
    JSON.stringify({
      error: "Acceso no autorizado"
    }),
    {
      status: 401,
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
}
