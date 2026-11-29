import { UseFormWatch, UseFormSetValue, FieldErrors } from "react-hook-form";
import { ReviewFormInput } from "./reviewSchema";
import {
  TAG_CATEGORY_KEYS,
  TAG_CATEGORY_LABELS,
  TagCategory,
} from "./reviewSchema";

interface TagsSectionProps {
  watch: UseFormWatch<ReviewFormInput>;
  setValue: UseFormSetValue<ReviewFormInput>;
  errors: FieldErrors<ReviewFormInput>;
}

export default function TagsSection({
  watch,
  setValue,
  errors,
}: TagsSectionProps) {
  // On récupère les tags actuellement sélectionnés (tableau vide par défaut)
  const currentTags = watch("tags") || [];

  const handleToggleTag = (category: TagCategory) => {
    const isSelected = currentTags.some((tag) => tag.category === category);
    if (isSelected) {
      setValue(
        "tags",
        currentTags.filter((tag) => tag.category !== category),
        { shouldValidate: true },
      );
    } else {
      setValue("tags", [...currentTags, { category, vote: "NEUTRAL" }], {
        shouldValidate: true,
      });
    }
  };

  const handleVoteChange = (
    category: TagCategory,
    vote: "POSITIVE" | "NEGATIVE" | "NEUTRAL",
  ) => {
    const updatedTags = currentTags.map((t) =>
      t.category === category ? { ...t, vote } : t,
    );
    setValue("tags", updatedTags, { shouldValidate: true });
  };

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Colonne de gauche : Sélection des tags */}
        <div className="flex-1">
          <h2 className="mb-4 text-base font-bold leading-6 text-[#4A4E69] sm:text-lg">
            Au regard des sujets de discrimination auxquels vous êtes
            régulièrement confronté•e ...
          </h2>

          <div className="flex flex-wrap gap-2">
            {TAG_CATEGORY_KEYS.map((category) => {
              const label = TAG_CATEGORY_LABELS[category];
              const isSelected = currentTags.some(
                (tag) => tag.category === category,
              );
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleToggleTag(category)}
                  className={`min-h-11 rounded-xl border px-3 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#887E9F] ${
                    isSelected
                      ? "border-[#B9B2CC] bg-gradient-to-r from-[#F2BDD6]/70 to-[#D0B7D7]/70 text-[#4A4E69] shadow-sm"
                      : "border-[#E4E0EF] bg-[#FCFBFE] text-[#5E627D] hover:border-[#B9B2CC] hover:bg-[#F8F6FC]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {label}
                    {isSelected && <span aria-hidden="true">✓</span>}
                  </span>
                </button>
              );
            })}
          </div>

          {errors.tags && (
            <p role="alert" className="mt-3 text-sm font-medium text-red-600">
              {errors.tags.message}
            </p>
          )}
        </div>

        {/* Colonne de droite : Évaluation (visible uniquement si au moins 1 tag sélectionné) */}
        {currentTags.length > 0 && (
          <div className="min-w-0">
            <h2 className="mb-4 text-base font-bold leading-6 text-[#4A4E69] sm:text-lg">
              ... vous êtes-vous sentis Safe ?
            </h2>

            <div className="overflow-hidden rounded-2xl border border-[#E4E0EF] bg-[#F8F6FC]">
              {currentTags.map((tag, index) => {
                const isLast = index === currentTags.length - 1;
                const label = TAG_CATEGORY_LABELS[tag.category];
                return (
                  <div
                    key={tag.category}
                    className={`grid min-w-0 grid-cols-1 gap-3 p-3 sm:p-4 2xl:grid-cols-[minmax(8rem,0.85fr)_minmax(0,1.15fr)] 2xl:items-center ${
                      !isLast ? "border-b border-[#E4E0EF]" : ""
                    }`}
                  >
                    <span className="min-w-0 text-sm font-semibold leading-5 text-[#4A4E69] 2xl:min-w-32">
                      {label}
                    </span>

                    <div className="grid min-w-0 grid-cols-3 gap-1">
                      <label className="flex min-h-12 min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1 text-center text-xs text-[#4A4E69] transition hover:bg-white focus-within:ring-2 focus-within:ring-[#887E9F]/40 2xl:flex-row 2xl:gap-2 2xl:px-2 2xl:text-sm">
                        <input
                          type="radio"
                          name={`safe-${tag.category}`}
                          checked={tag.vote === "POSITIVE"}
                          onChange={() =>
                            handleVoteChange(tag.category, "POSITIVE")
                          }
                          className="h-4 w-4 shrink-0 accent-[#4A4E69]"
                        />
                        <span>Oui</span>
                      </label>
                      <label className="flex min-h-12 min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1 text-center text-xs text-[#4A4E69] transition hover:bg-white focus-within:ring-2 focus-within:ring-[#887E9F]/40 2xl:flex-row 2xl:gap-2 2xl:px-2 2xl:text-sm">
                        <input
                          type="radio"
                          name={`safe-${tag.category}`}
                          checked={tag.vote === "NEGATIVE"}
                          onChange={() =>
                            handleVoteChange(tag.category, "NEGATIVE")
                          }
                          className="h-4 w-4 shrink-0 accent-[#4A4E69]"
                        />
                        <span>Non</span>
                      </label>
                      <label className="flex min-h-12 min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1 text-center text-xs text-[#4A4E69] transition hover:bg-white focus-within:ring-2 focus-within:ring-[#887E9F]/40 2xl:flex-row 2xl:gap-2 2xl:px-2 2xl:text-sm">
                        <input
                          type="radio"
                          name={`safe-${tag.category}`}
                          checked={tag.vote === "NEUTRAL"}
                          onChange={() =>
                            handleVoteChange(tag.category, "NEUTRAL")
                          }
                          className="h-4 w-4 shrink-0 accent-[#4A4E69]"
                        />
                        <span>Je ne sais pas</span>
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
