import { useState, useEffect } from 'react';
import { fetchOrders } from '../api/orders';
import styles from './RecentOrders.module.css';

const PERIODS = [
  { key: 'daily', label: 'Daily' },
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
];

function formatDate(dateStr) {
  const d = new Date(dateStr);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function RecentOrders({ onBack }) {
  const [period, setPeriod] = useState('daily');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = async (p) => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchOrders(p);
      setData(result);
    } catch {
      setError('Failed to fetch orders. Check server connection.');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(period);
  }, [period]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>← Back</button>
        <h1 className={styles.title}>Recent Orders</h1>
      </header>

      <nav className={styles.tabs}>
        {PERIODS.map(({ key, label }) => (
          <button
            key={key}
            className={`${styles.tab} ${period === key ? styles.tabActive : ''}`}
            onClick={() => setPeriod(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className={styles.content}>
        {loading && <p className={styles.info}>Loading…</p>}
        {error && <p className={styles.error}>{error}</p>}
        {!loading && !error && data && data.orders.length === 0 && (
          <p className={styles.info}>No orders found for this period.</p>
        )}

        {!loading && data && data.orders.length > 0 && (
          <>
            {data.orders.map((order) => (
              <div key={order.orderId} className={styles.orderCard}>
                <div className={styles.orderHeader}>
                  <div>
                    <span className={styles.orderId}>Order #{order.orderId}</span>
                    <span className={styles.orderDate}>{formatDate(order.dateOrder)}</span>
                  </div>
                  <span className={styles.orderTotal}>₱{order.orderTotal.toFixed(2)}</span>
                </div>
                <ul className={styles.itemList}>
                  {order.items.map((item, idx) => (
                    <li key={idx} className={styles.orderItem}>
                      <span className={styles.itemName}>{item.itemName}</span>
                      <span className={styles.itemDetail}>
                        ×{item.quantity} @ ₱{item.unitPrice.toFixed(2)} = ₱{(item.quantity * item.unitPrice).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className={styles.grandTotal}>
              <span>Overall Total</span>
              <span>₱{data.overallTotal.toFixed(2)}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
