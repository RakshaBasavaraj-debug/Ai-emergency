// ChatBot Configuration File
// Customize the appearance, behavior, and content of the ResQAI AI Medical Assistant

export const CHATBOT_CONFIG = {
  // ========== DISPLAY & APPEARANCE ==========
  UI: {
    // Chat window dimensions
    WINDOW_WIDTH: '420px',
    WINDOW_HEIGHT: '600px',
    
    // Floating button position
    BUTTON_POSITION: {
      BOTTOM: '24px',
      RIGHT: '24px'
    },
    
    // Colors
    COLORS: {
      PRIMARY: '#dc2626',      // Red for emergency theme
      SECONDARY: '#2563eb',    // Blue for user messages
      SUCCESS: '#16a34a',      // Green for status
      LIGHT_BG: '#f8fafc',     // Light gray background
      BORDER: '#e2e8f0',       // Border color
      TEXT_PRIMARY: '#1e293b', // Main text
      TEXT_SECONDARY: '#64748b' // Secondary text
    },
    
    // Border radius
    BORDER_RADIUS: {
      BUTTON: '9999px',       // Fully rounded
      CARD: '16px',
      INPUT: '9999px'
    }
  },

  // ========== TIMING & INTERACTIONS ==========
  TIMING: {
    BOT_RESPONSE_DELAY_MS: 800,    // Delay before bot responds (simulates thinking)
    MESSAGE_ANIMATION_MS: 300,     // Animation duration
    SCROLL_ANIMATION_MS: 300,      // Smooth scroll animation
    QUICK_REPLY_SHOW_THRESHOLD: 3  // Show quick replies if less than X messages
  },

  // ========== QUICK REPLY BUTTONS ==========
  QUICK_REPLIES: [
    '🆘 Emergency Help',
    '💓 CPR Instructions',
    '🩹 First Aid',
    '🏥 Find Hospital',
    '💊 Medical Info',
    '🚑 Ambulance'
  ],

  // ========== INITIAL GREETING ==========
  GREETING: {
    TITLE: 'ResQAI AI Assistant',
    SUBTITLE: '24/7 Medical Support',
    STATUS: 'Online & Ready',
    MESSAGE: `Hello! I am your ResQAI AI Medical Assistant. I can help you with:

• Emergency response (SOS, 108 guidance)
• First aid instructions (CPR, bleeding, burns, etc.)
• Medical condition information
• Hospital search and bed availability
• Medication guidance

What would you like help with today?`
  },

  // ========== EMERGENCY HOTLINES ==========
  HOTLINES: {
    AMBULANCE: {
      NUMBER: '108',
      NAME: 'National Emergency Ambulance'
    },
    POISON_CONTROL: {
      NUMBER: '1800-11-4455',
      NAME: 'Poison Control Center'
    },
    MENTAL_HEALTH: {
      NUMBER: '1800-891-4416',
      NAME: 'Mental Health Crisis Line'
    },
    CHILD_ABUSE: {
      NUMBER: '1098',
      NAME: 'Child Abuse Hotline'
    }
  },

  // ========== TEXT CONTENT ==========
  TEXT: {
    // Input placeholder
    INPUT_PLACEHOLDER: 'Ask for first aid help...',
    
    // Chat header
    HEADER_TITLE: 'ResQAI AI Assistant',
    HEADER_STATUS: '24/7 Medical Support',
    
    // Typing indicator text
    TYPING_MESSAGE: 'Assistant is typing...',
    
    // Error messages
    ERROR_EMPTY: 'Please type a message',
    ERROR_NETWORK: 'Connection error. Please try again.',
    
    // Success messages
    SUCCESS_SENT: 'Message sent',
    
    // Default responses
    DEFAULT_RESPONSE: `📋 I can help with many medical situations!

Common Topics I can assist with:
• 🆘 Emergency & SOS response
• 💓 CPR & heart attack
• 🩹 Bleeding & wound care
• 🔥 Burns & scalds
• 😤 Choking
• 🦴 Fractures & sprains
• ☠️ Poisoning & overdose
• 🧠 Stroke symptoms
• 💉 Diabetic emergencies
• 🐝 Allergic reactions
• 🌊 Drowning
• ⚡ Seizures
• 🏥 Hospital search
• 👨‍👩‍👧‍👦 Family contacts

How can I help you today?`
  },

  // ========== MESSAGE STYLING ==========
  MESSAGE_STYLE: {
    // User messages
    USER_MESSAGE: {
      BG_COLOR: '#2563eb',
      TEXT_COLOR: '#ffffff',
      BORDER_RADIUS: '16px 16px 4px 16px'
    },
    
    // Bot messages
    BOT_MESSAGE: {
      BG_COLOR: '#ffffff',
      TEXT_COLOR: '#1e293b',
      BORDER_COLOR: '#e2e8f0',
      BORDER_RADIUS: '16px 16px 16px 4px'
    },
    
    // Max width for messages
    MAX_MESSAGE_WIDTH: '88%',
    MAX_MESSAGE_HEIGHT: '256px',     // Allow scrolling within message
    LINE_HEIGHT: 1.5
  },

  // ========== ICONS & EMOJIS ==========
  ICONS: {
    ALERT: '🚨',
    HEART: '❤️',
    AMBULANCE: '🚑',
    HOSPITAL: '🏥',
    FIRST_AID: '🩹',
    WARNING: '⚠️',
    INFO: 'ℹ️',
    SUCCESS: '✓',
    ERROR: '❌',
    PHONE: '📞'
  },

  // ========== FEATURES ==========
  FEATURES: {
    ENABLE_HTML_RENDERING: true,      // Allow HTML in responses
    ENABLE_QUICK_REPLIES: true,       // Show quick reply buttons
    ENABLE_TYPING_INDICATOR: true,    // Show typing animation
    ENABLE_AUTO_SCROLL: true,         // Auto-scroll to latest message
    ENABLE_EMOJI_SUPPORT: true,       // Support emoji in messages
    ENABLE_SOUND_NOTIFICATIONS: false, // Play sound on new message (optional)
    STORE_CHAT_HISTORY: false         // Save chat history (optional)
  },

  // ========== ACCESSIBILITY ==========
  ACCESSIBILITY: {
    FOCUS_OUTLINE_COLOR: '#dc2626',
    HIGH_CONTRAST_MODE: false,
    FONT_SIZE_BASE: '13px',
    FONT_SIZE_TITLE: '16px',
    FONT_FAMILY: 'system-ui, -apple-system, sans-serif',
    MIN_TAP_TARGET: '44px'
  },

  // ========== RESPONSIVE DESIGN ==========
  RESPONSIVE: {
    MOBILE_BREAKPOINT: '512px',
    TABLET_BREAKPOINT: '768px',
    DESKTOP_BREAKPOINT: '1024px',
    
    MOBILE_WINDOW_WIDTH: '90vw',
    MOBILE_WINDOW_HEIGHT: 'calc(100vh - 140px)',
    
    TABLET_WINDOW_WIDTH: '450px',
    TABLET_WINDOW_HEIGHT: '600px'
  },

  // ========== ANIMATIONS ==========
  ANIMATIONS: {
    // Bounce effect on button
    BUTTON_BOUNCE: 'animate-bounce',
    
    // Fade in effect
    FADE_IN_DURATION: '300ms',
    
    // Slide up effect
    SLIDE_UP_DURATION: '300ms',
    
    // Pulse effect for status indicator
    PULSE_ANIMATION: 'animate-pulse'
  },

  // ========== MEDICAL ACCURACY ==========
  DISCLAIMERS: {
    SHOW_DISCLAIMER: true,
    ALWAYS_RECOMMEND_PROFESSIONAL: true,
    EMERGENCY_NUMBER_PROMINENT: true,
    
    TEXT: `⚕️ Medical Disclaimer:
This chatbot provides general medical guidance only.
Always call 108 for life-threatening emergencies.
These instructions are NOT a substitute for professional medical advice.
For persistent symptoms, consult with a doctor.`
  },

  // ========== DEVELOPMENT MODE ==========
  DEVELOPMENT: {
    DEBUG_MODE: false,                 // Log debug information
    SHOW_RESPONSE_TIME: false,         // Show how long responses take
    ALLOW_DIRECT_HTML: false,          // Allow unfiltered HTML (security risk)
    TEST_MODE: false                   // Use test data instead
  }
};

