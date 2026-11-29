import { UseFormRegister, FieldErrors } from "react-hook-form";
import { ReviewFormInput } from "./reviewSchema";

interface LanguagesSectionProps {
  register: UseFormRegister<ReviewFormInput>;
  errors: FieldErrors<ReviewFormInput>;
}

export default function LanguagesSection({
  register,
  errors,
}: LanguagesSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
      <fieldset className="min-w-0">
        <legend className="mb-3 text-sm font-bold text-[#4A4E69]">
          Langues parlées
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {[
            ["FRENCH", "Français"],
            ["ENGLISH", "Anglais"],
            ["SPANISH", "Espagnol"],
            ["ARABIC", "Arabe"],
          ].map(([value, label]) => (
            <label
              key={value}
              className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-[#E4E0EF] bg-[#FCFBFE] px-3 py-2 text-sm font-medium text-[#5E627D] transition hover:border-[#B9B2CC] hover:bg-[#F8F6FC] focus-within:ring-2 focus-within:ring-[#887E9F]/40"
            >
              <input
                type="checkbox"
                value={value}
                {...register("languages")}
                className="h-4 w-4 shrink-0 rounded accent-[#4A4E69] focus:ring-[#4A4E69]"
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs leading-5 text-[#77728E]">
          Sélectionnez une ou plusieurs langues.
        </p>
        {errors.languages && (
          <p role="alert" className="mt-1 text-sm font-medium text-red-600">
            {errors.languages.message}
          </p>
        )}
      </fieldset>

      <div className="min-w-0">
        <label
          htmlFor="custom-language"
          className="mb-3 block text-sm font-bold text-[#4A4E69]"
        >
          Autre langue (optionnel)
        </label>
        <input
          id="custom-language"
          type="text"
          placeholder="Ex: LSF, Italien..."
          {...register("customLanguage")}
          className="min-h-12 w-full rounded-xl border border-[#D1D1E9] bg-[#FCFBFE] px-3 py-2 text-base text-[#4A4E69] shadow-sm outline-none transition placeholder:text-[#9A96AE] focus:border-[#4A4E69] focus:ring-2 focus:ring-[#4A4E69]/20"
        />

        <label className="mt-3 flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[#E4E0EF] bg-[#FCFBFE] px-3 py-2 text-sm font-medium leading-5 text-[#5E627D] transition hover:bg-[#F8F6FC]">
          <input
            type="checkbox"
            {...register("signLanguage")}
            className="h-4 w-4 shrink-0 rounded accent-[#4A4E69] focus:ring-[#4A4E69]"
          />
          <span>Pratique la LSF (Langue des Signes Française)</span>
        </label>
      </div>
    </div>
  );
}
