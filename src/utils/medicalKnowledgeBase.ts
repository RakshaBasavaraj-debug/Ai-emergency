// Comprehensive Medical Knowledge Base for ResQNet AI Assistant

export interface MedicalTopic {
  keywords: string[];
  title: string;
  response: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  icon: 'alert' | 'heart' | 'info';
}

export const medicalKnowledgeBase: MedicalTopic[] = [
  // Critical Emergency Topics
  {
    keywords: ['emergency', 'sos', 'urgent', 'life threat', 'dying', 'call ambulance'],
    title: 'Emergency Response',
    severity: 'critical',
    icon: 'alert',
    response: `🚨 <strong>EMERGENCY ALERT ACTIVATED</strong>\n\n<strong>IMMEDIATE ACTION REQUIRED:</strong>\n1. Call <strong>108</strong> immediately (National Emergency Number)\n2. Or press the <strong>SOS</strong> button on the Emergency tab\n3. Provide your exact location and medical condition\n\n<strong>What to tell emergency services:</strong>\n• Your exact location/address\n• Type of medical emergency\n• Number of people affected\n• Any known allergies or medications\n• Nearest landmark or intersection\n\n<strong>Our system will:</strong>\n✓ Broadcast your GPS location to nearest ambulance\n✓ Alert nearby hospitals\n✓ Notify your family contacts\n✓ Provide real-time ETA updates\n\n<strong>Stay calm and help is on the way!</strong>`
  },
  {
    keywords: ['hospital', 'bed', 'icu', 'ventilator', 'nearest', 'booking'],
    title: 'Hospital Search',
    severity: 'high',
    icon: 'info',
    response: `🏥 <strong>Hospital Search & Availability</strong>\n\n<strong>Access from "Hospitals" Tab:</strong>\n\n📍 <strong>Real-time Hospital Finder:</strong>\n• Uses your GPS location\n• Shows distance and ETA\n• Updates every 5 minutes\n\n<strong>Available Information:</strong>\n• ICU Beds (intensive care)\n• Ventilators\n• Trauma Units\n• Cardiac Care Units\n• General Beds\n\n<strong>Hospital Details Include:</strong>\n✓ Bed availability\n✓ Distance from your location\n✓ Estimated travel time (with live traffic)\n✓ Phone numbers for direct booking\n✓ Specialty departments\n✓ Doctor availability\n\n<strong>Pro Tips:</strong>\n1. Book ICU beds in advance if non-emergency\n2. Check multiple hospitals before deciding\n3. Ask about visiting hours\n4. Confirm your insurance coverage\n\n<strong>Major Hospitals Available:</strong>\nManipal, Fortis, Apollo, Narayana Health, Columbia Asia, St. John's, Sakra, Max, Aster CMI, BGS Gleneagles`
  },
  {
    keywords: ['cpr', 'heart attack', 'cardiac', 'chest pain', 'chest compress'],
    title: 'CPR & Heart Attack',
    severity: 'critical',
    icon: 'heart',
    response: `💓 <strong>CPR Instructions & Heart Attack Response</strong>\n\n<strong>HEART ATTACK WARNING SIGNS:</strong>\n⚠️ Chest pain or discomfort (pressure, squeezing, heaviness)\n⚠️ Pain in arms, jaw, neck, or back\n⚠️ Shortness of breath\n⚠️ Cold sweat, nausea, fatigue\n\n<strong>IMMEDIATE ACTION:</strong>\n1. Call 108 or SOS immediately\n2. Chew aspirin (if not allergic)\n3. Sit down and rest\n4. Loosen tight clothing\n\n<strong>CPR PROCEDURE (If person is unconscious):</strong>\n\n<strong>Step 1: Check Responsiveness</strong>\n• Tap shoulders and shout "Are you okay?"\n• Check for breathing and pulse (10 seconds max)\n\n<strong>Step 2: Position</strong>\n• Place person on hard, flat surface\n• Tilt head back slightly to open airway\n\n<strong>Step 3: Hand Position</strong>\n• Place heel of hand on center of chest\n• Place other hand on top\n• Interlock fingers\n• Keep arms straight\n\n<strong>Step 4: Chest Compressions</strong>\n• Push hard and fast at 100-120 compressions/minute\n• Push at least 2 inches (5 cm) deep\n• Allow chest to fully recoil between compressions\n• Do NOT lift hands from chest\n\n<strong>Step 5: Rescue Breaths (Optional if trained):</strong>\n• After 30 compressions, give 2 rescue breaths\n• Tilt head back, lift chin\n• Pinch nose, seal mouth over theirs\n• Blow for 1 second, watch chest rise\n\n<strong>Continue until:</strong>\n✓ Emergency services arrive\n✓ Person starts breathing\n✓ You are too exhausted to continue\n✓ AED is ready (if available)\n\n<strong>RECOVERY POSITION (If breathing returns):</strong>\n• Roll person onto their side\n• Tilt head back to keep airway open\n• Place hand behind head for support\n• Monitor breathing constantly`
  },
  {
    keywords: ['bleed', 'cut', 'wound', 'laceration', 'severe cut', 'bleeding'],
    title: 'Bleeding & Wound Care',
    severity: 'high',
    icon: 'alert',
    response: `🩹 <strong>Bleeding & Wound First Aid</strong>\n\n<strong>ASSESS THE SEVERITY:</strong>\n🔴 SEVERE: Spurting blood, uncontrolled bleeding, deep cut\n🟠 MODERATE: Steady bleeding from laceration\n🟡 MINOR: Light bleeding from small cut\n\n<strong>FOR SEVERE BLEEDING:</strong>\n\n<strong>Step 1: Safety First</strong>\n• Wear latex gloves if available\n• Avoid direct contact with blood\n• Call 108 or SOS immediately\n\n<strong>Step 2: Apply Pressure</strong>\n• Use clean cloth or sterile gauze\n• Press firmly on the wound\n• Maintain constant pressure (DO NOT RELEASE)\n• If blood soaks through: Add another cloth on top\n\n<strong>Step 3: Elevate</strong>\n• If possible, raise injured area above heart level\n• This slows bleeding and reduces shock\n\n<strong>Step 4: Tourniquet (If limb bleeding)</strong>\n• Only for life-threatening limb bleeding\n• Apply 2-3 inches above wound\n• Write time on tourniquet\n• This is temporary only\n\n<strong>Step 5: Immobilize</strong>\n• Keep the person still\n• Prevent movement of injured area\n• Provide reassurance\n\n<strong>FOR MODERATE BLEEDING:</strong>\n• Clean with mild soap and water\n• Rinse thoroughly\n• Apply pressure with clean cloth\n• Bandage securely\n• Elevate if possible\n• Seek medical care within 2 hours\n\n<strong>FOR MINOR CUTS:</strong>\n• Wash with soap and water\n• Apply antibiotic ointment\n• Cover with bandage\n• Change dressing daily\n• Watch for infection\n\n<strong>⚠️ SEEK IMMEDIATE MEDICAL CARE IF:</strong>\n❌ Bleeding won't stop after 10 minutes of pressure\n❌ Wound is deep or gaping\n❌ Signs of infection (red, warm, swollen, pus)\n❌ Dirt or rust in wound\n❌ Bite from unknown animal\n❌ Tetanus vaccine not current`
  },
  {
    keywords: ['burn', 'burned', 'fire', 'scald', 'hot', 'burn degree'],
    title: 'Burn Treatment',
    severity: 'high',
    icon: 'alert',
    response: `🔥 <strong>Burn Treatment & Care</strong>\n\n<strong>BURN SEVERITY CLASSIFICATION:</strong>\n\n<strong>FIRST-DEGREE (Minor - Red, no blisters):</strong>\n✓ Self-care at home\n✓ Treat like sunburn\n✓ Typically heals in 7-10 days\n\n<strong>SECOND-DEGREE (Moderate - Blisters, deep red):</strong>\n⚠️ Requires medical attention\n⚠️ Risk of infection and scars\n⚠️ Seek care within hours\n\n<strong>THIRD-DEGREE (Severe - White, charred, numb):</strong>\n🚨 MEDICAL EMERGENCY - Call 108 immediately!\n🚨 Do NOT apply home treatment\n🚨 Cover with dry cloth only\n\n<strong>IMMEDIATE BURN CARE:</strong>\n\n<strong>Step 1: Stop the Burning</strong>\n• Remove from heat source\n• Remove burning clothing (if stuck, leave it)\n• DO NOT roll on ground\n• For electrical burns, disconnect power first\n\n<strong>Step 2: Cool the Burn (First & Second Degree)</strong>\n• Use cool (NOT cold or icy) running water\n• Cool for 10-20 minutes\n• Can use cool, wet cloth if no running water\n• Avoid ice - can worsen damage\n\n<strong>Step 3: Remove Jewelry & Tight Items</strong>\n• Already started swelling\n• Remove rings, bracelets, watches NOW\n• Remove tight clothing\n• This prevents tissue damage\n\n<strong>Step 4: Cover the Burn</strong>\n• Use sterile gauze or clean cloth\n• Loosely cover (don't wrap tightly)\n• DO NOT apply ice directly\n• Elevation reduces swelling\n\n<strong>Step 5: Pain Management</strong>\n• Take ibuprofen or acetaminophen\n• Do NOT give aspirin\n• Follow dosage instructions\n\n<strong>⚠️ DO NOT:</strong>\n❌ Apply ice directly to burn\n❌ Use butter, oil, or grease\n❌ Pop blisters\n❌ Use toothpaste or other home remedies\n❌ Apply tight bandages\n❌ Immerse in ice water\n\n<strong>✓ ONGOING CARE:</strong>\n✓ Keep clean and dry\n✓ Change bandages daily\n✓ Watch for infection signs\n✓ Drink plenty of fluids\n✓ Avoid sun exposure\n✓ See doctor if signs of infection develop`
  },
  {
    keywords: ['chok', 'cant breathe', 'cant swallow', 'obstruct', 'throat'],
    title: 'Choking Emergency',
    severity: 'critical',
    icon: 'alert',
    response: `😤 <strong>Choking Emergency Response</strong>\n\n<strong>SIGNS OF CHOKING:</strong>\n⚠️ Complete inability to cry or speak\n⚠️ Weak or no cough\n⚠️ Difficulty breathing or high-pitched breathing\n⚠️ Skin turning blue\n⚠️ Loss of consciousness\n\n<strong>IMMEDIATE ACTION - HEIMLICH MANEUVER:</strong>\n\n<strong>For Adults or Children (>1 year):</strong>\n\n<strong>Step 1: Get Behind the Person</strong>\n• Stand behind them\n• Place your arms around waist\n• Tip person forward slightly\n\n<strong>Step 2: Position Your Hands</strong>\n• Make a fist above naval\n• Place below ribcage\n• Other hand grabs the fist\n\n<strong>Step 3: Perform Quick Upward Thrusts</strong>\n• Press hard into abdomen\n• Quick, upward motion\n• Repeat until object dislodges\n• Or person regains consciousness\n\n<strong>For Infants (<1 year):</strong>\n• Use back blows & chest thrusts\n• NOT abdominal thrusts\n• Seek immediate medical help\n\n<strong>If Person Becomes Unconscious:</strong>\n• Call 108 immediately\n• Begin CPR\n• Each compression may help dislodge object\n• Sweep mouth to remove any objects\n\n<strong>CRITICAL - Call 108 If:</strong>\n❌ Object not dislodged after 5 minutes\n❌ Person loses consciousness\n❌ Person cannot cough or breathe normally after object removed\n❌ Difficulty speaking or swallowing persists\n\n<strong>PREVENTION:</strong>\n✓ Chew food thoroughly\n✓ Avoid talking with mouth full\n✓ Remove small objects from environment\n✓ Supervise young children during eating`
  },
  {
    keywords: ['fracture', 'broken bone', 'sprain', 'strain', 'twisted', 'ankle'],
    title: 'Fracture & Sprain Care',
    severity: 'high',
    icon: 'alert',
    response: `🦴 <strong>Fracture, Sprain & Joint Injury Care</strong>\n\n<strong>SIGNS OF FRACTURE:</strong>\n⚠️ Severe pain\n⚠️ Swelling and bruising\n⚠️ Inability to move or use limb\n⚠️ Deformity or unusual angle\n⚠️ Bone protruding through skin (EMERGENCY)\n\n<strong>SIGNS OF SPRAIN:</strong>\n• Pain (less severe than fracture)\n• Swelling\n• Limited motion\n• Bruising\n• Can usually bear some weight\n\n<strong>IMMEDIATE CARE - R.I.C.E METHOD:</strong>\n\n<strong>R - REST:</strong>\n• Stop activity immediately\n• Don't move injured area\n• Avoid putting weight on it\n• Rest for at least 24-72 hours\n\n<strong>I - ICE:</strong>\n• Apply ice pack for 15-20 minutes\n• Every 2-3 hours for first 48 hours\n• Wrap ice in cloth (don't apply directly)\n• Reduces swelling and pain\n\n<strong>C - COMPRESSION:</strong>\n• Wrap with elastic bandage\n• Snug but not cutting off circulation\n• Check for numbness or tingling\n• Leave on for 24-48 hours\n\n<strong>E - ELEVATION:</strong>\n• Raise above heart level when possible\n• Use pillows for support\n• Reduces swelling\n• Maintain proper alignment\n\n<strong>PAIN MANAGEMENT:</strong>\n• Over-the-counter pain relievers\n• Ibuprofen or acetaminophen\n• Follow package instructions\n\n<strong>🚨 SEEK IMMEDIATE CARE IF:</strong>\n❌ Bone protruding through skin\n❌ Severe deformity\n❌ Severe pain\n❌ Numbness or tingling\n❌ Skin color changes\n❌ No pulse below injury\n❌ Unable to move after 24 hours\n\n<strong>WHEN TO CALL 108:</strong>\n• Severe fractures\n• Suspected spine injury\n• Inability to move\n• Severe bleeding with injury\n• Unconsciousness`
  },
  {
    keywords: ['poison', 'overdose', 'toxic', 'swallow', 'drug', 'chemical'],
    title: 'Poisoning & Overdose',
    severity: 'critical',
    icon: 'alert',
    response: `☠️ <strong>Poisoning & Overdose Emergency</strong>\n\n<strong>SIGNS OF POISONING:</strong>\n⚠️ Sudden illness\n⚠️ Nausea or vomiting\n⚠️ Stomach pain\n⚠️ Unusual smell on breath\n⚠️ Burns around mouth\n⚠️ Difficulty breathing\n⚠️ Confusion or altered consciousness\n\n<strong>IMMEDIATE ACTION:</strong>\n\n<strong>1. CALL 108 or POISON CONTROL: 1800-11-4455</strong>\n✓ Provide all information\n✓ Have substance details ready\n✓ Stay on line for guidance\n\n<strong>2. REMOVE FROM SOURCE:</strong>\n• Move to fresh air if gas/fume\n• Remove contaminated clothing\n• Rinse skin with water if chemical exposure\n\n<strong>3. DO NOT INDUCE VOMITING</strong>\n❌ NEVER make person vomit\n❌ Some poisons cause more damage\n❌ Can harm throat and lungs\n✓ Only if specifically instructed by poison control\n\n<strong>4. MANAGE SYMPTOMS:</strong>\n• If unconscious: Recovery position\n• After vomiting: Clean mouth\n• Preserve sample for identification\n• Monitor vital signs\n\n<strong>5. TREATMENT AT HOSPITAL:</strong>\n• Activated charcoal (binds poison)\n• Gastric lavage (stomach pumping)\n• Specific antidotes if available\n• Supportive care\n\n<strong>SPECIFIC POISONINGS:</strong>\n\n<strong>Chemical Ingestion:</strong>\n• Rinse mouth with water\n• Drink milk or water if instructed\n• DO NOT induce vomiting\n• Save container for identification\n\n<strong>Gas Inhalation:</strong>\n• Move to fresh air immediately\n• Call for ambulance\n• Don't re-enter contaminated area\n• Artificial respiration if trained\n\n<strong>Food Poisoning:</strong>\n• Rest and stay hydrated\n• Small sips of water or electrolyte drink\n• Avoid solid food for 24 hours\n• Seek care if severe symptoms\n\n<strong>PREVENTION:</strong>\n✓ Store chemicals carefully\n✓ Keep medicines out of reach\n✓ Label all containers clearly\n✓ Proper food storage\n✓ Never mix cleaning chemicals`
  },
  {
    keywords: ['stroke', 'facial droop', 'arm weakness', 'speech difficulty', 'sudden weakness', 'fast'],
    title: 'Stroke Emergency',
    severity: 'critical',
    icon: 'alert',
    response: `🧠 <strong>Stroke & TIA (Transient Ischemic Attack)</strong>\n\n<strong>⚡ TIME IS BRAIN - EVERY MINUTE COUNTS!</strong>\n\n<strong>STROKE WARNING SIGNS (Remember "FAST"):</strong>\n\n<strong>F - FACE:</strong>\n🔍 Ask to smile\n⚠️ Is one side drooping?\n⚠️ Uneven smile or mouth sagging?\n\n<strong>A - ARMS:</strong>\n🔍 Raise both arms\n⚠️ Cannot lift one arm?\n⚠️ Arm drifting downward?\n⚠️ Numbness in arm?\n\n<strong>S - SPEECH:</strong>\n🔍 Repeat simple phrase\n⚠️ Slurred speech?\n⚠️ Words don't make sense?\n⚠️ Cannot speak clearly?\n\n<strong>T - TIME:</strong>\n🚨 Call 108 IMMEDIATELY if ANY sign present\n⏰ Note exact time symptoms started\n⏰ This determines treatment options\n\n<strong>OTHER STROKE SIGNS:</strong>\n• Sudden severe headache\n• Vision loss in one or both eyes\n• Difficulty understanding others\n• Loss of balance or coordination\n• Sudden numbness or weakness\n• Difficulty swallowing\n\n<strong>IMMEDIATE ACTION:</strong>\n\n<strong>1. CALL 108 IMMEDIATELY</strong>\n• Tell them you suspect stroke\n• Give exact time symptoms began\n• Describe symptoms clearly\n\n<strong>2. NOTE THE TIME</strong>\n• Critical for treatment decision\n• Some treatments only work within 3-4 hours\n\n<strong>3. WHILE WAITING FOR AMBULANCE:</strong>\n• Keep person lying down\n• Head elevated on pillow\n• Loosen tight clothing\n• DO NOT give food or drink\n• Reassure and comfort\n• Stay with person\n\n<strong>4. HOSPITAL TREATMENT:</strong>\n• CT/MRI scan to determine type\n• Thrombolytic therapy (clot-buster)\n• Blood thinners\n• Supportive care\n\n<strong>🔴 DO NOT:</strong>\n❌ Give medication\n❌ Provide food or drink\n❌ Move unnecessarily\n❌ Delay calling for help\n❌ Leave alone\n\n<strong>RECOVERY & REHABILITATION:</strong>\n✓ Physical therapy\n✓ Speech therapy\n✓ Occupational therapy\n✓ Medications to prevent future stroke\n✓ Lifestyle modifications\n\n<strong>PREVENTION:</strong>\n✓ Control blood pressure\n✓ Manage diabetes\n✓ Regular exercise\n✓ Healthy diet (low sodium)\n✓ Don't smoke\n✓ Limit alcohol`
  }
];

