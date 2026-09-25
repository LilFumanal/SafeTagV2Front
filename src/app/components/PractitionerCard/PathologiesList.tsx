"use client";

import { useState } from "react";

export function PathologiesList({ pathologies }: { pathologies: string[] }) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div>
      <h3 className="flex items-center gap-2 text-[#4A4E69] font-bold mb-3 relative">
        {/* Bouton Info */}
        <button
          onClick={() => setShowTooltip(true)}
          className="bg-[#8E94B2] text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] shrink-0 hover:bg-[#4C4573] transition-colors"
          aria-label="Plus d'informations"
        >
          ?
        </button>
        Pathologies soignées :{/* Info-bulle conditionnelle */}
        {showTooltip && (
          <div className="absolute top-8 left-0 z-10 w-64 p-3 bg-white border border-[#EBE9F5] shadow-lg rounded-xl text-xs text-[#4A4E69] font-normal font-sans">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-[#8E94B2] hover:text-[#4C4573] w-4 h-4 flex items-center justify-center"
              aria-label="Fermer"
            >
              ✕
            </button>
            <p className="pr-4 mt-1">
              Texte de ton info-bulle à personnaliser ici.
            </p>
          </div>
        )}
      </h3>
      <ul className="text-sm text-[#4A4E69] space-y-1 ml-1">
        {pathologies.map((p) => (
          <li key={p} className="flex items-center gap-2">
            <span className="w-1 h-1 bg-[#8E94B2] rounded-full"></span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
