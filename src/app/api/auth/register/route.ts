import { NextRequest, NextResponse } from "next/server";
import { isSameOrigin } from "../origin";
import { getJwtMaxAge, readJwtClaims } from "../jwt";

const API_BASE_URL = process.env.API_GATEWAY_URL || "https://api.safetagpsy.fr";

function getErrorMessage(body: unknown): string | null {
  if (typeof body === "string") {
    return body;
  }

  if (typeof body === "object" && body !== null) {
    if ("message" in body && typeof body.message === "string") {
      return body.message;
    }

    if ("error" in body && typeof body.error === "string") {
      return body.error;
    }
  }

  return null;
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Origine non autorisée" }, { status: 403 });
  }

  const body = await request.json();

  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}/api/v1/users/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return NextResponse.json(
      { error: "Passerelle indisponible" },
      { status: 502 }
    );
  }

  const responseBody = await res.text();
  let data: unknown = {};
  if (responseBody) {
    try {
      data = JSON.parse(responseBody);
    } catch {
      data = responseBody;
    }
  }

  if (!res.ok) {
    return NextResponse.json(
      { error: getErrorMessage(data) || "Échec de l'inscription" },
      { status: res.status }
    );
  }

  if (typeof data !== "object" || data === null || !("token" in data)) {
    return NextResponse.json(data, { status: res.status });
  }

  if (typeof data.token !== "string") {
    return NextResponse.json(
      { error: "Réponse d'authentification invalide" },
      { status: 502 }
    );
  }

  const claims = readJwtClaims(data.token);
  const maxAge = claims ? getJwtMaxAge(claims.exp) : null;
  if (maxAge === null) {
    return NextResponse.json(
      { error: "Réponse d'authentification invalide" },
      { status: 502 }
    );
  }

  const response = NextResponse.json({ success: true });

  response.cookies.set("token", data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });

  return response;
}