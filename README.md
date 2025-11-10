# AutoTrend AI Agent

A fully automated AI content creation system that fetches trending AI news, generates scripts, creates videos, and publishes to social media platforms. Built with React, Node.js, and deployed on Netlify with free services.

## 🚀 Features

- **Automated Content Pipeline**: From news fetching to video creation
- **Multi-Platform Publishing**: YouTube, Twitter/X, Medium
- **Real-time Activity Tracking**: Monitor all your content creation activities
- **Free API Integration**: Uses only free-tier services
- **Modern Web Interface**: React-based dashboard with dark/light themes
- **Activity Logging**: Complete history with filtering and export

## 🏗️ Architecture

```
Frontend (React + Vite)
├── Dashboard - Real-time pipeline monitoring
├── Activity - Historical data with filtering
└── Configuration - API key management

Backend (Netlify Functions)
├── Content Generation Pipeline
├── API Integration Layer
└── Activity Logging System

External APIs
├── News: NewsAPI, GNews, Reddit
├── AI: OpenAI, Hugging Face, Anthropic
├── TTS: ElevenLabs, OpenAI TTS
├── Media: Pexels, Unsplash, Pixabay
└── Social: YouTube, Twitter, Medium
```

## 🛠️ Setup Guide

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd autotrend-ai-agent
npm install
```

### 2. Get Free API Keys

#### Essential APIs (All have free tiers):

**News Sources:**
- [NewsAPI](https://newsapi.org) - 1000 requests/day free
- [GNews](https://gnews.io) - 100 requests/day free
- [Reddit API](https://www.reddit.com/prefs/apps) - OAuth required

**AI Services:**
- [OpenAI](https://platform.openai.com) - $5 free credit
- [Hugging Face](https://huggingface.co) - Free inference
- [Anthropic](https://console.anthropic.com) - Free tier

**TTS Services:**
- [ElevenLabs](https://elevenlabs.io) - 10,000 characters/month free
- [OpenAI TTS](https://platform.openai.com) - Uses OpenAI credits

**Media APIs:**
- [Pexels](https://www.pexels.com/api) - 200 requests/hour free
- [Unsplash](https://unsplash.com/developers) - 50 requests/hour free
- [Pixabay](https://pixabay.com/api/docs) - 5000 requests/hour free

**Social Media:**
- [YouTube Data API](https://console.developers.google.com) - Quota-based
- [Twitter API v2](https://developer.twitter.com) - Limited free tier
- [Medium API](https://medium.com/developers) - OAuth required

### 3. Environment Configuration

1. Copy `.env.example` to `.env`
2. Fill in your API keys
3. Configure content preferences

```bash
cp .env.example .env
# Edit .env with your API keys
```

### 4. Local Development

```bash
# Start development server
npm run dev

# Test Netlify functions locally (optional)
npm run functions:dev
```

### 5. Deploy to Netlify

1. Push to GitHub
2. Connect repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variables in Netlify dashboard
6. Deploy!

## 📊 Content Pipeline Flow

```
1. Fetch Trending AI News
   ├── Filter by age (< 48 hours)
   └── Select top 6 articles

2. Generate Script & Metadata
   ├── AI-powered script generation
   ├── SEO-optimized titles
   └── Hashtag creation

3. Create Voiceover
   ├── Text-to-Speech conversion
   └── Audio optimization

4. Fetch Background Visuals
   ├── Stock video clips (Pexels)
   └── Image thumbnails (Unsplash)

5. Assemble Video
   ├── FFmpeg video compilation
   ├── Audio synchronization
   └── Quality optimization

6. Publish to Platforms
   ├── YouTube Shorts upload
   ├── Twitter thread creation
   └── Medium article posting

7. Log Activity
   ├── Save to Google Sheets
   ├── Update database
   └── Send notifications
