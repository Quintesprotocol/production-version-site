import { getArticles, formatArticleDate } from "@/lib/articles";
import { ArticlesGrid, type ArticleCard } from "./articles-grid";

function toCards(articles: Awaited<ReturnType<typeof getArticles>>): ArticleCard[] {
    return articles.map(({ slug, title, excerpt, date, coverImage }) => ({
        slug,
        title,
        excerpt,
        date: formatArticleDate(date),
        coverImage,
    }));
}

/** Homepage block: the six most recent approved articles, hidden when there are none. */
export async function ArticlesSection() {
    const articles = await getArticles();
    if (articles.length === 0) return null;
    return <ArticlesGrid articles={toCards(articles.slice(0, 6))} />;
}

/** /articles index: every article. */
export async function AllArticlesSection() {
    const articles = await getArticles();
    return <ArticlesGrid articles={toCards(articles)} showViewAll={false} />;
}
