import React from "react";
import * as TestRenderer from "react-test-renderer";
import Rating from "./rating";

describe('Rating', () => {
    it("sets CSS variable with provided value", () => {
        const component = TestRenderer.create(<Rating value={4.5}/>);
        const ratingElement = component.root.findByType("div");
        expect(ratingElement.props.style["--rating"]).toBe(4.5);
    });
});
