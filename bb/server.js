const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
let orders = [
  {
    id: 'ORD-001',
    customer: {
      name: 'Ali Valiyev',
      phone: '+998901234567',
      email: 'ali@example.com',
      address: 'Toshkent sh., Yunusobod tumani, 123-uy',
      location: 'Toshkent'
    },
    status: 'pending',
    deliveryType: 'home-delivery',
    paymentType: 'cash',
    total: 45.50,
    createdAt: new Date().toISOString(),
    items: [
      {
        id: 1,
        name: 'Classic Burger',
        price: 12.99,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100'
      },
      {
        id: 2,
        name: 'French Fries',
        price: 4.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=100'
      },
      {
        id: 3,
        name: 'Coca Cola',
        price: 2.99,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=100'
      }
    ]
  },
  {
    id: 'ORD-002',
    customer: {
      name: 'Gulnora Karimova',
      phone: '+998907654321',
      email: 'gulnora@example.com',
      address: 'Samarqand sh., Registon maydoni',
      location: 'Samarqand'
    },
    status: 'confirmed',
    deliveryType: 'pickup',
    paymentType: 'online',
    total: 28.97,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    items: [
      {
        id: 4,
        name: 'Margherita Pizza',
        price: 18.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100'
      },
      {
        id: 5,
        name: 'Chicken Nuggets',
        price: 9.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1562967914-608f82602010?w=100'
      }
    ]
  }
];

let products = [
  {
    id: 1,
    name: 'Classic Burger',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300',
    description: 'Mozzarella cheese, tomato sauce, fresh basil',
    category: 'burgers'
  },
  {
    id: 2,
    name: 'French Fries',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300',
    description: 'Crispy golden fries',
    category: 'sides'
  },
  {
    id: 3,
    name: 'Coca Cola',
    price: 2.99,
    image: 'https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=300',
    description: 'Refreshing cola drink',
    category: 'drinks'
  },
  {
    id: 4,
    name: 'Margherita Pizza',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300',
    description: 'Fresh pizza with tomato sauce and cheese',
    category: 'pizzas'
  },
  {
    id: 5,
    name: 'Chicken Nuggets',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1562967914-608f82602010?w=300',
    description: 'Crispy chicken nuggets',
    category: 'chicken'
  }
];

// Routes
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

app.post('/api/orders', (req, res) => {
  const newOrder = {
    id: `ORD-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  orders.push(newOrder);
  res.status(201).json(newOrder);
});

app.put('/api/orders/:id', (req, res) => {
  const index = orders.findIndex(o => o.id === req.params.id);
  if (index !== -1) {
    orders[index] = { ...orders[index], ...req.body };
    res.json(orders[index]);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

app.delete('/api/orders/:id', (req, res) => {
  const index = orders.findIndex(o => o.id === req.params.id);
  if (index !== -1) {
    orders.splice(index, 1);
    res.json({ message: 'Order deleted' });
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.post('/api/products', (req, res) => {
  const newProduct = {
    id: products.length + 1,
    ...req.body
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    products[index] = { ...products[index], ...req.body };
    res.json(products[index]);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    products.splice(index, 1);
    res.json({ message: 'Product deleted' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});