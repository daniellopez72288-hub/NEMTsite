import "./globals.css";

export const metadata = {
  title: "Amivio | Everyday companionship and assistance",
  description:
    "Amivio is exploring companionship, everyday assistance, and accompanied outings for families in northern New Jersey.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
