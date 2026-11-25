"use client";

import { Copy } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { copyEmail } from "@/lib/copy-email";

export function CopyEmailButton(props: Omit<ButtonProps, "onClick" | "children">) {
  return (
    <Button variant="secondary" onClick={() => void copyEmail()} {...props}>
      <Copy aria-hidden />
      <span className="font-mono text-[13px]">{profile.email}</span>
    </Button>
  );
}
