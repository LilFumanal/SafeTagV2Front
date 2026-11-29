import { NextRequest, NextResponse } from "next/server";
import { API_BASE_URL } from "@/config/api";

type JsonObject = Record<string, unknown>;

const TAG_CATEGORY_BY_NAME: Record<string, string> = {
  Genre: "GENRE",
  Poids: "POIDS",
  Âge: "AGE",
  "Couleur de peau": "COULEUR_DE_PEAU",
  "Orientation sexuelle": "ORIENTATION_SEXUELLE",
  Ethnicité: "ETHNICITE",
  Apparence: "APPARENCE",
  Handicap: "HANDICAP",
  Transidentité: "TRANSIDENTITE",
  Précarité: "PRECARITE",
  Religion: "RELIGION",
};

const TAG_VOTE_BY_VALUE: Record<number, string> = {
  1: "POSITIVE",
  0: "NEUTRAL",
  [-1]: "NEGATIVE",
};

const PATHOLOGY_BY_NAME: Record<string, string> = {
  TROUBLE_ANXIEUX: "ANXIETY",
  DEPRESSION: "MOOD",
  TROUBLE_DU_SPECTRE_DE_L_AUTISME: "AUTISM",
  TROUBLE_BIPOLAIRE: "MOOD",
};

function isJsonObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getTokenSubject(token: string): string | null {
  const encodedPayload = token.split(".")[1];
  if (!encodedPayload) return null;

  try {
    const payload: unknown = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    );
    return isJsonObject(payload) && typeof payload.sub === "string"
      ? payload.sub
      : null;
  } catch {
    return null;
  }
}

function toApiTags(value: unknown): Array<{ category: string; vote: string }> | null {
  if (!Array.isArray(value) || value.length === 0) return null;

  const tags: Array<{ category: string; vote: string }> = [];
  for (const tag of value) {
    if (
      !isJsonObject(tag) ||
      typeof tag.name !== "string" ||
      typeof tag.value !== "number" ||
      !Object.prototype.hasOwnProperty.call(TAG_CATEGORY_BY_NAME, tag.name) ||
      !Object.prototype.hasOwnProperty.call(TAG_VOTE_BY_VALUE, tag.value)
    ) {
      return null;
    }

    tags.push({
      category: TAG_CATEGORY_BY_NAME[tag.name],
      vote: TAG_VOTE_BY_VALUE[tag.value],
    });
  }

  return tags;
}

function toApiPathologies(value: unknown): string[] | null {
  if (!Array.isArray(value)) return null;

  const pathologies: string[] = [];
  for (const pathology of value) {
    if (pathology === "NE_SOUHAITE_PAS_REPONDRE") continue;
    if (
      typeof pathology !== "string" ||
      !Object.prototype.hasOwnProperty.call(PATHOLOGY_BY_NAME, pathology)
    ) {
      return null;
    }

    const apiPathology = PATHOLOGY_BY_NAME[pathology];
    if (!pathologies.includes(apiPathology)) pathologies.push(apiPathology);
  }

  return pathologies;
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  if (!token) {
    return NextResponse.json(
      { error: "Vous devez être connecté pour publier un avis." },
      { status: 401 },
    );
  }

  const userId = getTokenSubject(token);
  if (!userId) {
    return NextResponse.json(
      { error: "Votre session est invalide. Veuillez vous reconnecter." },
      { status: 401 },
    );
  }

  let requestBody: unknown;
  try {
    requestBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Le contenu de la requête est invalide." },
      { status: 400 },
    );
  }

  if (!isJsonObject(requestBody)) {
    return NextResponse.json(
      { error: "Les données du formulaire sont invalides." },
      { status: 400 },
    );
  }

  const tags = toApiTags(requestBody.tags);
  if (!tags) {
    return NextResponse.json(
      { error: "Les sujets sélectionnés sont invalides." },
      { status: 400 },
    );
  }

  const pathologies = toApiPathologies(requestBody.pathologies);
  if (!pathologies) {
    return NextResponse.json(
      { error: "Les motifs de consultation sélectionnés sont invalides." },
      { status: 400 },
    );
  }

  const payload = {
    rppsId: requestBody.rppsId,
    userId,
    addressIds: requestBody.addressIds,
    comment: requestBody.comment,
    isTeleconsultation: requestBody.isTeleconsultation,
    pathologies,
    tags,
  };

  try {
    const upstreamResponse = await fetch(`${API_BASE_URL}/api/v1/reviews`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    return new NextResponse(await upstreamResponse.text(), {
      status: upstreamResponse.status,
      headers: {
        "Content-Type":
          upstreamResponse.headers.get("content-type") ?? "application/json",
      },
    });
  } catch (error) {
    console.error("Review submission request to the API gateway failed.", error);
    return NextResponse.json(
      { error: "Le service d'avis est temporairement indisponible." },
      { status: 502 },
    );
  }
}
