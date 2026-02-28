import "./globals.css";

export const metadata = {
  title: "Scroll-Driven Hero Animation",
  description: "Hero section with smooth scroll-based motion and GSAP intro."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-ink text-white antialiased">{children}</body>
    </html>
  );
}
