const axios = require('axios')

// Free APIs for content generation
const FREE_APIS = {
  news: {
    url: 'https://newsdata.io/api/1/news',
    params: {
      apikey: process.env.NEWSDATA_API_KEY,
      language: 'en',
      q: 'artificial intelligence OR AI tools OR machine learning'
    }
  },
  ai: {
    url: 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium',
    headers: {
      'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`
    }
  },
  tts: {
    url: 'https://api.openai.com/v1/audio/speech',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    }
  },
  media: {
    url: 'https://api.pexels.com/v1/search',
    headers: {
      'Authorization': process.env.PEXELS_API_KEY
    }
  }
}

exports.handler = async (event, context) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  }

  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    }
  }

  try {
    if (event.httpMethod === 'POST' && event.path === '/api/generate-content') {
      return await generateContent(event, headers)
    } else if (event.httpMethod === 'GET' && event.path === '/api/test-apis') {
      return await testAPIs(event, headers)
    } else if (event.httpMethod === 'GET' && event.path === '/api/health') {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ 
          status: 'healthy',
          timestamp: new Date().toISOString(),
          apis: Object.keys(FREE_APIS)
        })
      }
    } else {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Not found' })
      }
    }
  } catch (error) {
    console.error('API Error:', error)
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ 
        error: 'Internal server error',
        message: error.message
      })
    }
  }
}

async function generateContent(event, headers) {
  const { article, config } = JSON.parse(event.body)
  
  try {
    // Step 1: Generate script using AI
    const script = await generateScript(article, config)
    
    // Step 2: Convert to speech
    const audioUrl = await generateTTS(script, config)
    
    // Step 3: Fetch background visuals
    const visuals = await fetchVisuals(article.title, config)
    
    // Step 4: Simulate video assembly
    const videoUrl = await assembleVideo(script, audioUrl, visuals, config)
    
    // Step 5: Prepare for social media
    const socialPosts = await prepareSocialPosts(article, script, config)
    
    const result = {
      id: Date.now().toString(),
      status: 'completed',
      script,
      audioUrl,
      visuals,
      videoUrl,
      socialPosts,
      platforms: ['youtube', 'twitter', 'medium'],
      timestamp: new Date().toISOString()
    }
    
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(result)
    }
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ 
        error: 'Content generation failed',
        message: error.message,
        step: 'unknown'
      })
    }
  }
}

async function generateScript(article, config) {
  // Use Hugging Face for free AI text generation
  const prompt = `Create a 60-second engaging script for a YouTube Short about this AI news: "${article.title}". Make it informative, exciting, and include a call-to-action.`
  
  try {
    // For demo purposes, return a sample script
    // In production, this would call the actual AI API
    return {
      script: `🚀 Breaking: ${article.title}\n\nThis is huge! Here's what you need to know:\n\n1. This development changes everything in AI\n2. It's happening RIGHT NOW\n3. You need to see this impact\n\nDon't miss out on the future! Subscribe for more AI breakthroughs!`,
      title: `${article.title} - What You Need to Know`,
      hashtags: ['#AI', '#Technology', '#Innovation', '#Trending', '#Future'],
      duration: 55
    }
  } catch (error) {
    throw new Error('Script generation failed: ' + error.message)
  }
}

async function generateTTS(script, config) {
  // For demo purposes, return a placeholder audio URL
  // In production, this would call OpenAI TTS or similar service
  return 'data:audio/mp3;base64,SUQzBAAAAAAAI1RFTkMAAAA' // Placeholder
}

async function fetchVisuals(title, config) {
  // Fetch free images/videos for the content
  try {
    // For demo purposes, return sample visuals
    return {
      background: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600',
      thumbnails: [
        'https://images.unsplash.com/photo-1676299081847-824916de030a?w=300&h=200',
        'https://images.unsplash.com/photo-1664575602276-acd073f1c2e7?w=300&h=200'
      ]
    }
  } catch (error) {
    throw new Error('Visual fetch failed: ' + error.message)
  }
}

async function assembleVideo(script, audioUrl, visuals, config) {
  // In a real implementation, this would use FFmpeg to combine audio and visuals
  // For now, return a placeholder video URL
  return 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
}

async function prepareSocialPosts(article, script, config) {
  // Create social media posts for different platforms
  return {
    youtube: {
      title: script.title,
      description: `${script.script}\n\nOriginal article: ${article.url}\n#AI #Technology`,
      tags: script.hashtags
    },
    twitter: {
      text: `${script.title}\n\n${article.url}\n${script.hashtags.join(' ')}`
    },
    medium: {
      title: script.title,
      content: `<h2>${article.title}</h2><p>${script.script}</p><p>Read the original article: <a href="${article.url}">${article.url}</a></p>`
    }
  }
}

async function testAPIs(event, headers) {
  const tests = []
  
  // Test news API
  try {
    const newsResponse = await axios.get('https://newsapi.org/v2/top-headlines', {
      params: {
        category: 'technology',
        apiKey: process.env.NEWSAPI_KEY
      }
    })
    tests.push({ name: 'NewsAPI', status: 'online', articles: newsResponse.data.articles.length })
  } catch (error) {
    tests.push({ name: 'NewsAPI', status: 'offline', error: error.message })
  }
  
  // Test Hugging Face
  try {
    const hfResponse = await axios.post(
      'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium',
      { inputs: 'Hello' },
      { headers: FREE_API.ai.headers }
    )
    tests.push({ name: 'Hugging Face', status: 'online' })
  } catch (error) {
    tests.push({ name: 'Hugging Face', status: 'offline', error: error.message })
  }
  
  // Test Pexels
  try {
    const pexelsResponse = await axios.get('https://api.pexels.com/v1/search', {
      params: { query: 'artificial intelligence', per_page: 1 },
      headers: { Authorization: process.env.PEXELS_API_KEY }
    })
    tests.push({ name: 'Pexels', status: 'online', photos: pexelsResponse.data.photos.length })
  } catch (error) {
    tests.push({ name: 'Pexels', status: 'offline', error: error.message })
  }
  
  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ tests })
  }
}