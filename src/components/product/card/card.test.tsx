import * as TestRenderer from 'react-test-renderer';
import React from "react";
import {testRouter} from "../../../utils/test/router";
import ProductCard from "./card";
import {productsMock} from "../../../data/products.mock";

const product = productsMock[0];

describe('ProductCard', () => {
    it("shows main product info and details link", () => {
        const component = TestRenderer.create(testRouter(<ProductCard product={product}/>));
        const text = JSON.stringify(component.toJSON());
        const links = component.root.findAllByType("a");

        expect(text).toContain(product.title);
        expect(text).toContain(product.brand);
        expect(text).toContain("грн");
        expect(text).toContain("В наявності");
        expect(text).toContain("Детальніше");
        expect(links[0].props.href).toBe(`/product/${product.id}`);
    });
});
