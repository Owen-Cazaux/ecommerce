import type { Product } from "../api";
import ProductCard from "./ProductCard";

interface Props {
    products: Product[];
    getStock: (product: Product) => number;
    addToCart: (product: Product) => void;
}

export default function ProductList({ products, getStock, addToCart }: Props) {
    const productCards = products.map(product => <ProductCard key={product.id} product={product} stock={getStock(product)} addToCart={addToCart} />);

    return <div className="product-list">{productCards}</div>;
}
