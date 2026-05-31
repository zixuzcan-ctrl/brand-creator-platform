# 🌟 Brand Creator Platform

A comprehensive web platform for brands and social media creators to connect, collaborate, and conduct business transactions.

## ✨ Features

### 🔐 Authentication
- **🏢 Brand Login** - For businesses to register and manage products
- **🎬 Creator Login** - For social media creators to find brand opportunities  
- **🔐 Admin Panel** - Admin access with password protection (Password: `880088`)

### 🏢 Brand Dashboard
- ➕ Add and manage products
- 🎁 Set promotional campaigns
- 👥 View creators and contact them
- 📊 Track promotions and engagement

### 🎬 Creator Dashboard  
- 🔍 View available brands and products
- 💬 Connect with brands
- 📱 Manage social media profiles
- 👥 Showcase follower count and engagement metrics

### ⚙️ Admin Panel
- 📊 Dashboard with statistics
- 👤 User management (view, delete)
- 📦 Product management
- 📈 Platform analytics

### 💳 Payment Integration
- Stripe payment gateway
- 💵 USD currency support
- 🔒 Secure transactions

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Stripe** - Payment processing

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **CSS3** - Styling

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud - MongoDB Atlas)
- npm or yarn

### Backend Setup

```bash
# Clone repository
git clone https://github.com/zixuzcan-ctrl/brand-creator-platform.git
cd brand-creator-platform

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your settings
# MONGODB_URI=your_mongodb_connection (e.g., mongodb+srv://user:pass@cluster.mongodb.net/brand-creator)
# JWT_SECRET=your_secret_key (generate a random string)
# ADMIN_PASSWORD=880088 (keep this or change it)
# STRIPE_SECRET_KEY=your_stripe_key (get from Stripe dashboard)

# Start server
npm run dev  # Development mode with auto-reload
# or
npm start   # Production mode
```

### Frontend Setup

```bash
# In a new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

The application will open at `http://localhost:3000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/admin/login` - Admin login (password required)

### Brands
- `GET /api/brands` - Get all brands
- `GET /api/brands/:id` - Get brand profile
- `PUT /api/brands/:id` - Update brand profile

### Creators
- `GET /api/creators` - Get all creators
- `GET /api/creators/:id` - Get creator profile  
- `PUT /api/creators/:id` - Update creator profile

### Products
- `POST /api/products` - Create product
- `GET /api/products` - Get all products
- `GET /api/products/brand/:brandId` - Get brand products
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Admin
- `POST /api/admin/login` - Admin login
- `GET /api/admin/users` - Get all users
- `GET /api/admin/products` - Get all products
- `GET /api/admin/stats` - Get platform statistics
- `DELETE /api/admin/users/:id` - Delete user

### Payments
- `POST /api/payments/create-payment-intent` - Create Stripe payment intent

## 🔑 Admin Access

1. Click the **"🔐 Admin"** button at the bottom right of the login page
2. Enter password: **`880088`**
3. Access admin dashboard to manage users and products

## ���� Project Structure

```
brand-creator-platform/
├── models/
│   ├── User.js              # User schema (Brand, Creator, Admin)
│   └── Product.js           # Product schema
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── admin.js             # Admin routes
│   ├── brands.js            # Brand routes
│   ├── creators.js          # Creator routes
│   ├── products.js          # Product routes
│   └── payments.js          # Payment routes
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.js
│   │   │   └── AdminLogin.js
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── BrandDashboard.js
│   │   │   ├── CreatorDashboard.js
│   │   │   └── AdminPanel.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── public/
│       └── index.html
├── server.js                # Main server file
├── package.json
├── .env.example
└── README.md
```

## 🎯 User Types

### Brand (🏢)
- Create and manage products
- Set promotions and discounts
- View creator profiles
- Contact creators for collaborations

### Creator (🎬)
- Browse available brands
- View product promotions
- Contact brands for partnerships
- Showcase social media profiles and followers

### Admin (🔐)
- Manage all users
- Monitor products
- View platform statistics
- Delete users if needed

## 🚀 Features Coming Soon

- ✨ Video portfolio for creators
- 📊 Advanced analytics dashboard
- 💬 Real-time messaging system
- 📅 Campaign scheduling
- 📈 Performance tracking
- 📱 Mobile app
- 🔔 Notifications
- ⭐ Ratings and reviews

## 🐛 Troubleshooting

### MongoDB Connection Issues
```
If you see "MongoDB connection error":
1. Ensure MongoDB is running locally or check your MongoDB Atlas connection string
2. Update MONGODB_URI in .env file
3. Check firewall settings if using cloud MongoDB
```

### Port Already in Use
```
If port 5000 or 3000 is already in use:
1. Change PORT in .env file
2. Or kill the process using the port:
   - Windows: netstat -ano | findstr :5000
   - Mac/Linux: lsof -i :5000
```

### Admin Password Not Working
```
Default password is "880088"
To change it, update ADMIN_PASSWORD in .env file
```

## 📝 Environment Variables

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/brand-creator

# Authentication
JWT_SECRET=your_random_secret_key_here_min_32_chars

# Admin
ADMIN_PASSWORD=880088

# Payment
STRIPE_SECRET_KEY=sk_test_your_stripe_key_here
```

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📧 Support

For support, please:
1. Open an issue on GitHub
2. Email: support@brandcreatorplatform.com
3. Check existing documentation

## 🎉 Credits

Built with ❤️ for connecting brands and creators worldwide.

---

**GitHub:** https://github.com/zixuzcan-ctrl/brand-creator-platform

Happy coding! 🚀
