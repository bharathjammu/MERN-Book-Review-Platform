# Backend - Book Review Platform
## Setup
1. Copy `.env.example` to `.env` and fill `MONGO_URI` and `JWT_SECRET`.
2. `cd backend` and `npm install`.
3. Run `npm run dev` (requires nodemon) or `npm start`.
## API endpoints (examples)
- POST /api/auth/signup {name,email,password}
- POST /api/auth/login {email,password} -> {token}
- GET /api/books?page=1
- POST /api/books (protected) {title,author,...}
- GET /api/books/:id
- POST /api/reviews (protected) {bookId,rating,reviewText}
