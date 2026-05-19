import React from "react";
import * as TestRenderer from "react-test-renderer";
import SearchInput from "./search";

describe('Search', () => {
    it("renders current search value", () => {
        const component = TestRenderer.create(
            <SearchInput value="Lenovo" onChange={jest.fn()}/>
        );

        const input = component.root.findByType("input");
        expect(input.props.value).toBe("Lenovo");
    });

    it("calls onChange callback", () => {
        const onChange = jest.fn();
        const component = TestRenderer.create(
            <SearchInput value="" onChange={onChange}/>
        );

        const input = component.root.findByType("input");
        input.props.onChange({target: {value: "RTX"}});

        expect(onChange).toHaveBeenCalledWith("RTX");
    });
});
