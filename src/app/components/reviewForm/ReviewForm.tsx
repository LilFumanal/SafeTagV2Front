"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  reviewSchema,
  ReviewFormInput,
  ReviewFormOutput,
} from "./reviewSchema";

// Import des sous-composants
import ConsultationModeSection from "./ConsultationModeSection";
import LanguagesSection from "./LanguagesSection";
import PathologiesSection from "./PathologiesSection";
import TagsSection from "./TagsSection";

interface ReviewFormProps {
  rppsId: string;
  availableAddresses: Array<{ id: string; label: string }>;
}

export default function ReviewForm({
  rppsId,
  availableAddresses,
}: ReviewFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormInput, unknown, ReviewFormOutput>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rppsId,
      isTeleconsultation: false,
      addressIds: [],
      addressAccessibilities: [],
      signLanguage: false,
      languages: ["FRENCH"],
      customLanguage: "",
      pathologies: [],
      comment: "",
    },
  });

  const watchAddressIds = watch("addressIds") || [];
  const watchTeleconsultation = Boolean(watch("isTeleconsultation"));

  const handleAddressToggle = (addressId: string) => {
    const currentAddresses = [...watchAddressIds];
    const index = currentAddresses.indexOf(addressId);

    if (index > -1) {
      currentAddresses.splice(index, 1);
    } else {
      currentAddresses.push(addressId);
    }

    setValue("addressIds", currentAddresses, { shouldValidate: true });

    const currentAccess = watch("addressAccessibilities") || [];
    if (index === -1) {
      setValue("addressAccessibilities", [
        ...currentAccess,
        { addressId, accessible: false },
      ]);
    } else {
      setValue(
        "addressAccessibilities",
        currentAccess.filter((item) => item.addressId !== addressId),
      );
    }
  };

  const handleAccessibilityChange = (
    addressId: string,
    isAccessible: boolean,
  ) => {
    const currentAccess = watch("addressAccessibilities") || [];
    const updatedAccess = currentAccess.map((item) =>
      item.addressId === addressId
        ? { ...item, accessible: isAccessible }
        : item,
    );
    setValue("addressAccessibilities", updatedAccess);
  };

  const onSubmit = async (data: ReviewFormOutput) => {
    setSubmitError(null);
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rppsId: data.rppsId,
          addressIds: data.addressIds,
          comment: data.comment,
          isTeleconsultation: data.isTeleconsultation,
          pathologies: data.pathologies,
          tags: data.tags,
        }),
      });

      if (!response.ok) {
        const errorBody: unknown = await response.json().catch(() => null);
        const errorMessage =
          typeof errorBody === "object" &&
          errorBody !== null &&
          "message" in errorBody &&
          typeof errorBody.message === "string"
            ? errorBody.message
            : null;

        throw new Error(
          response.status === 401
            ? "Connectez-vous pour publier un avis."
            : errorMessage ||
                "La publication de l'avis a échoué. Vérifiez les informations saisies.",
        );
      }

      setSuccess(true);
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue lors de la publication.",
      );
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-[#D1D1E9] bg-white px-5 py-8 text-center text-[#4A4E69] shadow-sm sm:px-8">
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#E4E0EF] text-xl font-bold text-[#4A4E69]">
          ✓
        </span>
        <h3 className="mb-2 text-xl font-black uppercase tracking-tight sm:text-2xl">
          Merci pour votre retour !
        </h3>
        <p className="font-medium leading-6 text-[#5E627D]">
          L&apos;avis a été enregistré avec succès et sera modéré d&apos;ici peu.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
      <section className="rounded-2xl border border-[#E4E0EF] bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F0ECFE] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#4A4E69]">
          <span>01</span>
          <span>Consultation</span>
        </div>
        <ConsultationModeSection
          register={register}
          errors={errors}
          availableAddresses={availableAddresses}
          watchAddressIds={watchAddressIds}
          watchTeleconsultation={watchTeleconsultation}
          handleAddressToggle={handleAddressToggle}
          handleAccessibilityChange={handleAccessibilityChange}
        />
      </section>

      <section className="rounded-2xl border border-[#E4E0EF] bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F0ECFE] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#4A4E69]">
          <span>02</span>
          <span>Langues et communication</span>
        </div>
        <LanguagesSection register={register} errors={errors} />
      </section>

      <section className="rounded-2xl border border-[#E4E0EF] bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F0ECFE] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#4A4E69]">
          <span>03</span>
          <span>Motif de consultation</span>
        </div>
        <PathologiesSection register={register} />
      </section>

      <section className="rounded-2xl border border-[#E4E0EF] bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F0ECFE] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#4A4E69]">
          <span>04</span>
          <span>Votre ressenti</span>
        </div>
        <TagsSection watch={watch} setValue={setValue} errors={errors} />
      </section>

      <section className="rounded-2xl border border-[#E4E0EF] bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F0ECFE] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#4A4E69]">
          <span>05</span>
          <span>Votre commentaire</span>
        </div>
        <label
          htmlFor="review-comment"
          className="mb-2 block text-sm font-bold text-[#4A4E69]"
        >
          Racontez votre expérience
        </label>
        <textarea
          id="review-comment"
          rows={5}
          placeholder="L'écoute, le suivi, le cadre des consultations..."
          {...register("comment")}
          className="w-full resize-y rounded-xl border border-[#D1D1E9] bg-[#FCFBFE] p-3 text-base leading-6 text-[#4A4E69] shadow-sm outline-none transition placeholder:text-[#9A96AE] focus:border-[#4A4E69] focus:ring-2 focus:ring-[#4A4E69]/20 sm:p-4"
        />
        {errors.comment && (
          <p role="alert" className="mt-2 text-sm font-medium text-red-600">
            {errors.comment.message}
          </p>
        )}
      </section>

      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
        >
          {submitError}
        </div>
      )}

      <div className="pt-1 sm:pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-14 w-full rounded-xl bg-[#4A4E69] px-5 py-4 text-base font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-[#3b3e54] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#887E9F]/40 disabled:cursor-not-allowed disabled:bg-[#B1B4C9] sm:tracking-widest"
        >
          {isSubmitting ? "Envoi en cours..." : "Publier mon avis"}
        </button>
        <p className="mt-3 text-center text-xs leading-5 text-[#77728E] sm:text-sm">
          Votre avis sera examiné avant d&apos;être publié.
        </p>
      </div>
    </form>
  );
}
