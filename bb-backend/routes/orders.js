const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const ordersFilePath = path.join(__dirname, '../data/orders.json');

// Helper function to read orders
const readOrders = () => {
  try {
    const data = fs.readFileSync(ordersFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Helper function to write orders
const writeOrders = (orders) => {
  fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2));
};

// GET /api/orders - Get all orders
router.get('/', (req, res) => {
  try {
    const orders = readOrders();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// POST /api/orders - Create a new order
router.post('/', (req, res) => {
  try {
    const orders = readOrders();
    const { customer, products, total, paymentType, deliveryType } = req.body;
    if (!customer || !customer.name || !customer.phone) {
      return res.status(400).json({ error: 'Customer name and phone are required' });
    }
    const newOrder = {
      id: Date.now().toString(),
      customer,
      products,
      total,
      paymentType,
      deliveryType,
      status: 'Kutilmoqda',
      createdAt: new Date().toISOString()
    };
    orders.push(newOrder);
    writeOrders(orders);
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// PUT /api/orders/:id - Update an order (for confirming cash orders)
router.put('/:id', (req, res) => {
  try {
    const orders = readOrders();
    const orderIndex = orders.findIndex(o => o.id === req.params.id);
    if (orderIndex === -1) {
      return res.status(404).json({ error: 'Order not found' });
    }
    orders[orderIndex] = { ...orders[orderIndex], ...req.body };
    writeOrders(orders);
    res.json(orders[orderIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order' });
  }
});

// DELETE /api/orders/:id - Delete an order
router.delete('/:id', (req, res) => {
  try {
    const orders = readOrders();
    const filteredOrders = orders.filter(o => o.id !== req.params.id);
    if (filteredOrders.length === orders.length) {
      return res.status(404).json({ error: 'Order not found' });
    }
    writeOrders(filteredOrders);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete order' });
  }
});

module.exports = router;