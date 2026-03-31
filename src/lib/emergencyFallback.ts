export const getLocalFallbackResponse = (input: string): string => {
  const text = input.toLowerCase();
  
  // Emergency Keywords
  if (text.includes('emergency') || text.includes('sos') || text.includes('urgent') || text.includes('life threat') || text.includes('dying')) {
    return `🚨 **EMERGENCY ALERT ACTIVATED**

**IMMEDIATE ACTION REQUIRED:**
1. Call **108** immediately (National Emergency Number)
2. Or press the **SOS** button on the Emergency tab
3. Provide your exact location and medical condition

**What to tell emergency services:**
- Your exact location/address
- Type of medical emergency
- Number of people affected
- Any known allergies or medications
- Nearest landmark or intersection

**Stay calm and help is on the way!**`;
  }

  // Hospital & Bed Availability
  if (text.includes('hospital') || text.includes('bed') || text.includes('icu') || text.includes('ventilator') || text.includes('nearest')) {
    return `🏥 **Hospital Search & Availability**

Access the Real-time Hospital Finder from the "Hospitals" Tab!

**Available Information:**
- ICU Beds (intensive care)
- Ventilators
- Trauma Units
- General Beds

**Major Hospitals Available in Network:**
Manipal, Fortis, Apollo, Narayana Health, Columbia Asia, St. John's, Sakra, Max, Aster CMI.`;
  }

  // CPR & Heart Attack
  if (text.includes('cpr') || text.includes('heart attack') || text.includes('cardiac') || text.includes('chest pain')) {
    return `💓 **CPR Instructions & Heart Attack Response**

**HEART ATTACK WARNING SIGNS:**
⚠️ Chest pain or discomfort (pressure, squeezing, heaviness)
⚠️ Pain in arms, jaw, neck, or back
⚠️ Shortness of breath

**IMMEDIATE ACTION:**
1. Call 108 or SOS immediately
2. Chew aspirin (if not allergic)
3. Sit down and rest

**CPR PROCEDURE (If unconscious):**
1. Place on hard surface, tilt head back.
2. Place heel of hand on center of chest, other hand on top.
3. Push hard and fast (100-120 compressions/minute, 2 inches deep).
4. Do NOT stop until emergency services arrive.`;
  }

  // Bleeding & Wounds
  if (text.includes('bleed') || text.includes('cut') || text.includes('wound') || text.includes('laceration')) {
    return `🩹 **Bleeding & Wound First Aid**

**FOR SEVERE BLEEDING:**
1. **Safety First:** Call 108 or SOS immediately.
2. **Apply Pressure:** Press firmly on the wound with clean cloth. DO NOT release pressure.
3. **Elevate:** Raise injured area above heart level.
4. **Immobilize:** Keep the person still.

**🚨 SEEK IMMEDIATE CARE IF:**
- Bleeding won't stop after 10 minutes of pressure
- Wound is deep or gaping
- Signs of infection`;
  }

  // Burns
  if (text.includes('burn') || text.includes('burned') || text.includes('fire') || text.includes('scald')) {
    return `🔥 **Burn Treatment & Care**

**IMMEDIATE BURN CARE:**
1. **Stop the Burning:** Remove from heat source.
2. **Cool the Burn:** Use cool (NOT cold/ice) running water for 10-20 minutes.
3. **Remove Jewelry:** Remove tight items before swelling starts.
4. **Cover the Burn:** Use sterile gauze loosely.

**⚠️ DO NOT:**
- Apply ice directly to burn
- Use butter, oil, or toothpaste
- Pop blisters`;
  }

  // Choking
  if (text.includes('chok') || text.includes("can't breathe") || text.includes("can't swallow")) {
    return `😤 **Choking Emergency Response**

**HEIMLICH MANEUVER (Adults/Children >1yr):**
1. Stand behind person, arms around waist.
2. Make a fist above naval, below ribcage.
3. Grab fist with other hand.
4. Perform quick, upward thrusts until object dislodges.

**If Person Becomes Unconscious:**
- Call 108 immediately.
- Begin CPR compressions to help dislodge object.`;
  }

  // Fractures & Broken Bones
  if (text.includes('fracture') || text.includes('broken bone') || text.includes('sprain') || text.includes('strain') || text.includes('twisted ankle')) {
    return `🦴 **Fracture, Sprain & Joint Injury Care**

**IMMEDIATE CARE - R.I.C.E METHOD:**
- **REST:** Stop activity, don't move injured area.
- **ICE:** Apply ice pack for 15-20 mins (wrapped in cloth).
- **COMPRESSION:** Wrap with elastic bandage snugly.
- **ELEVATION:** Raise above heart level to reduce swelling.

**🚨 SEEK IMMEDIATE CARE IF:**
- Bone protruding through skin
- Severe deformity
- Numbness, tingling, or skin color changes`;
  }

  // Poisoning & Overdose
  if (text.includes('poison') || text.includes('overdose') || text.includes('toxic') || text.includes('swallow') || text.includes('drug')) {
    return `☠️ **Poisoning & Overdose Emergency**

**IMMEDIATE ACTION:**
1. **CALL 108 IMMEDIATELY**
2. **REMOVE FROM SOURCE:** Fresh air for gas, remove contaminated clothing for chemicals.
3. **DO NOT INDUCE VOMITING:** Never make person vomit unless instructed by poison control.

If unconscious but breathing: Place in recovery position and monitor vital signs. Keep any containers/bottles nearby for paramedics.`;
  }

  // Stroke & Transient Ischemic Attack (TIA)
  if (text.includes('stroke') || text.includes('facial droop') || text.includes('arm weakness') || text.includes('speech difficulty')) {
    return `🧠 **Stroke Emergency Response**

**⚡ TIME IS BRAIN - REMEMBER "FAST":**
- **F - FACE:** Ask to smile. Does one side droop?
- **A - ARMS:** Raise both arms. Does one drift downward?
- **S - SPEECH:** Repeat simple phrase. Is speech slurred?
- **T - TIME:** Call 108 IMMEDIATELY if ANY sign is present.

Note the exact time symptoms started. DO NOT give medication, food, or drink. Complete rest while waiting for ambulance.`;
  }

  // Diabetic Emergency
  if (text.includes('diabetic') || text.includes('blood sugar') || text.includes('glucose') || text.includes('hypoglycemia') || text.includes('hyperglycemia')) {
    return `💉 **Diabetic Emergencies: Low & High Blood Sugar**

**🚨 HYPOGLYCEMIA (Low Blood Sugar) - Sudden Onset:**
*Signs:* Trembling, sweating, rapid heartbeat, confusion.
*Action:* Give 15g fast-acting sugar (juice, regular soda, glucose tablets, honey). Wait 15 mins, repeat if needed.

**🚨 HYPERGLYCEMIA (High Blood Sugar) - Gradual Onset:**
*Signs:* Extreme thirst, frequent urination, fruity breath (if severe), difficult breathing.
*Action:* Drink water. If fruity breath or difficult breathing is present (signs of DKA), call 108 immediately.

If the person becomes unconscious: NEVER give food or drink. Place in recovery position and call 108.`;
  }

  // Allergic Reaction
  if (text.includes('allerg') || text.includes('anaphylaxis') || text.includes('epipen') || text.includes('rash') || text.includes('hives')) {
    return `🐝 **Allergic Reactions & Anaphylaxis**

**🚨 ANAPHYLAXIS - LIFE-THREATENING EMERGENCY:**
*Signs:* Difficulty breathing/wheezing, throat tightness, swelling of face/lips/tongue, rapid pulse, dizziness.

**IMMEDIATE ACTION:**
1. **CALL 108 IMMEDIATELY**
2. **USE EPINEPHRINE (EpiPen):** Inject directly into outer thigh. Hold for 3 seconds. Massage area.
3. **LAY PERSON DOWN:** Elevate legs to prevent shock. Stay with them until help arrives.`;
  }

  // Drowning
  if (text.includes('drown') || text.includes('water rescue') || text.includes('submersion')) {
    return `🌊 **Drowning & Water Rescue**

**RESCUE STEPS:**
1. **REACH (Safest Method):** Extend arm or pole from solid ground.
2. **THROW:** Throw flotation device (ring, rope).
3. **ONLY SWIMMERS EXTREMELY HIGHLY TRAINED SHOULD SURF IN THE WATER.**

**AFTER RESCUE:**
1. Check responsiveness and breathing.
2. If NOT breathing: Begin CPR immediately starting with compressions. Clear mouth of debris.
3. Call 108 immediately even if person seems fully recovered (due to risk of secondary drowning later).`;
  }

  // Seizures
  if (text.includes('seizure') || text.includes('convulsion') || text.includes('epilepsy') || text.includes('fit')) {
    return `⚡ **Seizure Response & Management**

**IMMEDIATE ACTION:**
1. **DO NOT PANIC.** Most seizures finish in 2-3 mins.
2. **PROTECT:** Clear area of dangerous objects. Place something soft under head.
3. **DO NOT RESTRAIN:** Do not hold them down. DO NOT place fingers or objects in their mouth.

**AFTER THE CONVULSIONS STOP:**
Roll the person into the recovery position (on their side) to keep airway open. Stay with them until they regain consciousness. Call 108 if the seizure lasts >5 mins or it is their first seizure.`;
  }

  // Family Contact Info
  if (text.includes('family') || text.includes('contact') || text.includes('emergency contact')) {
    return `👨‍👩‍👧‍👦 **Emergency Contacts & Family Settings**

You can configure automatic notifications in the "Family" Tab!

When you press the massive SOS button on the dashboard, the system will instantly SMS/notify your listed Emergency Contacts with:
- Your raw GPS Coordinates
- The type of medical emergency you classified
- Live mapping so they can locate you
- Name of the hospital your ambulance is dispatched to`;
  }

  // Default helpful response
  return `*(Offline / API Overloaded)* 

📋 **I can still help with immediate medical protocols!**

**Common Topics available offline:**
- 🆘 Emergency & SOS response
- 💓 CPR & heart attack
- 🩹 Bleeding & wound care
- 🔥 Burns & scalds
- 😤 Choking
- 🦴 Fractures & sprains
- ☠️ Poisoning & overdose
- 🧠 Stroke symptoms
- 💉 Diabetic emergencies
- 🐝 Allergic reactions
- 🌊 Drowning
- ⚡ Seizures
- 🏥 Hospital search
- 👨‍👩‍👧‍👦 Family contacts

**Try asking:**
"What do I do for a stroke?"
"Diabetic emergency"
"Emergency SOS help"

**For immediate emergencies: CALL 108 NOW**`;
};
