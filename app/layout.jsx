import "./globals.css";

export const metadata = {
  title: "Sonari",
  description: "Kostenloser KI-Musikgenerator",
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
