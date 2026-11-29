export type JwtClaims = {
  exp: number;
  sub: string;
};

export function readJwtClaims(token: string): JwtClaims | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const claims = JSON.parse(
      Buffer.from(parts[1], "base64url").toString("utf8")
    );
    if (
      typeof claims.exp !== "number" ||
      !Number.isFinite(claims.exp) ||
      typeof claims.sub !== "string"
    ) {
      return null;
    }

    return { exp: claims.exp, sub: claims.sub };
  } catch {
    return null;
  }
}

export function getJwtMaxAge(exp: number): number | null {
  const maxAge = Math.floor(exp - Date.now() / 1000);
  return maxAge > 0 ? maxAge : null;
}
