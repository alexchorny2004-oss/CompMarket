import React from "react";
import {Link, useParams} from "react-router-dom";
import {blogArticlesMock} from "../../data/blog.mock";

export default function BlogArticlePage() {
    const {slug} = useParams();
    const article = blogArticlesMock.find((item) => item.slug === slug);

    if (!article) {
        return (
            <section className="container py-5 text-center">
                <h1 className="mb-3">Статтю не знайдено</h1>
                <p className="mb-4">Можливо, посилання застаріло або статтю було переміщено.</p>
                <Link to="/blog" className="btn btn-primary">Повернутися до блогу</Link>
            </section>
        );
    }

    return (
        <section className="blog-article-page container py-4">
            <Link to="/blog" className="btn btn-outline-secondary mb-4">До блогу</Link>
            <article className="blog-article-card">
                <img src={article.coverImage} alt={article.title} className="blog-article-card__image"/>
                <div className="blog-article-card__body">
                    <p className="blog-article-card__meta">
                        {formatDate(article.publishedAt)} • Автор: {article.author}
                    </p>
                    <h1 className="blog-article-card__title">{article.title}</h1>
                    <p className="blog-article-card__content">{article.content}</p>
                    <div className="blog-card__tags">
                        {article.tags.map((tag) => (
                            <span key={tag} className="blog-card__tag">{tag}</span>
                        ))}
                    </div>
                </div>
            </article>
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
