import { NextResponse } from "next/server";
import { getServerEnv } from "@/lib/env/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "no-store, max-age=0",
  Pragma: "no-cache",
  "X-Robots-Tag": "noindex, nofollow",
};

export function GET() {
  try {
    const env = getServerEnv();

    if (!env.APPWRITE_EMAIL_FUNCTION_ID) {
      throw new Error("Email function is not configured");
    }

    return NextResponse.json(
      { status: "ok" },
      { status: 200, headers },
    );
  } catch {
    return NextResponse.json(
      { status: "unavailable" },
      { status: 503, headers },
    );
  }
}
