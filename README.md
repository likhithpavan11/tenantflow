
# TenantFlow - PG/Hostel Management System

A comprehensive PG/Hostel Management System built with React frontend and Express.js backend, featuring three distinct user roles: Owners, Tenants, and System Administrators.

## 🚀 Features

### Owner Features
- **Registration & Verification**: Complete registration process with document upload and admin approval
- **Property Management**: Add, update, and manage properties and rooms
- **Booking Management**: Review, approve, or reject tenant booking requests
- **Tenant Management**: View tenant details and manage tenant profiles
- **Complaint Handling**: Respond to and track tenant complaints
- **Real-time Updates**: Live room status updates and notifications

### Tenant Features
- **Room Search**: Search and filter available rooms by location, rent, and amenities
- **Booking System**: Book rooms with real-time availability checking
- **Complaint Filing**: File and track complaints with status updates
- **Profile Management**: Update personal information and upload ID proof
- **Dashboard**: Personal dashboard with booking history and notifications

### Admin Features
- **User Management**: Approve/reject owner registrations and manage user accounts
- **System Monitoring**: Comprehensive dashboard with system statistics
- **Backup & Restore**: Create encrypted backups and restore system data
- **Audit Logging**: Complete audit trail of all system activities
- **Settings Management**: Configure system-wide settings

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form handling and validation
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Beautiful notifications
- **Lucide React** - Modern icon library

### Backend
- **Express.js** - Web application framework
- **Supabase** - PostgreSQL database with real-time features
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **Multer** - File upload handling
- **Nodemailer** - Email notifications
- **Express Validator** - Input validation

### Database
- **PostgreSQL** - Robust relational database
- **Supabase** - Backend-as-a-Service with real-time capabilities

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account
- SMTP email service (for notifications)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd tenantflow
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 3. Database Setup

#### Create Supabase Project
1. Go to [Supabase](https://supabase.com) and create a new project
2. Get your project URL and API keys from the project settings

#### Run Database Schema
1. Copy the SQL from `server/database/schema.sql`
2. Run it in your Supabase SQL editor
3. This will create all necessary tables, indexes, and triggers

### 4. Environment Configuration

#### Server Environment
Create `server/.env` file:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Supabase Configuration
SUPABASE_URL=your_supabase_url_here
SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here

# JWT Configuration
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here

# Client URL
CLIENT_URL=http://localhost:3000

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads

# Security
BCRYPT_ROUNDS=12
SESSION_SECRET=your_session_secret_here
```

#### Client Environment
Create `client/.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 5. Run the Application

#### Development Mode
```bash
# From root directory
npm run dev
```

This will start both the server (port 5000) and client (port 3000) concurrently.

#### Individual Services
```bash
# Start server only
npm run server

# Start client only
npm run client
```

### 6. Default Admin Account
After running the database schema, you can log in with:
- **Email**: admin@tenantflow.com
- **Password**: admin123

**Important**: Change the default admin password immediately after first login.

## 📱 Usage

### Owner Registration Flow
1. Navigate to `/auth/register/owner`
2. Fill in personal and business details
3. Upload verification documents (ID proof, property ownership proof)
4. Submit for admin approval
5. Wait for admin to approve the registration

### Tenant Login
1. Navigate to `/auth/login`
2. Select "Tenant" tab
3. Enter email and room number
4. Access tenant dashboard

### Admin Management
1. Log in with admin credentials
2. Navigate to `/admin/users` to approve owner registrations
3. Use `/admin/dashboard` for system monitoring
4. Configure settings in `/admin/settings`

## 🔒 Security Features

- **Password Hashing**: Bcrypt with configurable rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **File Upload Security**: Type and size restrictions
- **Rate Limiting**: API rate limiting to prevent abuse
- **Audit Logging**: Complete audit trail of all activities
- **CORS Protection**: Configured CORS for security

## 📊 Database Schema

The system includes the following main tables:
- `users` - Authentication and user management
- `owners` - Owner profile information
- `tenants` - Tenant profile information
- `properties` - Property details
- `rooms` - Room information and availability
- `bookings` - Booking requests and status
- `complaints` - Complaint management
- `notifications` - System notifications
- `audit_logs` - Activity logging

## 🚀 Deployment

### Production Build
```bash
# Build client
cd client
npm run build

# Start server in production
cd ../server
NODE_ENV=production npm start
```

### Environment Variables for Production
Ensure all environment variables are properly set for production, including:
- Secure JWT secrets
- Production database URLs
- SMTP configuration
- File storage configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints in the server routes

## 🔮 Future Enhancements

- Mobile app development
- Payment gateway integration
- Advanced analytics and reporting
- Automated document verification
- Bulk operations for property management
- Integration with external services

---

**TenantFlow** - Streamlining PG and Hostel Management
"# tenantflow" 
"# tenantflow" 
