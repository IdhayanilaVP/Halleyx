import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardProvider } from './context/DashboardContext';
import Navbar from './components/Layout/Navbar';
import DashboardPage from './pages/Dashboard/DashboardPage';
import CustomerOrdersPage from './pages/CustomerOrders/CustomerOrdersPage';
import DashboardConfigPage from './pages/DashboardConfig/DashboardConfigPage';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('App rendering error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6">
          <div className="max-w-xl bg-slate-800 border border-red-500 p-6 rounded-xl shadow-lg">
            <h1 className="text-2xl font-bold text-red-300 mb-2">Something went wrong</h1>
            <p className="text-slate-200 mb-4">The app encountered a rendering error. Please refresh or check the console.</p>
            <pre className="text-xs text-slate-200 bg-slate-900 p-3 rounded-md overflow-auto">{String(this.state.error)}</pre>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  return (
    <DashboardProvider>
      <AppErrorBoundary>
        <BrowserRouter>
          <div className="min-h-screen relative bg-slate-950 text-slate-100 overflow-x-hidden">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(59,130,246,0.15),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(236,72,153,0.12),transparent_40%)]"></div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.9),rgba(15,23,42,0.96))]"></div>
            <Navbar />
            <main className="pt-20 relative z-10">
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/orders" element={<CustomerOrdersPage />} />
                <Route path="/dashboard-config" element={<DashboardConfigPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </AppErrorBoundary>
    </DashboardProvider>
  );
}

export default App;
