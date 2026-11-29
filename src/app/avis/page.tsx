"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ReviewForm from "@/app/components/reviewForm/ReviewForm";

interface Practitioner {
  name: string;
  professions?: string[] | null;
  practiceAddresses?: Array<{
    id?: string | null;
    streetNumber?: string | null;
    street?: string | null;
    zipCode?: string | null;
    city?: string | null;
  }> | null;
}

export default function LeaveReviewPage() {
  const searchParams = useSearchParams();
  const rppsId = searchParams.get("rppsId");

  const [practitioner, setPractitioner] = useState<Practitioner | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!rppsId) return;

    let active = true;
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

        const data = (await response.json()) as Practitioner;
        if (active) setPractitioner(data);
      } catch (err: unknown) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Impossible de charger le praticien.",
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    void fetchPractitioner();

    return () => {
      active = false;
    };
  }, [rppsId]);

  if (!rppsId)
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#F8F7FC] px-4">
        <p role="alert" className="text-center font-medium text-red-700">
          Aucun identifiant de praticien fourni.
        </p>
      </div>
    );

  if (isLoading)
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#F8F7FC] px-4 text-[#4A4E69]">
        <p className="rounded-2xl border border-[#E4E0EF] bg-white px-6 py-5 font-medium shadow-sm">
          Chargement du formulaire...
        </p>
      </div>
    );
  if (error)
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#F8F7FC] px-4">
        <p
          role="alert"
          className="max-w-lg rounded-2xl border border-red-200 bg-white px-6 py-5 text-center font-medium text-red-700 shadow-sm"
        >
          {error}
        </p>
      </div>
    );
  if (!practitioner)
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#F8F7FC] px-4">
        <p role="alert" className="text-center font-medium text-red-700">
          Impossible de charger les informations du praticien.
        </p>
      </div>
    );

  const availableAddresses =
    practitioner.practiceAddresses?.map((addr) => {
      const street = [addr.streetNumber, addr.street]
        .filter(Boolean)
        .join(" ");
      const locality = [addr.zipCode, addr.city].filter(Boolean).join(" ");

      return {
        id: addr.id || crypto.randomUUID(),
        label: [street, locality].filter(Boolean).join(", "),
      };
    }) ?? [];

  return (
    <div className="min-h-screen bg-[#F8F7FC]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row">
        <aside className="w-full shrink-0 border-b border-[#E6E2EF] bg-white lg:w-80 lg:border-b-0 lg:border-r">
          <div className="bg-[#4A4E69] px-5 py-5 text-white sm:px-7 lg:sticky lg:top-0 lg:rounded-br-3xl lg:px-8 lg:py-9">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-white/70">
              Votre avis concerne
            </p>
            <h2 className="break-words text-lg font-bold uppercase tracking-tight sm:text-xl">
              {practitioner.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-white/85">
              {practitioner.professions?.[1] || "Praticien"}
            </p>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-12">
          <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-[#E4E0EF] bg-brand-pale-violet shadow-[0_18px_55px_-35px_rgba(74,78,105,0.5)]">
            <header className="px-5 pb-6 pt-7 sm:px-8 sm:pb-8 sm:pt-9 lg:px-10">
              <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#887E9F]">
                SafeTag · Partage d&apos;expérience
              </p>
              <h1 className="text-center text-2xl font-black uppercase tracking-tight text-[#4A4E69] sm:text-3xl lg:text-4xl">
                Donnez votre avis
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-6 text-[#5E627D] sm:text-base">
                Aidez la communauté en partageant votre expérience de manière
                constructive et bienveillante.
              </p>
            </header>

            <div className="px-4 pb-5 sm:px-8 sm:pb-8 lg:px-10 lg:pb-10">
              <ReviewForm
                rppsId={rppsId ?? ""}
                availableAddresses={availableAddresses}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
