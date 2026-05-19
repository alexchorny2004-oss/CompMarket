import {Product} from "../data/products.mock";

export interface ProductFilters {
    search: string;
    type: "all" | "laptop" | "pc" | "monoblock";
    brand: string;
    processor: string;
    ram: string;
    storage: string;
    gpu: string;
    display: string;
    os: string;
    onlyInStock: boolean;
    minPrice: string;
    maxPrice: string;
    minRating: string;
}

export const defaultProductFilters: ProductFilters = {
    search: "",
    type: "all",
    brand: "all",
    processor: "all",
    ram: "all",
    storage: "all",
    gpu: "all",
    display: "all",
    os: "all",
    onlyInStock: false,
    minPrice: "",
    maxPrice: "",
    minRating: ""
};

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
    const searchValue = filters.search.trim().toLowerCase();
    const minPrice = filters.minPrice ? Number(filters.minPrice) : undefined;
    const maxPrice = filters.maxPrice ? Number(filters.maxPrice) : undefined;
    const minRating = filters.minRating ? Number(filters.minRating) : undefined;

    return products.filter((product) => {
        const matchesSearch =
            !searchValue ||
            product.title.toLowerCase().includes(searchValue) ||
            product.brand.toLowerCase().includes(searchValue) ||
            product.processor.toLowerCase().includes(searchValue) ||
            product.gpu.toLowerCase().includes(searchValue) ||
            product.ram.toLowerCase().includes(searchValue) ||
            product.storage.toLowerCase().includes(searchValue);

        const matchesType = filters.type === "all" || product.type === filters.type;
        const matchesBrand = filters.brand === "all" || product.brand === filters.brand;
        const matchesProcessor = filters.processor === "all" || product.processor === filters.processor;
        const matchesRam = filters.ram === "all" || product.ram === filters.ram;
        const matchesStorage = filters.storage === "all" || product.storage === filters.storage;
        const matchesGpu = filters.gpu === "all" || product.gpu === filters.gpu;
        const matchesDisplay = filters.display === "all" || product.display === filters.display;
        const matchesOs = filters.os === "all" || product.os === filters.os;
        const matchesStock = !filters.onlyInStock || product.inStock;
        const matchesMinPrice = minPrice === undefined || (!Number.isNaN(minPrice) && product.price >= minPrice);
        const matchesMaxPrice = maxPrice === undefined || (!Number.isNaN(maxPrice) && product.price <= maxPrice);
        const matchesMinRating = minRating === undefined || (!Number.isNaN(minRating) && product.rating >= minRating);

        return matchesSearch
            && matchesType
            && matchesBrand
            && matchesProcessor
            && matchesRam
            && matchesStorage
            && matchesGpu
            && matchesDisplay
            && matchesOs
            && matchesStock
            && matchesMinPrice
            && matchesMaxPrice
            && matchesMinRating;
    });
}
