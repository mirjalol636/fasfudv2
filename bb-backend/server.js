const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const productsRoute = require('./routes/products');
const ordersRoute = require('./routes/orders');

app.use('/api/products', productsRoute);
app.use('/api/orders', ordersRoute);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
