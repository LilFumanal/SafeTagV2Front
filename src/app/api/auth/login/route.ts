import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.API_GATEWAY_URL || "https://api.safetagpsy.fr";

function getExpFromJwt(token: string): number | null {
  try {
    const payload = token.split(".")[1];
    const decoded = JSON.parse(Buffer.from(payload, "base64").toString());
    return decoded.exp ?? null;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();

const res = await fetch(
  `${API_BASE_URL}/api/v1/auth/login?email=${encodeURIComponent(body.email)}&password=${encodeURIComponent(body.password)}`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  }
  );
  console.log("Response status:", res.status);
  if (!res.ok) {
    return NextResponse.json(
      { error: "Identifiants invalides" },
      { status: res.status }
    );
  }

  const data = await res.json();
  const exp = getExpFromJwt(data.token);
  const maxAge = exp ? exp - Math.floor(Date.now() / 1000) : 3600;

  const response = NextResponse.json({ success: true });

  response.cookies.set("token", data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: maxAge > 0 ? maxAge : 3600,
  });

  return response;
}