/**
 * Search medical knowledge base for relevant information
 */
export function searchMedicalKnowledgeBase(query: string): MedicalTopic | null {
  const lowerQuery = query.toLowerCase();
  
  for (const topic of medicalKnowledgeBase) {
    if (topic.keywords.some(keyword => 
      lowerQuery.includes(keyword) || keyword.includes(lowerQuery)
    )) {
      return topic;
    }
  }
  
  return null;
}

/**
 * Get emergency hotline numbers
 */
export const emergencyHotlines = {
  ambulance: '108',
  poisonControl: '1800-11-4455',
  mentalHealth: '1800-891-4416',
  childAbuseHotline: '1098'
};

/**
 * Get common medications and their uses
 */
export const commonMedications = {
  aspirin: {
    uses: ['Pain relief', 'Heart attack', 'Blood clot prevention'],
    dosage: '325-500mg per 4-6 hours',
    warnings: ['Check for allergies', 'Don\'t give to children with fever']
  },
  ibuprofen: {
    uses: ['Pain relief', 'Fever reduction', 'Inflammation'],
    dosage: '200-400mg per 4-6 hours',
    warnings: ['Take with food', 'Max 1200mg daily']
  },
  acetaminophen: {
    uses: ['Pain relief', 'Fever reduction'],
    dosage: '325-650mg per 4-6 hours',
    warnings: ['Max 3000mg daily', 'Risk of liver damage']
  }
};

/**
 * Recovery position instructions
 */
export const recoveryPositionSteps = [
  'Roll person onto their side',
  'Tilt head back to keep airway open',
  'Place one arm under head for support',
  'Bend top leg for stability',
  'Monitor breathing constantly',
  'Keep person warm with blanket'
];

export default medicalKnowledgeBase;
