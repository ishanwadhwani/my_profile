"use client";

import { Button, type ButtonProps } from "@/components/ui/button";

export function PrintButton(props: Omit<ButtonProps, "onClick">) {
  return <Button onClick={() => window.print()} {...props} />;
}
