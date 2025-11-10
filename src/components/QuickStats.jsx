import React from 'react'
import { TrendingUp, Activity, Clock, CheckCircle } from 'lucide-react'
import { formatNumber } from '../utils/cn'

export default function QuickStats({ stats }) {
  const statCards = [
    {
      title: 'Total Content',
      value: formatNumber(stats.total),
      icon: Activity,
      color: 'text-primary-500',
      bgColor: 'bg-primary-500/10'
    },
    {
      title: 'Success Rate',
      value: `${stats.successRate.toFixed(1)}%`,
      icon: TrendingUp,
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      title: 'Currently Running',
      value: stats.running,
      icon: Clock,
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      title: 'Completed Today',
      value: formatNumber(stats.completed),
      icon: CheckCircle,
      color: 'text-info',
      bgColor: 'bg-info/10'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
      {statCards.map((stat, index) => (
        <div key={index} className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                {stat.title}
              </p>
              <p className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark mt-sm">
                {stat.value}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}