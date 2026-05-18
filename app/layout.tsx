import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Desent Workspace | Premium Interactive Bali Workspace Rental",
  description: "Configure and rent your dream tropical workspace. Select sustainable Bali teak desks, ergonomic mesh chairs, ultrawide displays, and green monsteras.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} h-full antialiasedScroll`}
    >
      <body className="min-h-full flex flex-col bg-[#faf8f5] text-[#1e3027] font-sans selection:bg-[#efebdf] selection:text-[#1e3027]">
        {children}
      </body>
    </html>
  );
}