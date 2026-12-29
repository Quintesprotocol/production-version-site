'use client';

import Link from "next/link";
import { Button } from "./ui/button";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";

export type ArticleCard = {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    coverImage?: string;
};

const ICONS = ["document", "layers", "token", "chart", "users", "help"];

function ArticleIcon({ type, className }: { type: string; className?: string }) {
    const icons: Record<string, ReactElement> = {
        users: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`w-10 h-10 ${className ?? ""}`}>
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
        token: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`w-10 h-10 ${className ?? ""}`}>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </svg>
        ),
        layers: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`w-10 h-10 ${className ?? ""}`}>
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
            </svg>
        ),
        help: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`w-10 h-10 ${className ?? ""}`}>
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
        ),
        chart: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`w-10 h-10 ${className ?? ""}`}>
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
        ),
        document: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`w-10 h-10 ${className ?? ""}`}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
        )
    };
    return icons[type] || icons.document;
}

export function ArticlesGrid({ articles, showViewAll = true }: { articles: ArticleCard[]; showViewAll?: boolean }) {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const isDark = !mounted || resolvedTheme !== "light";

    return (
        <section className="section-container">
            <div className="container mx-auto px-6">
                {/* Badge */}
                <div className="text-center mb-8">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/60 bg-primary/10 text-primary text-xs font-mono font-bold">
                        From Our Blog
                    </span>
                </div>

                {/* Title */}
                <h2 className="text-4xl md:text-5xl font-sentient text-center mb-12">
                    <span className="text-foreground/80">Deep Dive Into </span>
                    <span className="text-primary">Quintes</span>
                </h2>

                {/* Articles Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {articles.map((article, index) => (
                        <Link
                            key={article.slug}
                            href={`/articles/${article.slug}`}
                            className={
                                isDark
                                    ? "glass rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-[0_0_24px_rgba(255,199,0,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
                                    : "bg-white border border-foreground/10 shadow-sm rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
                            }
                        >
                            {/* Cover image, or branded placeholder */}
                            {article.coverImage ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={article.coverImage} alt="" loading="lazy" className="h-44 w-full object-cover" />
                            ) : (
                            <div
                                className={
                                    isDark
                                        ? "h-44 bg-gradient-to-br from-neutral-900 to-neutral-800 flex items-center justify-center gap-3"
                                        : "h-44 bg-gradient-to-br from-amber-50 to-stone-100 flex items-center justify-center gap-3"
                                }
                            >
                                <ArticleIcon
                                    type={ICONS[index % ICONS.length]}
                                    className={isDark ? "text-white/40" : "text-foreground/25"}
                                />
                                <span
                                    className={
                                        isDark
                                            ? "text-white/20 text-xl font-semibold"
                                            : "text-foreground/[0.12] text-xl font-semibold"
                                    }
                                >
                                    QUINTES
                                </span>
                            </div>
                            )}

                            {/* Content */}
                            <div className="p-6 flex-1 flex flex-col">
                                <div
                                    className={
                                        isDark
                                            ? "text-white/50 text-xs mb-2"
                                            : "text-foreground/50 text-xs mb-2"
                                    }
                                >
                                    {article.date}
                                </div>
                                <h3
                                    className={
                                        isDark
                                            ? "text-white font-semibold text-lg mb-3 line-clamp-2"
                                            : "text-foreground font-semibold text-lg mb-3 line-clamp-2"
                                    }
                                >
                                    {article.title}
                                </h3>
                                <p
                                    className={
                                        isDark
                                            ? "text-white/60 text-sm flex-1"
                                            : "text-foreground/60 text-sm flex-1"
                                    }
                                >
                                    {article.excerpt}
                                </p>
                                <div
                                    className={
                                        isDark
                                            ? "flex items-center gap-2 mt-4 text-primary text-sm"
                                            : "flex items-center gap-2 mt-4 text-primary text-sm"
                                    }
                                >
                                    Read Article
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {articles.length === 0 && (
                    <p className="text-center font-mono text-sm text-foreground/50">
                        New articles are on the way. Please check back soon.
                    </p>
                )}

                {/* View All Button */}
                {showViewAll && (
                <div className="flex justify-center mt-10">
                    <Button asChild size="sm">
                        <Link href="/articles">
                            View All Articles
                        </Link>
                    </Button>
                </div>
                )}
            </div>

            {/* Decorative line */}
            {isDark ? (
                <div className="line-horizontal mt-20" />
            ) : (
                <div className="mt-20 h-px bg-foreground/10" />
            )}
        </section>
    );
}
