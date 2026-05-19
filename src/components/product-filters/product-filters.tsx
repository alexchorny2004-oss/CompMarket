import React from "react";
import type {ProductFilters as ProductFiltersState} from "../../utils/filterProducts";

interface ProductFilterOptions {
    brands: string[];
    processors: string[];
    rams: string[];
    storages: string[];
    gpus: string[];
    displays: string[];
    osList: string[];
}

interface Props {
    filters: ProductFiltersState;
    options: ProductFilterOptions;
    onChange: (nextFilters: ProductFiltersState) => void;
    onReset: () => void;
}

export default function ProductFilters({filters, options, onChange, onReset}: Props) {
    const update = <K extends keyof ProductFiltersState>(key: K, value: ProductFiltersState[K]) => {
        onChange({
            ...filters,
            [key]: value
        });
    };

    return (
        <section className="filters-panel">
            <h2 className="filters-panel__title">Фільтри</h2>

            <div className="filters-panel__grid">
                <FilterSelect
                    id="filter-type"
                    label="Тип товару"
                    value={filters.type}
                    onChange={(value) => update("type", value as ProductFiltersState["type"])}
                    options={[
                        {value: "all", label: "Усі"},
                        {value: "laptop", label: "Ноутбуки"},
                        {value: "pc", label: "Персональні комп'ютери"},
                        {value: "monoblock", label: "Моноблоки"}
                    ]}
                />
                <FilterSelect
                    id="filter-brand"
                    label="Бренд"
                    value={filters.brand}
                    onChange={(value) => update("brand", value)}
                    options={toOptions("Усі бренди", options.brands)}
                />
                <FilterSelect
                    id="filter-processor"
                    label="Процесор"
                    value={filters.processor}
                    onChange={(value) => update("processor", value)}
                    options={toOptions("Усі процесори", options.processors)}
                />
                <FilterSelect
                    id="filter-ram"
                    label="Оперативна пам'ять"
                    value={filters.ram}
                    onChange={(value) => update("ram", value)}
                    options={toOptions("Усі варіанти RAM", options.rams)}
                />
                <FilterSelect
                    id="filter-storage"
                    label="Накопичувач"
                    value={filters.storage}
                    onChange={(value) => update("storage", value)}
                    options={toOptions("Усі накопичувачі", options.storages)}
                />
                <FilterSelect
                    id="filter-gpu"
                    label="Відеокарта"
                    value={filters.gpu}
                    onChange={(value) => update("gpu", value)}
                    options={toOptions("Усі відеокарти", options.gpus)}
                />
                <FilterSelect
                    id="filter-display"
                    label="Дисплей"
                    value={filters.display}
                    onChange={(value) => update("display", value)}
                    options={toOptions("Усі дисплеї", options.displays)}
                />
                <FilterSelect
                    id="filter-os"
                    label="ОС"
                    value={filters.os}
                    onChange={(value) => update("os", value)}
                    options={toOptions("Усі ОС", options.osList)}
                />
            </div>

            <div className="form-check mt-4">
                <input
                    id="filter-in-stock"
                    type="checkbox"
                    className="form-check-input"
                    checked={filters.onlyInStock}
                    onChange={(event) => update("onlyInStock", event.target.checked)}
                />
                <label className="form-check-label" htmlFor="filter-in-stock">
                    Лише в наявності
                </label>
            </div>

            <div className="filters-panel__grid mt-3">
                <FilterNumber
                    id="filter-min-price"
                    label="Мін. ціна, грн"
                    value={filters.minPrice}
                    onChange={(value) => update("minPrice", value)}
                />
                <FilterNumber
                    id="filter-max-price"
                    label="Макс. ціна, грн"
                    value={filters.maxPrice}
                    onChange={(value) => update("maxPrice", value)}
                />
                <FilterNumber
                    id="filter-min-rating"
                    label="Мін. рейтинг"
                    value={filters.minRating}
                    min="0"
                    max="5"
                    step="0.1"
                    onChange={(value) => update("minRating", value)}
                />
            </div>

            <button type="button" className="btn btn-outline-secondary w-100 mt-4" onClick={onReset}>
                Скинути фільтри
            </button>
        </section>
    );
}

function toOptions(firstLabel: string, values: string[]): Array<{ value: string; label: string }> {
    return [{value: "all", label: firstLabel}, ...values.map((value) => ({value, label: value}))];
}

interface FilterSelectProps {
    id: string;
    label: string;
    value: string;
    options: Array<{ value: string; label: string }>;
    onChange: (value: string) => void;
}

function FilterSelect({id, label, value, options, onChange}: FilterSelectProps) {
    return (
        <div>
            <label className="form-label" htmlFor={id}>{label}</label>
            <select id={id} className="form-select" value={value} onChange={(event) => onChange(event.target.value)}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
        </div>
    );
}

interface FilterNumberProps {
    id: string;
    label: string;
    value: string;
    min?: string;
    max?: string;
    step?: string;
    onChange: (value: string) => void;
}

function FilterNumber({id, label, value, min, max, step, onChange}: FilterNumberProps) {
    return (
        <div>
            <label className="form-label" htmlFor={id}>{label}</label>
            <input
                id={id}
                type="number"
                min={min ?? "0"}
                max={max}
                step={step}
                className="form-control"
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}
