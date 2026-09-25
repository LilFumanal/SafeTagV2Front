// src/config/api.ts

// L'URL de base s'adapte automatiquement si tu définis une variable d'environnement (ex: en production)
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://api.safetagpsy.fr";

// Centralisation de toutes les routes de l'API
export const API_ENDPOINTS = {
  REVIEWS: {
    PATHOLOGIES: `${API_BASE_URL}/api/v1/reviews/references/pathology-families`,
    TAGS: `${API_BASE_URL}/api/v1/reviews/references/tag-categories`,
  },
  // Tu pourras ajouter d'autres microservices ici plus tard (ex: USERS, SEARCH...)
};
