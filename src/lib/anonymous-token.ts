
import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "reporter_token";

function generateToken() {
  return crypto.randomBytes(32).toString("hex");
}

export async function getReporterToken() {
  const cookieStore = await cookies();

  let token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    token = generateToken();

    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
    });
  }

  return token;
}
