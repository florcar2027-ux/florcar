"use client";

import { useState, type FormEvent } from "react";

export default function QuoteForm() {
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
    setMessage("");
    setIsError(false);
    setIsSending(true);

    try {
      const response = await fetch("/api/cotizar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          company: formData.get("company"),
          phone: formData.get("phone"),
          replyEmail: formData.get("replyEmail"),
          service: formData.get("service"),
          origin: formData.get("origin"),
          destination: formData.get("destination"),
          date: formData.get("date"),
          details: formData.get("details"),
          website: formData.get("website"),
        }),
      });

      const result: unknown = await response.json().catch(() => null);
      const responseMessage =
        typeof result === "object" &&
        result !== null &&
        "message" in result &&
        typeof result.message === "string"
          ? result.message
          : "";

      if (!response.ok) {
        setIsError(true);
        setMessage(
          responseMessage || "No se pudo enviar tu solicitud. Inténtalo nuevamente.",
        );
        return;
      }

      setMessage(responseMessage || "Tu solicitud se envió correctamente a Florcar.");
      form.reset();
    } catch (error) {
      console.error(
        "No se pudo conectar con el servicio de cotizaciones.",
        error instanceof Error ? error.message : "Error desconocido",
      );
      setIsError(true);
      setMessage(
        "Necesitas conexión a Internet para enviar tu solicitud. Inténtalo nuevamente cuando estés en línea.",
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <label aria-hidden="true" className="quote-honeypot">
        Sitio web
        <input autoComplete="off" name="website" tabIndex={-1} />
      </label>
      <div className="form-grid">
        <div className="form-section-heading">
          <span>01</span>
          <div>
            <h3>Tus datos</h3>
            <p>Información para responder tu solicitud.</p>
          </div>
        </div>
        <label className="field">
          <span>Nombre y apellido *</span>
          <input autoComplete="name" name="name" required />
        </label>
        <label className="field">
          <span>Empresa</span>
          <input autoComplete="organization" name="company" />
        </label>
        <label className="field">
          <span>Teléfono *</span>
          <input
            autoComplete="tel"
            name="phone"
            required
            type="tel"
          />
        </label>
        <label className="field">
          <span>Correo electrónico *</span>
          <input
            autoComplete="email"
            name="replyEmail"
            required
            type="email"
          />
        </label>
        <div className="form-section-heading form-section-service">
          <span>02</span>
          <div>
            <h3>Detalles del traslado</h3>
            <p>Cuéntanos el servicio, recorrido y fecha estimada.</p>
          </div>
        </div>
        <label className="field">
          <span>Tipo de servicio *</span>
          <select defaultValue="" name="service" required>
            <option disabled value="">
              Selecciona un servicio
            </option>
            <option>Transporte de carga</option>
            <option>Fletes</option>
          </select>
        </label>
        <label className="field">
          <span>Fecha estimada</span>
          <input name="date" type="date" />
        </label>
        <label className="field">
          <span>Ubicación de origen</span>
          <input autoComplete="address-level2" name="origin" />
        </label>
        <label className="field">
          <span>Ubicación de destino</span>
          <input autoComplete="address-level2" name="destination" />
        </label>
        <label className="field field-wide">
          <span>Detalle de la solicitud</span>
          <textarea
            name="details"
            placeholder="Cuéntanos qué necesitas trasladar y cualquier otro detalle relevante."
            rows={4}
          />
        </label>
      </div>
      <div className="form-bottom">
        <button
          className="button button-red quote-submit"
          disabled={isSending}
          type="submit"
        >
          {isSending ? "Enviando..." : "Enviar solicitud"}
          {!isSending && <span aria-hidden="true">↗</span>}
        </button>
      </div>
      {message && (
        <p
          aria-live={isError ? "assertive" : "polite"}
          className={`form-message${isError ? " form-message-error" : ""}`}
          role={isError ? "alert" : "status"}
        >
          {message}
        </p>
      )}
    </form>
  );
}
