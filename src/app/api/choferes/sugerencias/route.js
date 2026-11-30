import { connection } from "next/server";
import { jsonError, jsonOk } from "@/libs/api_helpers";
import { descartarSugerenciaChofer } from "@/libs/sima_db";

export async function DELETE(request) {
  await connection();
  try {
    const nombre = new URL(request.url).searchParams.get("nombre");
    const quitado = await descartarSugerenciaChofer(nombre);
    return jsonOk(quitado, "Sugerencia quitada");
  } catch (error) {
    return jsonError(error.message || "No se pudo quitar la sugerencia", error.status || 500);
  }
}
