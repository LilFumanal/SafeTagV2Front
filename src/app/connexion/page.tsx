"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ConnexionPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.message || data.error || "Identifiants incorrects");
        return;
      }

      const sessionResponse = await fetch("/api/auth/me", { cache: "no-store" });
      const session = await sessionResponse.json().catch(() => ({}));
      if (!sessionResponse.ok || session.authenticated !== true) {
        const sessionErrors: Record<string, string> = {
          missing_cookie: "La session n’a pas été enregistrée par le navigateur.",
          invalid_or_expired_token: "Le jeton de connexion est invalide ou expiré.",
          jwt_rejected: "La passerelle a refusé le jeton de connexion.",
          user_not_found: "Le compte associé au jeton est introuvable.",
        };
        setError(
          sessionErrors[session.reason] ||
            session.error ||
            "La connexion n’a pas pu être confirmée. Réessayez."
        );
        return;
      }

      router.replace("/");
      router.refresh();
    } catch {
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen px-4 pt-12 bg-white">
      <h1 className="text-xl font-semibold text-brand-dark-violet mb-6">
        Connexion
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm text-brand-dark">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm text-brand-dark">
            Mot de passe
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
          />
        </div>

        {error && (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 bg-brand-pink text-brand-dark-violet font-medium py-2 rounded-md hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