// ========== HELPER FUNCTIONS ==========

/**
 * Get CSS variable for theme color
 */
export function getThemeColor(colorName: keyof typeof CHATBOT_CONFIG.UI.COLORS): string {
  return CHATBOT_CONFIG.UI.COLORS[colorName];
}

/**
 * Get responsive dimensions
 */
export function getResponsiveDimensions(screenWidth: number) {
  if (screenWidth < parseInt(CHATBOT_CONFIG.RESPONSIVE.MOBILE_BREAKPOINT)) {
    return {
      width: CHATBOT_CONFIG.RESPONSIVE.MOBILE_WINDOW_WIDTH,
      height: CHATBOT_CONFIG.RESPONSIVE.MOBILE_WINDOW_HEIGHT
    };
  } else if (screenWidth < parseInt(CHATBOT_CONFIG.RESPONSIVE.TABLET_BREAKPOINT)) {
    return {
      width: CHATBOT_CONFIG.RESPONSIVE.TABLET_WINDOW_WIDTH,
      height: CHATBOT_CONFIG.RESPONSIVE.TABLET_WINDOW_HEIGHT
    };
  }
  return {
    width: CHATBOT_CONFIG.UI.WINDOW_WIDTH,
    height: CHATBOT_CONFIG.UI.WINDOW_HEIGHT
  };
}

/**
 * Get emergency hotline based on type
 */
export function getEmergencyHotline(type: 'ambulance' | 'poison' | 'mental' | 'child') {
  const hotlineMap = {
    ambulance: CHATBOT_CONFIG.HOTLINES.AMBULANCE,
    poison: CHATBOT_CONFIG.HOTLINES.POISON_CONTROL,
    mental: CHATBOT_CONFIG.HOTLINES.MENTAL_HEALTH,
    child: CHATBOT_CONFIG.HOTLINES.CHILD_ABUSE
  };
  return hotlineMap[type];
}

export default CHATBOT_CONFIG;
