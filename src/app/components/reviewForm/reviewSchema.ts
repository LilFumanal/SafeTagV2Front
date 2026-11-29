import { z } from "zod";

export const PATHOLOGY_KEYS = [
  "ANXIETY",
  "DISSOCIATIVE",
  "EATING_DISORDER",
  "MOOD",
  "OCD",
  "PARAPHILIA",
  "PERSONALITY",
  "SCHIZOPHRENIA",
  "GENDER_DYSPHORIA",
  "SOMATOFORM",
  "SUBSTANCE_ABUSE",
  "SUICIDAL_BEHAVIOR",
] as const;

export const PATHOLOGY_LABELS: Record<(typeof PATHOLOGY_KEYS)[number], string> = {
  ANXIETY: "Anxiété et troubles liés au stress",
  DISSOCIATIVE: "Troubles dissociatifs",
  EATING_DISORDER: "Troubles des conduites alimentaires",
  MOOD: "Troubles de l'humeur",
  OCD: "Troubles obsessionnels compulsifs",
  PARAPHILIA: "Paraphilies et troubles paraphiliques",
  PERSONALITY: "Troubles de la personnalité",
  SCHIZOPHRENIA: "Schizophrénie et troubles apparentés",
  GENDER_DYSPHORIA: "Dysphorie de genre",
  SOMATOFORM: "Troubles somatoformes",
  SUBSTANCE_ABUSE: "Troubles liés à l'usage de substances",
  SUICIDAL_BEHAVIOR: "Comportement suicidaire et automutilation",
};

export const TAG_CATEGORY_KEYS = [
  "GENRE",
  "POIDS",
  "COULEUR_DE_PEAU",
  "AGE",
  "ORIENTATION_SEXUELLE",
  "ETHNICITE",
  "APPARENCE",
  "TRANSIDENTITE",
  "HANDICAP",
  "PRECARITE",
  "RELIGION",
] as const;

export const TAG_CATEGORY_LABELS: Record<
  (typeof TAG_CATEGORY_KEYS)[number],
  string
> = {
  GENRE: "Genre",
  POIDS: "Poids",
  COULEUR_DE_PEAU: "Couleur de peau",
  AGE: "Âge",
  ORIENTATION_SEXUELLE: "Orientation sexuelle",
  ETHNICITE: "Ethnicité",
  APPARENCE: "Apparence",
  TRANSIDENTITE: "Transidentité",
  HANDICAP: "Handicap",
  PRECARITE: "Précarité",
  RELIGION: "Religion",
};

export type TagCategory = (typeof TAG_CATEGORY_KEYS)[number];

export const reviewSchema = z.object({
  rppsId: z.string().min(1, "L'identifiant RPPS est requis"),
  comment: z.string().min(10, "Le commentaire doit faire au moins 10 caractères"),
  isTeleconsultation: z.boolean().default(false),
  addressIds: z.array(z.string().uuid()).default([]),
  
  // Formatage de l'accessibilité
  addressAccessibilities: z.array(
    z.object({
      addressId: z.string().uuid(),
      accessible: z.boolean(),
    })
    ).default([]),
  tags: z.array(
    z.object({
      category: z.enum(TAG_CATEGORY_KEYS),
      vote: z.enum(["POSITIVE", "NEGATIVE", "NEUTRAL"]),
    })
  ).min(1, "Veuillez sélectionner au moins un sujet de discrimination"),

  signLanguage: z.boolean().default(false),
  languages: z.array(z.string()).min(1, "Sélectionnez au moins une langue"),
  customLanguage: z.string().optional(),
  pathologies: z.array(z.enum(PATHOLOGY_KEYS)).default([]),
})
.refine((data) => data.isTeleconsultation || data.addressIds.length > 0, {
  message: "Veuillez renseigner au moins un mode de consultation (téléconsultation ou adresse physique)",
  path: ["addressIds"], // Raccroche l'erreur à la sélection d'adresses
});

export type ReviewFormInput = z.input<typeof reviewSchema>;   // Type de saisie (avec undefined possibles)
export type ReviewFormOutput = z.output<typeof reviewSchema>; // Type final propre et validé
