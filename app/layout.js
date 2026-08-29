import "./globals.css";

export const metadata = {
  title: "GadgetLens — Video-Tested Gadget Reviews",
  description:
    "GadgetLens tests every gadget on camera before recommending it. Real verdicts, real videos, no spec-sheet guessing.",
  metadataBase: new URL("https://gadgetlens.store"),
  openGraph: {
    title: "GadgetLens — Video-Tested Gadget Reviews",
    description:
      "Every product is unboxed, used, and scored on camera first.",
    url: "https://gadgetlens.store",
    siteName: "GadgetLens",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
