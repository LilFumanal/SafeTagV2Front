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
    <div>
      <h2 className="text-xl font-medium text-[#2d2a4a] mb-6">
        A quelle•s adresse•s avez-vous-consulté ce psy ?
      </h2>

      {/* Conteneur avec défilement horizontal. Ajout de items-start pour aligner les cartes en haut */}
      <div className="flex overflow-x-auto gap-4 pb-6 snap-x items-start">
        {/* 1. Colonne Visioconférence */}
        <div className="flex-shrink-0 w-[160px] snap-start">
          <label className="relative w-full min-h-[160px] flex flex-col items-center justify-center p-4 border-2 border-[#2d2a4a] bg-[#d5d5e5] rounded-xl cursor-pointer hover:bg-[#cbcbdc] transition-colors">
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
            <span className="text-lg text-[#2d2a4a]">En visioconférence</span>
          </label>
        </div>

        {/* 2. Colonnes Adresses Physiques */}
        {availableAddresses.map((addr, index) => {
          const isChecked = watchAddressIds.includes(addr.id);

          return (
            <div
              key={addr.id}
              className="flex-shrink-0 w-[160px] snap-start flex flex-col gap-3"
            >
              {/* Carte Principale */}
              <div
                className={`relative w-full min-h-[160px] flex flex-col p-4 border-2 border-[#2d2a4a] rounded-xl transition-all ${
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

                <div className="flex flex-col items-center mt-2 mb-4">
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

                <div className="text-[#2d2a4a] text-base leading-snug whitespace-pre-line text-center mb-4">
                  {addr.label}
                </div>
              </div>

              {/* Options d'accessibilité PMR (sous la carte) */}
              {isChecked && (
                <div className="border-2 border-[#2d2a4a] rounded-xl p-3 bg-[#d5d5e5]">
                  <span className="block text-sm font-medium text-[#2d2a4a] mb-2 text-center">
                    Est-ce accessible PMR* ?
                  </span>
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-center gap-4">
                      <label className="inline-flex items-center space-x-1 cursor-pointer">
                        <input
                          type="radio"
                          name={`accessible-${addr.id}`}
                          onChange={() =>
                            handleAccessibilityChange(addr.id, true)
                          }
                          className="w-4 h-4 text-[#2d2a4a] border-[#2d2a4a] focus:ring-[#2d2a4a]"
                        />
                        <span className="text-sm text-[#2d2a4a]">Oui</span>
                      </label>
                      <label className="inline-flex items-center space-x-1 cursor-pointer">
                        <input
                          type="radio"
                          name={`accessible-${addr.id}`}
                          defaultChecked
                          onChange={() =>
                            handleAccessibilityChange(addr.id, false)
                          }
                          className="w-4 h-4 text-[#2d2a4a] border-[#2d2a4a] focus:ring-[#2d2a4a]"
                        />
                        <span className="text-sm text-[#2d2a4a]">Non</span>
                      </label>
                    </div>
                    <label className="inline-flex items-center justify-center space-x-1 cursor-pointer mt-1">
                      <input
                        type="radio"
                        name={`accessible-${addr.id}`}
                        onChange={() =>
                          handleAccessibilityChange(addr.id, false)
                        }
                        className="w-4 h-4 text-[#2d2a4a] border-[#2d2a4a] focus:ring-[#2d2a4a]"
                      />
                      <span className="text-sm text-[#2d2a4a]">
                        Je ne sais pas
                      </span>
                    </label>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {errors.addressIds && (
        <p className="text-sm font-medium text-red-500 mt-2">
          {errors.addressIds.message}
        </p>
      )}
    </div>
  );
}
