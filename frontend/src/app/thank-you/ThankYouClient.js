"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function ThankYouClient() {
  // Spanish is the prerendered default; apply the stored preference after
  // mount so server and client markup match.
  const [language, setLanguage] = useState("es");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("lang");
      if (stored === "en" || stored === "es") setLanguage(stored);
    } catch {}
  }, []);

  const es = language === "es";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-6">
      <h1 className="text-4xl font-bold text-brand-700 mb-4">
        {es ? "¡Gracias!" : "Thank you!"}
      </h1>
      <p className="text-gray-700 text-lg mb-6">
        {es
          ? "Tu mensaje fue enviado exitosamente. Te contactaremos pronto."
          : "Your message was sent successfully. We'll get back to you soon."}
      </p>
      <Link href="/" className="text-brand-700 underline">
        {es ? "Volver al inicio" : "Back to home"}
      </Link>
    </div>
  );
}
