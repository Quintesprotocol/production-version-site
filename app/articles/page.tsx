import type { Metadata } from "next";
import { AllArticlesSection } from "@/components/articles-section";
import { Footer } from "@/components/footer";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Research, announcements, and deep dives from the Quintes team on Shariah-structured, overcollateralized DeFi infrastructure.",
  alternates: { canonical: "https://quintes.org/articles" },
};

export default function ArticlesPage() {
  return (
    <>
      <main className="pt-28">
        <AllArticlesSection />
      </main>
      <Footer />
    </>
  );
}
