"use client";

import { useState } from "react";
import { Pathology, TagCategory } from "@/app/page";
import { useRouter } from "next/navigation";

interface SearchFormProps {
  professions: { code: string; label: string }[];
  pathologies: string[];
  tags: string[];
}

export default function SearchForm({
  professions,
  pathologies,
  tags,
}: SearchFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nom: "",
    ville: "",
    distance: 40,
    metier: "",
    formation: "",
    accessibilite: "",
    tag: "",
    pathologie: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (formData.nom) params.append("name", formData.nom);
    if (formData.ville) params.append("city", formData.ville);
    if (formData.metier) params.append("professionCode", formData.metier);
    if (formData.distance)
      params.append("radiusKm", formData.distance.toString());
    if (formData.tag) params.append("tag", formData.tag);
    if (formData.pathologie) params.append("pathology", formData.pathologie);

    router.push(`/?${params.toString()}`, { scroll: false });
  };

  const inputStyle =
    "w-full bg-transparent border-b border-[#968FA8] text-[#4C4573] text-sm focus:outline-none focus:border-[#4C4573] transition-colors rounded-none";
  const selectStyle = `${inputStyle} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23968FA8%22%20strokeWidth%3D%222%22%20strokeLinecap%3D%22round%22%20strokeLinejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-no-repeat bg-right`;
  const labelStyle = "text-[#968FA8] text-sm mb-1";
  const containerStyle = "flex flex-col justify-end w-full";

  return (
    <div className="w-full bg-brand-pale-violet px-6 py-4 md:px-12 mt-16">
      <form className="max-w-7xl mx-auto w-full" onSubmit={handleSubmit}>
        {/* Titre qui dépasse par le haut */}
        <h2 className="text-3xl text-brand-dark-violet -mt-13 mb-10 italic text-left font-satisfy">
          Cherchez votre psy...
        </h2>

        {/* SECTION 1 */}
        <section className="mb-12">
          <h3 className="text-[#4C4573] font-bold text-lg mb-6">
            ... selon ses données:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-10 items-start">
            {/* Colonne 1 : Nom + Métier */}
            <div className="flex flex-col gap-10">
              <div className={containerStyle}>
                <label className={labelStyle}>Nom :</label>
                <input
                  type="text"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  className={inputStyle}
                />
              </div>

              <div className={containerStyle}>
                <label className={labelStyle}>Métier :</label>
                <select
                  name="metier"
                  value={formData.metier}
                  onChange={handleChange}
                  className={selectStyle}
                >
                  <option value=""></option>
                  {professions?.map((prof) => (
                    <option
                      key={prof.code}
                      value={prof.code}
                      className="text-black"
                    >
                      {prof.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Colonne 2 : Ville + Distance */}
            <div className="flex flex-col gap-10">
              <div className={containerStyle}>
                <label className={labelStyle}>Ville :</label>
                <input
                  type="text"
                  name="ville"
                  value={formData.ville}
                  onChange={handleChange}
                  className={inputStyle}
                />
              </div>

              <div className={containerStyle}>
                <div className="flex justify-between mb-2">
                  <label className={labelStyle}>Rayon de distance :</label>
                  <span className="text-[#4C4573] text-sm">
                    {formData.distance} km
                  </span>
                </div>
                <input
                  type="range"
                  name="distance"
                  min="0"
                  max="100"
                  value={formData.distance}
                  onChange={handleChange}
                  className="w-full accent-[#9187B4] h-1 bg-[#968FA8] rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            {/* Colonne 3 : Vide (pour garder l'alignement avec la section du bas) */}
            <div className="hidden md:block"></div>
          </div>
        </section>

        {/* SECTION 2 */}
        <section>
          <h3 className="text-[#4C4573] font-bold text-lg mb-6">
            ... selon les avis:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-10 items-end">
            <div className={containerStyle}>
              <label className={labelStyle}>Tags :</label>
              <select
                name="tag"
                value={formData.tag}
                onChange={handleChange}
                className={selectStyle}
              >
                <option value=""></option>
                {tags?.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>

            <div className={containerStyle}>
              <label className={labelStyle}>Pathologies :</label>
              <select
                name="pathologie"
                value={formData.pathologie}
                onChange={handleChange}
                className={selectStyle}
              >
                <option value=""></option>
                {pathologies?.map((patho) => (
                  <option key={patho} value={patho}>
                    {patho}
                  </option>
                ))}
              </select>
            </div>

            <div className={containerStyle}>
              <label className={labelStyle}>Accessibilité :</label>
              <select
                name="accessibilite"
                value={formData.accessibilite}
                onChange={handleChange}
                className={selectStyle}
              >
                <option value=""></option>
                <option value="pmr">Accès PMR</option>
                <option value="visio">Visio possible</option>
              </select>
            </div>

            {/* Bouton placé stratégiquement sur la ligne suivante, à droite */}
            <div className="col-span-1 md:col-start-3 flex justify-end mt-4">
              <button
                type="submit"
                className="bg-[#4C4573] text-white px-12 py-2.5 rounded-full hover:bg-opacity-90 transition-all font-medium shadow-md w-full md:w-auto"
              >
                Rechercher
              </button>
            </div>
          </div>
        </section>
      </form>
    </div>
  );
}
