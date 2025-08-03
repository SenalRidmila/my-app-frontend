# Login System with React Frontend and Spring Boot Backend

A complete authentication system with login, registration, and password reset functionality.

## Features

### Frontend (React)
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Login form with validation
- ✅ Registration form with validation
- ✅ Forgot password functionality
- ✅ JWT token management
- ✅ Protected Home page
- ✅ User session persistence
- ✅ Loading states and error handling

### Backend (Spring Boot)
- ✅ RESTful API endpoints
- ✅ JWT authentication
- ✅ Password encryption with BCrypt
- ✅ H2 in-memory database
- ✅ Input validation
- ✅ CORS configuration
- ✅ Password reset functionality

## Project Structure

```
my-app/
├── src/                    # React frontend
│   ├── App.js             # Main app component
│   ├── Login.js           # Login/Register component
│   ├── Home.js            # Home page component
│   └── index.css          # Global styles
├── backend/               # Spring Boot backend
│   ├── src/main/java/com/example/loginbackend/
│   │   ├── controller/    # REST controllers
│   │   ├── service/       # Business logic
│   │   ├── repository/    # Data access layer
│   │   ├── entity/        # JPA entities
│   │   ├── dto/           # Data transfer objects
│   │   ├── config/        # Configuration classes
│   │   └── util/          # Utility classes
│   └── pom.xml           # Maven dependencies
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- Java 17 or higher
- Maven (v3.6 or higher)

## Installation & Setup

### 1. Frontend Setup

```bash
# Navigate to the React app directory
cd my-app

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will be available at: http://localhost:3000

### 2. Backend Setup

```bash
# Navigate to the backend directory
cd backend

# Build the project
mvn clean install

# Run the Spring Boot application
mvn spring-boot:run
```

The backend will be available at: http://localhost:8080

## API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password with token |
| GET | `/api/auth/test` | Test endpoint |

### Database

- **H2 Console**: http://localhost:8080/h2-console
- **JDBC URL**: `jdbc:h2:mem:testdb`
- **Username**: `sa`
- **Password**: `password`

## Usage

### 1. Registration
1. Open http://localhost:3000
2. Click "Sign up" link
3. Fill in your details (name, email, password)
4. Click "Sign Up"
5. You'll be redirected to the Home page

### 2. Login
1. Use your registered email and password
2. Click "Sign In"
3. You'll be redirected to the Home page

### 3. Password Reset
1. Click "Forgot your password?" on login page
2. Enter your email address
3. Check console logs for reset token (in production, this would be sent via email)
4. Use the token to reset your password

### 4. Logout
1. Click the "Logout" button on the Home page
2. You'll be redirected back to the login page

## Security Features

- **JWT Tokens**: Secure authentication tokens
- **Password Encryption**: BCrypt hashing
- **Input Validation**: Server-side validation
- **CORS Protection**: Configured for localhost:3000
- **Session Management**: Stateless JWT-based sessions

## Development

### Frontend Development
- The React app uses Tailwind CSS for styling
- All API calls are made to `http://localhost:8080`
- JWT tokens are stored in localStorage
- User data persists across browser sessions

### Backend Development
- Spring Boot 3.2.0 with Java 17
- H2 in-memory database (resets on restart)
- JWT tokens with 24-hour expiration
- BCrypt password encoding

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure backend is running on port 8080
2. **Database Connection**: H2 console should be accessible at http://localhost:8080/h2-console
3. **JWT Issues**: Check that the secret key is properly configured
4. **Port Conflicts**: Make sure ports 3000 and 8080 are available

### Backend Logs
Check the Spring Boot console for detailed logs and any error messages.

### Frontend Console
Open browser developer tools to see any JavaScript errors or network issues.

## Production Deployment

For production deployment, consider:

1. **Database**: Replace H2 with PostgreSQL, MySQL, or MongoDB
2. **Email Service**: Implement actual email sending for password reset
3. **Environment Variables**: Move sensitive data to environment variables
4. **HTTPS**: Enable HTTPS for secure communication
5. **Rate Limiting**: Add rate limiting to prevent brute force attacks
6. **Logging**: Implement proper logging and monitoring

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
