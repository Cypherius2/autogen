import React, { useState, useMemo } from 'react'
import { Search, Filter, Download, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react'
import { useActivity } from '../context/ActivityContext'
import { formatTimeAgo, formatNumber, getStatusColor, getPlatformIcon } from '../utils/cn'

export default function Activity() {
  const { activities } = useActivity()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')

  const filteredActivities = useMemo(() => {
    return activities.filter(activity => {
      const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (activity.error && activity.error.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesStatus = statusFilter === 'all' || activity.status === statusFilter
      const matchesDate = dateFilter === 'all' || checkDateFilter(activity.timestamp, dateFilter)
      
      return matchesSearch && matchesStatus && matchesDate
    })
  }, [activities, searchTerm, statusFilter, dateFilter])

  const checkDateFilter = (timestamp, filter) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24))
    
    switch (filter) {
      case 'today':
        return diffInDays === 0
      case 'week':
        return diffInDays <= 7
      case 'month':
        return diffInDays <= 30
      default:
        return true
    }
  }

  const exportData = () => {
    const csv = [
      ['Date', 'Title', 'Status', 'Platforms', 'Duration', 'Views', 'Engagement', 'Error'].join(','),
      ...filteredActivities.map(activity => [
        new Date(activity.timestamp).toISOString(),
        `"${activity.title}"`,
        activity.status,
        (activity.platforms || []).join('|'),
        activity.duration || '',
        activity.views || '',
        activity.engagement || '',
        `"${activity.error || ''}"`
      ].join(','))
    ].join('\n')
    
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `autotrend-activity-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-lg">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
            Activity History
          </h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">
            Track all your content creation activities
          </p>
        </div>
        <button 
          onClick={exportData}
          className="btn btn-secondary flex items-center space-x-sm"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          <div>
            <label className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-sm">
              Search
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary-light dark:text-text-secondary-dark" />
              <input
                type="text"
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-sm">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="running">Running</option>
              <option value="failed">Failed</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-sm">
              Date Range
            </label>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
            </select>
          </div>
        </div>
      </div>

      {/* Activity Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-light-surface-secondary dark:bg-dark-surface-secondary border-b border-light-border dark:border-dark-border">
              <tr>
                <th className="text-left p-lg text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                  Content
                </th>
                <th className="text-left p-lg text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                  Status
                </th>
                <th className="text-left p-lg text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                  Platforms
                </th>
                <th className="text-left p-lg text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                  Performance
                </th>
                <th className="text-left p-lg text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                  When
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-border dark:divide-dark-border">
              {filteredActivities.map((activity) => (
                <tr key={activity.id} className="hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary">
                  <td className="p-lg">
                    <div className="max-w-xs">
                      <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark truncate">
                        {activity.title}
                      </p>
                      {activity.error && (
                        <p className="text-xs text-error mt-xs truncate">
                          {activity.error}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="p-lg">
                    <div className="flex items-center space-x-xs">
                      {activity.status === 'completed' && <CheckCircle className="w-4 h-4 text-success" />}
                      {activity.status === 'failed' && <XCircle className="w-4 h-4 text-error" />}
                      {activity.status === 'running' && <Clock className="w-4 h-4 text-warning" />}
                      <span className={`status-badge status-${getStatusColor(activity.status)}`}>
                        {activity.status}
                      </span>
                    </div>
                  </td>
                  <td className="p-lg">
                    <div className="flex items-center space-x-xs">
                      {(activity.platforms || []).map((platform) => (
                        <span key={platform} title={platform} className="text-lg">
                          {getPlatformIcon(platform)}
                        </span>
                      ))}
                      {(!activity.platforms || activity.platforms.length === 0) && (
                        <span className="text-text-secondary-light dark:text-text-secondary-dark text-sm">-</span>
                      )}
                    </div>
                  </td>
                  <td className="p-lg">
                    <div className="space-y-xs">
                      {activity.views && (
                        <div className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                          {formatNumber(activity.views)} views
                        </div>
                      )}
                      {activity.engagement && (
                        <div className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                          {activity.engagement} engagement
                        </div>
                      )}
                      {activity.duration && (
                        <div className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                          {activity.duration}s duration
                        </div>
                      )}
                      {(!activity.views && !activity.engagement && !activity.duration) && (
                        <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">-</span>
                      )}
                    </div>
                  </td>
                  <td className="p-lg">
                    <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      {formatTimeAgo(activity.timestamp)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredActivities.length === 0 && (
          <div className="text-center py-xxl">
            <Filter className="w-12 h-12 mx-auto mb-md text-text-secondary-light dark:text-text-secondary-dark" />
            <p className="text-text-secondary-light dark:text-text-secondary-dark">
              No activities found matching your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}