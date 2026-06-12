E-Commerce REST API

Backend E-Commerce API menggunakan Node.js, Express.js, dan MySQL dengan fitur autentikasi JWT, manajemen produk, keranjang belanja, checkout, dan dokumentasi API.

🚀 Features
Authentication (Register & Login)
JWT Authorization
Role Based Access (Admin & Customer)
Product Management (CRUD)
Category Management
Shopping Cart
Order Management
Upload Product Image
MySQL Database
Swagger Documentation
RESTful API

🛠️ Tech Stack
Node.js
Express.js
MySQL
JWT (jsonwebtoken)
bcrypt
Multer
Swagger
mysql2
dotenv

📂 Project Structure
ecommerce-api/
│
├── src/
│ ├── controllers/
│ │ ├── authController.js
│ │ ├── productController.js
│ │ ├── cartController.js
│ │ └── orderController.js
│ │
│ ├── routes/
│ │ ├── authRoutes.js
│ │ ├── productRoutes.js
│ │ ├── cartRoutes.js
│ │ └── orderRoutes.js
│ │
│ ├── middleware/
│ │ ├── authMiddleware.js
│ │ ├── adminMiddleware.js
│ │ └── upload.js
│ │
│ ├── config/
│ │ ├── db.js
│ │ └── swagger.js
│ │
│ └── app.js
│
├── uploads/
├── .env
├── package.json
└── README.md

⚙️ Installation
Clone Repository
git clone https://github.com/username/ecommerce-api.git
cd ecommerce-api
Install Dependencies
npm install
Create .env File
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ecommerce
JWT_SECRET=your-secret-key
Run Application

Development

npm run dev

Production

npm start

Server running:

http://localhost:3000
🗄️ Database

Create database:

CREATE DATABASE ecommerce_db;

Import tables from:

database/ecommerce.sql
🔐 Authentication
Register
POST /api/auth/register

Request

{
"name": "John Doe",
"email": "john@gmail.com",
"password": "password123"
}
Login
POST /api/auth/login

Request

{
"email": "john@gmail.com",
"password": "password123"
}

Response

{
"token": "jwt-token"
}
📦 Product API
Get All Products
GET /api/products
Get Product Detail
GET /api/products/:id
Create Product
POST /api/products

Headers

Authorization: Bearer TOKEN

Form Data

{
"category_id": 1,
"name": "Laptop Asus",
"description": "Gaming Laptop",
"price": 8500000,
"stock": 10
}
🛒 Cart API
Add To Cart
POST /api/cart

Request

{
"product_id": 1,
"quantity": 2
}
Get Cart
GET /api/cart
Remove Cart Item
DELETE /api/cart/:id
📋 Order API
Create Order
POST /api/orders
Get Orders
GET /api/orders
Get Order Detail
GET /api/orders/:id
Update Order Status
PATCH /api/orders/:id/status

Request

{
"status": "paid"
}
🔑 Roles
Admin
Create Product
Update Product
Delete Product
Update Order Status
Customer
View Products
Add To Cart
Checkout
View Own Orders
📖 API Documentation

Swagger UI:

http://localhost:3000/api-docs
📸 Upload Image

Product image upload supported using Multer.

Upload directory:

/uploads

Access image:

http://localhost:3000/uploads/image-name.jpg
🧪 Testing

Use:

Postman
Insomnia
Swagger UI
👨‍💻 Author

Ighfar Ilaina

Backend Developer

Skills
Node.js
Express.js
Laravel
MySQL
REST API
JWT Authentication
Swagger
Git & GitHub
