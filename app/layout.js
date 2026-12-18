
import "./globals.css";
import { Cinzel, Inter } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Harry Potter Character Archive",
  description: "Discover the characters of the wizarding world.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${cinzel.variable} ${inter.variable} min-h-screen flex flex-col bg-[#14171f] text-white`}
      >
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
