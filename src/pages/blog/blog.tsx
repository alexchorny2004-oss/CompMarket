import React from "react";
import {Link} from "react-router-dom";
import {blogArticlesMock} from "../../data/blog.mock";

export default function BlogPage() {
    return (
        <section className="blog-page container py-4">
            <div className="blog-page__heading">
                <h1>Блог CompMarket</h1>
                <p>Корисні статті про ПК, ноутбуки та вибір комплектуючих.</p>
            </div>
            <div className="blog-grid">
                {blogArticlesMock.map((article) => (
                    <article key={article.id} className="blog-card">
                        <Link to={`/blog/${article.slug}`}>
                            <img src={article.coverImage} alt={article.title} className="blog-card__image"/>
                        </Link>
                        <div className="blog-card__body">
                            <p className="blog-card__meta">
                                {formatDate(article.publishedAt)} • Автор: {article.author}
                            </p>
                            <h2 className="blog-card__title">
                                <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                            </h2>
                            <p className="blog-card__excerpt">{shorten(article.excerpt, 110)}</p>
                            <div className="blog-card__tags">
                                {article.tags.map((tag) => (
                                    <span key={tag} className="blog-card__tag">{tag}</span>
                                ))}
                            </div>
                            <Link to={`/blog/${article.slug}`} className="btn btn-outline-primary blog-card__link">
                                Читати статтю
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

function formatDate(dateIso: string): string {
    return new Date(dateIso).toLocaleDateString("uk-UA", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

function shorten(text: string, max: number): string {
    if (text.length <= max) {
        return text;
    }

    return `${text.slice(0, max - 1).trimEnd()}…`;
}
