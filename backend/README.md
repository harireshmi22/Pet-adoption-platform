# Pet Adoption Platform - Backend API

A comprehensive backend API for the Pet Adoption Platform built with Node.js, Express, and MongoDB.

## 🚀 Features

- **User Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (Adopter, Shelter, Admin)
  - Password hashing with bcrypt
  - Email verification (ready for implementation)

- **Pet Management**
  - CRUD operations for pets
  - Advanced search and filtering
  - Image upload with Cloudinary
  - Favorites system
  - Featured pets

- **Adoption System**
  - Multi-step adoption applications
  - Status tracking and management
  - Home visit scheduling
  - Document management

- **Shelter Management**
  - Shelter profiles and information
  - Operating hours and services
  - Capacity management

- **Admin Features**
  - User management
  - Statistics and analytics
  - Content moderation

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- Cloudinary account (for image uploads)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pet-adoption-platforms/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/pet-adoption

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=7d

   # Cloudinary Configuration
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret

   # Frontend URL
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start the server**
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/auth/register` | Register new user | Public |
| POST | `/auth/login` | Login user | Public |
| GET | `/auth/me` | Get current user | Private |
| POST | `/auth/logout` | Logout user | Private |
| PUT | `/auth/profile` | Update profile | Private |
| PUT | `/auth/change-password` | Change password | Private |

### Pet Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/pets` | Get all pets | Public |
| GET | `/pets/:id` | Get single pet | Public |
| GET | `/pets/featured` | Get featured pets | Public |
| GET | `/pets/stats` | Get pet statistics | Public |
| POST | `/pets/:id/favorite` | Toggle favorite | Private |
| GET | `/pets/favorites/list` | Get user's favorites | Private |

### User Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/users` | Get all users | Admin |
| GET | `/users/:id` | Get single user | Private |
| PUT | `/users/:id` | Update user | Private/Admin |
| DELETE | `/users/:id` | Delete user | Admin |
| GET | `/users/stats` | Get user statistics | Admin |

### Adoption Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/adoptions` | Create adoption application | Private |
| GET | `/adoptions/my-applications` | Get user's applications | Private |
| GET | `/adoptions/shelter` | Get shelter applications | Shelter |
| GET | `/adoptions/:id` | Get single application | Private |
| PUT | `/adoptions/:id/status` | Update application status | Shelter/Admin |
| GET | `/adoptions/stats` | Get adoption statistics | Private |

### Upload Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/upload/single` | Upload single image | Private |
| POST | `/upload/multiple` | Upload multiple images | Private |
| DELETE | `/upload/:publicId` | Delete image | Private |
| GET | `/upload/stats` | Get upload statistics | Admin |

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/pet-adoption |
| `JWT_SECRET` | JWT secret key | - |
| `JWT_EXPIRE` | JWT expiration time | 7d |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | - |
| `CLOUDINARY_API_KEY` | Cloudinary API key | - |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | - |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |

### Database Models

- **User**: User accounts and profiles
- **Pet**: Pet information and details
- **Adoption**: Adoption applications and tracking
- **Shelter**: Shelter information and management

## 🛡️ Security Features

- **Helmet.js**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: API rate limiting
- **Input Validation**: Request validation
- **Password Hashing**: bcrypt password hashing
- **JWT Authentication**: Secure token-based auth

## 📊 Monitoring & Logging

- **Morgan**: HTTP request logging
- **Error Handling**: Centralized error handling
- **Health Check**: `/api/health` endpoint

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 🚀 Deployment

### Using PM2
```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start server.js --name pet-adoption-api

# Monitor
pm2 monit
```

### Using Docker
```bash
# Build image
docker build -t pet-adoption-api .

# Run container
docker run -p 5000:5000 pet-adoption-api
```

## 📝 API Usage Examples

### Register User
```javascript
const response = await fetch('/api/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: 'password123',
    phone: '123-456-7890',
    address: {
      street: '123 Main St',
      city: 'Anytown',
      state: 'CA',
      zipCode: '12345'
    }
  })
});
```

### Get Pets with Filters
```javascript
const response = await fetch('/api/pets?breed=Golden Retriever&size=large&page=1&limit=10');
const data = await response.json();
```

### Create Adoption Application
```javascript
const response = await fetch('/api/adoptions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    pet: 'pet_id_here',
    applicationData: {
      firstName: 'John',
      lastName: 'Doe',
      // ... other application data
    }
  })
});
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@petadopt.com or create an issue in the repository.

