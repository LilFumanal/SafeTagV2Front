"use client";

interface PractitionerData {
  rppsId: string;
  name: string;
  profession: string;
  city: string;
  zipCode: string;
  pathologies: string[];
  tags: string[];
  languages: string[];
  accessibility: string[];
  addresses: {
    facilityName: string;
    streetNumber?: string;
    street: string;
    zipCode: string;
    city: string;
    latitude?: number;
    longitude?: number;
  }[];
  reviewsCount: number;
}
import { AddressCarousel } from "./AddressCarousel";
import { PathologiesList } from "./PathologiesList";
import { TagsSection } from "./TagsSection";

export default function PractitionerCard({ data }: { data: PractitionerData }) {
  console.log("PractitionerCard data:", data);
  const mainCity = data.addresses[0]?.city;
  const mainZip = data.addresses[0]?.zipCode?.slice(0, 2);

  return (
    <div className="bg-brand-pale-violet p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col gap-8 md:grid md:grid-cols-3 md:gap-6">
      {/* COLONNE 1 : Identité */}
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-[#4A4E69] leading-tight uppercase">
          {data.name}
        </h2>
        <p className="text-lg text-[#5E627D] font-medium">{data.profession}</p>
        <div className="mt-2 bg-[#B1B4C9] text-white -ml-6 pl-6 py-1 pr-1 shadow-[4px_3px_6px_rgba(0,0,0,0.2)] rounded-none inline-block w-fit">
          <span className="text-lg font-bold">
            {mainCity} ({mainZip})
          </span>
        </div>
        <div className="mt-auto hidden md:block">
          <AccessibilitySection items={data.accessibility} />
          <LanguagesSection items={data.languages} />
        </div>
      </div>

      {/* COLONNE 2 : Pathologies & Adresses */}
      <div className="flex flex-col gap-6">
        <PathologiesList pathologies={data.pathologies} />
        <AddressCarousel addresses={data.addresses} />
      </div>

      {/* COLONNE 3 : Tags & Avis */}
      <div className="flex flex-col justify-between h-full">
        <TagsSection tags={data.tags} rppsId={data.rppsId} />
        <div className="mt-8 md:mt-auto">
          <span className="text-[10px] uppercase font-bold text-gray-500 inline-block px-2">
            Avis Utilisateurs
          </span>
          <span className="text-xl font-black text-[#4A4E69]">
            {data.reviewsCount}
          </span>
        </div>
      </div>

      {/* Mobile Only footer */}
      <div className="md:hidden flex flex-col gap-4 border-t border-[#D1D1E9] pt-4">
        <AccessibilitySection items={data.accessibility} />
        <LanguagesSection items={data.languages} />
      </div>
    </div>
  );
}

function AccessibilitySection({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <div>
      <p className="text-[#4A4E69] font-bold text-xs uppercase mb-2">
        Accessibilité :
      </p>
      <div className="flex gap-3 text-2xl bg-white/30 w-fit p-2 rounded-lg">
        {items.includes("auditif") && <span title="Auditif">🧏</span>}
        {items.includes("visuel") && <span title="Visuel">👁️</span>}
        {items.includes("pmr") && <span title="PMR">♿</span>}
      </div>
    </div>
  );
}

function LanguagesSection({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="mt-4">
      <p className="text-[#4A4E69] font-bold text-xs uppercase mb-1">
        Langues :
      </p>
      <p className="text-[#5E627D] text-sm font-medium">{items.join(", ")}</p>
    </div>
  );
}
