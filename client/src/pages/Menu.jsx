import { useState, useCallback } from 'react';
import { MENU, CATEGORIES } from '../data/menu';
import { submitOrder } from '../api/orders';
import CategoryPanel from '../components/CategoryPanel';
import Cart from '../components/Cart';
import styles from './Menu.module.css';

export default function Menu({ onBack }) {
  const [activeCategory, setActiveCategory] = useState('chicken');
  // quantities: { 'Fried Chicken': 2, ... }
  const [quantities, setQuantities] = useState({});
  // cart: [{ itemName, quantity, price }, ...]
  const [cart, setCart] = useState([]);
  const [status, setStatus] = useState(''); // toast message
  const [loading, setLoading] = useState(false);

  const showToast = (msg) => {
    setStatus(msg);
    setTimeout(() => setStatus(''), 3000);
  };

  const handleQtyChange = useCallback((itemName, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [itemName]: Math.max(0, (prev[itemName] || 0) + delta),
    }));
  }, []);

  const handleAddToCart = useCallback((itemName, price) => {
    const qty = quantities[itemName] || 0;
    if (qty === 0) {
      showToast('Set a quantity first!');
      return;
    }
    setCart((prev) => {
      const existing = prev.findIndex((i) => i.itemName === itemName);
      if (existing !== -1) {
        const updated = [...prev];
        updated[existing] = { ...updated[existing], quantity: updated[existing].quantity + qty };
        return updated;
      }
      return [...prev, { itemName, quantity: qty, price }];
    });
    setQuantities((prev) => ({ ...prev, [itemName]: 0 }));
    showToast(`${itemName} added to cart!`);
  }, [quantities]);

  const handleRemoveFromCart = useCallback((itemName) => {
    setCart((prev) => prev.filter((i) => i.itemName !== itemName));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
    showToast('Cart cleared.');
  }, []);

  const handleConfirmOrder = async () => {
    if (cart.length === 0) {
      showToast('Your cart is empty!');
      return;
    }
    setLoading(true);
    try {
      await submitOrder(cart);
      setCart([]);
      showToast('Order confirmed and saved!');
    } catch {
      showToast('Failed to send order. Check server connection.');
    } finally {
      setLoading(false);
    }
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>← Back</button>
        <h1 className={styles.title}>Menu &amp; Cart</h1>
        {cart.length > 0 && (
          <span className={styles.cartBadge}>
            🛒 {cart.reduce((s, i) => s + i.quantity, 0)} items · ₱{cartTotal.toFixed(2)}
          </span>
        )}
      </header>

      {status && <div className={styles.toast}>{status}</div>}

      {/* Category tabs */}
      <nav className={styles.tabs}>
        {CATEGORIES.map((cat) => {
          const { label, emoji, colorVar, activeColorVar } = MENU[cat];
          const isActive = cat === activeCategory;
          return (
            <button
              key={cat}
              className={styles.tab}
              style={{
                background: isActive ? `var(${activeColorVar})` : `var(${colorVar})`,
                color: isActive ? '#fff' : '#333',
                fontWeight: isActive ? 700 : 500,
                transform: isActive ? 'translateY(-2px)' : 'none',
                boxShadow: isActive ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
              }}
              onClick={() => setActiveCategory(cat)}
            >
              {emoji} {label}
            </button>
          );
        })}
      </nav>

      <div className={styles.body}>
        {/* Left: Category items */}
        <CategoryPanel
          category={MENU[activeCategory]}
          quantities={quantities}
          onQtyChange={handleQtyChange}
          onAddToCart={handleAddToCart}
        />

        {/* Right: Cart */}
        <Cart
          cart={cart}
          total={cartTotal}
          onRemove={handleRemoveFromCart}
          onClear={handleClearCart}
          onConfirm={handleConfirmOrder}
          loading={loading}
        />
      </div>
    </div>
  );
}
