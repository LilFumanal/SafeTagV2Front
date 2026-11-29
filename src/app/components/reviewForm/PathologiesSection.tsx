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
    <fieldset>
      <legend className="mb-3 text-sm font-bold text-[#4A4E69]">
        Motif principal de la consultation ?
      </legend>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {PATHOLOGY_KEYS.map((pathology) => (
          <label
            key={pathology}
            className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border border-[#E4E0EF] bg-[#FCFBFE] p-3 text-sm font-medium leading-5 text-[#5E627D] transition hover:border-[#B9B2CC] hover:bg-[#F8F6FC] focus-within:ring-2 focus-within:ring-[#887E9F]/40"
          >
            <input
              type="checkbox"
              value={pathology}
              {...register("pathologies")}
              className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#4A4E69] focus:ring-[#4A4E69]"
            />
            <span>{PATHOLOGY_LABELS[pathology]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
