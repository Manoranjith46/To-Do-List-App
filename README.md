# 📝 To-Do List App

A modern, responsive web application built with React that helps users efficiently manage their daily tasks. This application features a clean, intuitive interface with real-time task management capabilities.

## ✨ Features

- **Task Management**: Add, delete, and mark tasks as completed
- **Real-time Updates**: Dynamic rendering with immediate UI feedback
- **Duplicate Prevention**: Smart task validation to avoid duplicate entries
- **Responsive Design**: Modern UI that works seamlessly across all devices
- **Local Storage**: Persistent task data in the browser (no backend required)
- **Modern UI/UX**: Beautiful gradient animations and smooth interactions
- **Task Completion Tracking**: Visual indicators for completed tasks with strikethrough styling

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.1.0
- **Build Tool**: Vite 6.3.5
- **Styling**: CSS Modules
- **Development Tools**: ESLint, React Hooks Plugin
- **Language**: JavaScript (ES6+)

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd to-do-list-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will open in your browser at `http://localhost:5173`

## 📖 Usage

### Adding Tasks
1. Type your task in the input field
2. Click the "Add" button or press Enter
3. The task will appear in the tasks table below

### Managing Tasks
- **Mark as Completed**: Click "Mark as Completed" to toggle task completion status
- **Delete Task**: Click "Delete" to remove a task permanently
- **Visual Feedback**: Completed tasks are displayed with blue text and strikethrough styling

### Features
- **Duplicate Prevention**: The app automatically prevents adding duplicate tasks
- **Real-time Updates**: All changes are immediately reflected in the UI
- **Persistent Storage**: Tasks are saved in browser localStorage and persist between sessions

## 📁 Folder Structure

```
to-do-list-app/
├── public/
│   └── logo.png               # Application logo
├── src/
│   ├── assets/
│   │   └── Taskbar.svg        # SVG icon for the header
│   ├── addlist.jsx            # Main task management component
│   ├── addlist.module.css     # Component-specific styles
│   ├── Todo.jsx               # Main app component
│   ├── Todo.module.css        # App-level styles
│   └── main.jsx               # Application entry point
├── index.html                  # HTML template
├── index.css                   # Global styles and animations
├── vite.config.js             # Vite configuration
├── eslint.config.js           # ESLint configuration
└── package.json               # Project dependencies and scripts
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## ▲ Deploy To Vercel

1. Push your project to GitHub.
2. In Vercel, click **Add New Project** and import this repository.
3. Keep defaults for Vite:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy.

This app is fully frontend-based, so no backend/server setup is needed on Vercel.

## 🎨 Design Features

- **Gradient Background**: Beautiful animated gradient with shine effect
- **Sparkle Animation**: Subtle sparkle overlay for enhanced visual appeal
- **Responsive Layout**: Mobile-first design with flexible components
- **Modern Typography**: Clean, readable font choices
- **Interactive Elements**: Hover effects and smooth transitions

## 🤝 Contributing

We welcome contributions to improve the To-Do List App! Here's how you can help:

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes and commit them (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Quality
- Follow the existing code style and formatting
- Ensure all ESLint rules pass (`npm run lint`)
- Test your changes thoroughly
- Update documentation if needed

### Branching Strategy
- `main` - Production-ready code
- `feature/*` - New features and enhancements
- `bugfix/*` - Bug fixes and patches
- `hotfix/*` - Critical production fixes

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Manoranjith.D**

## 🙏 Acknowledgments

- **React Team** - For the amazing React framework
- **Vite Team** - For the fast build tool
- **CSS Modules** - For component-scoped styling
- **ESLint** - For maintaining code quality

## 📞 Contact

For questions, suggestions, or contributions, please feel free to:
- Open an issue on GitHub
- Submit a pull request
- Contact the maintainer

---

**Happy Task Managing! 🎯**
