"use client";

import { toast } from "sonner";
import { profile } from "@/content/profile";

export async function copyEmail(): Promise<void> {
  try {
    await navigator.clipboard.writeText(profile.email);
    toast("Email copied. 1 row affected.");
  } catch {
    toast(`Could not copy. The email is ${profile.email}`);
  }
}
