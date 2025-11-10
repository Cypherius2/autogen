import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Activity, 
  Settings, 
  Zap,
  X
} from 'lucide-react'
import { cn } from '../utils/cn'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Activity', href: '/activity', icon: Activity },
  { name: 'Configuration', href: '/configuration', icon: Settings },
]

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation()

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-60 lg:flex-col">
        <div className="flex flex-col flex-grow bg-light-surface-primary dark:bg-dark-surface-primary border-r border-light-border dark:border-dark-border overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-lg py-sm">
            <div className="flex items-center space-x-sm">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
                  AutoTrend AI
                </h1>
                <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                  Content Agent
                </p>
              </div>
            </div>
          </div>
          
          <nav className="mt-lg flex-1 px-sm">
            <ul className="space-y-xs">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={cn(
                        'flex items-center px-md py-3 text-sm font-medium rounded-md transition-colors',
                        isActive
                          ? 'bg-primary-500 text-white'
                          : 'text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary'
                      )}
                    >
                      <item.icon className="mr-md w-5 h-5" />
                      {item.name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile sidebar */}
      <div className={cn(
        'lg:hidden fixed inset-y-0 left-0 z-50 w-60 bg-light-surface-primary dark:bg-dark-surface-primary border-r border-light-border dark:border-dark-border transform transition-transform duration-300 ease-in-out',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex items-center justify-between px-lg py-sm border-b border-light-border dark:border-dark-border">
          <div className="flex items-center space-x-sm">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
                AutoTrend AI
              </h1>
              <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                Content Agent
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="mt-lg flex-1 px-sm">
          <ul className="space-y-xs">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    onClick={onClose}
                    className={cn(
                      'flex items-center px-md py-3 text-sm font-medium rounded-md transition-colors',
                      isActive
                        ? 'bg-primary-500 text-white'
                        : 'text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary'
                    )}
                  >
                    <item.icon className="mr-md w-5 h-5" />
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </>
  )
}