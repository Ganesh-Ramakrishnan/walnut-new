import { NextRequest } from "next/server";

export function isAuthenticated(req: NextRequest): boolean {
  const authHeader = req.headers.get("authorization");
  const secretKey = process.env.ADMIN_API_KEY || process.env.CRON_SECRET;

  if (!secretKey) {
    // If no secret configured in development, prevent open unauthorized writes
    return process.env.NODE_ENV === "development";
  }

  if (!authHeader) return false;
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  return token === secretKey;
}

