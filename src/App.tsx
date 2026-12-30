import { useEffect, useState } from 'react';
import './App.css'
import { getCollection, getPage, type CartProduct, type Category, type Product } from './api';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import ProductFilters, { type Sort } from './components/ProductFilters';

function loadCart(): CartProduct[] {
  return JSON.parse(localStorage.getItem('cart') ?? '[]') as CartProduct[];
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartProduct[]>(loadCart);
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState<Sort>('default');
  const [total, setTotal] = useState(0);
  const [nextPage, setNextPage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function addToCart(product: Product) {
    setCartItems(prevItems => {
      const item = prevItems.find(i => i.id === product.id);
      if (!item) {
        return product.quantity > 0 ? [...prevItems, { ...product, cartQty: 1 }] : prevItems;
      }
      if (item.cartQty >= item.quantity) {
        return prevItems;
      }
      return prevItems.map(i => i.id === product.id ? { ...i, cartQty: i.cartQty + 1 } : i);
    });
  }

  function removeFromCart(product: CartProduct) {
    setCartItems(prevItems => {
      const item = prevItems.find(i => i.id === product.id);
      if (item && item.cartQty > 1) {
        return prevItems.map(i => i.id === product.id ? { ...i, cartQty: i.cartQty - 1 } : i);
      }
      return prevItems.filter(i => i.id !== product.id);
    });
  }

  function clearCart() {
    setCartItems([]);
  }

  function getStock(product: Product) {
    const item = cartItems.find(i => i.id === product.id);
    return product.quantity - (item ? item.cartQty : 0);
  }

  async function loadMore() {
    if (!nextPage) {
      return;
    }
    setLoading(true);
    const page = await getPage<Product>(nextPage);
    setProducts(prevProducts => [...prevProducts, ...page.items]);
    setTotal(page.total);
    setNextPage(page.next);
    setLoading(false);
  }

  useEffect(() => {
    const fetchProducts = async () => {
      const page = await getPage<Product>('/products');
      setProducts(page.items);
      setTotal(page.total);
      setNextPage(page.next);
    };
    const fetchCategories = async () => {
      setCategories(await getCollection<Category>('/categories'));
    };

    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  let visibleProducts = category ? products.filter(p => p.category['@id'] === category) : products;
  if (sort === 'asc') {
    visibleProducts = visibleProducts.toSorted((a, b) => a.price - b.price);
  } else if (sort === 'desc') {
    visibleProducts = visibleProducts.toSorted((a, b) => b.price - a.price);
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.cartQty, 0);

  return (
    <>
      <header className="header">
        <h1 className="header__title">
          Ecommerce
          <span className="header__cart">Cart ({cartCount})</span>
        </h1>
      </header>
      <main className="main">
        <div>
          <ProductFilters
            categories={categories}
            category={category}
            setCategory={setCategory}
            sort={sort}
            setSort={setSort}
            count={visibleProducts.length}
          />
          <ProductList products={visibleProducts} getStock={getStock} addToCart={addToCart} />
          <p>{products.length} of {total} products loaded</p>
          {nextPage && (
            <button onClick={loadMore} disabled={loading}>
              {loading ? 'Loading…' : 'Load more'}
            </button>
          )}
        </div>
        <Cart products={cartItems} addToCart={addToCart} removeFromCart={removeFromCart} clearCart={clearCart} />
      </main>
    </>
  )
}

export default App
