import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/footer";
import { formatArticleDate, getArticle, getArticles } from "@/lib/articles";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return { title: "Article not found" };
  const url = `https://quintes.org/articles/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
    twitter: { card: article.coverImage ? "summary_large_image" : "summary", title: article.title, description: article.excerpt },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    image: article.coverImage,
    mainEntityOfPage: `https://quintes.org/articles/${article.slug}`,
    publisher: { "@type": "Organization", name: "Quintes Protocol", url: "https://quintes.org" },
  };

  return (
    <>
      <main className="min-h-screen pt-28 pb-24 px-6">
        <article className="container mx-auto max-w-3xl">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 font-mono text-xs text-foreground/40 hover:text-primary transition-colors mb-16 uppercase tracking-widest"
          >
            <ArrowLeft className="w-3 h-3" /> All articles
          </Link>
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">
            <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
          </p>
          <h1 className="font-sentient text-4xl md:text-5xl mb-10 text-foreground leading-tight">{article.title}</h1>
          <div className="article-body" dangerouslySetInnerHTML={{ __html: article.html }} />
        </article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </main>
      <Footer />
    </>
  );
}
