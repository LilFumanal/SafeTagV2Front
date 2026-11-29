import { NextResponse } from "next/server";

const API_BASE_URL =
  process.env.API_GATEWAY_URL || "https://api.safetagpsy.fr";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ rppsId: string }> },
) {
  const { rppsId } = await params;

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/rpps/${encodeURIComponent(rppsId)}`,
      { cache: "no-store" },
    );

    return new NextResponse(response.body, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Service praticien indisponible" },
      { status: 502 },
    );
  }
}
