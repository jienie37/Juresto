import styles from './Home.module.css';

export default function Home({ user, onOrder, onRecent, onLogout }) {
  return (
    <div className={styles.container}>
      <div className={styles.card + ' page-enter'}>
        <div className={styles.logoWrapper}>
          <span className={styles.logoIcon}>🍽️</span>
          <h1 className={styles.brand}>Juresto</h1>
          <p className={styles.tagline}>Fresh food, fast service</p>
        </div>

        <div className={styles.welcome}>
          <span className={styles.welcomeText}>👋 Welcome back, <strong>{user.username}</strong>!</span>
        </div>

        <div className={styles.actions}>
          <button className={styles.btnOrder} onClick={onOrder}>
            🛒 Order Now
          </button>
          <button className={styles.btnRecent} onClick={onRecent}>
            📋 View Recent Orders
          </button>
          <button className={styles.btnLogout} onClick={onLogout}>
            🚪 Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
