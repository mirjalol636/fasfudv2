# Fast Food Online Shop - Backend

Bu backend server React frontend uchun API ta'minlaydi.

## O'rnatish

1. Node.js o'rnating (https://nodejs.org)
2. Loyihani klonlang yoki server.js faylini yarating
3. Kutubxonalarni o'rnating:

```bash
npm install express cors
```

## Ishga tushirish

Backend serverni ishga tushirish uchun:

```bash
node server.js
```

Server http://localhost:5000 portida ishlaydi.

## API Endpoints

### Orders
- GET /api/orders - Barcha buyurtmalarni olish
- GET /api/orders/:id - Bitta buyurtmani olish
- POST /api/orders - Yangi buyurtma yaratish
- PUT /api/orders/:id - Buyurtmani yangilash
- DELETE /api/orders/:id - Buyurtmani o'chirish

### Products
- GET /api/products - Barcha mahsulotlarni olish
- GET /api/products/:id - Bitta mahsulotni olish
- POST /api/products - Yangi mahsulot yaratish
- PUT /api/products/:id - Mahsulotni yangilash
- DELETE /api/products/:id - Mahsulotni o'chirish

## Frontend bilan ishlash

Frontend avtomatik ravishda http://localhost:5000/api ga so'rov yuboradi.

Agar backend ishlamayotgan bo'lsa, frontend mock ma'lumotlardan foydalanadi.