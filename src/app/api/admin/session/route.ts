import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, isValidSessionToken } from "@/lib/adminAuth";

export async function GET() {
  const cookieStore = await cookies();
  const authenticated = isValidSessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
  return NextResponse.json({ authenticated });
}
