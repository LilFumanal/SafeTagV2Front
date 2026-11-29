import { NextRequest, NextResponse } from "next/server";
import { isSameOrigin } from "../origin";
import { getJwtMaxAge, readJwtClaims } from "../jwt";

const API_BASE_URL = process.env.API_GATEWAY_URL || "https://api.safetagpsy.fr";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Origine non autorisée" }, { status: 403 });
  }

  const body = await request.json();

  const res = await fetch(`${API_BASE_URL}/api/v1/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json(data, { status: res.status });
  }

  if (!data.token) {
    return NextResponse.json(data, { status: res.status });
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