import styles from './CategoryPanel.module.css';

export default function CategoryPanel({ category, quantities, onQtyChange, onAddToCart }) {
  return (
    <div className={styles.panel}>
      <h2 className={styles.heading}>
        <span className={styles.emoji}>{category.emoji}</span>
        {category.label}
      </h2>
      <div className={styles.items}>
        {category.items.map(({ name, price, desc }) => {
          const qty = quantities[name] || 0;
          return (
            <div key={name} className={styles.itemCard}>
              <div className={styles.itemTop}>
                <div>
                  <span className={styles.itemName}>{name}</span>
                  {desc && <p className={styles.itemDesc}>{desc}</p>}
                </div>
                <span className={styles.itemPrice}>₱{price.toFixed(2)}</span>
              </div>
              <div className={styles.controls}>
                <div className={styles.qtyGroup}>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => onQtyChange(name, -1)}
                    disabled={qty === 0}
                    aria-label="Decrease"
                  >
                    −
                  </button>
                  <span className={styles.qtyValue}>{qty}</span>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => onQtyChange(name, 1)}
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
                <button
                  className={`${styles.addBtn} ${qty > 0 ? styles.addBtnActive : ''}`}
                  onClick={() => onAddToCart(name, price)}
                >
                  {qty > 0 ? `Add ${qty} to Cart` : 'Add to Cart'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
