# Feature Addition Quick Reference Card

## 🚀 10-Minute Feature Addition Guide

### The Fastest Way to Add New Features

---

## #1: Add Medical Topic (3 steps, 5 minutes)

**File:** `src/utils/medicalKnowledgeBase.ts`

```typescript
// Add this in generateBotResponse function:
if (text.includes('keyword1') || text.includes('keyword2')) {
  return {
    text: `🎯 <strong>Your Title</strong>\n\n<strong>Signs:</strong>\n• Point 1\n• Point 2\n\n<strong>Action:</strong>\n1. Step 1\n2. Step 2`,
    isHtml: true,
    icon: 'alert'
  };
}
```

**Test:** Type keyword in chatbot → Should show response

---

## #2: Add Quick Reply Button (2 steps, 2 minutes)

**File:** `src/utils/chatbotConfig.ts`

```typescript
QUICK_REPLIES: [
  '🆘 Emergency Help',
  '💓 CPR Instructions',
  '🩹 First Aid',
  '🏥 Find Hospital',
  '💊 Medical Info',
  '🚑 Ambulance',
  '❄️ New Feature'  // ← ADD HERE
]
```

**Test:** Check if button appears on startup

---

## #3: Change Colors (1 step, 1 minute)

**File:** `src/utils/chatbotConfig.ts`

```typescript
COLORS: {
  PRIMARY: '#dc2626',      // Change these
  SECONDARY: '#2563eb',
  SUCCESS: '#16a34a',
  LIGHT_BG: '#f8fafc'
}
```

---

## #4: Modify Response Time (1 step, 1 minute)

**File:** `src/utils/chatbotConfig.ts`

```typescript
TIMING: {
  BOT_RESPONSE_DELAY_MS: 800   // Change this (in milliseconds)
}
```

---

## #5: Add Emergency Hotline (2 steps, 2 minutes)

**File:** `src/utils/chatbotConfig.ts`

```typescript
HOTLINES: {
  AMBULANCE: { NUMBER: '108', NAME: 'Ambulance' },
  YOUR_HOTLINE: {            // ← ADD HERE
    NUMBER: '1234567890',
    NAME: 'Your Service Name'
  }
}
```

---

## Icon Cheat Sheet

| Icon | Code | Use |
|------|------|-----|
| 🚨 | alert | Emergencies |
| ❤️ | heart | Medical |
| ℹ️ | info | Information |
| 🆘 | Emergency | SOS |
| 💓 | Heart | CPR |
| 🩹 | First Aid | Wounds |
| 🔥 | Burns | Burns |
| 😤 | Choking | Choking |
| 🦴 | Bone | Fractures |
| ☠️ | Poison | Overdose |
| 🧠 | Brain | Stroke |
| 💉 | Insulin | Diabetes |
| 🐝 | Bee | Allergies |
| 🌊 | Water | Drowning |
| ⚡ | Lightning | Seizure |

---

## Response Format Template

```typescript
{
  text: `🔥 <strong>Title</strong>\n\n
    <strong>WARNING SIGNS:</strong>\n
    ⚠️ Sign 1\n
    ⚠️ Sign 2\n\n
    <strong>ACTION STEPS:</strong>\n
    1. Step one\n
    2. Step two\n\n
    <strong>DO's:</strong>\n
    ✓ Do this\n\n
    <strong>DON'Ts:</strong>\n
    ❌ Don't do this`,
  isHtml: true,
  icon: 'alert'
}
```

---

## File Locations Reference

```
src/
├── components/
│   └── ChatBot.tsx              ← Main component, bot responses
├── utils/
│   ├── medicalKnowledgeBase.ts  ← Medical topics
│   ├── chatbotConfig.ts         ← Settings, colors, buttons
│   └── cn.ts                    ← Utilities
├── App.tsx                      ← Main app
├── main.tsx                     ← Entry point
└── index.css                    ← Global styles
```

---

## Quick Workflow

### To Add Any Feature:

1. **Identify what you want to add**
   - New medical topic?
   - New button?
   - New color?

2. **Find the right file**
   - Medical topic → `medicalKnowledgeBase.ts`
   - Button/Color → `chatbotConfig.ts`
   - Component logic → `ChatBot.tsx`

3. **Follow the pattern**
   - Copy existing code
   - Modify values
   - Save file

4. **Test it**
   - Run `npm run dev`
   - Test in browser
   - Check console for errors

5. **Done!** 🎉

---

## Common Code Patterns

### Pattern: Simple Check
```typescript
if (text.includes('keyword')) {
  return { text: 'Response', isHtml: true, icon: 'alert' };
}
```

### Pattern: Multiple Keywords
```typescript
if (text.includes('word1') || text.includes('word2')) {
  return { text: 'Response', isHtml: true, icon: 'alert' };
}
```

### Pattern: With Condition
```typescript
if (text.includes('keyword')) {
  if (text.includes('severe')) {
    return { text: 'Severe response' };
  } else {
    return { text: 'Mild response' };
  }
}
```

---

## Debugging Tips

| Issue | Check |
|-------|-------|
| Feature not showing | Check keyword spelling, run `npm run dev` |
| Button not visible | Check QUICK_REPLIES array, reload page |
| Color not changing | Check CSS class, check COLORS value |
| Errors in console | Check JS syntax, check imports |

---

## File Edit Checklist

- [ ] File opened in editor
- [ ] Located the correct section
- [ ] Made the change
- [ ] Saved file (Ctrl+S)
- [ ] Reload browser or `npm run dev`
- [ ] Test the feature
- [ ] No console errors

---

## Response Length Guidelines

| Type | Length | Example |
|------|--------|---------|
| Simple | 100-200 words | Medication info |
| Standard | 300-500 words | First aid |
| Detailed | 500-800 words | CPR, Stroke |
| Critical | 400-600 words | Emergency protocols |

---

## Best Practices

✅ **DO:**
- Keep responses clear and structured
- Always mention 108 for emergencies
- Use step-by-step format
- Include DO's and DON'Ts
- Test before and after changes
- Use consistent formatting

❌ **DON'T:**
- Hardcode values (use config)
- Skip testing
- Make responses too long
- Forget medical accuracy
- Change without backup
- Ignore console errors

---

## Quick Test Commands

```bash
# Start development
npm run dev

