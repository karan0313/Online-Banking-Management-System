# 🏦 Online Banking Management System

A full-stack online banking application built with **Spring Boot** (backend) and **React** (frontend), featuring JWT authentication, role-based access control, loan management, fund transfers, and email notifications.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [API Endpoints](#api-endpoints)
- [Roles & Permissions](#roles--permissions)
- [Database Schema](#database-schema)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)

---

## ✨ Features

### Customer
- 📝 Register & Login with JWT authentication
- 🏧 Create Savings / Current / Fixed Deposit accounts
- 💸 Fund transfer between accounts
- 📊 View transaction history
- 💳 Apply for loans (Personal, Home, Car, Education)
- 📧 Email notifications for transactions and loan updates

### Admin (Bank Admin)
- 👥 View and manage all users
- 🏦 View all accounts and transactions
- ✅ Approve or reject loan applications
- 📈 Admin dashboard with system overview

---

## 🛠 Tech Stack

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Java | 17 | Core language |
| Spring Boot | 3.5.x | Application framework |
| Spring Security | — | Authentication & Authorization |
| Spring Data JPA | — | ORM / Database layer |
| Spring Mail | — | Email notifications |
| MySQL | — | Relational database |
| Redis | — | Caching / Session store |
| JWT (jjwt) | 0.12.3 | Stateless authentication |
| Lombok | — | Boilerplate reduction |
| Swagger / OpenAPI | 2.8.6 | API documentation |
| Maven | — | Build tool |

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 19.x | UI library |
| React Router DOM | 7.x | Client-side routing |
| Redux Toolkit | 2.x | State management |
| Axios | 1.x | HTTP client |
| Bootstrap | 5.x | UI styling |
| React Toastify | 11.x | Toast notifications |

---

## 📁 Project Structure

```
Online banking management system/
│
├── Bankend/
│   └── banking-system/              # Spring Boot application
│       ├── src/main/java/com/banking/
│       │   ├── config/              # Security & Swagger config
│       │   ├── controller/          # REST API controllers
│       │   ├── dto/                 # Request & Response DTOs
│       │   ├── exception/           # Custom exceptions & global handler
│       │   ├── model/               # JPA entity classes
│       │   ├── repository/          # Spring Data repositories
│       │   ├── service/             # Business logic
│       │   └── util/                # JWT filter & utilities
│       └── pom.xml
│
└── frontend/                        # React application
    └── src/
        ├── components/              # Shared components (Navbar)
        ├── pages/
        │   ├── auth/                # Login, Register
        │   ├── customer/            # Dashboard, Transactions, Transfer, Loans
        │   └── admin/               # Admin Dashboard
        ├── redux/
        │   ├── slices/              # Auth slice
        │   └── store.js
        └── services/
            └── api.js               # Axios API service
```

---

## 🚀 Getting Started

### Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+ & npm
- MySQL 8+
- Redis (running on default port `6379`)

---

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/online-banking-management-system.git
   cd online-banking-management-system
   ```

2. **Configure the database**

   Create a MySQL database:
   ```sql
   CREATE DATABASE banking_db;
   ```

3. **Set environment variables** (see [Environment Variables](#environment-variables))

4. **Run the backend**
   ```bash
   cd Bankend/banking-system
   ./mvnw spring-boot:run
   ```

   The backend starts at: `http://localhost:8080`

   Swagger UI available at: `http://localhost:8080/swagger-ui/index.html`

---

### Frontend Setup

1. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the development server**
   ```bash
   npm start
   ```

   The app opens at: `http://localhost:3000`

---

## 🔌 API Endpoints

### Authentication — `/api/auth`
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/register` | Register new customer | Public |
| POST | `/login` | Login and receive JWT | Public |
| POST | `/register-admin` | Register admin account | Public |

### Accounts — `/api/accounts`
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/create` | Create a new bank account | Authenticated |
| GET | `/my-accounts` | Get logged-in user's accounts | Authenticated |
| GET | `/{accountNumber}` | Get account by number | Authenticated |

### Transactions — `/api/transactions`
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/transfer` | Fund transfer between accounts | Authenticated |
| GET | `/history/{accountNumber}` | View transaction history | Authenticated |

### Loans — `/api/loans`
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/apply` | Apply for a loan | CUSTOMER |
| GET | `/my-loans` | View personal loans | CUSTOMER |
| GET | `/all` | View all loans | BANK_ADMIN |
| PUT | `/approve/{loanId}` | Approve a loan | BANK_ADMIN |
| PUT | `/reject/{loanId}` | Reject a loan | BANK_ADMIN |

---

## 👥 Roles & Permissions

| Role | Description |
|---|---|
| `CUSTOMER` | Default role for registered users. Can manage their own accounts, transactions, and loans. |
| `BANK_ADMIN` | Can view all users/accounts, and approve or reject loan applications. |
| `SUPER_ADMIN` | Reserved for elevated system-level administration (future use). |

---

## 🗄 Database Schema

### Core Entities

**users** — Stores registered users
- `id`, `full_name`, `email` (unique), `password`, `phone` (unique), `role`, `status`, `created_at`

**accounts** — Bank accounts linked to users
- `id`, `account_number` (unique), `account_type` (SAVINGS / CURRENT / FIXED_DEPOSIT), `balance`, `status`, `user_id`, `created_at`

**transactions** — All financial transactions
- `id`, `transaction_id`, `from_account_number`, `to_account_number`, `amount`, `type` (CREDIT / DEBIT / TRANSFER), `status`, `description`, `created_at`

**loans** — Loan applications and details
- `id`, `user_id`, `loan_type` (PERSONAL / HOME / CAR / EDUCATION), `loan_amount`, `tenure_months`, `interest_rate`, `emi_amount`, `remaining_amount`, `status`, `purpose`, `applied_at`, `approved_at`

---

## ⚙️ Environment Variables

Configure the following in `src/main/resources/application.properties`:

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/banking_db
spring.datasource.username=your_db_username
spring.datasource.password=your_db_password

# JPA
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# JWT
jwt.secret=your_jwt_secret_key_min_32_chars
jwt.expiration=86400000

# Redis
spring.data.redis.host=localhost
spring.data.redis.port=6379

# Mail (Gmail example)
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your_email@gmail.com
spring.mail.password=your_app_password
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

---

## ▶️ Running the Application

Start both servers concurrently:

**Terminal 1 — Backend:**
```bash
cd Bankend/banking-system
./mvnw spring-boot:run
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start
```

Then open `http://localhost:3000` in your browser.

> **Default Admin Login:** If a `DataInitializer` is configured, an admin account may be pre-seeded on first startup. Check `DataInitializer.java` for credentials and update them before deploying to production.

---

## 📄 License

This project is for educational purposes. Feel free to use and modify it.