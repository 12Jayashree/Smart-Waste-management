# GreenTrack - Smart Waste Management System

**Developed by:** Jayashree P O

## 1. Project Overview

GreenTrack is a web-based Smart Waste Management System developed using the MERN Stack.

The application helps citizens report garbage-filled areas and allows administrators to monitor waste reports and manage waste collection activities.

Users can register, log in, submit waste reports and track their report status. Administrators can view reports submitted by all users, filter reports, update report statuses and manage waste collection requests.

The main objective is to improve waste reporting, simplify waste collection monitoring and support a cleaner environment.

## 2. Project Objectives

- Provide an online platform to report garbage problems.
- Allow users to track their submitted waste reports.
- Help administrators manage waste collection requests.
- Provide secure authentication and role-based access.
- Improve waste management and environmental cleanliness.

## 3. Application Features

### User Features

- User registration and login.
- Secure logout.
- Submit garbage reports.
- View personal waste reports.
- Edit reports while their status is Reported.
- Delete reports while their status is Reported.
- Track current report status.

### Admin Features

- Secure Admin login.
- View all users' waste reports.
- Filter reports by status.
- Update waste report status.
- Delete waste reports.
- View waste report statistics.

### Waste Report Status

1. Reported
2. In Progress
3. Collected

### Waste Categories

- Household
- Plastic
- Construction
- Other

## 4. Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- Webpack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

### Development and Deployment Tools
- Visual Studio Code
- Postman
- MongoDB Atlas
- Git
- GitHub
- Render
- Vercel
- AI-assisted development tools

## 5. Project Structure

```text
Smart-Waste-management/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── main.jsx
│   ├── package.json
│   ├── webpack.config.js
│   └── vercel.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 6. Database Design

MongoDB Atlas is used as the cloud database, and Mongoose is used for schema design and validation.

### User Collection

| Field | Description |
|---|---|
| name | User name |
| email | Unique email address |
| password | Hashed password |
| role | User or Admin |

### Waste Report Collection

| Field | Description |
|---|---|
| area | Garbage location |
| landmark | Nearby landmark |
| description | Waste problem description |
| wasteType | Type of waste |
| status | Current report status |
| reportedBy | Reference to User |
| date | Report creation date |

The report status is set to Reported by default.

The reportedBy field is automatically assigned using the authenticated user's ID.

## 7. Authentication and Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected routes require valid authentication.
- Role-based access control separates User and Admin permissions.
- Users can access only their own reports.
- Admin routes are protected using authentication and authorization middleware.
- Environment variables are used to store sensitive configuration.

## 8. API Documentation

### Backend Base URL

`https://smart-waste-management-i9vo.onrender.com`

### Backend Health Check

