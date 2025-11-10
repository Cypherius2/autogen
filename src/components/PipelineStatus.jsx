import React from 'react'
import { useActivity } from '../context/ActivityContext'
import { Play, Pause } from 'lucide-react'

export default function PipelineStatus() {
  const { currentPipeline, isRunning, startPipeline } = useActivity()

  if (!currentPipeline && !isRunning) {
    return (
      <div className="card">
        <div className="text-center py-xxl">
          <div className="w-16 h-16 mx-auto mb-md bg-light-surface-secondary dark:bg-dark-surface-secondary rounded-full flex items-center justify-center">
            <Play className="w-8 h-8 text-text-secondary-light dark:text-text-secondary-dark" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark mb-sm">
            Ready to Create Content
          </h3>
          <p className="text-text-secondary-light dark:text-text-secondary-dark mb-lg">
            Click the button above to start generating new AI content
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-lg">
        <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
          {isRunning ? 'Pipeline Running' : 'Pipeline Complete'}
        </h3>
        <div className="flex items-center space-x-xs">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
          <span className="text-sm text-success">
            {isRunning ? 'Active' : 'Completed'}
          </span>
        </div>
      </div>

      {currentPipeline && (
        <div className="space-y-md">
          <div>
            <div className="flex items-center justify-between mb-sm">
              <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                {currentPipeline.stepName}
              </span>
              <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                {currentPipeline.progress}%
              </span>
            </div>
            <div className="w-full bg-light-surface-secondary dark:bg-dark-surface-secondary rounded-full h-2">
              <div 
                className="bg-primary-500 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${currentPipeline.progress}%` }}
              />
            </div>
          </div>

          {/* Pipeline Steps */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-sm mt-lg">
            {[
              { key: 'fetching_news', name: 'Fetch News', step: 1 },
              { key: 'generate_script', name: 'Generate Script', step: 2 },
              { key: 'generate_tts', name: 'Create Audio', step: 3 },
              { key: 'fetch_visuals', name: 'Get Visuals', step: 4 },
              { key: 'assemble_video', name: 'Assemble Video', step: 5 },
              { key: 'publish_content', name: 'Publish', step: 6 },
              { key: 'log_activity', name: 'Log Activity', step: 7 }
            ].map((item, index) => {
              const isCompleted = currentPipeline.progress > ((index + 1) * 100 / 7)
              const isCurrent = currentPipeline.currentStep === item.key
              
              return (
                <div 
                  key={item.key}
                  className={`p-sm rounded-md border ${
                    isCompleted 
                      ? 'bg-success/10 border-success/20' 
                      : isCurrent
                      ? 'bg-primary-500/10 border-primary-500/20'
                      : 'bg-light-surface-secondary dark:bg-dark-surface-secondary border-light-border dark:border-dark-border'
                  }`}
                >
                  <div className="text-center">
                    <div className={`w-6 h-6 mx-auto mb-xs rounded-full flex items-center justify-center text-xs font-medium ${
                      isCompleted 
                        ? 'bg-success text-white' 
                        : isCurrent
                        ? 'bg-primary-500 text-white animate-pulse'
                        : 'bg-text-secondary-light dark:bg-text-secondary-dark text-white'
                    }`}>
                      {isCompleted ? '✓' : item.step}
                    </div>
                    <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                      {item.name}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}