# Build for production  
npm run build

# Preview build
npm run preview

# Check for errors
npm run build  # Shows build errors
```

---

## HTML Formatting Reference

```typescript
// Formatting codes for responses
\n\n        // New paragraph
\n         // Line break
<strong>  // Bold text
<em>      // Italic
<ul>      // Bullet list
<ol>      // Numbered list
<li>      // List item
```

**Example:**
```typescript
`<strong>Title</strong>\n\n
<strong>Points:</strong>\n
• Item 1\n
• Item 2`
```

---

## Emergency Priorities

| Priority | Color | Response Time | Example |
|----------|-------|----------------|---------|
| CRITICAL | 🔴 Red | < 500ms | CPR, Stroke |
| HIGH | 🟠 Orange | < 800ms | Bleeding, Burns |
| MEDIUM | 🟡 Yellow | < 1000ms | Diabetes, Allergy |
| LOW | 🟢 Green | < 1200ms | Info, Hospital |

---

## Making Your Feature Production-Ready

```
Development
    ↓
Testing (npm run dev)
    ↓
Build (npm run build)
    ↓
Preview (npm run preview)
    ↓
Deploy
    ↓
Monitor Analytics
```

---

## One-Liner Changes

### Change Bot Response Speed
```typescript
BOT_RESPONSE_DELAY_MS: 500  // Make it faster (was 800)
```

### Change Primary Color
```typescript
PRIMARY: '#1e40af'  // Changed from #dc2626 (red to blue)
```

### Add New Button
```typescript
QUICK_REPLIES: [...existing, '🆘 New Button']
```

### Add Emergency Hotline
```typescript
MY_HOTLINE: { NUMBER: '1234567890', NAME: 'My Hotline' }
```

---

## Where to Find Things

| What | Where |
|------|-------|
| Medical responses | `medicalKnowledgeBase.ts` line 60+ |
| Quick buttons | `chatbotConfig.ts` line 60 |
| Colors | `chatbotConfig.ts` line 15 |
| Timing | `chatbotConfig.ts` line 55 |
| UI text | `chatbotConfig.ts` line 85 |
| Component logic | `ChatBot.tsx` line 1+ |

---

## Testing Checklist Before Deploy

- [ ] New feature works
- [ ] Responsive on mobile
- [ ] No console errors
- [ ] 108 mentioned in critical topics
- [ ] Formatting looks good
- [ ] Colors are visible
- [ ] Buttons work
- [ ] Response time acceptable

---

## Get Help

**Add medical topic → See:** `HOW_TO_ADD_FEATURES.md`
**Complete example → See:** `FEATURE_EXAMPLE.md`
**Full guide → See:** `CHATBOT_GUIDE.md`
**Setup → See:** `QUICK_START.md`

---

## Your First Feature (Copy-Paste Ready)

### Add "CPR for Dogs" Feature:

**File:** `src/utils/medicalKnowledgeBase.ts`

```typescript
// Add after line 160
if (text.includes('dog cpr') || text.includes('animal') || text.includes('pet')) {
  return {
    text: `🐕 <strong>CPR for Dogs</strong>\n\n<strong>Steps:</strong>\n1. Check responsiveness\n2. Lay on right side\n3. Place hand on chest\n4. Compress 100-120 per minute\n5. Give 2 rescue breaths\n6. Continue until vet arrives`,
    isHtml: true,
    icon: 'heart'
  };
}
```

**Done!** Now try typing "dog cpr" 🐕

---

**Quick Reference v1.0**  
Print this page or save as bookmark!

🚀 **Ready to extend ResQNet? Start with adding one feature!**
