# 📊 Employee Management System

A modern, React-based Employee Management System with dual-role dashboards, task assignment capabilities, secure login flow, and localStorage-based data persistence. Perfect for small to medium-sized organizations looking for a lightweight, web-based employee management solution.

---

## ✨ Features

### 🔐 Authentication & Security
- **Role-based Login System**: Separate login flows for Admin and Employee roles
- **Secure Session Management**: Uses localStorage for persistent authentication
- **Password-protected Access**: User credentials validation on login

### 👨‍💼 Admin Dashboard
- **Employee Management**: View and manage all employees in the organization
- **Task Assignment**: Create and assign tasks to specific employees or groups
- **Performance Tracking**: Monitor task completion and employee activity
- **User Management**: Add new employees and manage user permissions

### 👤 Employee Dashboard
- **Personal Tasks**: View assigned tasks and deadlines
- **Task Status Updates**: Track task progress and update statuses
- **Profile Management**: View and update personal information
- **Task History**: Access to completed and pending tasks

### 📝 Task Management
- **Task Creation**: Easily create tasks with descriptions and deadlines
- **Priority Levels**: Set task priority (High, Medium, Low)
- **Status Tracking**: Monitor task progress through various states
- **Assignment Details**: Clear information about who assigned what and when

### 💾 Data Persistence
- **localStorage Integration**: All data persists across browser sessions
- **No Backend Required**: Fully client-side data management
- **Data Export Ready**: Easy integration with backend APIs

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19.1.0](https://react.dev/)
- **Styling**: [Tailwind CSS 4.3.2](https://tailwindcss.com/) with Vite plugin
- **Build Tool**: [Vite 6.3.5](https://vite.dev/)
- **Code Quality**: ESLint 9.25.0
- **Development**: React DOM, React Hooks, Vite React Plugin

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Veereshp984/Employee-management-system.git
   cd Employee-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
Employee-management-system/
├── src/
│   ├── components/          # Reusable React components
│   ├── pages/              # Page components
│   ├── App.jsx             # Main App component
│   ├── main.jsx            # React entry point
│   └── index.css            # Global styles
├── public/                 # Static assets
├── index.html              # HTML entry point
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── eslint.config.js        # ESLint configuration
├── package.json            # Project dependencies
└── README.md               # Project documentation
```

---

## 🎯 Usage Guide

### For Admins

1. **Login with Admin Credentials**
   - Navigate to login page
   - Select "Admin" role
   - Enter admin credentials

2. **Manage Employees**
   - Access the employees section
   - View employee list
   - Add new employees or edit existing ones

3. **Assign Tasks**
   - Create new task from the task management section
   - Select target employee(s)
   - Set priority, deadline, and description
   - Click "Assign" to send task

4. **Monitor Progress**
   - View task completion statistics
   - Track employee productivity
   - Review task history

### For Employees

1. **Login with Employee Credentials**
   - Navigate to login page
   - Select "Employee" role
   - Enter your employee credentials

2. **View Assigned Tasks**
   - Dashboard displays all assigned tasks
   - Tasks are organized by status (Pending, In Progress, Completed)

3. **Update Task Status**
   - Click on a task to view details
   - Update status as you progress
   - Add comments or notes if needed

4. **View Profile**
   - Access personal profile information
   - View employment details
   - Check assigned team members (if applicable)

---

## 🔑 Default Credentials (for testing)

### Admin Account
- **Email/Username**: `admin@company.com`
- **Password**: `admin123`

### Employee Account
- **Email/Username**: `employee@company.com`
- **Password**: `employee123`

> ⚠️ **Note**: For production deployment, ensure to change default credentials and implement proper authentication mechanisms.

---

## 💡 Sample Data

The application comes with pre-populated sample data including:
- 3-5 sample employees with various roles
- 5-8 sample tasks with different statuses
- Task history and completion records

This sample data helps you understand the application flow and test all features.

---

## 🔄 Data Flow

```
┌─────────────────────────────────────┐
│       User Login/Authentication      │
└──────────────┬──────────────────────┘
               │
       ┌───────▼────────┐
       │  Role Check    │
       └───┬────────┬──┘
           │        │
      ┌────▼───┐  ┌─▼─────┐
      │ Admin  │  │Employee│
      │Panel   │  │Panel   │
      └────┬───┘  └─┬──────┘
           │        │
           └────┬───┘
        ┌───────▼────────┐
        │  localStorage  │
        │   Persistence  │
        └────────────────┘
```

---

## 🎨 Styling & UI/UX

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Tailwind CSS**: Modern utility-first CSS framework for rapid UI development
- **Consistent Theme**: Professional color scheme and typography
- **Accessibility**: WCAG compliant components for better accessibility

---

## 🔧 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

---

## 📋 Future Enhancements

- [ ] Backend API integration (Node.js/Express or similar)
- [ ] Database integration (MongoDB, PostgreSQL)
- [ ] Email notifications for task assignments
- [ ] Advanced reporting and analytics
- [ ] Department management
- [ ] Attendance tracking
- [ ] Performance reviews module
- [ ] Dark mode support
- [ ] Multi-language support (i18n)
- [ ] Real-time notifications with WebSockets
- [ ] File upload functionality
- [ ] Export to PDF/Excel

---

## 🐛 Known Issues & Limitations

- Data is stored in localStorage (browser-specific and limited storage)
- No real-time collaboration features
- Limited to single browser/device access
- No backup or recovery mechanism for data

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Please ensure your code follows the ESLint configuration and maintains the project's code style.

---

## 📄 License

This project is open source and available under the MIT License. Feel free to use it for personal or commercial projects.

---

## 👨‍💻 Author

**Veeresh P**
- GitHub: [@Veereshp984](https://github.com/Veereshp984)
- Repository: [Employee-management-system](https://github.com/Veereshp984/Employee-management-system)

---

## 📞 Support & Questions

If you encounter any issues or have questions about the project:

1. Check the existing [GitHub Issues](https://github.com/Veereshp984/Employee-management-system/issues)
2. Create a new issue with detailed description and steps to reproduce
3. Include screenshots or error messages if applicable

---

## 🙏 Acknowledgments

- React community for excellent documentation
- Tailwind CSS for powerful utility-first styling
- Vite for blazing fast build tooling
- All contributors and users who provide feedback

---

**Made with ❤️ by Veeresh P**

**Last Updated**: July 2026
