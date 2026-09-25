import Header from "./components/Header";
import Navbar from "./components/Navbar";
import SearchForm from "./components/SearchForm";
import PractitionerCard from "./components/PractitionerCard/PractitionerCard";

// Types basés sur ton API Java
export type Pathology = {
  key: string;
  label: string;
  description: string;
};

export type TagCategory = {
  key: string;
  label: string;
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://api.safetagpsy.fr";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const sp = await searchParams;
  let professions = [];
  let pathologies = [];
  let tags = [];
  let searchResults = null;

  try {
    const [professionsRes, pathologiesRes, tagsRes] = await Promise.all([
      fetch(`${API_BASE_URL}/api/v1/practitioners/references/professions`, {
        cache: "no-store",
      }),
      fetch(`${API_BASE_URL}/api/v1/reviews/references/pathology-families`, {
        cache: "no-store",
      }),
      fetch(`${API_BASE_URL}/api/v1/reviews/references/tag-categories`, {
        cache: "no-store",
      }),
    ]);

    if (professionsRes.ok) professions = await professionsRes.json();
    if (pathologiesRes.ok) pathologies = await pathologiesRes.json();
    if (tagsRes.ok) tags = await tagsRes.json();

    const hasParams = Object.keys(sp).length > 0;

    if (hasParams) {
      const query = new URLSearchParams();
      if (sp.name) query.append("name", sp.name);
      if (sp.city) query.append("city", sp.city);
      if (sp.professionCode) query.append("professionCode", sp.professionCode);
      if (sp.radiusKm) query.append("radiusKm", sp.radiusKm);

      if (sp.tag) query.append("tag", sp.tag);
      if (sp.pathology) query.append("pathology", sp.pathology);

      const searchRes = await fetch(
        `${API_BASE_URL}/api/v1/rpps/search?${query.toString()}`,
        {
          cache: "no-store",
        },
      );
      console.log("Statut de la réponse :", searchRes.status);
      console.log("URL appelée :", searchRes.url);

      if (searchRes.ok) {
        searchResults = await searchRes.json();
        console.log("Résultats reçus :", searchResults); // -- AJOUT --
      } else {
        console.log("Erreur silencieuse, ok est faux."); // -- AJOUT --
      }
    }
  } catch (error) {
    console.error("Erreur de connexion à l'API au chargement :", error);
  }

  // Extraction sécurisée des données de pagination Spring
  const practitioners = searchResults?.content || [];
  const totalResults = searchResults?.totalElements || 0;

  return (
    <main>
      <SearchForm
        professions={professions}
        pathologies={pathologies}
        tags={tags}
      />

      {/* Affichage des résultats SI une recherche a été lancée */}
      {searchResults && (
        <section className="max-w-6xl mx-auto p-4 md:p-8 mt-8">
          <h2 className="text-2xl text-[#4C4573] font-bold mb-6">
            {totalResults} praticien(s) trouvé(s)
          </h2>

          <div className="grid grid-cols-1 gap-6">
            {practitioners.map((practitioner: any) => {
              const mainAddress = practitioner.practiceAddresses?.[0];

              const profCode = practitioner.professions?.[0];
              const specCode = practitioner.specialties?.[0];
              const matchedProfession = professions.find(
                (p: any) => p.code === profCode || p.key === profCode,
              );
              const matchedSpecialty = professions.find(
                (p: any) => p.code === specCode || p.key === specCode,
              );
              const professionLabel =
                [matchedProfession?.label, matchedSpecialty?.label]
                  .filter((label) => label && label.trim() !== "")
                  .join(" - ") || "Praticien";

              return (
                <PractitionerCard
                  key={practitioner.rppsId}
                  data={{
                    rppsId: practitioner.rppsId,
                    name: practitioner.name,
                    profession: professionLabel,
                    city: mainAddress?.city || "Ville non renseignée",
                    zipCode: mainAddress?.zipCode || "", // <-- Corrigé ici
                    pathologies: practitioner.pathologies || [],
                    tags: practitioner.tags || [],
                    languages: practitioner.languages || ["Français"],
                    accessibility: practitioner.accessibility || [],
                    reviewsCount: practitioner.reviews?.length || 0,
                    addresses:
                      practitioner.practiceAddresses?.map((addr: any) => ({
                        facilityName: addr.facilityName,
                        streetNumber: addr.streetNumber,
                        street: addr.street,
                        zipCode: addr.zipCode,
                        city: addr.city,
                        latitude: addr.latitude,
                        longitude: addr.longitude,
                      })) || [],
                  }}
                />
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
