# Pet Adoption Platform - Complete Setup Guide

This guide will help you set up both the frontend and backend of the Pet Adoption Platform.

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **Git**

### 1. Clone the Repository

```bash
git clone <repository-url>
cd pet-adoption-platforms
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment file
cp env.example .env

# Edit .env file with your configuration
# At minimum, set:
# - MONGODB_URI=mongodb://localhost:27017/pet-adoption
# - JWT_SECRET=your-super-secret-jwt-key-here

# Start MongoDB (if not running)
# On Windows: net start MongoDB
# On macOS: brew services start mongodb-community
# On Linux: sudo systemctl start mongod

# Setup database with sample data
npm run setup

# Start the backend server
npm run dev
```

The backend will be running at `http://localhost:5000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Copy environment file
cp env.local.example .env.local

# Edit .env.local file:
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Start the frontend development server
npm run dev
```

The frontend will be running at `http://localhost:3000`

## 🔧 Configuration

### Backend Environment Variables (.env)

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/pet-adoption

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d

# Cloudinary Configuration (Optional - for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### Frontend Environment Variables (.env.local)

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# App Configuration
NEXT_PUBLIC_APP_NAME=PetAdopt
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🗄️ Database Setup

The setup script will create:

- **2 Sample Shelters** with complete information
- **2 Sample Users** (Demo user and Admin)
- **2 Sample Pets** with detailed profiles

### Demo Credentials

**Regular User:**
- Email: `demo@petadopt.com`
- Password: `password123`

**Admin User:**
- Email: `admin@petadopt.com`
- Password: `admin123`

## 📱 Features Overview

### Frontend Features

- **Home Page**: Hero section with featured pets
- **Browse Pets**: Search, filter, and view available pets
- **Pet Details**: Comprehensive pet profiles
- **Adoption Process**: Multi-step application form
- **User Profile**: Personal information and preferences
- **Authentication**: Login/Register with API integration
- **Responsive Design**: Mobile-first approach

### Backend Features

- **RESTful API**: Complete CRUD operations
- **Authentication**: JWT-based auth with role management
- **Database Models**: Users, Pets, Adoptions, Shelters
- **Image Upload**: Cloudinary integration
- **Validation**: Request validation and sanitization
- **Security**: Rate limiting, CORS, Helmet
- **Error Handling**: Centralized error management

## 🔌 API Integration

The frontend automatically integrates with the backend API:

1. **Authentication**: Login/Register uses API endpoints
2. **Pet Data**: Pet listings and details from API
3. **Adoption Process**: Applications submitted to API
4. **User Profile**: Profile updates sync with API
5. **Fallback Mode**: Works offline with localStorage

## 🛠️ Development

### Backend Development

```bash
cd backend
npm run dev  # Starts with nodemon for auto-restart
```

### Frontend Development

```bash
cd frontend
npm run dev  # Starts Next.js development server
```

### Database Management

```bash
# Reset database with sample data
cd backend
npm run setup

# Access MongoDB shell
mongosh pet-adoption
```

## 🧪 Testing

### Backend Testing

```bash
cd backend
npm test
```

### Frontend Testing

```bash
cd frontend
npm test
```

## 🚀 Production Deployment

### Backend Deployment

1. Set production environment variables
2. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start server.js --name pet-adoption-api
   ```

### Frontend Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Deploy to Vercel, Netlify, or your preferred platform

## 📊 Monitoring

### Health Check

- Backend: `http://localhost:5000/api/health`
- Frontend: `http://localhost:3000`

### Logs

- Backend logs are displayed in the terminal
- Frontend logs in browser console

## 🔧 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env file

2. **Port Already in Use**
   - Change PORT in .env file
   - Kill existing processes on the port

3. **CORS Errors**
   - Check FRONTEND_URL in backend .env
   - Ensure frontend URL matches exactly

4. **Image Upload Issues**
   - Configure Cloudinary credentials
   - Check file size limits

### Getting Help

1. Check the console logs for error messages
2. Verify all environment variables are set
3. Ensure all dependencies are installed
4. Check MongoDB connection

## 📚 API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Pet Endpoints

- `GET /api/pets` - Get all pets (with filters)
- `GET /api/pets/:id` - Get single pet
- `GET /api/pets/featured` - Get featured pets
- `POST /api/pets/:id/favorite` - Toggle favorite

### Adoption Endpoints

- `POST /api/adoptions` - Create adoption application
- `GET /api/adoptions/my-applications` - Get user's applications
- `PUT /api/adoptions/:id/status` - Update application status

## 🎯 Next Steps

1. **Customize the UI**: Modify colors, fonts, and layout
2. **Add More Features**: Implement additional functionality
3. **Deploy to Production**: Set up hosting and domain
4. **Add Tests**: Write comprehensive test suites
5. **Monitor Performance**: Set up analytics and monitoring

## 📄 License

This project is licensed under the MIT License.

---

**Happy Coding! 🐾**
