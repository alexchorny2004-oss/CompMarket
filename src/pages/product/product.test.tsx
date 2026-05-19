import React from "react";
import * as TestRenderer from "react-test-renderer";
import {MemoryRouter, Route, Routes} from "react-router-dom";
import ProductPage from "./product";
import {productsMock} from "../../data/products.mock";

describe("ProductPage", () => {
    it("shows product characteristics", () => {
        const product = productsMock[0];
        const component = TestRenderer.create(
            <MemoryRouter initialEntries={[`/product/${product.id}`]}>
                <Routes>
                    <Route path="/product/:productId" element={<ProductPage/>}/>
                </Routes>
            </MemoryRouter>
        );

        const text = JSON.stringify(component.toJSON());
        const card = component.root.findByProps({className: "product-page__card"});

        expect(card).toBeDefined();
        expect(text).toContain(product.title);
        expect(text).toContain("Процесор:");
        expect(text).toContain(product.processor);
        expect(text).toContain("Оперативна пам'ять:");
        expect(text).toContain(product.ram);
        expect(text).toContain("Накопичувач:");
        expect(text).toContain(product.storage);
        expect(text).toContain("Відеокарта:");
        expect(text).toContain(product.gpu);
        expect(text).toContain(product.description);
    });

    it("shows fallback message when product is missing", () => {
        const component = TestRenderer.create(
            <MemoryRouter initialEntries={["/product/9999"]}>
                <Routes>
                    <Route path="/product/:productId" element={<ProductPage/>}/>
                </Routes>
            </MemoryRouter>
        );

        const text = JSON.stringify(component.toJSON());
        expect(text).toContain("Товар не знайдено");
        expect(text).toContain("Повернутися до каталогу");
    });
});
