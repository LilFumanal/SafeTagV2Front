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

  // Le userId viendra de votre contexte d'authentification (à relier plus tard)
  const mockUserId = "d3b07384-d113-49cd-a5d6-83a061488c03";

  useEffect(() => {
    if (!rppsId) {
      setError("Aucun identifiant de praticien fourni.");
      setIsLoading(false);
      return;
    }

    const fetchPractitioner = async () => {
      try {
        // Remplacez le port par celui de votre Gateway ou RPPS Service
        const response = await fetch(
          `https://api.safetagpsy.fr/api/v1/rpps/${rppsId}`,
        );
        if (!response.ok) throw new Error("Praticien introuvable");

        const data = await response.json();
        console.log("Données brutes reçues :", JSON.stringify(data, null, 2));
        setPractitioner(data);
      } catch (err: any) {
        setError(err.message);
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
    <div className="min-h-screen bg-gray-50">
      <aside className="border-b border-[#E6E2EF] bg-white">
        <div className="mx-auto w-full max-w-3xl px-4 py-3 sm:px-6 sm:py-4">
          <div className="rounded-xl bg-[#4A4E69] px-4 py-3 text-white sm:px-5">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-white/75">
              Votre avis concerne
            </p>
            <h2 className="break-words text-lg font-bold uppercase tracking-tight sm:text-xl">
              {practitioner.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-white/90">
              {practitioner.professions?.[1] || "Praticien"}
            </p>
          </div>
        </div>
      </aside>

      <main className="mx-auto w-full max-w-4xl min-w-0 px-4 py-6 sm:px-6 sm:py-8 lg:py-10">
        <div className="mx-auto w-full max-w-3xl rounded-3xl border border-[#E4E0EF] bg-brand-pale-violet p-4 shadow-sm sm:p-6 md:p-10">
          <h1 className="mb-2 text-center text-2xl font-black uppercase tracking-tight text-[#4A4E69] sm:text-3xl">
            Donnez votre avis :
          </h1>
          <p className="mb-6 text-center text-sm font-medium leading-6 text-[#5E627D] sm:mb-8 sm:text-base">
            Aidez la communauté en partageant votre expérience de manière
            constructive et bienveillante.
          </p>

          <ReviewForm
            rppsId={rppsId ?? ""}
            userId={mockUserId}
            availableAddresses={availableAddresses}
          />
        </div>
      </main>
    </div>
  );
}
