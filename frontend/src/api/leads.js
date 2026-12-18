// Cliente del backend. La URL se configura con VITE_API_URL (ver .env.example del frontend).
// El backend se construye en la Fase 4; hasta entonces el envío mostrará un error de conexión.
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export async function submitLead(lead) {
  const response = await fetch(`${API_URL}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status} al enviar el formulario`);
  }
  return response.json();
}
