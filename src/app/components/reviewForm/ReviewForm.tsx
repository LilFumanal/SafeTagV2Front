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
      <div className="p-8 text-center bg-brand-pale-violet text-[#4A4E69] rounded-2xl border border-[#D1D1E9]">
        <h3 className="font-black text-2xl uppercase tracking-tight mb-2">
          Merci pour votre retour !
        </h3>
        <p className="text-[#5E627D] font-medium">
          L&apos;avis a été enregistré avec succès et sera modéré d&apos;ici peu.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <ConsultationModeSection
        register={register}
        errors={errors}
        availableAddresses={availableAddresses}
        watchAddressIds={watchAddressIds}
        handleAddressToggle={handleAddressToggle}
        handleAccessibilityChange={handleAccessibilityChange}
      />

      <LanguagesSection register={register} errors={errors} />

      <PathologiesSection register={register} />

      <TagsSection watch={watch} setValue={setValue} errors={errors} />

      {/* 4. Commentaire libre (resté dans le parent car très court) */}
      <div>
        <label className="block text-sm font-bold text-[#4A4E69] uppercase tracking-wide mb-2">
          Votre avis détaillé
        </label>
        <textarea
          rows={4}
          placeholder="Racontez votre expérience clinique, l'écoute du praticien..."
          {...register("comment")}
          className="w-full rounded-xl border-[#D1D1E9] bg-white shadow-sm focus:border-[#4A4E69] focus:ring-[#4A4E69] text-sm p-4 text-[#4A4E69]"
        />
        {errors.comment && (
          <p className="text-sm font-medium text-red-500 mt-1">
            {errors.comment.message}
          </p>
        )}
      </div>

      {submitError && (
        <div className="p-4 bg-red-50 text-red-700 text-sm font-medium rounded-xl border border-red-200">
          {submitError}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#4A4E69] hover:bg-[#3b3e54] disabled:bg-[#B1B4C9] text-white font-bold uppercase tracking-widest py-4 px-6 rounded-xl transition-colors shadow-md"
      >
        {isSubmitting ? "Envoi en cours..." : "Publier mon avis"}
      </button>
    </form>
  );
}
