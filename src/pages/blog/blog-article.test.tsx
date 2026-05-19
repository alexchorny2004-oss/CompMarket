import React from "react";
import * as TestRenderer from "react-test-renderer";
import {MemoryRouter, Route, Routes} from "react-router-dom";
import BlogArticlePage from "./blog-article";
import {blogArticlesMock} from "../../data/blog.mock";

describe("BlogArticlePage", () => {
    it("renders full article for existing slug", () => {
        const article = blogArticlesMock[0];
        const component = TestRenderer.create(
            <MemoryRouter initialEntries={[`/blog/${article.slug}`]}>
                <Routes>
                    <Route path="/blog/:slug" element={<BlogArticlePage/>}/>
                </Routes>
            </MemoryRouter>
        );

        const text = JSON.stringify(component.toJSON());
        expect(text).toContain(article.title);
        expect(text).toContain(article.content);
        expect(text).toContain("Автор:");
        expect(text).toContain("Олексій");
    });

    it("renders fallback for unknown slug", () => {
        const component = TestRenderer.create(
            <MemoryRouter initialEntries={["/blog/unknown"]}>
                <Routes>
                    <Route path="/blog/:slug" element={<BlogArticlePage/>}/>
                </Routes>
            </MemoryRouter>
        );

        const text = JSON.stringify(component.toJSON());
        expect(text).toContain("Статтю не знайдено");
        expect(text).toContain("Повернутися до блогу");
    });
});
