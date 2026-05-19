import React from "react";
import {Link, useParams} from "react-router-dom";
import Rating from "../../components/rating/rating";
import {productsMock} from "../../data/products.mock";

export default function ProductPage() {
    const {productId} = useParams();
    const parsedProductId = Number(productId);
    const product = productsMock.find((item) => item.id === parsedProductId);

    if (!product) {
        return (
            <section className="container py-5 text-center">
                <h1 className="mb-3">Товар не знайдено</h1>
                <p className="mb-4">Можливо, цей товар вже знято з продажу або вказано невірний ідентифікатор.</p>
                <Link to="/" className="btn btn-primary">Повернутися до каталогу</Link>
            </section>
        );
    }

    return (
        <section className="product-page container py-4">
            <Link to="/" className="btn btn-outline-secondary mb-4">До каталогу</Link>
            <article className="product-page__card">
                <div className="product-page__top">
                    <img src={product.image} alt={product.title} className="product-page__image"/>
                    <div className="product-page__summary">
                        <h1>{product.title}</h1>
                        <p className="product-page__brand">{product.brand} • {translateType(product.type)}</p>
                        <p className="product-page__price">{product.price.toLocaleString("uk-UA")} грн</p>
                        <div className="mb-2">
                            <Rating value={product.rating}/>
                        </div>
                        <p className={product.inStock ? "text-success fw-semibold" : "text-danger fw-semibold"}>
                            {product.inStock ? "В наявності" : "Немає в наявності"}
                        </p>
                    </div>
                </div>
                <div className="product-page__description-block">
                    <p className="product-page__description">{product.description}</p>
                </div>
                <div className="product-page__specs-block">
                    <h2>Характеристики</h2>
                    <ul className="product-page__specs">
                        <li>Процесор: {product.processor}</li>
                        <li>Оперативна пам'ять: {product.ram}</li>
                        <li>Накопичувач: {product.storage}</li>
                        <li>Відеокарта: {product.gpu}</li>
                        <li>Дисплей: {product.display}</li>
                        <li>ОС: {product.os}</li>
                    </ul>
                </div>
            </article>
        </section>
    );
}

function translateType(type: "laptop" | "pc" | "monoblock"): string {
    switch (type) {
        case "laptop":
            return "Ноутбук";
        case "pc":
            return "Персональний комп'ютер";
        case "monoblock":
            return "Моноблок";
        default:
            return type;
    }
}
