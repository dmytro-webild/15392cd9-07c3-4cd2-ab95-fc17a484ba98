import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'Metro Poly Clinic | Trusted Healthcare in Bengaluru',
  description: 'Metro Poly Clinic (ಮೆಟ್ರೋ ಪಾಲಿ ಕ್ಲಿನಿಕ್) offers trusted family medical care in Neelasandra, Bengaluru. Experience compassionate, professional health consultations.',
  keywords: ["clinic in Neelasandra, medical clinic in Bengaluru, Metro Poly Clinic, family health Bengaluru"],
};

const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"], weight: ["100", "300", "400", "500", "700", "900"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
