# Complete Example: Adding a New Feature Step-by-Step

## Example: Add "Hypothermia" Medical Topic + New UI Element + Analytics

I'll show you a **complete real-world example** of adding a new feature from start to finish.

---

## Step 1: Add the New Medical Topic

### File: `src/utils/medicalKnowledgeBase.ts`

**Find this section (around line 200):**
```typescript
// Seizures
if (text.includes('seizure') || text.includes('convulsion') || text.includes('epilepsy') || text.includes('fit')) {
  return {
    text: `⚡ <strong>Seizure Response & Management</strong>\n\n...`,
  };
}
```

**Add this new topic after the Seizures section:**
```typescript
// Hypothermia
if (text.includes('hypothermia') || text.includes('freezing') || text.includes('frostbite') || text.includes('cold exposure')) {
  return {
    text: `❄️ <strong>Hypothermia & Cold Exposure</strong>\n\n<strong>⚠️ HYPOTHERMIA WARNING SIGNS:</strong>\n⚠️ Shivering (may stop in severe cases)\n⚠️ Slurred speech or confusion\n⚠️ Slow, weak pulse\n⚠️ Difficulty moving\n⚠️ Pale or blue skin\n⚠️ Loss of consciousness\n\n<strong>STAGES OF HYPOTHERMIA:</strong>\n\n<strong>Mild (90-95°F / 32.2-35°C):</strong>\n• Shivering and numbness\n• Poor coordination\n• Mild confusion\n\n<strong>Moderate (82-90°F / 27.8-32.2°C):</strong>\n• Violent shivering\n• Difficulty speaking\n• Confusion and apathy\n• Poor motor control\n\n<strong>Severe (< 82°F / < 27.8°C):</strong>\n• Little or no shivering\n• Muscle rigidity\n• Unconsciousness\n• Barely detectable pulse\n\n<strong>IMMEDIATE ACTIONS:</strong>\n\n<strong>1. GET TO WARM PLACE</strong>\n• Move to shelter immediately\n• Remove wet clothing\n• Cover with blankets\n• Use dry hair dryer if available\n\n<strong>2. WARM GRADUALLY</strong>\n❌ DO NOT apply hot water directly\n❌ DO NOT massage extremities\n❌ DO NOT give alcohol\n✓ Use warm (not hot) blankets\n✓ Give warm (not hot) beverages\n✓ Warm core first (chest, neck, armpits)\n\n<strong>3. FOR UNCONSCIOUS PERSON:</strong>\n• Call 108 immediately\n• Place in recovery position\n• Wrap in blankets\n• Monitor breathing\n• Do NOT move roughly\n\n<strong>FROSTBITE CARE:</strong>\n\n<strong>Signs:</strong>\n• Pale or waxy skin\n• Numbness\n• Blistering\n• Darkening of skin\n\n<strong>Treatment:</strong>\n1. Get out of the cold\n2. Warm slowly with blankets (60-70°F water)\n3. Do NOT rub or massage\n4. Do NOT apply ice\n5. Elevate affected area\n6. Seek medical care\n\n<strong>PREVENTION:</strong>\n✓ Wear appropriate winter clothing\n✓ Stay dry\n✓ Limit time in cold\n✓ Use buddy system\n✓ Keep moving\n✓ Eat well before cold exposure\n✓ Stay hydrated`,
    isHtml: true,
    icon: 'alert'
  };
}
```

---

## Step 2: Add a Quick Reply Button

### File: `src/utils/chatbotConfig.ts`

**Find this section (around line 60):**
```typescript
QUICK_REPLIES: [
  '🆘 Emergency Help',
  '💓 CPR Instructions',
  '🩹 First Aid',
  '🏥 Find Hospital',
  '💊 Medical Info',
  '🚑 Ambulance'
],
```

**Update to:**
```typescript
QUICK_REPLIES: [
  '🆘 Emergency Help',
  '💓 CPR Instructions',
  '🩹 First Aid',
  '🏥 Find Hospital',
  '💊 Medical Info',
  '🚑 Ambulance',
  '❄️ Hypothermia'  // NEW: Add this
],
```

