# E-Wallet Management System

A comprehensive digital wallet management system built with Spring Boot (backend) and React.js (frontend), featuring role-based access control, secure authentication, and complete transaction management.

## Features

### User Features
- **Secure Authentication**: JWT-based login/registration with role selection
- **Wallet Management**: View balance, top-up funds, transfer money
- **Transaction History**: Paginated, sortable, and filterable transaction records
- **Real-time Updates**: Instant balance updates after transactions

### Admin Features
- **Dashboard Analytics**: System-wide statistics and KPIs
- **User Management**: View, search, and manage user accounts with pagination
- **Transaction Audit**: Complete transaction monitoring with advanced filtering
- **System Reports**: Comprehensive overview of platform activity

### Technical Features
- **Role-Based Access Control (RBAC)**: Separate interfaces for USER and ADMIN roles
- **Responsive Design**: Mobile-friendly UI that works on all devices
- **Pagination & Sorting**: Efficient data handling for large datasets
- **Advanced Filtering**: Search and filter capabilities across all data
- **Secure API**: JWT authentication with proper authorization
- **Database Transactions**: Atomic operations ensuring data consistency

## Technology Stack

### Backend
- **Framework**: Spring Boot 3.x
- **Language**: Java 17
- **Security**: Spring Security with JWT
- **Database**: MySQL 8.x with JPA/Hibernate
- **API**: RESTful services with proper HTTP status codes

### Frontend
- **Framework**: React.js 18
- **Styling**: Modern CSS with responsive design
- **State Management**: Context API for authentication
- **HTTP Client**: Axios with interceptors
- **Routing**: React Router with protected routes

## Quick Start

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd workspace
   ```

2. **Build and run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: https://8081-fcaedddddbaaadbfadeeefdfbafafbbaa.premiumproject.examly.io/
   - Backend API: https://8080-fcaedddddbaaadbfadeeefdfbafafbbaa.premiumproject.examly.io/
   - MySQL: localhost:3306

### Manual Setup

#### Backend Setup
1. **Prerequisites**
   - Java 17 or higher
   - Maven 3.6+
   - MySQL 8.x

2. **Database Setup**
   ```sql
   CREATE DATABASE app_db;
   ```

3. **Run the backend**
   ```bash
   cd springapp
   mvn clean install
   mvn spring-boot:run
   ```

#### Frontend Setup
1. **Prerequisites**
   - Node.js 16+ and npm

2. **Install dependencies and run**
   ```bash
   cd reactapp
   npm install
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### User Wallet Operations
- `GET /api/wallet` - Get user wallet
- `POST /api/wallet/top-up` - Add funds to wallet
- `POST /api/wallet/transfer` - Transfer funds to another user

### Transactions
- `GET /api/transactions` - Get user transactions (paginated)
- `GET /api/transactions/admin` - Get all transactions (admin only)

### Admin Operations
- `GET /api/admin/dashboard` - Get system statistics
- `GET /api/admin/users` - Get all users (paginated)
- `DELETE /api/admin/users/{id}` - Delete user

## User Roles

### USER Role
- Register account and create wallet
- View wallet balance
- Top-up wallet funds (simulated)
- Transfer funds to other users
- View personal transaction history
- Responsive dashboard interface

### ADMIN Role
- Access administrative dashboard
- View system-wide statistics
- Manage user accounts (view, delete)
- Audit all transactions
- Advanced search and filtering capabilities
- System monitoring and reporting

## Database Schema

### Users Table
- `user_id` (Primary Key)
- `username` (Unique)
- `email` (Unique)
- `password_hash`
- `role` (USER/ADMIN)

### Wallets Table
- `wallet_id` (Primary Key)
- `user_id` (Foreign Key)
- `wallet_name`
- `balance`

### Transactions Table
- `transaction_id` (Primary Key)
- `source_wallet_id` (Foreign Key, nullable)
- `destination_wallet_id` (Foreign Key, nullable)
- `amount`
- `transaction_type` (DEPOSIT/TRANSFER)
- `transaction_status` (SUCCESS/FAILED)
- `timestamp`

## Security Features

- **Password Hashing**: BCrypt with salt
- **JWT Authentication**: Stateless authentication
- **Role-Based Authorization**: Method-level security
- **CORS Configuration**: Proper cross-origin setup
- **Input Validation**: Server-side validation
- **SQL Injection Prevention**: JPA/Hibernate ORM

## Testing

### Backend Tests
```bash
cd springapp
mvn test
```

### Frontend Tests
```bash
cd reactapp
npm test
```

## Development

### Adding New Features
1. Backend: Add controllers, services, and repositories
2. Frontend: Create components and update routing
3. Update API documentation
4. Add appropriate tests

### Code Structure
```
workspace/
├── springapp/          # Spring Boot backend
│   ├── src/main/java/
│   │   └── com/examly/springapp/
│   │       ├── controller/     # REST controllers
│   │       ├── service/        # Business logic
│   │       ├── repository/     # Data access
│   │       ├── model/          # Entity classes
│   │       ├── dto/            # Data transfer objects
│   │       └── security/       # Security configuration
│   └── src/test/java/          # Unit tests
├── reactapp/           # React frontend
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── context/            # Context providers
│   │   └── utils/              # Utility functions
│   └── public/                 # Static assets
└── docker-compose.yml          # Docker configuration
```

## Production Deployment

1. **Environment Variables**
   - Set database credentials
   - Configure JWT secret
   - Set CORS origins

2. **Database Migration**
   - Use production database
   - Set `spring.jpa.hibernate.ddl-auto=validate`

3. **Security**
   - Enable HTTPS
   - Set secure JWT expiration
   - Configure proper CORS origins

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please create an issue in the repository.