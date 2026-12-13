import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers at AE Telco",
  description:
    "Explore career opportunities at AE Telco and discover how you can contribute to global messaging and telecommunications.",
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
