const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const db = require('../models/OrderItem');

const SECRET = process.env.JWT_SECRET || 'juresto_secret';

// Optional auth middleware — attaches user if token present
function optionalAuth(req, _res, next) {
  const auth = req.headers.authorization;
  if (auth && auth.startsWith('Bearer ')) {
    try {
      req.user = jwt.verify(auth.slice(7), SECRET);
    } catch { /* ignore invalid token */ }
  }
  next();
}

// POST /api/orders - submit a full order (array of items)
router.post('/', optionalAuth, (req, res) => {
  try {
    const { orderId, items } = req.body;
    if (!orderId || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Invalid order payload' });
    }
    const userId = req.user ? req.user.id : 0;
    const insert = db.prepare(
      'INSERT INTO order_items (user_id, order_id, item_name, quantity, price) VALUES (?, ?, ?, ?, ?)'
    );
    const insertMany = db.transaction((rows) => {
      for (const row of rows) insert.run(userId, row.orderId, row.itemName, row.quantity, row.price);
    });
    insertMany(items.map((item) => ({ orderId, itemName: item.itemName, quantity: item.quantity, price: item.price })));
    res.status(201).json({ message: 'Order saved', orderId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/orders?period=daily|weekly|monthly
router.get('/', optionalAuth, (req, res) => {
  try {
    const { period } = req.query;
    const now = new Date();
    let since;
    if (period === 'weekly') {
      since = new Date(now);
      since.setDate(since.getDate() - 7);
    } else if (period === 'monthly') {
      since = new Date(now);
      since.setMonth(since.getMonth() - 1);
    } else {
      since = new Date(now);
      since.setHours(0, 0, 0, 0);
    }

    const userId = req.user ? req.user.id : 0;
    const rows = db
      .prepare('SELECT * FROM order_items WHERE date_order >= ? AND (user_id = ? OR user_id = 0) ORDER BY date_order DESC')
      .all(since.toISOString(), userId);

    // Group by orderId
    const orderMap = {};
    for (const item of rows) {
      if (!orderMap[item.order_id]) {
        orderMap[item.order_id] = {
          orderId: item.order_id,
          dateOrder: item.date_order,
          items: [],
          orderTotal: 0,
        };
      }
      orderMap[item.order_id].items.push({
        itemName: item.item_name,
        quantity: item.quantity,
        unitPrice: item.price,
      });
      orderMap[item.order_id].orderTotal += item.price * item.quantity;
    }

    const orders = Object.values(orderMap).sort(
      (a, b) => new Date(b.dateOrder) - new Date(a.dateOrder)
    );
    const overallTotal = orders.reduce((sum, o) => sum + o.orderTotal, 0);

    res.json({ orders, overallTotal });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
