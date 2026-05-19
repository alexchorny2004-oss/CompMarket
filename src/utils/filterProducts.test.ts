import {productsMock} from "../data/products.mock";
import {defaultProductFilters, filterProducts} from "./filterProducts";

describe("filterProducts", () => {
    it("searches by title and brand", () => {
        const result = filterProducts(productsMock, {
            ...defaultProductFilters,
            search: "lenovo"
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result.every((product) =>
            product.title.toLowerCase().includes("lenovo") ||
            product.brand.toLowerCase().includes("lenovo")
        )).toBe(true);
    });

    it("filters by processor", () => {
        const processor = productsMock[0].processor;
        const result = filterProducts(productsMock, {
            ...defaultProductFilters,
            processor
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result.every((product) => product.processor === processor)).toBe(true);
    });

    it("filters by ram", () => {
        const ram = "32 GB DDR5";
        const result = filterProducts(productsMock, {
            ...defaultProductFilters,
            ram
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result.every((product) => product.ram === ram)).toBe(true);
    });

    it("filters by storage", () => {
        const storage = "1 TB SSD";
        const result = filterProducts(productsMock, {
            ...defaultProductFilters,
            storage
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result.every((product) => product.storage === storage)).toBe(true);
    });

    it("filters by gpu", () => {
        const gpu = "Intel Iris Xe Graphics";
        const result = filterProducts(productsMock, {
            ...defaultProductFilters,
            gpu
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result.every((product) => product.gpu === gpu)).toBe(true);
    });

    it("filters by display", () => {
        const display = "24\" Full HD";
        const result = filterProducts(productsMock, {
            ...defaultProductFilters,
            display
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result.every((product) => product.display === display)).toBe(true);
    });

    it("filters by os", () => {
        const result = filterProducts(productsMock, {
            ...defaultProductFilters,
            os: "Windows 11 Pro"
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result.every((product) => product.os === "Windows 11 Pro")).toBe(true);
    });

    it("filters by min rating", () => {
        const result = filterProducts(productsMock, {
            ...defaultProductFilters,
            minRating: "4.8"
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result.every((product) => product.rating >= 4.8)).toBe(true);
    });

    it("filters by type and stock", () => {
        const result = filterProducts(productsMock, {
            ...defaultProductFilters,
            type: "pc",
            onlyInStock: true
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result.every((product) => product.type === "pc" && product.inStock)).toBe(true);
    });

    it("filters by min and max price", () => {
        const result = filterProducts(productsMock, {
            ...defaultProductFilters,
            minPrice: "30000",
            maxPrice: "50000"
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result.every((product) => product.price >= 30000 && product.price <= 50000)).toBe(true);
    });

    it("applies combined technical filters", () => {
        const result = filterProducts(productsMock, {
            ...defaultProductFilters,
            type: "pc",
            processor: "Intel Core i7-13700F",
            ram: "32 GB DDR5",
            storage: "1 TB SSD",
            minRating: "4.5",
            onlyInStock: true
        });

        expect(result.length).toBeGreaterThan(0);
        expect(result.every((product) => (
            product.type === "pc" &&
            product.processor === "Intel Core i7-13700F" &&
            product.ram === "32 GB DDR5" &&
            product.storage === "1 TB SSD" &&
            product.rating >= 4.5 &&
            product.inStock
        ))).toBe(true);
    });

    it("returns all products when filters are reset to default", () => {
        const result = filterProducts(productsMock, defaultProductFilters);
        expect(result).toHaveLength(productsMock.length);
    });
});
