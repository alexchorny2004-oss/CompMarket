import React from "react";
import {Link} from "react-router-dom";
import Rating from "../../rating/rating";
import {Product} from "../../../data/products.mock";

interface Props {
    product: Product
}

export default function ProductCard({product}: Props) {
    return (
        <article className="product-card">
            <Link to={`/product/${product.id}`} aria-label={`Відкрити товар ${product.title}`}>
                <img src={product.image} alt={product.title} className="product-card__image"/>
            </Link>
            <div className="product-card__body">
                <h3 className="product-card__title">
                    <Link to={`/product/${product.id}`}>
                        {product.title}
                    </Link>
                </h3>
                <p className="product-card__meta">{product.brand} • {translateType(product.type)}</p>
                <p className="product-card__spec">{product.processor}</p>
                <p className="product-card__spec">{product.ram} • {product.storage}</p>
                <div className="product-card__rating">
                    <Rating value={product.rating}/>
                </div>
                <p className="product-card__price">{product.price.toLocaleString("uk-UA")} грн</p>
                <p className={`product-card__stock ${product.inStock ? "in-stock" : "out-of-stock"}`}>
                    {product.inStock ? "В наявності" : "Немає в наявності"}
                </p>
                <Link to={`/product/${product.id}`} className="btn btn-primary w-100">
                    Детальніше
                </Link>
            </div>
        </article>
    );
}

function translateType(type: Product["type"]): string {
    switch (type) {
        case "laptop":
            return "Ноутбук";
        case "pc":
            return "ПК";
        case "monoblock":
            return "Моноблок";
        default:
            return type;
    }
}
