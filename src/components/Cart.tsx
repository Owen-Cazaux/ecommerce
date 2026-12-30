import type { CartProduct } from "../api";
import CartItem from "./CartItem";

interface Props {
    products: CartProduct[];
    addToCart: (product: CartProduct) => void;
    removeFromCart: (product: CartProduct) => void;
    clearCart: () => void;
}

export default function Cart({ products, addToCart, removeFromCart, clearCart }: Props) {
    const items = products.map(product => <CartItem key={product.id} product={product} addToCart={addToCart} removeFromCart={removeFromCart} />);
    const total = products.reduce((sum, product) => sum + Number(product.price) * product.cartQty, 0);
    return (
        <div className="cart">
            <h2 className="cart__title">Cart</h2>
            {items}
            {products.length > 0 && <button onClick={clearCart}>Clear cart</button>}
            {products.length > 0 ? (
                <p className="cart__total">Total: {total.toFixed(2)}€</p>
            ) : (
                <p>Your cart is empty</p>
            )}
        </div>
    )
}
