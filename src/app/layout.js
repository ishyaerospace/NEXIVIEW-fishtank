import "./globals.css";

export const metadata = {
  title: "IoT Dashboard",
  description: "Dashboard for monitoring IoT devices (EPQ)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
