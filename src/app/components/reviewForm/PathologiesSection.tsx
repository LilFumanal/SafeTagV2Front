import { UseFormRegister } from "react-hook-form";
import {
  PATHOLOGY_KEYS,
  PATHOLOGY_LABELS,
  ReviewFormInput,
} from "./reviewSchema";

interface PathologiesSectionProps {
  register: UseFormRegister<ReviewFormInput>;
}

export default function PathologiesSection({
  register,
}: PathologiesSectionProps) {
  return (
    <div>
      <label className="block text-sm font-bold text-[#4A4E69] uppercase tracking-wide mb-3">
        Motif principal de la consultation ?
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PATHOLOGY_KEYS.map((pathology) => (
          <label
            key={pathology}
            className="flex items-center space-x-3 text-sm text-[#5E627D] font-medium p-3 border border-[#D1D1E9] rounded-xl hover:bg-brand-pale-violet cursor-pointer transition-colors"
          >
            <input
              type="checkbox"
              value={pathology}
              {...register("pathologies")}
              className="w-5 h-5 rounded border-[#D1D1E9] text-[#4A4E69] focus:ring-[#4A4E69]"
            />
            <span>{PATHOLOGY_LABELS[pathology]}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
