"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ReviewForm from "@/app/components/reviewForm/ReviewForm";

export default function LeaveReviewPage() {
  const searchParams = useSearchParams();
  const rppsId = searchParams.get("rppsId");

  const [practitioner, setPractitioner] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!rppsId) {
      setError("Aucun identifiant de praticien fourni.");
      setIsLoading(false);
      return;
    }

    const fetchPractitioner = async () => {
      try {
        const response = await fetch(
          `/api/practitioners/${encodeURIComponent(rppsId)}`,
          { cache: "no-store" },
        );
        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Praticien introuvable"
              : "Impossible de charger le praticien.",
          );
        }

        const data = await response.json();
        setPractitioner(data);
      } catch (err: unknown) {
        setError(
          err instanceof Error
            ? err.message
            : "Impossible de charger le praticien.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchPractitioner();
  }, [rppsId]);

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Chargement...
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        {error}
      </div>
    );

  // Formatage des adresses pour correspondre au format attendu par le ReviewForm
  const availableAddresses =
    practitioner?.practiceAddresses?.map((addr: any) => ({
      id: addr.id || crypto.randomUUID(), // Fallback si l'API ne renvoie pas d'ID d'adresse
      label:
        `${addr.streetNumber || ""} ${addr.street}, ${addr.zipCode} ${addr.city}`.trim(),
    })) || [];

  return (
    <div className="flex min-h-screen bg-gray-50 m-0 p-0">
      {/* Carte praticien minimaliste collée à gauche */}
      <aside className="w-64 md:w-72 bg-white shadow-lg h-screen sticky top-0 m-0 flex flex-col z-10">
        <div className="bg-[#4A4E69] text-white p-6 rounded-br-lg">
          <h2 className="text-xl font-bold uppercase tracking-tight">
            {practitioner.name}
          </h2>
          <p className="text-sm mt-1 opacity-90 font-medium">
            {practitioner.professions?.[1] || "Praticien"}
          </p>
        </div>
      </aside>

      {/* Zone principale contenant le formulaire */}
      <main className="flex-1 p-6 md:p-12 flex flex-col justify-center">
        <div className="max-w-3xl mx-auto w-full bg-brand-pale-violet rounded-3xl shadow-sm p-6 md:p-10 border border-gray-100">
          <h1 className="text-3xl font-black text-[#4A4E69] mb-2 text-center uppercase tracking-tight">
            Donnez votre avis :
          </h1>
          <p className="text-[#5E627D] text-center font-medium mb-8">
            Aidez la communauté en partageant votre expérience de manière
            constructive.????????????
          </p>

          <ReviewForm
            rppsId={rppsId ?? ""}
            availableAddresses={availableAddresses}
          />
        </div>
      </main>
    </div>
  );
}
