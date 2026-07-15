
const employees = [

  {
    id: 1,
    firstName: "Rahul",
    name: "Rahul Sharma",
    email: "john.doe@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Dashboard",
        taskDescription: "Create the UI for the admin dashboard.",
        taskDate: "2026-07-13",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Login Bug",
        taskDescription: "Resolve authentication issue on login page.",
        taskDate: "2026-07-10",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Integrate user profile API.",
        taskDate: "2026-07-09",
        category: "Backend"
      }
    ]
  },

  {
    id: 2,
    firstName: "Priya",
    name: "Priya Patel",
    email: "jane.smith@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Write Documentation",
        taskDescription: "Prepare project documentation.",
        taskDate: "2026-07-14",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Dependencies",
        taskDescription: "Update npm packages.",
        taskDate: "2026-07-08",
        category: "Maintenance"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Reports",
        taskDescription: "Generate weekly performance report.",
        taskDate: "2026-07-15",
        category: "Reporting"
      }
    ]
  },

  {
    id: 3,
    firstName: "Amit",
    name: "Amit Verma",
    email: "michael.brown@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Test Payment Module",
        taskDescription: "Perform unit testing on payment gateway.",
        taskDate: "2026-07-13",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Optimize Queries",
        taskDescription: "Improve database query performance.",
        taskDate: "2026-07-11",
        category: "Database"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Deploy Application",
        taskDescription: "Deploy app to production server.",
        taskDate: "2026-07-07",
        category: "Deployment"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Code Review",
        taskDescription: "Review teammate's pull requests.",
        taskDate: "2026-07-12",
        category: "Review"
      }
    ]
  },  {
    id: 4,
    firstName: "Sneha",
    name: "Sneha Reddy",
    email: "emily.johnson@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Landing Page",
        taskDescription: "Develop responsive landing page.",
        taskDate: "2026-07-16",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Navbar",
        taskDescription: "Resolve navbar responsiveness issue.",
        taskDate: "2026-07-10",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Client Meeting",
        taskDescription: "Discuss project requirements.",
        taskDate: "2026-07-09",
        category: "Meeting"
      }
    ]
  },

  {
    id: 5,
    firstName: "Vikram",
    name: "Vikram Singh",
    email: "david.wilson@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 2,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build REST API",
        taskDescription: "Develop authentication endpoints.",
        taskDate: "2026-07-17",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Write Unit Tests",
        taskDescription: "Increase test coverage to 90%.",
        taskDate: "2026-07-11",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Server Migration",
        taskDescription: "Move application to new server.",
        taskDate: "2026-07-08",
        category: "DevOps"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Bug Fixing",
        taskDescription: "Resolve reported UI bugs.",
        taskDate: "2026-07-12",
        category: "Development"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare Demo",
        taskDescription: "Prepare demo for stakeholders.",
        taskDate: "2026-07-18",
        category: "Presentation"
      }
    ]
  }
];

const admin = [
  {
    id: 101,
    firstName: "Admin",
    name: "System Admin",
    email: "admin@example.com",
    password: "123"
  }
];


export const setLocalStorage = () =>{
    localStorage.setItem('employees',JSON.stringify( employees))
     localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage = () =>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    return {employees,admin}

}
