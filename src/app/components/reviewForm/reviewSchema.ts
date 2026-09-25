import { z } from "zod";

// Liste fixe des pathologies
export const PATHOLOGIES = [
  "TROUBLE_ANXIEUX",
  "DEPRESSION",
  "TROUBLE_DU_SPECTRE_DE_L_AUTISME",
  "TROUBLE_BIPOLAIRE",
  "NE_SOUHAITE_PAS_REPONDRE",
] as const;

export const reviewSchema = z.object({
  rppsId: z.string().min(1, "L'identifiant RPPS est requis"),
  userId: z.string().uuid("ID utilisateur invalide"),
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
      name: z.string(),
      value: z.number().int().min(-1).max(1),
    })
  ).min(1, "Veuillez sélectionner au moins un sujet de discrimination"),

  signLanguage: z.boolean().default(false),
  languages: z.array(z.string()).min(1, "Sélectionnez au moins une langue"),
  customLanguage: z.string().optional(),
  pathologies: z.array(z.enum(PATHOLOGIES)).default([]),
})
.refine((data) => data.isTeleconsultation || data.addressIds.length > 0, {
  message: "Veuillez renseigner au moins un mode de consultation (téléconsultation ou adresse physique)",
  path: ["addressIds"], // Raccroche l'erreur à la sélection d'adresses
});

export type ReviewFormInput = z.input<typeof reviewSchema>;   // Type de saisie (avec undefined possibles)
export type ReviewFormOutput = z.output<typeof reviewSchema>; // Type final propre et validé
