import React from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, MoreVertical, CheckCircle, XCircle, Clock, Play } from 'lucide-react'
import { useActivity } from '../context/ActivityContext'
import { formatTimeAgo, getStatusColor, getPlatformIcon } from '../utils/cn'

export default function RecentActivity() {
  const { activities } = useActivity()
  const recentActivities = activities.slice(0, 10)

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-success" />
      case 'failed':
        return <XCircle className="w-4 h-4 text-error" />
      case 'running':
        return <Play className="w-4 h-4 text-warning animate-pulse" />
      default:
        return <Clock className="w-4 h-4 text-text-secondary-light dark:text-text-secondary-dark" />
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-lg">
        <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
          Recent Activity
        </h3>
        <Link 
          to="/activity" 
          className="text-sm text-primary-500 hover:text-primary-700 transition-colors"
        >
          View all →
        </Link>
      </div>

      <div className="space-y-sm">
        {recentActivities.map((activity) => (
          <div 
            key={activity.id}
            className="flex items-center justify-between p-md rounded-md hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-sm mb-xs">
                {getStatusIcon(activity.status)}
                <h4 className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark truncate">
                  {activity.title}
                </h4>
              </div>
              
              <div className="flex items-center space-x-sm text-xs text-text-secondary-light dark:text-text-secondary-dark">
                <span>{formatTimeAgo(activity.timestamp)}</span>
                {activity.platforms && activity.platforms.length > 0 && (
                  <>
                    <span>•</span>
                    <div className="flex items-center space-x-xs">
                      {activity.platforms.map((platform) => (
                        <span key={platform} title={platform}>
                          {getPlatformIcon(platform)}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {activity.error && (
                <p className="text-xs text-error mt-xs">
                  {activity.error}
                </p>
              )}
            </div>

            <div className="flex items-center space-x-sm">
              <span className={`status-badge status-${getStatusColor(activity.status)}`}>
                {activity.status}
              </span>
              <button className="p-1 rounded hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {recentActivities.length === 0 && (
        <div className="text-center py-xxl">
          <Activity className="w-12 h-12 mx-auto mb-md text-text-secondary-light dark:text-text-secondary-dark" />
          <p className="text-text-secondary-light dark:text-text-secondary-dark">
            No activity yet. Start creating content to see results here.
          </p>
        </div>
      )}
    </div>
  )
}