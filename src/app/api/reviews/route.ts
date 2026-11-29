import { NextRequest, NextResponse } from "next/server";
import { getJwtMaxAge, readJwtClaims } from "../auth/jwt";
import { isSameOrigin } from "../auth/origin";

const API_BASE_URL =
  process.env.API_GATEWAY_URL || "https://api.safetagpsy.fr";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Origine non autorisée" }, { status: 403 });
  }

  const token = request.cookies.get("token")?.value;
  const claims = token ? readJwtClaims(token) : null;
  if (!token || !claims || getJwtMaxAge(claims.exp) === null) {
    return NextResponse.json(
      { error: "Connectez-vous pour publier un avis." },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps JSON invalide" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Corps JSON invalide" }, { status: 400 });
  }

  const formData = body as Record<string, unknown>;

  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/reviews`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        rppsId: formData.rppsId,
        userId: claims.sub,
        addressIds: formData.addressIds,
        comment: formData.comment,
        isTeleconsultation: formData.isTeleconsultation,
        pathologies: formData.pathologies,
        tags: formData.tags,
      }),
      cache: "no-store",
    });

    return new NextResponse(response.body, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Service d'avis indisponible" },
      { status: 502 },
    );
  }
}