[Click here to check Backend Status](https://smart-waste-management-i9vo.onrender.com/api/health)

Expected response:

```json
{
  "status": "ok"
}
```

### Authentication APIs

| Method | API Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login User or Admin |

### User Waste Report APIs

All report APIs require a valid JWT token.

| Method | API Endpoint | Description |
|---|---|---|
| POST | `/api/reports` | Submit a waste report |
| GET | `/api/reports/my-reports` | View personal reports |
| PATCH | `/api/reports/:id` | Edit personal report |
| DELETE | `/api/reports/:id` | Delete personal report |

Users can edit or delete only their own reports while the status is Reported.

### Admin APIs

All Admin APIs require a valid JWT token and Admin role.

| Method | API Endpoint | Description |
|---|---|---|
| GET | `/api/admin/reports` | View all waste reports |
| GET | `/api/admin/reports?status=Reported` | Filter reports by status |
| GET | `/api/admin/stats` | View report statistics |
| PATCH | `/api/admin/reports/:id/status` | Update report status |
| DELETE | `/api/admin/reports/:id` | Delete a report |

### Report Status Progression

Reported → In Progress → Collected

**Note:** API endpoints are tested using Postman with the correct HTTP method, request body and authentication token. They are not standalone website pages.

## 9. Environment Variables

Create a `.env` file inside the server folder.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret_key

ADMIN_NAME=your_admin_name
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

### Security Note

- Never upload the actual `.env` file to GitHub.
- Do not share MongoDB credentials or JWT secrets.
- Use secure passwords for Admin accounts.

## 10. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/12Jayashree/Smart-Waste-management.git

cd Smart-Waste-management
```

### Step 2: Backend Setup

```bash
cd server
npm install
```

Create a `.env` file and configure the required environment variables.

Start the backend:

```bash
npm run dev
```

Local backend address:

`http://localhost:5000`

### Step 3: Create Admin Account

Configure ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in the server `.env` file.

Run:

```bash
npm run seed:admin
```

### Step 4: Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```

Local frontend address:

`http://127.0.0.1:5173`

## 11. Deployment Links

### Frontend - Vercel

**Live Application URL:**https://smart-waste-management-frontend-1rdje92rn-12jayashree.vercel.app

### Backend - Render

[Open GreenTrack Backend Health Check](https://smart-waste-management-i9vo.onrender.com/api/health)

### Source Code - GitHub

[Open GreenTrack GitHub Repository](https://github.com/12Jayashree/Smart-Waste-management)

### Database

MongoDB Atlas is used for cloud database management.

## 12. Testing

The application was tested using Postman and the deployed web application.

The following functionalities were verified:

- User registration and login.
- Admin login.
- Waste report submission.
- Viewing personal reports.
- Admin viewing all users' reports.
- Filtering reports by status.
- Updating report status.
- Deleting reports.
- Viewing report statistics.
- Verifying updated status after refreshing the dashboard.
- Frontend and backend integration.
- Deployment and page refresh.

## 13. Demo Login Credentials

Dedicated test accounts are provided for project evaluation.

### Demo User

- Email: ADD_DEMO_USER_EMAIL
- Password: ADD_DEMO_USER_PASSWORD

### Demo Admin

- Email: testuser@gmail.com
- Password: Test123456

## 14. AI Tools and Responsible Practices

AI-assisted development was used for code generation, debugging and documentation.

### Sample AI Prompts

**Prompt 1: Database and Backend Development**

"Create Mongoose schemas for User and Waste Report with proper validation using Node.js and Express."

Verification: Reviewed the schema fields and tested user registration and report creation.

**Prompt 2: Authentication and Role-Based Access**

"Implement JWT authentication, bcrypt password hashing and protected User and Admin routes."

Verification: Checked login, authentication and role-based access functionality.

**Prompt 3: Frontend and Backend Integration**

"Connect the React frontend with the Express backend using Fetch API and help troubleshoot deployment issues."

Verification: Tested report submission, Admin Dashboard, status updates and the deployed application.

AI-generated suggestions were reviewed, corrected when necessary and tested before being included in the project.

## 15. Application Screenshots

Add the actual application screenshots below each heading using GitHub's image upload feature.

screenshot  <img width="1894" height="978" alt="Screenshot 2026-12-17 213054" src="https://github.com/user-attachments/assets/a122dd18-180b-454c-8391-d6c7dd11cc85" />
<img width="1903" height="969" alt="Screenshot 2026-12-17 213152" src="https://github.com/user-attachments/assets/babac00b-6f7a-416c-97e7-26b16d08dd14" />
<img width="1907" height="974" alt="Screenshot 2026-12-17 213207" src="https://github.com/user-attachments/assets/c6003f52-b520-47eb-bf35-309467b89d21" />
<img width="1920" height="1080" alt="Screenshot 2026-12-17 213255" src="https://github.com/user-attachments/assets/dde150af-5cf6-4131-954a-0e5af6d5db3a" />


## 16. Conclusion

The GreenTrack Smart Waste Management System provides an efficient platform for reporting garbage problems and monitoring waste collection activities.

It allows users to submit reports and track their status, while administrators can manage reports and update collection progress.

The project demonstrates the practical application of MERN Stack technologies, REST API development, database management, authentication, role-based access control and cloud deployment.

The system aims to support better waste management and cleaner communities.

---

**Project Developed by Jayashree P O**

**GitHub Repository:** https://github.com/12Jayashree/Smart-Waste-management