---

## Step 3: Add Analytics Tracking (Bonus)

### Create New File: `src/utils/analytics.ts`

```typescript
/**
 * Analytics tracking for chatbot usage
 */

export interface ChatbotAnalyticsEvent {
  eventType: 'topic_viewed' | 'emergency_triggered' | 'quick_reply_used' | 'message_sent';
  topic?: string;
  timestamp: number;
  responseTime?: number;
}

export class ChatbotAnalytics {
  private static readonly STORAGE_KEY = 'resqnet_analytics';

  /**
   * Track an analytics event
   */
  static trackEvent(event: Omit<ChatbotAnalyticsEvent, 'timestamp'>) {
    const eventWithTimestamp: ChatbotAnalyticsEvent = {
      ...event,
      timestamp: Date.now()
    };

    // Save to local storage
    this.saveEvent(eventWithTimestamp);

    // Optional: Send to server
    this.sendToServer(eventWithTimestamp);
  }

  /**
   * Save event to local storage
   */
  private static saveEvent(event: ChatbotAnalyticsEvent) {
    try {
      const existing = localStorage.getItem(this.STORAGE_KEY) || '[]';
      const events = JSON.parse(existing);
      events.push(event);
      
      // Keep only last 100 events
      const recentEvents = events.slice(-100);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(recentEvents));
    } catch (error) {
      console.error('Failed to save analytics:', error);
    }
  }

  /**
   * Send analytics to server (optional)
   */
  private static sendToServer(event: ChatbotAnalyticsEvent) {
    // Uncomment to enable server tracking
    /*
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    }).catch(err => console.error('Analytics send failed:', err));
    */
  }

  /**
   * Get all tracked events
   */
  static getEvents(): ChatbotAnalyticsEvent[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY) || '[]';
      return JSON.parse(stored);
    } catch (error) {
      console.error('Failed to get analytics:', error);
      return [];
    }
  }

  /**
   * Get event statistics
   */
  static getStats() {
    const events = this.getEvents();
    return {
      total: events.length,
      byType: events.reduce((acc, e) => {
        acc[e.eventType] = (acc[e.eventType] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      byTopic: events.reduce((acc, e) => {
        if (e.topic) {
          acc[e.topic] = (acc[e.topic] || 0) + 1;
        }
        return acc;
      }, {} as Record<string, number>)
    };
  }

  /**
   * Clear all analytics
   */
  static clear() {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear analytics:', error);
    }
  }
}

export default ChatbotAnalytics;
```

---

## Step 4: Integrate Analytics into ChatBot

### File: `src/components/ChatBot.tsx`

**Add import at the top (after line 1):**
```typescript
import ChatbotAnalytics from '../utils/analytics';
```

**Find the `handleSend` function (around line 60), add tracking:**
```typescript
const handleSend = (text: string) => {
  if (!text.trim()) return;

  // Track the message
  ChatbotAnalytics.trackEvent({
    eventType: 'message_sent',
    topic: text.substring(0, 50)
  });

  const userMsg: ChatMessage = {
    id: Date.now().toString(),
    text,
    sender: 'user',
  };

  setMessages(prev => [...prev, userMsg]);
  setInputValue('');
  setIsTyping(true);

  // ... rest of function
};
```

**In `generateBotResponse` function, add tracking before returning:**
```typescript
const generateBotResponse = (input: string): BotResponse => {
  const text = input.toLowerCase();
  const startTime = Date.now();

  // Check for hypothermia (your new feature)
  if (text.includes('hypothermia') || text.includes('freezing') || ...) {
    ChatbotAnalytics.trackEvent({
      eventType: 'topic_viewed',
      topic: 'hypothermia',
      responseTime: Date.now() - startTime
    });
    
    return {
      text: `❄️ <strong>Hypothermia & Cold Exposure</strong>\n\n...`,
      isHtml: true,
      icon: 'alert'
    };
  }

  // ... rest of function
};
```

---

## Step 5: Test Your New Feature

### Test 1: Test the New Topic
```
1. Open the application
2. Type: "hypothermia"
   → Should show your new hypothermia response
3. Type: "frostbite"
   → Should also show the response
4. Type: "freezing cold"
   → Should work too
```

