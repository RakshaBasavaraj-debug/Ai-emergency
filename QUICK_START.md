# ResQNet AI Medical Assistant - Quick Start Guide

## 🚀 Getting Started

### For Users
1. **Open the Application**
   - Load the ResQNet application in your browser
   - You'll see a red floating button in the bottom-right corner (💬 icon)

2. **Start Chatting**
   - Click the button to open the chat window
   - Type your medical question or click a quick reply
   - Get instant first aid guidance

3. **Emergency Situations**
   - For life-threatening emergencies: **Call 108 immediately**
   - Press the SOS button on the Emergency tab
   - Our system will alert nearest ambulance and hospitals

### For Developers

#### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

#### Project Structure
```
src/
├── components/
│   ├── ChatBot.tsx          # Main chatbot component
│   └── MapView.tsx          # Hospital map view
├── utils/
│   ├── medicalKnowledgeBase.ts    # Medical information database
│   ├── chatbotConfig.ts           # Configuration settings
│   └── cn.ts                       # Utility functions
├── App.tsx                  # Main application
├── main.tsx                 # Entry point
└── index.css               # Global styles
```

#### Key Files
1. **ChatBot.tsx** - The main chatbot component
   - Handles user messages
   - Generates bot responses
   - Manages UI state

2. **medicalKnowledgeBase.ts** - Medical information
   - 16+ medical topics
   - Emergency hotlines
   - Medication information

3. **chatbotConfig.ts** - Configuration
   - UI settings
   - Colors and styling
   - Timing and behavior

## 📋 Features Overview

### 1. Medical Topics Coverage
| Topic | Keywords | Severity |
|-------|----------|----------|
| Emergency Response | emergency, sos, urgent | Critical |
| CPR & Heart Attack | cpr, heart attack, cardiac | Critical |
| First Aid Bleeding | bleed, cut, wound | High |
| Burn Treatment | burn, fire, scald | High |
| Choking Emergency | chok, can't breathe | Critical |
| Fractures & Sprains | fracture, broken, sprain | High |
| Poisoning & Overdose | poison, overdose, toxic | Critical |
| Stroke Emergency | stroke, facial droop, weakness | Critical |
| Diabetic Emergency | diabetes, blood sugar, glucose | High |
| Allergic Reactions | allergy, anaphylaxis, epipen | High |
| Drowning | drown, water rescue | Critical |
| Seizures | seizure, convulsion, epilepsy | High |
| Hospital Search | hospital, bed, icu, nearest | High |
| Family Contacts | family, contact, emergency contact | Medium |

### 2. UI Components
- **Floating Chat Button** - Always accessible
- **Chat Window** - 420x600px (responsive)
- **Message Display** - User and bot messages
- **Quick Reply Buttons** - Ready-made responses
- **Typing Indicator** - Visual feedback
- **Input Area** - Text input with send button

### 3. Smart Features
- ✨ Context-aware keyword matching
- 🎨 Rich HTML formatting
- 📱 Responsive design
- 🔊 Emoji support
- ⚡ Fast response time (800ms)
- 📊 Auto-scrolling to latest message
- 🎯 Emergency prioritization

## 🎨 Customization Guide

### Change Colors
Edit `src/utils/chatbotConfig.ts`:
```typescript
COLORS: {
  PRIMARY: '#dc2626',        // Change primary color
  SECONDARY: '#2563eb',      // Change user message color
  // ... other colors
}
```

### Add New Medical Topic
1. Open `src/utils/medicalKnowledgeBase.ts`
2. Add new `MedicalTopic` object:
```typescript
{
  keywords: ['keyword1', 'keyword2'],
  title: 'Your Topic',
  severity: 'high',
  icon: 'alert',
  response: 'Your detailed response...'
}
```

### Change Quick Reply Buttons
Edit `src/utils/chatbotConfig.ts`:
```typescript
QUICK_REPLIES: [
  '🆘 Emergency Help',
  '💓 CPR Instructions',
  // ... add more
]
```

### Adjust Response Time
Edit `src/utils/chatbotConfig.ts`:
```typescript
TIMING: {
  BOT_RESPONSE_DELAY_MS: 800,    // Change this value
}
```

## 🔐 Security & Safety

