import { createTransport } from "nodemailer";
import { florcarContact } from "../../site-config";

const validServices = new Set(["Transporte de carga", "Fletes"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const maximumBodyBytes = 20_000;

type QuoteRequest = {
  name: string;
  company: string;
  phone: string;
  replyEmail: string;
  service: string;
  origin: string;
  destination: string;
  date: string;
  details: string;
  website: string;
};

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isQuoteRequest(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function errorResponse(message: string, status: number) {
  return Response.json({ message }, { status });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return errorResponse("No se pudo validar el origen de la solicitud.", 403);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maximumBodyBytes) {
    return errorResponse("La solicitud es demasiado extensa.", 413);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return errorResponse("El formato de la solicitud no es válido.", 415);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return errorResponse("No se pudo leer la solicitud. Revisa los datos e inténtalo nuevamente.", 400);
  }

  if (!isQuoteRequest(payload)) {
    return errorResponse("Los datos de la solicitud no son válidos.", 400);
  }

  const data: QuoteRequest = {
    name: readString(payload.name),
    company: readString(payload.company),
    phone: readString(payload.phone),
    replyEmail: readString(payload.replyEmail),
    service: readString(payload.service),
    origin: readString(payload.origin),
    destination: readString(payload.destination),
    date: readString(payload.date),
    details: readString(payload.details),
    website: readString(payload.website),
  };

  if (data.website) {
    return errorResponse("No se pudo validar la solicitud.", 400);
  }

  if (
    !data.name ||
    data.name.length > 120 ||
    !data.phone ||
    data.phone.length > 40 ||
    !emailPattern.test(data.replyEmail) ||
    data.replyEmail.length > 254 ||
    !validServices.has(data.service)
  ) {
    return errorResponse("Revisa los campos obligatorios e inténtalo nuevamente.", 400);
  }

  if (
    data.company.length > 120 ||
    data.origin.length > 160 ||
    data.destination.length > 160 ||
    data.date.length > 10 ||
    data.details.length > 4000 ||
    (data.date && !/^\d{4}-\d{2}-\d{2}$/.test(data.date))
  ) {
    return errorResponse("Algunos datos superan el límite permitido.", 400);
  }

  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!appPassword || !florcarContact.email) {
    console.error("Falta configurar GMAIL_APP_PASSWORD para el envío de cotizaciones.");
    return errorResponse("El envío automático no está configurado todavía. Inténtalo más tarde.", 503);
  }

  if (appPassword.length !== 16) {
    console.error("GMAIL_APP_PASSWORD no tiene el formato válido de una contraseña de aplicación de Gmail.");
    return errorResponse("El envío automático no está configurado todavía. Inténtalo más tarde.", 503);
  }

  const transporter = createTransport({
    service: "gmail",
    auth: {
      user: florcarContact.email,
      pass: appPassword,
    },
  });

  const text = [
    "Nueva solicitud de cotización para Florcar",
    "",
    `Nombre y apellido: ${data.name}`,
    `Empresa: ${data.company || "No indicada"}`,
    `Teléfono: ${data.phone}`,
    `Correo electrónico: ${data.replyEmail}`,
    `Tipo de servicio: ${data.service}`,
    `Ubicación de origen: ${data.origin || "No indicada"}`,
    `Ubicación de destino: ${data.destination || "No indicada"}`,
    `Fecha estimada: ${data.date || "No indicada"}`,
    "",
    "Detalle de la solicitud:",
    data.details || "Sin detalles adicionales.",
  ].join("\n");

  try {
    await transporter.sendMail({
      from: `Florcar <${florcarContact.email}>`,
      to: florcarContact.email,
      replyTo: data.replyEmail,
      subject: "Nueva solicitud de cotización | Florcar",
      text,
    });
  } catch (error) {
    console.error(
      "No se pudo enviar la solicitud de cotización por Gmail.",
      error instanceof Error ? error.message : "Error desconocido",
    );
    return errorResponse("No se pudo enviar tu solicitud. Inténtalo nuevamente más tarde.", 502);
  }

  return Response.json({
    message: "Tu solicitud se envió correctamente a Florcar.",
  });
}
