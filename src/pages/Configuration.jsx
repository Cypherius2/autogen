import React, { useState } from 'react'
import { Save, Eye, EyeOff, CheckCircle, XCircle, AlertCircle, Key, Globe, Video, MessageSquare } from 'lucide-react'

export default function Configuration() {
  const [showApiKeys, setShowApiKeys] = useState({})
  const [config, setConfig] = useState({
    // News APIs
    newsApiKey: '',
    gnewsApiKey: '',
    redditClientId: '',
    redditClientSecret: '',
    
    // AI APIs
    openaiApiKey: '',
    huggingfaceApiKey: '',
    anthropicApiKey: '',
    
    // TTS APIs
    elevenlabsApiKey: '',
    elevenlabsVoiceId: 'pNInz6obpgDQGcFmaJgB', // Default voice
    openaiVoice: 'alloy',
    
    // Video APIs
    pexelsApiKey: '',
    unsplashAccessKey: '',
    pixabayApiKey: '',
    
    // Social Media APIs
    youtubeApiKey: '',
    twitterApiKey: '',
    twitterApiSecret: '',
    twitterAccessToken: '',
    twitterAccessTokenSecret: '',
    mediumToken: '',
    
    // Analytics
    googleSheetsSpreadsheetId: '',
    
    // Settings
    autoPost: false,
    contentFrequency: '6h',
    maxVideosPerDay: 3,
    preferredLength: 60,
    includeTimestamps: true,
    addAffiliateLink: false,
    affiliateLink: ''
  })

  const [saveStatus, setSaveStatus] = useState(null)

  const handleInputChange = (key, value) => {
    setConfig(prev => ({ ...prev, [key]: value }))
  }

  const toggleApiKeyVisibility = (key) => {
    setShowApiKeys(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const testConnection = async (service, apiKey) => {
    // Simulate API connection test
    setSaveStatus(`Testing ${service}...`)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setSaveStatus(null)
    
    // Show test result
    const success = Math.random() > 0.3 // 70% success rate for demo
    setSaveStatus(success ? `${service} connected successfully` : `Failed to connect to ${service}`)
    setTimeout(() => setSaveStatus(null), 3000)
  }

  const saveConfiguration = () => {
    localStorage.setItem('autotrend-config', JSON.stringify(config))
    setSaveStatus('Configuration saved successfully')
    setTimeout(() => setSaveStatus(null), 3000)
  }

  const apiConfig = [
    {
      title: 'News Sources',
      icon: Globe,
      items: [
        { key: 'newsApiKey', label: 'NewsAPI Key', placeholder: 'Your NewsAPI key', description: 'For fetching trending AI news' },
        { key: 'gnewsApiKey', label: 'GNews API Key', placeholder: 'Your GNews API key', description: 'Alternative news source' },
        { key: 'redditClientId', label: 'Reddit Client ID', placeholder: 'Your Reddit app client ID', description: 'For Reddit trending content' },
        { key: 'redditClientSecret', label: 'Reddit Client Secret', placeholder: 'Your Reddit app client secret', description: 'Reddit API authentication' }
      ]
    },
    {
      title: 'AI Services',
      icon: Key,
      items: [
        { key: 'openaiApiKey', label: 'OpenAI API Key', placeholder: 'Your OpenAI API key', description: 'For script generation and TTS' },
        { key: 'huggingfaceApiKey', label: 'Hugging Face Token', placeholder: 'Your Hugging Face token', description: 'Free AI model access' },
        { key: 'anthropicApiKey', label: 'Anthropic API Key', placeholder: 'Your Anthropic API key', description: 'Alternative AI model provider' }
      ]
    },
    {
      title: 'TTS & Voice',
      icon: MessageSquare,
      items: [
        { key: 'elevenlabsApiKey', label: 'ElevenLabs API Key', placeholder: 'Your ElevenLabs API key', description: 'High-quality voice generation' },
        { key: 'elevenlabsVoiceId', label: 'ElevenLabs Voice ID', placeholder: 'Voice ID (default: pNInz6obpgDQGcFmaJgB)', description: 'Voice model for TTS' },
        { key: 'openaiVoice', label: 'OpenAI Voice', placeholder: 'alloy, echo, fable, onyx, nova, shimmer', description: 'OpenAI TTS voice selection' }
      ]
    },
    {
      title: 'Video & Media',
      icon: Video,
      items: [
        { key: 'pexelsApiKey', label: 'Pexels API Key', placeholder: 'Your Pexels API key', description: 'Background video clips' },
        { key: 'unsplashAccessKey', label: 'Unsplash Access Key', placeholder: 'Your Unsplash access key', description: 'Stock images and photos' },
        { key: 'pixabayApiKey', label: 'Pixabay API Key', placeholder: 'Your Pixabay API key', description: 'Alternative media source' }
      ]
    },
    {
      title: 'Social Media',
      icon: Globe,
      items: [
        { key: 'youtubeApiKey', label: 'YouTube API Key', placeholder: 'Your YouTube API key', description: 'For video uploads' },
        { key: 'twitterApiKey', label: 'Twitter API Key', placeholder: 'Your Twitter API key', description: 'For Twitter posting' },
        { key: 'twitterApiSecret', label: 'Twitter API Secret', placeholder: 'Your Twitter API secret', description: 'Twitter API authentication' },
        { key: 'mediumToken', label: 'Medium Token', placeholder: 'Your Medium integration token', description: 'For Medium publishing' }
      ]
    }
  ]

  return (
    <div className="space-y-lg">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
            Configuration
          </h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">
            Manage your API keys and settings
          </p>
        </div>
        <button 
          onClick={saveConfiguration}
          className="btn btn-primary flex items-center space-x-sm"
        >
          <Save className="w-4 h-4" />
          <span>Save Configuration</span>
        </button>
      </div>

      {/* Save Status */}
      {saveStatus && (
        <div className={`p-md rounded-md flex items-center space-x-sm ${
          saveStatus.includes('success') || saveStatus.includes('saved') 
            ? 'bg-success/10 text-success' 
            : saveStatus.includes('Failed') 
            ? 'bg-error/10 text-error' 
            : 'bg-info/10 text-info'
        }`}>
          {saveStatus.includes('success') || saveStatus.includes('saved') ? (
            <CheckCircle className="w-4 h-4" />
          ) : saveStatus.includes('Failed') ? (
            <XCircle className="w-4 h-4" />
          ) : (
            <AlertCircle className="w-4 h-4" />
          )}
          <span>{saveStatus}</span>
        </div>
      )}

      {/* API Configuration */}
      <div className="space-y-lg">
        {apiConfig.map((section) => (
          <div key={section.title} className="card">
            <div className="flex items-center space-x-sm mb-lg">
              <section.icon className="w-5 h-5 text-primary-500" />
              <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
                {section.title}
              </h3>
            </div>
            
            <div className="space-y-md">
              {section.items.map((item) => (
                <div key={item.key}>
                  <div className="flex items-center justify-between mb-sm">
                    <label className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      {item.label}
                    </label>
                    <div className="flex items-center space-x-sm">
                      <button
                        onClick={() => testConnection(item.label, config[item.key])}
                        className="text-xs text-primary-500 hover:text-primary-700"
                      >
                        Test
                      </button>
                      <button
                        onClick={() => toggleApiKeyVisibility(item.key)}
                        className="text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark"
                      >
                        {showApiKeys[item.key] ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  <input
                    type={showApiKeys[item.key] ? 'text' : 'password'}
                    value={config[item.key]}
                    onChange={(e) => handleInputChange(item.key, e.target.value)}
                    placeholder={item.placeholder}
                    className="input w-full"
                  />
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-xs">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Settings */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark mb-lg">
            Content Settings
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <div>
              <label className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-sm">
                Content Frequency
              </label>
              <select
                value={config.contentFrequency}
                onChange={(e) => handleInputChange('contentFrequency', e.target.value)}
                className="input"
              >
                <option value="1h">Every Hour</option>
                <option value="6h">Every 6 Hours</option>
                <option value="12h">Every 12 Hours</option>
                <option value="24h">Daily</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-sm">
                Max Videos Per Day
              </label>
              <input
                type="number"
                value={config.maxVideosPerDay}
                onChange={(e) => handleInputChange('maxVideosPerDay', parseInt(e.target.value))}
                min="1"
                max="10"
                className="input"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-sm">
                Preferred Video Length (seconds)
              </label>
              <input
                type="number"
                value={config.preferredLength}
                onChange={(e) => handleInputChange('preferredLength', parseInt(e.target.value))}
                min="30"
                max="180"
                className="input"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-sm">
                Include Timestamps
              </label>
              <input
                type="checkbox"
                checked={config.includeTimestamps}
                onChange={(e) => handleInputChange('includeTimestamps', e.target.checked)}
                className="rounded border-light-border dark:border-dark-border"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}