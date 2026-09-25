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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="block text-sm font-bold text-[#4A4E69] uppercase tracking-wide mb-2">
          Langue(s) parlée(s)
        </label>
        <select
          multiple
          {...register("languages")}
          className="w-full rounded-xl border-[#D1D1E9] bg-white shadow-sm focus:border-[#4A4E69] focus:ring-[#4A4E69] text-sm p-3 text-[#5E627D] font-medium"
        >
          <option value="FRENCH">Français</option>
          <option value="ENGLISH">Anglais</option>
          <option value="SPANISH">Espagnol</option>
          <option value="ARABIC">Arabe</option>
        </select>
        <span className="text-xs text-[#B1B4C9] mt-2 block font-medium">
          Maintenez Ctrl (ou Cmd) pour sélectionner plusieurs langues.
        </span>
        {errors.languages && (
          <p className="text-sm font-medium text-red-500 mt-1">
            {errors.languages.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-bold text-[#4A4E69] uppercase tracking-wide mb-2">
          Autre langue (optionnel)
        </label>
        <input
          type="text"
          placeholder="Ex: LSF, Italien..."
          {...register("customLanguage")}
          className="w-full rounded-xl border-[#D1D1E9] bg-white shadow-sm focus:border-[#4A4E69] focus:ring-[#4A4E69] text-sm p-3 text-[#4A4E69]"
        />

        <label className="flex items-center space-x-3 mt-5 text-sm text-[#5E627D] font-medium cursor-pointer">
          <input
            type="checkbox"
            {...register("signLanguage")}
            className="w-5 h-5 rounded border-[#D1D1E9] text-[#4A4E69] focus:ring-[#4A4E69]"
          />
          <span>Pratique la LSF (Langue des Signes Française)</span>
        </label>
      </div>
    </div>
  );
}
