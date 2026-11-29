import { UseFormRegister, FieldErrors } from "react-hook-form";
import { ReviewFormInput } from "./reviewSchema";

interface ConsultationModeSectionProps {
  register: UseFormRegister<ReviewFormInput>;
  errors: FieldErrors<ReviewFormInput>;
  availableAddresses: Array<{ id: string; label: string }>;
  watchAddressIds: string[];
  watchTeleconsultation: boolean;
  handleAddressToggle: (addressId: string) => void;
  handleAccessibilityChange: (addressId: string, isAccessible: boolean) => void;
}

export default function ConsultationModeSection({
  register,
  errors,
  availableAddresses,
  watchAddressIds,
  watchTeleconsultation,
  handleAddressToggle,
  handleAccessibilityChange,
}: ConsultationModeSectionProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-[#4A4E69] sm:text-xl">
          Où avez-vous consulté ce praticien ?
        </h2>
        <p className="mt-1 text-sm leading-5 text-[#77728E]">
          Sélectionnez au moins un mode de consultation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <label
          className={`flex min-h-32 cursor-pointer items-start gap-4 rounded-2xl border p-4 transition focus-within:ring-2 focus-within:ring-[#887E9F]/40 ${
            watchTeleconsultation
              ? "border-[#887E9F] bg-gradient-to-br from-[#F2BDD6]/60 to-[#D0B7D7]/50 shadow-sm"
              : "border-[#E4E0EF] bg-[#FCFBFE] hover:border-[#B9B2CC] hover:bg-[#F8F6FC]"
          }`}
        >
          <input
            type="checkbox"
            {...register("isTeleconsultation")}
            className="mt-1 h-5 w-5 shrink-0 rounded border-[#B1B4C9] accent-[#4A4E69] focus:ring-[#4A4E69]"
          />
          <span className="min-w-0">
            <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E4E0EF] text-[#4A4E69]">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </span>
            <span className="block font-semibold leading-5 text-[#4A4E69]">
              En visioconférence
            </span>
            <span className="mt-1 block text-sm leading-5 text-[#77728E]">
              Consultation à distance
            </span>
          </span>
        </label>

        {availableAddresses.map((addr, index) => {
          const isChecked = watchAddressIds.includes(addr.id);

          return (
            <article key={addr.id} className="min-w-0">
              <label
                className={`flex min-h-32 cursor-pointer items-start gap-4 rounded-2xl border p-4 transition focus-within:ring-2 focus-within:ring-[#887E9F]/40 ${
                  isChecked
                    ? "border-[#887E9F] bg-gradient-to-br from-[#F2BDD6]/60 to-[#D0B7D7]/50 shadow-sm"
                    : "border-[#E4E0EF] bg-[#FCFBFE] hover:border-[#B9B2CC] hover:bg-[#F8F6FC]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleAddressToggle(addr.id)}
                  className="mt-1 h-5 w-5 shrink-0 rounded border-[#B1B4C9] accent-[#4A4E69] focus:ring-[#4A4E69]"
                />
                <span className="min-w-0">
                  <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E4E0EF] text-sm font-bold text-[#4A4E69]">
                    {index + 1}
                  </span>
                  <span className="block break-words font-semibold leading-5 text-[#4A4E69]">
                    {addr.label}
                  </span>
                  <span className="mt-1 block text-sm text-[#77728E]">
                    Adresse de consultation
                  </span>
                </span>
              </label>

              {isChecked && (
                <div className="mt-2 rounded-xl border border-[#E4E0EF] bg-[#F8F6FC] p-3">
                  <p className="mb-2 text-sm font-semibold text-[#4A4E69]">
                    Accessibilité PMR
                  </p>
                  <div className="grid grid-cols-3 gap-1">
                    <label className="flex min-h-11 items-center justify-center gap-1 rounded-lg px-1 text-xs text-[#4A4E69] hover:bg-white sm:text-sm">
                      <input
                        type="radio"
                        name={`accessible-${addr.id}`}
                        onChange={() => handleAccessibilityChange(addr.id, true)}
                        className="h-4 w-4 shrink-0 accent-[#4A4E69]"
                      />
                      Oui
                    </label>
                    <label className="flex min-h-11 items-center justify-center gap-1 rounded-lg px-1 text-xs text-[#4A4E69] hover:bg-white sm:text-sm">
                      <input
                        type="radio"
                        name={`accessible-${addr.id}`}
                        defaultChecked
                        onChange={() =>
                          handleAccessibilityChange(addr.id, false)
                        }
                        className="h-4 w-4 shrink-0 accent-[#4A4E69]"
                      />
                      Non
                    </label>
                    <label className="flex min-h-11 items-center justify-center gap-1 rounded-lg px-1 text-center text-xs text-[#4A4E69] hover:bg-white sm:text-sm">
                      <input
                        type="radio"
                        name={`accessible-${addr.id}`}
                        onChange={() =>
                          handleAccessibilityChange(addr.id, false)
                        }
                        className="h-4 w-4 shrink-0 accent-[#4A4E69]"
                      />
                      Je ne sais pas
                    </label>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {errors.addressIds && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {errors.addressIds.message}
        </p>
      )}
    </div>
  );
}
