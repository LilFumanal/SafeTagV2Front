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
    <div className="mt-8">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Colonne de gauche : Sélection des tags */}
        <div className="flex-1">
          <h2 className="text-xl font-medium text-[#2d2a4a] mb-6 opacity-90">
            Au regard des sujets de discrimination auxquels vous êtes
            régulièrement confronté•e ...
          </h2>

          <div className="flex flex-wrap gap-3">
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
                  className={`px-4 py-2 rounded-full text-[#2d2a4a] font-medium transition-all ${
                    isSelected
                      ? "bg-gradient-to-r from-[#ffd1df] to-[#c7c7df] shadow-sm border border-[#2d2a4a]/10"
                      : "bg-[#d5d5e5] hover:bg-[#cbcbdc]"
                  }`}
                >
                  {label} {isSelected && "✓"}
                </button>
              );
            })}
          </div>

          {errors.tags && (
            <p className="text-sm font-medium text-red-500 mt-4">
              {errors.tags.message}
            </p>
          )}
        </div>

        {/* Colonne de droite : Évaluation (visible uniquement si au moins 1 tag sélectionné) */}
        {currentTags.length > 0 && (
          <div className="flex-1">
            <h2 className="text-xl font-medium text-[#2d2a4a] mb-6 opacity-90">
              ... vous êtes-vous sentis Safe ?
            </h2>

            <div className="bg-[#d5d5e5] rounded-xl overflow-hidden border border-[#2d2a4a]/20">
              {currentTags.map((tag, index) => {
                const isLast = index === currentTags.length - 1;
                const label = TAG_CATEGORY_LABELS[tag.category];
                return (
                  <div
                    key={tag.category}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 ${
                      !isLast ? "border-b border-[#2d2a4a]/20" : ""
                    }`}
                  >
                    <span className="font-semibold text-[#2d2a4a] mb-3 sm:mb-0 w-1/3">
                      {label}
                    </span>

                    <div className="flex justify-between sm:justify-end gap-4 sm:gap-6 flex-1">
                      <label className="inline-flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name={`safe-${tag.category}`}
                          checked={tag.vote === "POSITIVE"}
                          onChange={() =>
                            handleVoteChange(tag.category, "POSITIVE")
                          }
                          className="w-4 h-4 text-[#2d2a4a] border-[#2d2a4a] focus:ring-[#2d2a4a]"
                        />
                        <span className="text-sm text-[#2d2a4a]">Oui</span>
                      </label>
                      <label className="inline-flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name={`safe-${tag.category}`}
                          checked={tag.vote === "NEGATIVE"}
                          onChange={() =>
                            handleVoteChange(tag.category, "NEGATIVE")
                          }
                          className="w-4 h-4 text-[#2d2a4a] border-[#2d2a4a] focus:ring-[#2d2a4a]"
                        />
                        <span className="text-sm text-[#2d2a4a]">Non</span>
                      </label>
                      <label className="inline-flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name={`safe-${tag.category}`}
                          checked={tag.vote === "NEUTRAL"}
                          onChange={() =>
                            handleVoteChange(tag.category, "NEUTRAL")
                          }
                          className="w-4 h-4 text-[#2d2a4a] border-[#2d2a4a] focus:ring-[#2d2a4a]"
                        />
                        <span className="text-sm text-[#2d2a4a]">
                          Je ne sais pas
                        </span>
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
