2-Day Trainee Assignment — Company
Registration & Verification App

--------------------------------------------------------------------------

6.Backend

Use a clean and maintainable backend structure.
The application should include:
● Controllers
● Routes
● Models
● Services
● Authentication middleware
● Configuration
● Error handling

Important requirements:

● Passwords must be hashed.
● JWT must be used for authentication.
● Protected APIs must require valid authentication.
● Third-party API logic should be separated from controllers.
● Validate incoming data.
● Use appropriate HTTP status codes.
● Handle API and database errors properly.
● Do not expose sensitive information in API responses.

7. Database
Store company information and verification information in MongoDB.
At minimum, store:
● Company details
● Authentication information
● Verification status
● Verification response/result
● Verification date
● Created/updated timestamps
Prevent duplicate registrations using appropriate unique fields.


8. Deployment

Deploy the complete application.
Backend:
Render
Database:
MongoDB Atlas
Frontend:
Vercel or Render
The deployed application must be accessible and functional.
Environment variables must be configured correctly.
Do not commit .env files, passwords, API keys, or other secrets to GitHub.

9. Deliverables

Submit:
1. GitHub repository
2. Live frontend URL
3. Live backend URL
4. Postman collection
5. .env.example
6. README

README should include:
● Project overview
● Local setup instructions
● Environment variables
● API endpoints
● Third-party API integration details
● Deployment instructions
● Brief explanation of the architecture

# Company Registration & Verification System

## Project Overview

A full-stack web application developed for secure company registration, profile management, authentication, and company verification. The system is built using React.js, Node.js, Express.js, and MongoDB, with JWT-based authentication and third-party/mock verification API integration.

## Frontend Features

- Company Registration — Allows users to register their company by submitting required details such as company name, registration number, PAN, email, phone, address, and password.

- Authentication — Provides a secure login system using JWT authentication to verify registered users.

- Protected Routes — Restricts access to authenticated pages and redirects unauthenticated users to the login page.

- Dashboard — Provides a centralized interface where users can access company-related features and view important information.

- Company Profile — Displays the logged-in user's basic information along with their registered company details and verification status.

- All Companies — Displays registered companies in a responsive card-based layout with relevant company information.

- Edit Company — Allows users to update permitted company information such as company name, phone number, address, and password.

- Company Verification — Allows users to submit their company details for verification through the verification API.

- Verification Result — Displays the current verification status and result, including Pending, Verified, and Rejected states.

- Responsive Interface — Provides a responsive and user-friendly interface that works across mobile, tablet, and desktop devices.

- Application States — Provides loading indicators, success messages, error handling, disabled states, and empty states for better user experience.

## Backend Features

- RESTful API Architecture — Provides structured API endpoints for authentication, company registration, profile management, and company verification.

- JWT Authentication — Uses JSON Web Tokens to securely authenticate users and authorize protected API requests.

- Protected APIs — Uses authentication middleware to ensure that company-related operations can only be accessed by authenticated users.

- Company Registration — Handles company registration, validates required fields, prevents duplicate company registration details, and stores company information in MongoDB.

- Company Profile Management — Provides APIs to retrieve and update the logged-in user's registered company information.

- Password Security — Uses bcrypt to securely hash passwords before storing them in the database.

- Company Verification — Processes company verification requests and updates the company's verification status, result, and verification date.

- Third-Party/Mock API Integration — Communicates with an external or mock verification service to validate company registration details.

- MongoDB Integration — Stores user, company, authentication, and verification-related information using MongoDB.

- Input Validation — Validates required fields, password confirmation, company registration details, and other incoming API data.

- Error Handling — Handles validation errors, duplicate records, authentication errors, API failures, and other server-side exceptions with appropriate HTTP responses.