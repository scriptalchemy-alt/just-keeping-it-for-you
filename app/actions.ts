"use server";

import { createHash } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const token = () =>
  createHash("sha256")
    .update(process.env.SITE_PASSWORD ?? "")
    .digest("hex");

export async function unlock(input: string) {
  const password = process.env.SITE_PASSWORD;
  if (!password || input.trim().toLowerCase() !== password.toLowerCase())
    return false;

  (await cookies()).set("letter", token(), { httpOnly: true, sameSite: "lax" });
  return true;
}

export async function isUnlocked() {
  return (await cookies()).get("letter")?.value === token();
}

export async function lock() {
  (await cookies()).delete("letter");
  redirect("/");
}
