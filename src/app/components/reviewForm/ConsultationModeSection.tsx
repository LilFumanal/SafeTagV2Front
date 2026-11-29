import { UseFormRegister, FieldErrors } from "react-hook-form";
import { ReviewFormInput } from "./reviewSchema";

interface ConsultationModeSectionProps {
  register: UseFormRegister<ReviewFormInput>;
  errors: FieldErrors<ReviewFormInput>;
  availableAddresses: Array<{ id: string; label: string }>;
  watchAddressIds: string[];
  handleAddressToggle: (addressId: string) => void;
  handleAccessibilityChange: (addressId: string, isAccessible: boolean) => void;
}

export default function ConsultationModeSection({
  register,
  errors,
  availableAddresses,
  watchAddressIds,
  handleAddressToggle,
  handleAccessibilityChange,
}: ConsultationModeSectionProps) {
  return (
    <div className="min-w-0">
      <h2 className="mb-4 text-lg font-semibold leading-6 text-[#2d2a4a] sm:mb-6 sm:text-xl">
        Où avez-vous consulté ce praticien ?
      </h2>

      <div className="grid min-w-0 grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="min-w-0">
          <label className="relative flex min-h-36 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-[#2d2a4a] bg-[#d5d5e5] p-4 text-center transition-colors hover:bg-[#cbcbdc]">
            <div className="absolute top-3 left-3">
              <input
                type="checkbox"
                {...register("isTeleconsultation")}
                className="w-5 h-5 rounded-sm border-2 border-[#2d2a4a] text-[#2d2a4a] focus:ring-[#2d2a4a] bg-transparent"
              />
            </div>
            <div className="mb-6">
              <svg
                className="w-14 h-14 text-[#2d2a4a]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="text-base font-semibold leading-5 text-[#2d2a4a] sm:text-lg">
              En visioconférence
            </span>
          </label>
        </div>

        {availableAddresses.map((addr, index) => {
          const isChecked = watchAddressIds.includes(addr.id);

          return (
            <div
              key={addr.id}
              className="flex min-w-0 flex-col gap-3"
            >
              <div
                className={`relative flex min-h-36 w-full min-w-0 flex-col items-center rounded-2xl border-2 p-4 text-center transition-all ${
                  isChecked
                    ? "bg-gradient-to-br from-[#f8d0d6] to-[#a3a3c2]"
                    : "bg-[#d5d5e5] hover:bg-[#cbcbdc]"
                }`}
              >
                <div className="absolute top-3 left-3 z-10">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleAddressToggle(addr.id)}
                    className="w-5 h-5 rounded-sm border-2 border-[#2d2a4a] text-[#2d2a4a] focus:ring-[#2d2a4a] bg-transparent cursor-pointer"
                  />
                </div>

                <div className="mb-3 mt-2 flex flex-col items-center">
                  <div className="relative flex items-center justify-center w-12 h-12">
                    <svg
                      className="w-12 h-12 text-[#4A4E69]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    </svg>
                    <span className="absolute top-2 text-white font-bold text-lg">
                      {index + 1}
                    </span>
                  </div>
                </div>

                <div className="mb-2 min-w-0 break-words text-sm leading-snug text-[#2d2a4a] sm:text-base">
                  {addr.label}
                </div>
              </div>

              {isChecked && (
                <div className="border-2 border-[#2d2a4a] rounded-xl p-3 bg-[#d5d5e5]">
                  <span className="mb-2 block text-center text-sm font-medium text-[#2d2a4a]">
                    Est-ce accessible PMR* ?
                  </span>
                  <div className="grid grid-cols-3 gap-1">
                      <label className="inline-flex min-h-11 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1 text-center text-xs text-[#2d2a4a] sm:flex-row sm:text-sm">
                        <input
                          type="radio"
                          name={`accessible-${addr.id}`}
                          onChange={() =>
                            handleAccessibilityChange(addr.id, true)
                          }
                          className="h-4 w-4 shrink-0 accent-[#4A4E69]"
                        />
                        Oui
                      </label>
                      <label className="inline-flex min-h-11 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1 text-center text-xs text-[#2d2a4a] sm:flex-row sm:text-sm">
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
                    <label className="inline-flex min-h-11 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1 text-center text-xs text-[#2d2a4a] sm:flex-row sm:text-sm">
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
            </div>
          );
        })}
      </div>

      {errors.addressIds && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-500">
          {errors.addressIds.message}
        </p>
      )}
    </div>
  );
}
