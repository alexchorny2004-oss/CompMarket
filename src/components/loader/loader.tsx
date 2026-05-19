import React from "react";

export default function Loader() {
    return (
        <div className="loader" role="status" aria-live="polite">
            <div className="loader__spinner"/>
            <p className="loader__text">Завантаження товарів...</p>
        </div>
    );
}
