# Smart Waste Management System

**Developed by:** Jayashree P O

## 1. About the Project

The Smart Waste Management System is a web application that helps citizens report garbage-filled areas and allows administrators to monitor and manage waste collection requests.

The main objective is to improve waste reporting, track collection progress, and support cleaner neighbourhoods.

## 2. Features

### User
- Register and log in securely.
- Submit garbage reports.
- View personal waste reports.
- Edit or delete reports while their status is `Reported`.
- Track report status.

### Admin
- View all users' waste reports.
- Filter reports by status.
- Update report status.
- Delete reports.
- View waste report statistics.

### Report Details
- Area
- Landmark
- Description
- Waste type
- Report status
- Reported date
- User who submitted the report

## 3. Technologies Used

**Frontend**
- React.js
- React Router
- JavaScript
- HTML and CSS
- Webpack

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

**Tools**
- Visual Studio Code
- Postman
- MongoDB Atlas
- Git and GitHub

## 4. Project Structure

```text
smart-waste-management-system/
│
├── client/
│   ├── src/
│   ├── package.json
│   └── webpack.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── .env
│   ├── app.js
│   └── server.js
│
└── README.md
```

## 5. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code

### Backend Setup

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret_key
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the frontend at:

`http://127.0.0.1:5173`

## 6. API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | User/Admin login |

### User Reports

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reports` | Create a report |
| GET | `/api/reports/my-reports` | View own reports |
| PATCH | `/api/reports/:id` | Edit own report |
| DELETE | `/api/reports/:id` | Delete own report |

### Admin

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/reports` | View all reports |
| GET | `/api/admin/reports?status=Reported` | Filter reports |
| PATCH | `/api/admin/reports/:id/status` | Update report status |
| DELETE | `/api/admin/reports/:id` | Delete a report |
| GET | `/api/admin/stats` | View report statistics |

### Health Check

`GET /api/health`

## 7. Report Status

Reports follow this status sequence:

1. Reported
2. In Progress
3. Collected

## 8. Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected routes restrict access based on user roles.
- MongoDB connection details and secret keys are stored in environment variables.

**Never upload `.env` files, passwords, JWT tokens, or database credentials to GitHub.**

## 9. Testing

Backend API endpoints were tested using Postman.

The following operations were tested:
- User registration and login
- Admin login
- Create, view, edit, and delete reports
- Admin report listing and filtering
- Admin status updates
- Admin statistics

Frontend production build was also tested using:

```bash
npm run build
```

## 10. Test Login Accounts

Add dedicated demonstration account details before publishing:

| Role | Email | Password |
|---|---|---|
| User | Add demo user email | Add demo password |
| Admin | Add demo admin email | Add demo password |

Use dedicated demo accounts, not personal or private account credentials.

## 11. Deployment

- Frontend: Add deployed frontend URL.
- Backend: Add deployed backend URL.
- Database: MongoDB Atlas.

## 12. AI Tools Used

AI assistance was used for:
1. Backend API code generation and development.
2. Debugging backend and frontend integration issues.
3. Preparing project documentation.

Generated code was checked by running the application, testing API endpoints with Postman, and verifying the frontend features.

## 13. Conclusion

The Smart Waste Management System provides a simple platform for reporting garbage-filled locations and managing waste collection requests. It connects citizens and administrators through a role-based web application.