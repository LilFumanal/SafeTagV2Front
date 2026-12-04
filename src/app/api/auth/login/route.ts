import { NextRequest, NextResponse } from "next/server";
import { isSameOrigin } from "../origin";
import { getJwtMaxAge, readJwtClaims } from "../jwt";

const API_BASE_URL = process.env.API_GATEWAY_URL || "https://api.safetagpsy.fr";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Origine non autorisée" }, { status: 403 });
  }

  const body = await request.json();

  const res = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: body.email, password: body.password }),
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "Identifiants invalides" },
      { status: res.status }
    );
  }

  const token = (await res.text()).trim();
  const claims = readJwtClaims(token);
  const maxAge = claims ? getJwtMaxAge(claims.exp) : null;
  if (maxAge === null) {
    return NextResponse.json(
      { error: "Réponse d'authentification invalide" },
      { status: 502 }
    );
  }

  const response = NextResponse.json({ success: true });

  response.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });

  return response;
}