import { NextRequest, NextResponse } from "next/server";
import { getJwtMaxAge, readJwtClaims } from "../jwt";

const API_BASE_URL = process.env.API_GATEWAY_URL || "https://api.safetagpsy.fr";

function unauthenticatedResponse(reason: string) {
  const response = NextResponse.json(
    { authenticated: false, reason },
    { status: 200 }
  );
  response.cookies.set("token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.json(
      { authenticated: false, reason: "missing_cookie" },
      { status: 200 }
    );
  }

  const claims = readJwtClaims(token);
  if (!claims || getJwtMaxAge(claims.exp) === null) {
    return unauthenticatedResponse("invalid_or_expired_token");
  }

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/users/${encodeURIComponent(claims.sub)}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      }
    );

    if (
      response.status === 401 ||
      response.status === 403 ||
      response.status === 404
    ) {
      return unauthenticatedResponse(
        response.status === 404 ? "user_not_found" : "jwt_rejected"
      );
    }

    if (!response.ok) {
      return NextResponse.json(
        { error: "Impossible de vérifier la session" },
        { status: 502 }
      );
    }

    return NextResponse.json({ authenticated: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Passerelle d'authentification indisponible" },
      { status: 502 }
    );
  }
}