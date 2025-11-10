import React from 'react'
import { Play, Pause, Activity, TrendingUp, Clock, CheckCircle } from 'lucide-react'
import { useActivity } from '../context/ActivityContext'
import { formatTimeAgo, formatNumber } from '../utils/cn'
import PipelineStatus from '../components/PipelineStatus'
import QuickStats from '../components/QuickStats'
import RecentActivity from '../components/RecentActivity'
import CreateContent from '../components/CreateContent'

export default function Dashboard() {
  const { getActivityStats } = useActivity()
  const stats = getActivityStats()

  return (
    <div className="space-y-lg">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
            Dashboard
          </h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">
            Monitor your AI content creation pipeline
          </p>
        </div>
        <CreateContent />
      </div>

      {/* Quick Stats */}
      <QuickStats stats={stats} />

      {/* Pipeline Status */}
      <PipelineStatus />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>

        {/* Performance Overview */}
        <div className="space-y-lg">
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark mb-lg">
              Performance Overview
            </h3>
            <div className="space-y-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-sm">
                  <div className="w-2 h-2 rounded-full bg-success"></div>
                  <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                    Success Rate
                  </span>
                </div>
                <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                  {stats.successRate.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-light-surface-secondary dark:bg-dark-surface-secondary rounded-full h-2">
                <div 
                  className="bg-success h-2 rounded-full transition-all duration-300"
                  style={{ width: `${stats.successRate}%` }}
                />
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark mb-lg">
              System Status
            </h3>
            <div className="space-y-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                  API Connections
                </span>
                <div className="flex items-center space-x-xs">
                  <div className="w-2 h-2 rounded-full bg-success"></div>
                  <span className="text-xs text-success">Online</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                  AI Models
                </span>
                <div className="flex items-center space-x-xs">
                  <div className="w-2 h-2 rounded-full bg-success"></div>
                  <span className="text-xs text-success">Ready</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                  Content Pipeline
                </span>
                <div className="flex items-center space-x-xs">
                  <div className="w-2 h-2 rounded-full bg-warning"></div>
                  <span className="text-xs text-warning">Processing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}