import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Activity from './pages/Activity'
import Configuration from './pages/Configuration'
import { ThemeProvider } from './context/ThemeContext'
import { ActivityProvider } from './context/ActivityContext'
import './index.css'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark'
    setTheme(savedTheme)
    document.documentElement.className = savedTheme
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.className = newTheme
  }

  return (
    <ThemeProvider>
      <ActivityProvider>
        <Router>
          <div className="min-h-screen bg-light-page dark:bg-dark-page">
            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
              <div 
                className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                onClick={() => setSidebarOpen(false)}
              />
            )}

            {/* Sidebar */}
            <Sidebar 
              isOpen={sidebarOpen} 
              onClose={() => setSidebarOpen(false)} 
            />

            {/* Main content */}
            <div className="lg:pl-60">
              {/* Top bar */}
              <header className="sticky top-0 z-30 bg-light-surface-primary/95 dark:bg-dark-surface-primary/95 backdrop-blur-sm border-b border-light-border dark:border-dark-border">
                <div className="flex items-center justify-between px-lg py-sm">
                  <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="lg:hidden p-2 rounded-md hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                  
                  <div className="flex items-center space-x-sm">
                    <h1 className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark">
                      AutoTrend AI Agent
                    </h1>
                  </div>

                  <div className="flex items-center space-x-sm">
                    <button
                      onClick={toggleTheme}
                      className="p-2 rounded-md hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary transition-colors"
                    >
                      {theme === 'dark' ? (
                        <Sun className="w-5 h-5 text-text-secondary-light dark:text-text-secondary-dark" />
                      ) : (
                        <Moon className="w-5 h-5 text-text-secondary-light dark:text-text-secondary-dark" />
                      )}
                    </button>
                  </div>
                </div>
              </header>

              {/* Page content */}
              <main className="p-lg">
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/activity" element={<Activity />} />
                  <Route path="/configuration" element={<Configuration />} />
                </Routes>
              </main>
            </div>
          </div>
        </Router>
      </ActivityProvider>
    </ThemeProvider>
  )
}

export default App