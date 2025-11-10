import React, { useState } from 'react'
import { Play, Loader2 } from 'lucide-react'
import { useActivity } from '../context/ActivityContext'

export default function CreateContent() {
  const { isRunning, startPipeline } = useActivity()
  const [showConfirmation, setShowConfirmation] = useState(false)

  const handleStart = async () => {
    if (isRunning) return
    
    try {
      const pipelineId = await startPipeline()
      setShowConfirmation(false)
      
      // Simulate pipeline steps
      const steps = [
        { step: 'fetching_news', progress: 14, name: 'Fetching trending AI news...' },
        { step: 'generate_script', progress: 28, name: 'Generating script and metadata...' },
        { step: 'generate_tts', progress: 42, name: 'Creating voiceover...' },
        { step: 'fetch_visuals', progress: 56, name: 'Fetching background visuals...' },
        { step: 'assemble_video', progress: 70, name: 'Assembling video...' },
        { step: 'publish_content', progress: 85, name: 'Publishing to platforms...' },
        { step: 'log_activity', progress: 100, name: 'Logging activity...' }
      ]

      // Simulate the pipeline progression
      for (const { step, progress, name } of steps) {
        await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000))
        // Update would happen through the context in a real implementation
      }

    } catch (error) {
      console.error('Pipeline failed:', error)
    }
  }

  return (
    <div className="flex items-center space-x-sm">
      <button
        onClick={() => setShowConfirmation(true)}
        disabled={isRunning}
        className={`btn btn-primary flex items-center space-x-sm ${
          isRunning ? 'opacity-50 cursor-not-allowed' : 'hover:glow'
        }`}
      >
        {isRunning ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Running...</span>
          </>
        ) : (
          <>
            <Play className="w-4 h-4" />
            <span>Create Content</span>
          </>
        )}
      </button>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-sm">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowConfirmation(false)} />
          <div className="relative bg-light-surface-primary dark:bg-dark-surface-primary rounded-lg p-lg max-w-md w-full">
            <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark mb-md">
              Start Content Generation
            </h3>
            <p className="text-text-secondary-light dark:text-text-secondary-dark mb-lg">
              This will create new content based on trending AI news. The process typically takes 2-5 minutes and will automatically publish to your connected platforms.
            </p>
            <div className="flex items-center justify-end space-x-sm">
              <button
                onClick={() => setShowConfirmation(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleStart}
                className="btn btn-primary"
              >
                Start Pipeline
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}