### Test 2: Test Quick Reply Button
```
1. Look for the "❄️ Hypothermia" button
2. Click it
   → Should show the hypothermia response
```

### Test 3: Test Analytics
```
In browser console:
1. ChatbotAnalytics.getEvents()
   → Should show your tracked events
2. ChatbotAnalytics.getStats()
   → Should show statistics by topic
3. ChatbotAnalytics.clear()
   → Should clear all analytics
```

---

## Step 6: Verify Everything Works

### Checklist:
- [ ] No compilation errors: `npm run dev`
- [ ] New topic appears when triggered
- [ ] Quick reply button shows
- [ ] Analytics tracking works (check browser console)
- [ ] Responsive on mobile/tablet
- [ ] No console errors
- [ ] Links work (108 in response)

---

## Step 7: Full Code Example (All Changes)

### Summary of all files you'll change:

**File 1: src/utils/medicalKnowledgeBase.ts**
- Add hypothermia condition check to `generateBotResponse()`

**File 2: src/utils/chatbotConfig.ts**
- Add '❄️ Hypothermia' to QUICK_REPLIES

**File 3: src/utils/analytics.ts** (NEW FILE)
- Create complete analytics tracking class

**File 4: src/components/ChatBot.tsx**
- Import ChatbotAnalytics
- Add tracking in handleSend()
- Add tracking in generateBotResponse()

---

## Testing Output Example

After adding your feature, the console output should look like:

```typescript
// In browser console:
> ChatbotAnalytics.getStats()

{
  total: 5,
  byType: {
    message_sent: 3,
    topic_viewed: 2
  },
  byTopic: {
    hypothermia: 1,
    "cpr": 1
  }
}
```

---

## Common Issues & Solutions

### Issue 1: New topic not appearing
**Solution:**
- Check keyword spelling in medicalKnowledgeBase.ts
- Verify `text.includes()` condition
- Clear browser cache (Ctrl+Shift+Delete)
- Check console for errors

### Issue 2: Quick reply button not showing
**Solution:**
- Verify button text in chatbotConfig.ts
- Check QUICK_REPLIES array
- Reload page
- Check if messages.length < 3 (condition for showing buttons)

### Issue 3: Analytics not tracking
**Solution:**
- Import ChatbotAnalytics in ChatBot.tsx
- Check browser localStorage: `localStorage.getItem('resqnet_analytics')`
- Verify trackEvent() calls
- Check console for errors

### Issue 4: HTML formatting issues
**Solution:**
- Use `\n\n` for paragraphs
- Use `\n` for line breaks
- Verify HTML tags are closed
- Test with simple text first, then add HTML

---

## Next: Deploy & Monitor

```bash
# Build for production
npm run build

# Test the build
npm run preview

# Deploy to Vercel/Netlify/etc
```

After deployment, you can check analytics:
```typescript
// In production console
ChatbotAnalytics.getStats()
```

---

## Real-World Example Variations

### Add Different Feature Types

#### Type A: Simple Keyword Response
```typescript
if (text.includes('heartburn') || text.includes('acid reflux')) {
  return {
    text: 'Heartburn advice...',
    isHtml: true
  };
}
```

#### Type B: Multi-level Response
```typescript
if (text.includes('injury')) {
  if (text.includes('severe')) {
    return { text: 'Severe injury protocol...' };
  } else if (text.includes('minor')) {
    return { text: 'Minor injury advice...' };
  } else {
    return { text: 'General injury first aid...' };
  }
}
```

#### Type C: Complex Conditional
```typescript
if ((text.includes('fall') || text.includes('accident')) && text.includes('elderly')) {
  return {
    text: 'Special elderly fall response...',
    isHtml: true,
    icon: 'alert'
  };
}
```

---

## You're Now Ready to Extend!

With this complete example, you can:
1. ✅ Add new medical topics
2. ✅ Add new UI elements
3. ✅ Track user behavior
4. ✅ Debug issues
5. ✅ Deploy with confidence

**Happy feature building! 🚀**
