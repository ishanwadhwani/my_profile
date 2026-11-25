import localFont from "next/font/local";

export const displayFont = localFont({
  src: "../app/fonts/BricolageGrotesque-Variable.woff2",
  variable: "--ff-display",
  weight: "200 800",
  display: "swap",
});

export const bodyFont = localFont({
  src: [
    { path: "../app/fonts/IBMPlexSans-Variable.woff2", style: "normal" },
    { path: "../app/fonts/IBMPlexSans-Variable-Italic.woff2", style: "italic" },
  ],
  variable: "--ff-body",
  weight: "100 700",
  display: "swap",
});

export const monoFont = localFont({
  src: [
    { path: "../app/fonts/IBMPlexMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/IBMPlexMono-Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--ff-code",
  display: "swap",
});
