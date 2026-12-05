import "./globals.css";

export const metadata = {
  title: "freestyleforum",
  description: "Think. Code. Compete. Grow.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-gray-900 text-gray-900 antialiased">{children}</body>
    </html>
  );
}