import React from "react";
import * as TestRenderer from "react-test-renderer";
import {MemoryRouter} from "react-router-dom";
import BlogPage from "./blog";
import {blogArticlesMock} from "../../data/blog.mock";

describe("BlogPage", () => {
    it("renders compact cards with links to article pages", () => {
        const component = TestRenderer.create(
            <MemoryRouter>
                <BlogPage/>
            </MemoryRouter>
        );
        const text = JSON.stringify(component.toJSON());
        const cards = component.root.findAllByProps({className: "blog-card"});
        const links = component.root.findAllByType("a");

        expect(cards).toHaveLength(4);
        expect(blogArticlesMock).toHaveLength(4);
        expect(text).toContain("Автор:");
        expect(text).toContain("Олексій");
        expect(text).toContain(blogArticlesMock[0].title);
        expect(text).toContain(blogArticlesMock[1].title);
        expect(text).not.toContain(blogArticlesMock[0].content);
        expect(links.some((link) => link.props.href === `/blog/${blogArticlesMock[0].slug}`)).toBe(true);
    });
});
