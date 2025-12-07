# Student Attendance & Timetable Web App

A complete full-stack web application for managing student attendance, timetables, tasks, and analytics. Built with modern web technologies to demonstrate proficiency in HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB.

## Technologies Used

This project clearly demonstrates the use of:

- **HTML**: Semantic markup in React components
- **CSS**: Custom styling with CSS variables for theming, no utility frameworks
- **JavaScript**: ES6+ features, async/await, DOM manipulation
- **React**: Component-based UI with React Router for navigation
- **Node.js + Express**: RESTful API backend server
- **MongoDB**: Database with Mongoose ODM for data persistence

## Features

### Core Functionality

1. **Attendance Management**
   - Add and manage multiple subjects
   - Per-subject calendar view for marking attendance
   - Track attendance status: Present, Absent, No Class, Recoverable
   - View attendance statistics per subject

2. **Weekly Timetable**
   - Interactive grid layout (Monday-Friday, Periods 1-8)
   - Assign subjects to specific time slots
   - Week navigation

3. **Task Management**
   - Global tasks and per-subject tasks
   - Due dates and completion tracking
   - Filter tasks by subject

4. **Analytics Dashboard**
   - Overall attendance percentage
   - Subject categorization (Low, Risky, Safe)
   - Visual progress indicators
   - Attendance recommendations

5. **Attendance Calculator**
   - Calculate attendance with/without recovery
   - Determine classes needed to reach target
   - Load data from existing subjects

6. **Settings**
   - Customize target attendance percentage
   - Light/Dark theme toggle
   - Show/hide weekends in timetable
   - Reset all data option

## Project Structure

```
FSD_Bunk_Mate/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── App.js         # Main app component with routing
│   │   ├── App.css
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Global styles
│   └── package.json
├── server/                 # Express backend
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API routes
│   ├── server.js          # Express server setup
│   ├── seed.js            # Database seeding script
│   └── package.json
└── README.md
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas connection string)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance_app
```

   **Note**: If using MongoDB Atlas, replace the URI with your connection string.

4. (Optional) Seed the database with sample data:
```bash
npm run seed
```

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode

1. **Start the backend server** (from `server` directory):
```bash
npm start
```
   The server will run on `http://localhost:5000`

2. **Start the frontend** (from `client` directory in a new terminal):
```bash
npm start
```
   The React app will open at `http://localhost:3000`

### Accessing the App

Once both servers are running, open your browser and navigate to:
```
http://localhost:3000
```

## API Endpoints

### Subjects
- `GET /api/subjects` - Get all subjects
- `POST /api/subjects` - Create a new subject
- `PUT /api/subjects/:id` - Update a subject
- `DELETE /api/subjects/:id` - Delete a subject

### Attendance
- `GET /api/attendance/:subjectId?month=YYYY-MM` - Get attendance records
- `POST /api/attendance` - Create/update attendance record

### Tasks
- `GET /api/tasks?subjectId=xxx` - Get tasks (optionally filtered by subject)
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

### Timetable
- `GET /api/timetable` - Get all timetable entries
- `POST /api/timetable` - Create/update timetable entry
- `DELETE /api/timetable/:dayOfWeek/:period` - Delete timetable entry

### Settings
- `GET /api/settings` - Get app settings
- `PUT /api/settings` - Update settings

### Analytics
- `GET /api/analytics/overview` - Get attendance analytics

### Reset
- `POST /api/reset` - Reset all data (use with caution!)

## MongoDB Collections

The application uses the following collections:

1. **subjects** - Stores subject information
2. **attendances** - Stores attendance records
3. **tasks** - Stores task information
4. **timetables** - Stores timetable entries
5. **settings** - Stores application settings

## Frontend Routes

- `/attendance` - Main attendance page (default home)
- `/subjects/:id` - Subject detail page with calendar, statistics, and tasks
- `/timetable` - Weekly timetable view
- `/analytics` - Analytics dashboard
- `/tasks` - Global tasks page
- `/settings` - Application settings
- `/calculator` - Attendance calculator

## Key Features Demonstrated

### HTML
- Semantic HTML structure in React components
- Proper form elements and labels
- Accessible markup

### CSS
- Custom CSS with CSS variables for theming
- Responsive design (mobile-first approach)
- No utility frameworks (pure CSS)
- Dark/Light theme support

### JavaScript
- ES6+ features (arrow functions, destructuring, async/await)
- DOM manipulation and event handling
- Fetch API for HTTP requests
- Array methods and object manipulation

### React
- Functional components with hooks
- React Router for navigation
- Component composition and reusability
- State management with useState and useEffect

### Node.js + Express
- RESTful API design
- Middleware usage (CORS, JSON parsing)
- Route handlers
- Error handling

### MongoDB
- Mongoose schemas and models
- CRUD operations
- Data relationships and references
- Indexing for performance

## Development Notes

- The frontend proxy is configured to forward API requests to `http://localhost:5000`
- MongoDB connection string should be set in the `.env` file
- The seed script creates sample data for demonstration
- All API endpoints return JSON responses
- Error handling is implemented throughout the application

## Troubleshooting

1. **MongoDB Connection Error**
   - Ensure MongoDB is running locally, or
   - Update the `MONGODB_URI` in `.env` with a valid connection string

2. **Port Already in Use**
   - Change the `PORT` in `server/.env` to a different port
   - Update the proxy in `client/package.json` if needed

3. **CORS Errors**
   - Ensure the backend server is running
   - Check that CORS is enabled in `server/server.js`

## License

This project is created for educational purposes as a college project demonstration.

## Author

Built as a full-stack web development project demonstrating proficiency in modern web technologies.

