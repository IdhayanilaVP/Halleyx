# Halleyx

A modern dashboard builder application built with React and Node.js, featuring customizable widgets, real-time data visualization, and a flexible backend for managing dashboard configurations and orders.

## Features

- **Interactive Dashboard**: Build and customize dashboards with drag-and-drop widgets
- **Multiple Chart Types**: Support for area charts, bar charts, line charts, pie charts, scatter plots, KPI cards, and data tables
- **Order Management**: Customer order tracking and management system
- **Dashboard Configuration**: Flexible settings panel for widget customization
- **Responsive Design**: Built with Tailwind CSS for modern, responsive UI
- **Real-time Updates**: Backend with auto-restart for development

## Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Chart.js/Recharts** - Data visualization (via widgets)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** (in-memory for dev) - Database
- **Mongoose** - ODM for MongoDB

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm (comes with Node.js)

### Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/IdhayanilaVP/Halleyx.git
   cd Halleyx
   ```

2. Run the full setup script (installs dependencies and starts servers):
   ```bash
   # On Windows
   .\run.ps1
   
   # Or using the batch file
   run.cmd
   ```

   This will:
   - Install dependencies for root, backend, and frontend
   - Start both backend (port 5000) and frontend (port 5173) servers

### Manual Setup (Alternative)
If you prefer manual setup:

1. Install root dependencies:
   ```bash
   npm install
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   cd ..
   ```

3. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. Start the application:
   ```bash
   npm start
   ```

## Usage

- **Frontend**: http://localhost:5173 (or 5174 if 5173 is in use)
- **Backend API**: http://localhost:5000 (or 5001 if 5000 is in use)

### Available Pages
- **Dashboard**: Main dashboard with customizable widgets
- **Dashboard Config**: Configure dashboard settings and widgets
- **Customer Orders**: View and manage customer orders

## Development

### Project Structure
```
Halleyx/
├── api/                    # API endpoints
├── backend/               # Node.js backend
│   ├── controllers/       # Route controllers
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   └── server.js         # Main server file
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── widgets/      # Dashboard widgets
│   │   └── services/     # API services
│   └── vite.config.js    # Vite configuration
├── run.cmd               # Windows batch runner
├── run.ps1               # PowerShell setup script
└── package.json          # Root package.json
```

### Scripts
- `npm start` - Start both backend and frontend
- `npm run backend:dev` - Start backend only
- `npm run frontend:dev` - Start frontend only

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions or issues, please open an issue on GitHub.