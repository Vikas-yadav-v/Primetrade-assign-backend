# 🛠 Task Manager Backend (Node.js + Express + MongoDB)

This is the **Backend API** for the Task Manager application.

It provides:

JWT Authentication (Register / Login / Me)  
Task CRUD (Create / Read / Update / Delete)  
Task Search & Status Filter  
Secure protected routes  
Clean folder structure  

---

## Tech Stack

# Technology 

- Node.js 
- Express.js 
- MongoDB 
- Mongoose 
- JWT 
- bcryptjs
- dotenv 
- cors 

---

##  Features

### Authentication
- Register a user
- Login a user
- Password encrypted using bcrypt
- JWT token generated on login
- Protected route for user profile (`/auth/me`)

###  Task Management
- Create task
- Fetch tasks
- Update task (title + status)
- Delete task
- Filter tasks:
  - Search by title
  - Filter by status (pending / done)

---

##  Project Folder Structure

src/
    db/
        schema/
            user.js
            task.js
        connection.js
    controllers/
        auth.controller.js
        task.controller.js
    middleware/
        auth.middleware.js
        error.middleware.js
    routes/
        auth.routes.js
        task.routes.js
server.js
.env
package.json

# Routes

   ## User
    POST - 
        /api/auth/register
        /api/auth/login
    GET
        /api/auth/me
    PUT
        /api/auth/me
   ## Task
    GET
        /api/task
    POST
        /api/task
    PUT
        /api/task/{id}
    DELETE
        /api/task/{id}

## .env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/fullstackapp
    JWT_SECRET=vikasSecretkey
