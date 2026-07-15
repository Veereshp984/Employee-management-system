# Employee Management System

This is a simple Employee Management System built with React. I made it to practice React components, props, context, conditional rendering, forms, and `localStorage`.

The app has two types of users:

- Admin
- Employee

The admin can create tasks and assign them to employees. Employees can log in and see their own tasks and task counts.

## Tech Used

- React
- Vite
- Tailwind CSS
- JavaScript
- localStorage

## Features

- Login system for admin and employees
- Admin dashboard
- Employee dashboard
- Create and assign tasks
- Show task count for each employee
- Show task cards based on task status
- Store data in browser localStorage

## Login Details

Admin:

```txt
Email: admin@example.com
Password: 123
```

Employees:

```txt
Rahul  - john.doe@example.com       / 123
Priya  - jane.smith@example.com     / 123
Amit   - michael.brown@example.com  / 123
Sneha  - emily.johnson@example.com  / 123
Vikram - david.wilson@example.com   / 123
```

## Run Locally

Install dependencies:

```bash
npm install
```

Start the project:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

## Folder Structure

```txt
src
├── components
│   ├── Auth
│   ├── DashBoard
│   ├── TaskList
│   └── other
├── context
├── utils
├── App.jsx
├── main.jsx
└── index.css
```

## Important Files

- `App.jsx` handles login and dashboard switching.
- `AuthProvider.jsx` provides employee/admin data using context.
- `localStorage.jsx` stores default employee and admin data.
- `CreateTask.jsx` is used by admin to create new tasks.
- `AllTask.jsx` shows task counts of all employees.
- `TaskList.jsx` shows employee task cards.

## Note

This project does not use a backend. All data is stored in browser `localStorage`, so it is mainly for practice and learning.

