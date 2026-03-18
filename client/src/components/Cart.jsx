import styles from './Cart.module.css';

export default function Cart({ cart, total, onRemove, onClear, onConfirm, loading }) {
  return (
    <div className={styles.cart}>
      <div className={styles.cartHeader}>
        <h2 className={styles.heading}>🛒 Your Cart</h2>
        {cart.length > 0 && (
          <button className={styles.clearBtn} onClick={onClear}>Clear All</button>
        )}
      </div>

      {cart.length === 0 ? (
        <p className={styles.empty}>Your cart is empty. Browse the menu above to add items.</p>
      ) : (
        <>
          <ul className={styles.itemList}>
            {cart.map(({ itemName, quantity, price }) => (
              <li key={itemName} className={styles.cartItem}>
                <div className={styles.itemDetails}>
                  <span className={styles.itemName}>{itemName}</span>
                  <span className={styles.itemMeta}>
                    ×{quantity} @ ₱{price.toFixed(2)}
                  </span>
                </div>
                <div className={styles.itemRight}>
                  <span className={styles.itemSubtotal}>
                    ₱{(quantity * price).toFixed(2)}
                  </span>
                  <button
                    className={styles.removeBtn}
                    onClick={() => onRemove(itemName)}
                    title="Remove item"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className={styles.totalRow}>
            <span className={styles.totalLabel}>Total</span>
            <span className={styles.totalValue}>₱{total.toFixed(2)}</span>
          </div>

          <button
            className={styles.confirmBtn}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Sending…' : '✅ Confirm Order'}
          </button>
        </>
      )}
    </div>
  );
}
