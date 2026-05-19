import React from "react";

interface Props {
    value: string;
    onChange: (value: string) => void;
}

export default function SearchInput({value, onChange}: Props) {
    return (
        <div className="search-field">
            <label htmlFor="catalog-search" className="form-label">Пошук товарів</label>
            <input
                id="catalog-search"
                type="search"
                className="form-control"
                placeholder="Назва, бренд, процесор, GPU, RAM, накопичувач"
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}
