import React, { createContext, useContext, useState, useEffect } from 'react'

const ActivityContext = createContext()

export const useActivity = () => {
  const context = useContext(ActivityContext)
  if (!context) {
    throw new Error('useActivity must be used within an ActivityProvider')
  }
  return context
}

const initialActivities = [
  {
    id: '1',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    title: 'AI Breakthrough in Quantum Computing',
    status: 'completed',
    platforms: ['youtube', 'twitter', 'medium'],
    duration: 45,
    views: 1250,
    engagement: 89
  },
  {
    id: '2', 
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    title: 'New OpenAI Model Release Analysis',
    status: 'completed',
    platforms: ['youtube', 'twitter', 'medium'],
    duration: 52,
    views: 2100,
    engagement: 156
  },
  {
    id: '3',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    title: 'Google's Latest AI Development',
    status: 'failed',
    platforms: ['youtube'],
    error: 'TTS generation failed'
  }
]

export const ActivityProvider = ({ children }) => {
  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem('autotrend-activities')
    return saved ? JSON.parse(saved) : initialActivities
  })

  const [currentPipeline, setCurrentPipeline] = useState(null)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    localStorage.setItem('autotrend-activities', JSON.stringify(activities))
  }, [activities])

  const addActivity = (activity) => {
    const newActivity = {
      id: Date.now().toString(),
      timestamp: new Date(),
      ...activity
    }
    setActivities(prev => [newActivity, ...prev])
    return newActivity.id
  }

  const updateActivity = (id, updates) => {
    setActivities(prev => prev.map(activity => 
      activity.id === id ? { ...activity, ...updates } : activity
    ))
  }

  const startPipeline = async () => {
    if (isRunning) return null
    
    setIsRunning(true)
    const pipelineId = addActivity({
      title: 'Generating new content...',
      status: 'running',
      platforms: [],
      steps: []
    })

    setCurrentPipeline({
      id: pipelineId,
      currentStep: 'fetching_news',
      progress: 0,
      stepName: 'Fetching trending AI news',
      startTime: new Date()
    })

    return pipelineId
  }

  const updatePipeline = (step, progress, stepName) => {
    setCurrentPipeline(prev => ({
      ...prev,
      currentStep: step,
      progress,
      stepName
    }))
  }

  const completePipeline = (result) => {
    if (currentPipeline) {
      updateActivity(currentPipeline.id, {
        status: 'completed',
        platforms: result.platforms || [],
        ...result
      })
    }
    setCurrentPipeline(null)
    setIsRunning(false)
  }

  const failPipeline = (error) => {
    if (currentPipeline) {
      updateActivity(currentPipeline.id, {
        status: 'failed',
        error: error.message || 'Pipeline failed'
      })
    }
    setCurrentPipeline(null)
    setIsRunning(false)
  }

  const getActivityStats = () => {
    const total = activities.length
    const completed = activities.filter(a => a.status === 'completed').length
    const failed = activities.filter(a => a.status === 'failed').length
    const running = activities.filter(a => a.status === 'running').length
    
    return { total, completed, failed, running, successRate: total > 0 ? (completed / total * 100) : 0 }
  }

  const value = {
    activities,
    currentPipeline,
    isRunning,
    addActivity,
    updateActivity,
    startPipeline,
    updatePipeline,
    completePipeline,
    failPipeline,
    getActivityStats
  }

  return (
    <ActivityContext.Provider value={value}>
      {children}
    </ActivityContext.Provider>
  )
}