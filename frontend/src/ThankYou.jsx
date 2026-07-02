import React from "react";
import { Link } from "react-router-dom";

export default function ThankYou() {
  let lang = "es";
  try {
    lang = localStorage.getItem("lang") || "es";
  } catch {}
  const es = lang === "es";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-6">
      <h1 className="text-4xl font-bold text-golden-600 mb-4">
        {es ? "¡Gracias!" : "Thank you!"}
      </h1>
      <p className="text-gray-700 text-lg mb-6">
        {es
          ? "Tu mensaje fue enviado exitosamente. Te contactaremos pronto."
          : "Your message was sent successfully. We'll get back to you soon."}
      </p>
      <Link to="/" className="text-golden-600 underline">
        {es ? "Volver al inicio" : "Back to home"}
      </Link>
    </div>
  );
}
