import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akinmusere Temidayo Dickson | Tech Transition Portfolio",
  description:
    "A dark-mode portfolio tracing the move from mechanical engineering and field repair into software development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