```

## 🆓 Free APIs Reference

### News APIs
| Service | Free Tier | Rate Limit |
|---------|-----------|------------|
| NewsAPI | 1000/day | 1000 requests/day |
| GNews | 100/day | 100 requests/day |
| Reddit | Unlimited | OAuth rate limits |

### AI APIs
| Service | Free Tier | Features |
|---------|-----------|----------|
| OpenAI | $5 credit | GPT-3.5, TTS |
| Hugging Face | Unlimited | Model inference |
| Anthropic | 5K tokens/day | Claude models |

### Media APIs
| Service | Free Tier | Features |
|---------|-----------|----------|
| Pexels | 200/hour | Videos, images |
| Unsplash | 50/hour | High-res images |
| Pixabay | 5000/hour | Videos, images |

### Social Media
| Platform | Free Tier | Quota |
|----------|-----------|-------|
| YouTube | 10K units/day | Upload limit |
| Twitter | Limited | Post limits |
| Medium | Unlimited | Read/write |

## 🎛️ Configuration Options

### Content Settings
- **Frequency**: 1h, 6h, 12h, 24h
- **Max Videos**: 1-10 per day
- **Length**: 30-180 seconds
- **Timestamps**: Include/Exclude
- **Auto-post**: Enable/Disable

### API Settings
- **Primary News**: NewsAPI (recommended)
- **Backup News**: GNews API
- **AI Model**: OpenAI GPT-3.5
- **Voice**: ElevenLabs (free tier)
- **Media**: Pexels videos

## 🔧 Development

### Project Structure
```
src/
├── components/     # Reusable UI components
├── pages/         # Route pages
├── context/       # React context providers
├── utils/         # Helper functions
└── styles/        # Global styles

netlify/functions/
└── api.js         # Serverless API functions
```

### Adding New Features

1. **New Social Platform**:
   - Add platform icon to `getPlatformIcon()`
   - Create platform-specific post formatter
   - Add API integration in `api.js`

2. **New News Source**:
   - Add API configuration to `FREE_APIS`
   - Implement news fetching logic
   - Update rate limiting

3. **New AI Model**:
   - Add model configuration
   - Implement request/response handling
   - Update model selection UI

## 🚀 Performance

### Optimization Features
- **Lazy Loading**: Components load on demand
- **Caching**: API responses cached for efficiency
- **Rate Limiting**: Respects API limits
- **Error Handling**: Graceful failure recovery

### Monitoring
- **Real-time Status**: Live pipeline progress
- **Activity Logs**: Complete audit trail
- **Performance Metrics**: Success rates, timing
- **API Health**: Service status monitoring

## 🔒 Security

- **API Keys**: Encrypted storage
- **Rate Limiting**: Prevents abuse
- **Input Validation**: Sanitizes user input
- **CORS**: Properly configured
- **Environment Variables**: Secure deployment

## 📈 Analytics

### Tracked Metrics
- Content creation success rate
- Platform engagement rates
- API response times
- Error frequencies
- User activity patterns

### Export Options
- CSV download of activity data
- JSON export for integrations
- Google Sheets sync
- Custom report generation

## 🐛 Troubleshooting

### Common Issues

**API Rate Limits**
- Implement request queuing
- Use backup APIs
- Monitor usage patterns

**Video Generation Fails**
- Check FFmpeg installation
- Verify file permissions
- Monitor memory usage

**Social Media Posting**
- Validate API tokens
- Check content policies
- Monitor posting limits

### Debug Mode
Enable detailed logging:
```javascript
localStorage.setItem('debug', 'true')
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 🔗 Resources

- [Netlify Functions Docs](https://docs.netlify.com/functions/overview/)
- [React Documentation](https://reactjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Free API Directory](https://github.com/public-apis/public-apis)

## 💡 Tips

1. **Start Small**: Begin with 1-2 APIs
2. **Monitor Usage**: Track free tier limits
3. **Test Locally**: Verify all integrations
4. **Backup Plans**: Have fallback APIs ready
5. **Error Handling**: Implement robust fallbacks

---

Built with ❤️ using free services and open source technologies.