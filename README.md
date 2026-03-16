# 🍎 Grocery Shop E-Commerce Application

A full-stack, production-ready e-commerce application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Contributing](#contributing)

## ✨ Features

### User Features
- ✅ User registration and login with JWT authentication
- ✅ Browse all grocery products with pagination
- ✅ Search products by name
- ✅ Filter by category and price range
- ✅ View detailed product information
- ✅ Add products to cart and manage cart items
- ✅ Add products to wishlist
- ✅ Place orders with cash on delivery
- ✅ View order history and track orders
- ✅ Manage user profile and addresses
- ✅ Add product reviews and ratings
- ✅ Fully responsive design for mobile and desktop

### Admin Features
- ✅ Admin dashboard with statistics
- ✅ Add new products with image upload
- ✅ Edit and delete existing products
- ✅ View all orders in the system
- ✅ Update order status
- ✅ View all registered users
- ✅ Product inventory management

## 🛠️ Tech Stack

### Frontend
- **React.js** 18.2 - UI library with functional components
- **React Router** v6 - Client-side routing
- **Bootstrap 5** - Responsive UI components
- **Axios** - HTTP client for API calls
- **Context API** - State management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Multer** - File upload handling

### DevTools
- **Nodemon** - Development server auto-reload
- **dotenv** - Environment variables

## 📦 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (for database)
- Git

## 🚀 Installation

### 1. Clone the Repository

\`\`\`bash
git clone https://github.com/yourusername/grocery-ecommerce.git
cd Grocery-Ecommerce
\`\`\`

### 2. Backend Setup

Navigate to the backend directory:

\`\`\`bash
cd backend
\`\`\`

Install dependencies:

\`\`\`bash
npm install
\`\`\`

### 3. Frontend Setup

Navigate to the frontend directory:

\`\`\`bash
cd ../frontend
npm install
\`\`\`

## ⚙️ Configuration

### Backend Configuration

1. Create a `.env` file in the `backend` directory with the same variables as `.env.example`:

\`\`\`env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/grocery-ecommerce
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
UPLOAD_DIR=uploads
\`\`\`

#### Getting MongoDB URI:
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Click "Connect" and copy the connection string
5. Replace `<username>` and `<password>` with your credentials

### Frontend Configuration

1. Create a `.env` file in the `frontend` directory:

\`\`\`env
REACT_APP_API_URL=http://localhost:5000/api
\`\`\`

For production, update this to your deployed backend URL:

\`\`\`env
REACT_APP_API_URL=https://your-backend-url.com/api
\`\`\`

## 🏃 Running the Application

### Start Backend Server

From the `backend` directory:

\`\`\`bash
npm run dev
\`\`\`

The backend will run on `http://localhost:5000`

### Start Frontend Server

From the `frontend` directory (in a new terminal):

\`\`\`bash
npm start
\`\`\`

The frontend will run on `http://localhost:3000`

### Test Admin Account

Use these credentials to test admin features:
- **Email**: admin@example.com
- **Password**: admin123

Note: Create this account by modifying the database directly or via the registration form with admin role update.

## 📁 Project Structure

\`\`\`
Grocery-Ecommerce/
│
├── backend/
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Business logic
│   │   ├── middleware/    # Authentication, error handling
│   │   ├── models/        # MongoDB schemas
│   │   ├── routes/        # API routes
│   │   ├── utils/         # Helper functions
│   │   └── server.js      # Entry point
│   ├── uploads/           # Product images storage
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/    # Header, Footer, Loading
│   │   │   ├── user/      # User-specific components
│   │   │   └── admin/     # Admin-specific components
│   │   ├── context/       # Context API states
│   │   ├── pages/         # Page components
│   │   │   └── admin/     # Admin pages
│   │   ├── services/      # API client
│   │   ├── styles/        # Global styles
│   │   ├── utils/         # Helper functions
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── README.md
\`\`\`

## 📡 API Documentation

### Authentication Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/profile` | Get user profile |
| PUT | `/api/auth/profile` | Update user profile |
| PUT | `/api/auth/change-password` | Change password |
| POST | `/api/auth/address` | Add address |
| DELETE | `/api/auth/address` | Remove address |
| GET | `/api/auth/users` | Get all users (Admin) |

### Product Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product |
| GET | `/api/products/categories` | Get all categories |
| POST | `/api/products` | Add product (Admin) |
| PUT | `/api/products/:id` | Update product (Admin) |
| DELETE | `/api/products/:id` | Delete product (Admin) |
| POST | `/api/products/:id/review` | Add product review |
| GET | `/api/products/:id/reviews` | Get product reviews |

### Cart & Wishlist Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/wishlist` | Get wishlist |
| POST | `/api/wishlist` | Add to wishlist |
| DELETE | `/api/wishlist` | Remove from wishlist |

### Order Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create order |
| GET | `/api/orders/user/orders` | Get user orders |
| GET | `/api/orders/:id` | Get order details |
| GET | `/api/orders` | Get all orders (Admin) |
| PUT | `/api/orders/:id/status` | Update order status (Admin) |
| GET | `/api/orders/admin/stats` | Get order statistics (Admin) |

### Dashboard Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/stats` | Get dashboard stats (Admin) |
| GET | `/api/dashboard/featured` | Get featured products |
| GET | `/api/dashboard/trending` | Get trending products |
| GET | `/api/dashboard/category/:category` | Get products by category |

## 🌐 Deployment

### Deploy Backend to Render

1. Create an account on [Render.com](https://render.com)
2. Create a new Web Service
3. Connect your GitHub repository
4. Set environment variables in Render dashboard
5. Deploy

Environment variables for production:
- `MONGODB_URI` - Your MongoDB Atlas connection string
- `JWT_SECRET` - Strong secret key
- `NODE_ENV` - Set to "production"

### Deploy Frontend to Vercel

1. Create an account on [Vercel.com](https://vercel.com)
2. Import your repository
3. Set build command: `npm run build`
4. Set environment variable:
   - `REACT_APP_API_URL` - Your Render backend URL
5. Deploy

### Alternative: Deploy Frontend to Netlify

1. Build the frontend locally:
   \`\`\`bash
   cd frontend
   npm run build
   \`\`\`

2. Drag and drop the `build` folder to Netlify
3. Configure redirect rules for React Router

## 🔐 Security Best Practices

- ✅ JWT tokens stored in localStorage (consider httpOnly cookies for production)
- ✅ Password hashing with bcryptjs
- ✅ CORS enabled for specific origins
- ✅ Environment variables for sensitive data
- ✅ Input validation on both client and server
- ✅ Protected routes for authenticated users
- ✅ Role-based authorization for admin features

## 🧪 Testing

### Test User Account
- **Email**: user@example.com
- **Password**: user123

### Test Admin Account
- **Email**: admin@example.com
- **Password**: admin123

## 📝 Database Models

### User Model
\`\`\`javascript
{
  name, email, password, phone, role,
  address, addresses[], profileImage,
  createdAt, updatedAt
}
\`\`\`

### Product Model
\`\`\`javascript
{
  name, description, price, category, stock,
  image, rating, reviewCount, discount,
  reviews[], tags[], createdAt, updatedAt
}
\`\`\`

### Order Model
\`\`\`javascript
{
  userId, items[], totalAmount, discount,
  finalAmount, status, paymentMethod,
  shippingAddress, createdAt, updatedAt
}
\`\`\`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📧 Support

For support, email support@groceryshop.com or create an issue in the repository.

## 🎉 Acknowledgments

- Bootstrap for UI components
- MongoDB for the database
- Express.js community
- React community

---

**Happy Coding! 🚀**

Made with ❤️ for e-commerce enthusiasts
