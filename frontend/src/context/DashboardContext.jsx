import React, { createContext, useContext, useState, useEffect } from 'react';
import { getDashboardConfig, saveDashboardConfig } from '../services/api';

const DashboardContext = createContext();

const STORAGE_KEY = 'dashboard_config';

export const DashboardProvider = ({ children }) => {
  const [savedLayout, setSavedLayout] = useState([]);
  const [savedWidgets, setSavedWidgets] = useState([]);
  const [dateFilter, setDateFilter] = useState('all');

  // Load config from API (with local fallback)
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await getDashboardConfig();
        const config = res.data;
        setSavedLayout(config.layout || []);
        setSavedWidgets(config.widgets || []);
      } catch (err) {
        console.error('Failed to load dashboard config from server, using local fallback', err);
        try {
          const stored = localStorage.getItem(STORAGE_KEY);
          if (stored) {
            const parsed = JSON.parse(stored);
            setSavedLayout(parsed.layout || []);
            setSavedWidgets(parsed.widgets || []);
          }
        } catch (e) {
          console.error('Failed to load dashboard config:', e);
        }
      }
    };
    fetchConfig();
  }, []);

  const saveConfiguration = async (layout, widgets) => {
    const config = { layout, widgets };
    setSavedLayout(layout);
    setSavedWidgets(widgets);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    try {
      await saveDashboardConfig(config);
    } catch (err) {
      console.error('Failed to persist dashboard config to server:', err);
    }
  };

  return (
    <DashboardContext.Provider
      value={{
        savedLayout,
        savedWidgets,
        saveConfiguration,
        dateFilter,
        setDateFilter,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error('useDashboard must be used inside DashboardProvider');
  return ctx;
};

export default DashboardContext;
