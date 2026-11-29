"use client";

import Link from "next/link";
import { useState } from "react";

export default function InscriptionPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isCreated, setIsCreated] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.message || data.error || "Impossible de créer le compte");
        return;
      }

      setIsCreated(true);
    } catch {
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col items-center justify-start min-h-screen px-4 pt-12 bg-white">
      <h1 className="text-xl font-semibold text-brand-dark-violet mb-6">
        Inscription
      </h1>

      {isCreated ? (
        <div className="w-full max-w-sm text-center">
          <p className="text-sm text-brand-dark mb-4" role="status">
            Votre compte a été créé. Vous pouvez maintenant vous connecter.
          </p>
          <Link
            href="/connexion"
            className="block bg-brand-pink text-brand-dark-violet font-medium py-2 rounded-md hover:opacity-90"
          >
            Aller à la connexion
          </Link>
        </div>
      ) : (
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
              onChange={(event) => setEmail(event.target.value)}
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
              onChange={(event) => setPassword(event.target.value)}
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
            {loading ? "Création..." : "Créer mon compte"}
          </button>
        </form>
      )}
    </main>
  );
}
