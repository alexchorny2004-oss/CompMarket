import * as TestRenderer from 'react-test-renderer';
import Header from './header';
import React from "react";
import {testRouter} from "../../utils/test/router";

describe('Header', () => {
    it("shows project name with catalog and blog links", () => {
        const component = TestRenderer.create(testRouter(<Header title="CompMarket"/>));
        const text = JSON.stringify(component.toJSON());
        const links = component.root.findAllByType("a");

        expect(text).toContain("CompMarket");
        expect(text).toContain("Каталог");
        expect(text).toContain("Блог");
        expect(links).toHaveLength(2);
        expect(links[0].props.href).toBe("/");
        expect(links[1].props.href).toBe("/blog");
    });
});
