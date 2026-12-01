export const metadata = {
  title: "Fixture shop",
  description: "OpDesk Next.js hard-test fixture",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
