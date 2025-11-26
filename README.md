# Ecommerce Store

A full-stack ecommerce application built with Node.js, Express, and React.

## Features

- User authentication and authorization
- Product management
- Category management
- Admin dashboard
- Responsive design with Tailwind CSS

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (with Mongoose)
- JWT Authentication

### Frontend
- React
- Redux Toolkit
- Vite
- Tailwind CSS

## Project Structure

```
├── backend/
│   ├── controllers/    # Route handlers
│   ├── middlewares/    # Custom middleware
│   ├── model/         # Database models
│   ├── routes/        # API routes
│   ├── utils/         # Utility functions
│   └── config/        # Database configuration
├── frontend/
│   └── src/
│       ├── components/ # Reusable components
│       ├── pages/     # Page components
│       └── redux/     # State management
```

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB running locally or MongoDB Atlas connection

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd Ecommerce-Store
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

4. Set up environment variables
Create a `.env` file in the backend directory with:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

5. Run the application
```bash
# Run backend (from backend directory)
npm start

# Run frontend (from frontend directory)
npm run dev
```

## API Endpoints

- **Auth Routes**: `/api/users`
- **Product Routes**: `/api/products`
- **Category Routes**: `/api/categories`
- **Upload Routes**: `/api/upload`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
