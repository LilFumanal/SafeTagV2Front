import { UseFormWatch, UseFormSetValue, FieldErrors } from "react-hook-form";
import { ReviewFormInput } from "./reviewSchema";

const AVAILABLE_TAGS = [
  "Genre",
  "Poids",
  "Âge",
  "Couleur de peau",
  "Orientation sexuelle",
  "Ethnicité",
  "Apparence",
  "Handicap",
  "Transidentité",
  "Précarité",
  "Religion",
];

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

  // Ajoute ou retire un tag de la sélection
  const handleToggleTag = (tagName: string) => {
    const isSelected = currentTags.some((t) => t.name === tagName);
    if (isSelected) {
      setValue(
        "tags",
        currentTags.filter((t) => t.name !== tagName),
        { shouldValidate: true },
      );
    } else {
      // Par défaut, si on sélectionne un tag, on lui met la valeur 0 ("Je ne sais pas")
      setValue("tags", [...currentTags, { name: tagName, value: 0 }], {
        shouldValidate: true,
      });
    }
  };

  // Met à jour la valeur (+1, -1, ou 0) d'un tag spécifique
  const handleValueChange = (tagName: string, value: number) => {
    const updatedTags = currentTags.map((t) =>
      t.name === tagName ? { ...t, value } : t,
    );
    setValue("tags", updatedTags, { shouldValidate: true });
  };

  return (
    <div className="mt-8 min-w-0">
      <div className="flex min-w-0 flex-col gap-6 xl:flex-row xl:gap-8">
        {/* Colonne de gauche : Sélection des tags */}
        <div className="min-w-0 xl:flex-1">
          <h2 className="mb-4 text-base font-semibold leading-6 text-[#2d2a4a] sm:mb-6 sm:text-xl">
            Au regard des sujets de discrimination auxquels vous êtes
            régulièrement confronté•e ...
          </h2>

          <div className="flex flex-wrap gap-2">
            {AVAILABLE_TAGS.map((tag) => {
              const isSelected = currentTags.some((t) => t.name === tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleToggleTag(tag)}
                  className={`min-h-10 rounded-full px-3 py-2 text-sm font-medium text-[#2d2a4a] transition-all sm:px-4 ${
                    isSelected
                      ? "bg-gradient-to-r from-[#ffd1df] to-[#c7c7df] shadow-sm border border-[#2d2a4a]/10"
                      : "bg-[#d5d5e5] hover:bg-[#cbcbdc]"
                  }`}
                >
                  {tag} {isSelected && "✓"}
                </button>
              );
            })}
          </div>

          {errors.tags && (
            <p role="alert" className="mt-3 text-sm font-medium text-red-500">
              {errors.tags.message}
            </p>
          )}
        </div>

        {/* Colonne de droite : Évaluation (visible uniquement si au moins 1 tag sélectionné) */}
        {currentTags.length > 0 && (
          <div className="min-w-0 xl:flex-1">
            <h2 className="mb-4 text-base font-semibold leading-6 text-[#2d2a4a] sm:mb-6 sm:text-xl">
              ... vous êtes-vous sentis Safe ?
            </h2>

            <div className="min-w-0 overflow-hidden rounded-xl border border-[#2d2a4a]/20 bg-[#d5d5e5]">
              {currentTags.map((tag, index) => {
                const isLast = index === currentTags.length - 1;
                return (
                  <div
                    key={tag.name}
                    className={`grid min-w-0 grid-cols-1 gap-3 p-3 sm:p-4 xl:grid-cols-[minmax(7rem,0.8fr)_minmax(0,1.2fr)] xl:items-center ${
                      !isLast ? "border-b border-[#2d2a4a]/20" : ""
                    }`}
                  >
                    <span className="min-w-0 break-words font-semibold text-[#2d2a4a] xl:min-w-[7rem]">
                      {tag.name}
                    </span>

                    <div className="grid min-w-0 grid-cols-3 gap-1">
                      <label className="flex min-h-11 min-w-0 cursor-pointer items-center justify-center gap-1 rounded-lg px-1 text-center text-[11px] leading-3 text-[#2d2a4a] xl:text-xs">
                        <input
                          type="radio"
                          name={`safe-${tag.name}`}
                          checked={tag.value === 1}
                          onChange={() => handleValueChange(tag.name, 1)}
                          className="h-4 w-4 shrink-0 accent-[#4A4E69]"
                        />
                        <span className="min-w-0 break-words">Oui</span>
                      </label>
                      <label className="flex min-h-11 min-w-0 cursor-pointer items-center justify-center gap-1 rounded-lg px-1 text-center text-[11px] leading-3 text-[#2d2a4a] xl:text-xs">
                        <input
                          type="radio"
                          name={`safe-${tag.name}`}
                          checked={tag.value === -1}
                          onChange={() => handleValueChange(tag.name, -1)}
                          className="h-4 w-4 shrink-0 accent-[#4A4E69]"
                        />
                        <span className="min-w-0 break-words">Non</span>
                      </label>
                      <label className="flex min-h-11 min-w-0 cursor-pointer items-center justify-center gap-1 rounded-lg px-1 text-center text-[11px] leading-3 text-[#2d2a4a] xl:text-xs">
                        <input
                          type="radio"
                          name={`safe-${tag.name}`}
                          checked={tag.value === 0}
                          onChange={() => handleValueChange(tag.name, 0)}
                          className="h-4 w-4 shrink-0 accent-[#4A4E69]"
                        />
                        <span className="min-w-0 break-words">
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
