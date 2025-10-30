TaskBoard — Task & Chat Web Application

TaskBoard is a full-stack web application developed using React, Node.js, Express, and MongoDB.
It enables users to register and log in securely, manage tasks with full CRUD functionality, and communicate in a global chat system.

--Features--
1. User Authentication
Secure registration and login using JWT (JSON Web Token)
Passwords are hashed using bcrypt
Protected routes for authenticated users only

2. Task Management
Add, edit, delete, and mark tasks as complete or incomplete
Each task is linked to a specific user via user ID
Data persisted in MongoDB

3. Global Chat
All registered users can send and view messages
Each message includes sender name, content, and timestamp
Messages stored in MongoDB
Can be extended with Socket.IO for real-time updates

--Tech Stack--
**Frontend
React (Vite)
Tailwind CSS
Axios (API communication)
React Router
**Backend
Node.js + Express.js
MongoDB + Mongoose
JWT Authentication
bcrypt for password hashing
CORS middleware

---Installation and Setup--

Follow the steps below to run the project locally.

Step 1: Clone the Repository
git clone https://github.com/yourusername/taskboard.git
cd taskboard

Step 2: Backend Setup
Navigate to the backend folder:
cd backend
Install dependencies:
npm install


Create a .env file in the backend directory and add the following variables:
PORT=5000
MONGO_URI=mongodb+srv://your_db_user:your_db_password@cluster0.mongodb.net/taskboard
JWT_SECRET=supersecretkey
CLIENT_URL=http://localhost:5173

Start the backend server:
npm run dev
The backend will run at:
http://localhost:5000

Step 3: Frontend Setup
Navigate to the frontend folder:
cd ../frontend
Install dependencies:
npm install
Run the frontend development server:
npm run dev
The frontend will run at:
http://localhost:5173

MongoDB Connection Setup
Go to MongoDB Atlas
 and create a free cluster.
Inside the cluster, create a database named taskboard.
Click Connect → Connect your application and copy the connection string.
MONGO_URI=mongodb+srv://sowmii2904_db_user:eZ3RKe69BfUogkbw@cluster0.mongodb.net/taskboard

---API Endpoints--
1.Authentication
Method	       Endpoint	                   Description
POST	     /api/auth/register	        Register new user
POST	     /api/auth/login	          Login and get JWT token
2.Tasks
Method	     Endpoint	            Description
POST	       /api/tasks	          Create a new task
GET	         /api/tasks	          Fetch all user tasks
PUT	         /api/tasks/:id     	Update a specific task
DELETE	     /api/tasks/:id	      Delete a specific task
3.Chat
Method	      Endpoint	        Description
POST	       /api/messages	    Send a new message
GET	         /api/messages	    Retrieve all messages



----Running the Application-----

Once both servers are running:
Frontend → http://localhost:5173
Backend → http://localhost:5000

Login or register a user, then:
  1.Manage tasks via the Task tab
  2.Send messages in the Chat tab


Project Structure

  TASKBOARD/
│
├── backend/                           # Node.js + Express backend
│   ├── models/                        # Mongoose data models
│   │   ├── Task.js                    # Task schema (CRUD operations)
│   │   └── User.js                    # User schema (Auth)
│   │
│   ├── routes/                        # API route handlers
│   │   ├── auth.js                    # Authentication routes (login/register)
│   │   ├── tasks.js                   # Task CRUD routes
│   │   └── messages.js                # Global chat routes
│   │
│   ├── .env                           # Environment variables (not committed)
│   ├── server.js                      # Express server entry point
│   ├── package.json                   # Backend dependencies and scripts
│   └── package-lock.json
│
├── frontend/                          # React (Vite) frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js              # Axios instance for API requests
│   │   │
│   │   ├── components/                # Reusable UI components
│   │   │   ├── Chat.jsx               # Chat interface
│   │   │   ├── Navbar.jsx             # Top navigation bar
│   │   │   ├── TaskForm.jsx           # Add/Edit task form
│   │   │   └── TaskList.jsx           # Task list display
│   │   │
│   │   ├── pages/                     # Page-level components
│   │   │   ├── Dashboard.jsx          # User dashboard (Tasks + Chat)
│   │   │   ├── Login.jsx              # Login page
│   │   │   └── Register.jsx           # Registration page
│   │   │
│   │   ├── App.jsx                    # Main React component (Routing)
│   │   ├── main.jsx                   # React app entry point
│   │   └── index.css                  # Global styles
│   │
│   ├── index.html                     # Root HTML file
│   ├── package.json                   # Frontend dependencies and scripts
│   ├── package-lock.json
│   ├── postcss.config.js              # PostCSS configuration
│   ├── tailwind.config.js             # Tailwind CSS configuration
│   └── vite.config.js                 # Vite configuration
│
└── README.md                          # Project documentation
