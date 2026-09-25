"use client";
import { useState } from "react";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";

interface Address {
  facilityName: string;
  streetNumber?: string;
  street: string;
  zipCode: string;
  city: string;
}

export function AddressCarousel({ addresses }: { addresses: Address[] }) {
  console.log(
    "DEBUG AddressCarousel - addresses reçues:",
    JSON.stringify(addresses, null, 2),
  );
  const [addrIndex, setAddrIndex] = useState(0);

  const hasValidAddress = addresses.some(
    (addr) => addr.street?.trim() || addr.city?.trim(),
  );
  if (!hasValidAddress) {
    return (
      <div className="bg-[#F8F7FF] rounded-2xl p-6 border border-[#EBE9F5] flex items-center justify-center text-center">
        <p className="text-sm text-[#4C4573]/70 italic">
          Information RPPS insuffisante.
        </p>
      </div>
    );
  }

  const currentAddr = addresses[addrIndex];
  const next = () => setAddrIndex((prev) => (prev + 1) % addresses.length);
  const prev = () =>
    setAddrIndex((prev) => (prev - 1 + addresses.length) % addresses.length);

  return (
    <div className="bg-[#F8F7FF] rounded-2xl p-4 relative border border-[#EBE9F5] shadow-sm">
      {addresses.length > 1 && (
        <span className="absolute -top-2 right-4 text-[10px] font-bold text-white bg-[#4C4573] px-2 py-1 rounded-full">
          CABINET {addrIndex + 1} / {addresses.length}
        </span>
      )}
      <div className="flex items-start gap-3">
        <div className="bg-white p-2 rounded-lg shadow-sm">
          <MapPin className="w-5 h-5 text-[#4C4573]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[#4C4573] text-sm truncate uppercase">
            {currentAddr.facilityName || "Cabinet Principal"}
          </p>
          <p className="text-sm text-gray-600 leading-tight mt-1">
            {currentAddr.streetNumber} {currentAddr.street}
            <br />
            {currentAddr.zipCode} {currentAddr.city}
          </p>
        </div>
      </div>
      {addresses.length > 1 && (
        <div className="flex gap-2 mt-4 justify-end">
          <button
            onClick={prev}
            className="p-1.5 rounded-xl bg-white border border-gray-200 shadow-sm active:scale-90"
          >
            <ChevronLeft className="w-4 h-4 text-[#4C4573]" />
          </button>
          <button
            onClick={next}
            className="p-1.5 rounded-xl bg-white border border-gray-200 shadow-sm active:scale-90"
          >
            <ChevronRight className="w-4 h-4 text-[#4C4573]" />
          </button>
        </div>
      )}
    </div>
  );
}
