import type { Metadata } from "next";

// FOR SEO
export const metadata: Metadata = {
  title: "Careers at AE Telco",
  description:
    "Explore career opportunities at AE Telco and discover how you can contribute to global messaging and telecommunications.",

  alternates: {
    canonical: "/careers",
  },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
