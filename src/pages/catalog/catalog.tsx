import React, {useEffect, useMemo, useState} from "react";
import {productsMock} from "../../data/products.mock";
import ProductCard from "../../components/product/card/card";
import SearchInput from "../../components/search/search";
import ProductFilters from "../../components/product-filters/product-filters";
import Loader from "../../components/loader/loader";
import {defaultProductFilters, filterProducts} from "../../utils/filterProducts";

export default function Catalog() {
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState(defaultProductFilters);

    useEffect(() => {
        const timer = window.setTimeout(() => setIsLoading(false), 700);
        return () => window.clearTimeout(timer);
    }, []);

    const filterOptions = useMemo(
        () => ({
            brands: uniqueValues(productsMock.map((product) => product.brand)),
            processors: uniqueValues(productsMock.map((product) => product.processor)),
            rams: uniqueValues(productsMock.map((product) => product.ram)),
            storages: uniqueValues(productsMock.map((product) => product.storage)),
            gpus: uniqueValues(productsMock.map((product) => product.gpu)),
            displays: uniqueValues(productsMock.map((product) => product.display)),
            osList: uniqueValues(productsMock.map((product) => product.os))
        }),
        []
    );

    const filteredProducts = useMemo(
        () => filterProducts(productsMock, filters),
        [filters]
    );

    return (
        <section className="catalog-page container py-4">
            <div className="catalog-page__heading">
                <h1>Каталог ноутбуків та ПК</h1>
                <p>Обирайте техніку для навчання, офісу, розробки та ігор.</p>
            </div>

            <SearchInput
                value={filters.search}
                onChange={(value) => setFilters((prev) => ({...prev, search: value}))}
            />

            {isLoading ? (
                <Loader/>
            ) : (
                <div className="catalog-layout">
                    <ProductFilters
                        filters={filters}
                        options={filterOptions}
                        onChange={setFilters}
                        onReset={() => setFilters(defaultProductFilters)}
                    />
                    <div className="catalog-results">
                        <p className="catalog-results__count">Знайдено товарів: {filteredProducts.length}</p>
                        {filteredProducts.length === 0 ? (
                            <p className="catalog-results__empty">За вашим запитом товари не знайдено.</p>
                        ) : (
                            <div className="catalog-grid">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product}/>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}

function uniqueValues(values: string[]): string[] {
    return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}
