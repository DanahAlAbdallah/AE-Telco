import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About AE Telco",
  description:
    "Discover AE Telco, a global telecommunications company connecting businesses through messaging solutions, with offices in London and Beirut.",

  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