### Important Disclaimers
- ⚠️ This chatbot provides **general guidance only**
- ⚠️ Always call **108** for life-threatening emergencies
- ⚠️ NOT a substitute for professional medical advice
- ⚠️ For persistent symptoms, consult a doctor

### Data Privacy
- Chat history is not stored by default
- No personal information is collected
- GPS location only used for hospital search
- Family contacts only notified during SOS

## 📞 Emergency Hotlines

| Service | Number | Use |
|---------|--------|-----|
| Ambulance | 108 | All emergencies |
| Poison Control | 1800-11-4455 | Poisoning/overdose |
| Mental Health | 1800-891-4416 | Mental health crisis |
| Child Abuse | 1098 | Child abuse/neglect |

## 🧪 Testing the Chatbot

### Test Emergency Response
Try asking: "I'm having a heart attack" or "Emergency help"
→ Should show critical emergency protocol

### Test First Aid
Try asking: "How to stop bleeding?" or "Burn treatment"
→ Should show step-by-step instructions

### Test Hospital Search
Try asking: "Find nearest hospital" or "Hospital bed availability"
→ Should show hospital navigation info

### Test Default Response
Try asking: "What can you help with?"
→ Should show list of available topics

## 📈 Performance Tips

### For Better Performance
1. ✅ Keep responses concise but informative
2. ✅ Use emojis for quick scanning
3. ✅ Break information into steps
4. ✅ Highlight critical information
5. ✅ Include emergency numbers prominently

### For Better UX
1. ✅ Make buttons clearly clickable
2. ✅ Use consistent formatting
3. ✅ Show typing indicator
4. ✅ Auto-scroll to latest message
5. ✅ Display quick replies when helpful

## 🐛 Troubleshooting

### Chat window not appearing?
- Check if JavaScript is enabled
- Ensure CSS files are loaded
- Check browser console for errors

### Bot not responding?
- Check internet connection
- Verify medicalKnowledgeBase is imported
- Check bot response generation logic

### Messages not formatting?
- Ensure `isHtml` flag is set to `true`
- Check HTML syntax in responses
- Verify Tailwind CSS is loaded

### Quick replies not showing?
- Check if fewer than 3 messages
- Verify `!isTyping` condition
- Ensure quick replies array is populated

## 📚 Additional Resources

### Medical References
- [WHO Emergency Response](https://www.who.int/)
- [Red Cross First Aid](https://www.redcross.org/)
- [Indian Medical Council](https://www.mciindia.org/)

### React & TypeScript
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/)

### Icons & UI
- [Lucide React Icons](https://lucide.dev/)
- [Tailwind Components](https://ui.shadcn.com/)

## 💡 Tips & Tricks

### Best Practices
1. Always emphasize calling 108 for emergencies
2. Provide step-by-step procedures
3. Include DO's and DON'Ts
4. Use clear visual indicators
5. Keep information accurate and current

### User Experience
1. Quick replies speed up interactions
2. Emoji help with visual scanning
3. Auto-scroll shows latest messages
4. Typing indicator feels more human
5. Multiple formats (HTML/text) accommodate all

### Development
1. Test with various medical scenarios
2. Keep knowledge base updated
3. Gather user feedback regularly
4. Monitor response accuracy
5. Update emergency protocols quarterly

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
Create `.env` file:
```
VITE_API_URL=your_api_url
VITE_GOOGLE_MAPS_KEY=your_maps_key
```

### Testing Before Deploy
```bash
npm run preview
```

### Monitor Performance
- Chat response time
- User engagement metrics
- Error rates
- Feature usage statistics

## 🎯 Next Steps

1. **Deploy the application** - Use Vercel, Netlify, or similar
2. **Gather user feedback** - Monitor usage patterns
3. **Update content regularly** - Keep medical info current
4. **Add more features** - Voice, video, AI integration
5. **Emergency protocol updates** - Stay compliant with latest standards

## 📞 Support & Feedback

For bugs, suggestions, or improvements:
- Open GitHub issues
- Submit pull requests
- Contact development team
- Share user feedback

---

**ResQNet AI Medical Assistant** - *Saving Lives Through Information*

Last Updated: 2024
Version: 1.0
