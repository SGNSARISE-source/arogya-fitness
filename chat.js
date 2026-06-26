// ── Chat Module ──
const Chat = {
  responses: {
    greeting: [
      "Hello! I'm your Aarogya health assistant. How can I help you today? 😊",
      "Hi there! I'm here to help with your health questions. What's on your mind?",
      "Welcome! Ask me anything about nutrition, exercise, sleep, or general wellness."
    ],
    headache: [
      "Headaches can be caused by dehydration, stress, poor sleep, or eye strain. Here are some tips:\n\n• Drink a full glass of water\n• Rest in a dark, quiet room\n• Apply a cold compress to your forehead\n• Try gentle neck stretches\n\nIf headaches are frequent or severe, please consult a doctor.",
      "For headache relief, try the 20-20-20 rule if you're at a screen: every 20 minutes, look at something 20 feet away for 20 seconds. Also ensure you're drinking enough water — dehydration is a top cause."
    ],
    sleep: [
      "Good sleep is crucial for health! Here are evidence-based tips:\n\n• Keep a consistent sleep schedule\n• Avoid screens 1 hour before bed\n• Keep your room cool (65-68°F / 18-20°C)\n• Limit caffeine after 2 PM\n• Try relaxation techniques like 4-7-8 breathing\n\nAim for 7-9 hours per night.",
      "Sleep trouble is very common. Try creating a bedtime routine: dim lights, avoid screens, maybe read or do gentle stretching. Magnesium and chamomile tea can also help naturally."
    ],
    stress: [
      "Stress management is key to overall health. Try these techniques:\n\n• Deep breathing: 4 seconds in, 7 hold, 8 out\n• Progressive muscle relaxation\n• Regular exercise (even a 15-min walk helps)\n• Journaling your thoughts\n• Limiting news/social media intake\n\nChronic stress can affect your heart, digestion, and immune system.",
      "Feeling stressed? That's completely normal. Start with box breathing: breathe in 4 counts, hold 4, out 4, hold 4. Repeat 4 times. Regular physical activity is also one of the most effective stress relievers."
    ],
    diet: [
      "A balanced diet is your body's foundation! General guidelines:\n\n• Fill half your plate with vegetables & fruits\n• Choose whole grains over refined\n• Include lean proteins (fish, beans, poultry)\n• Limit processed foods and added sugars\n• Stay hydrated (8+ glasses of water daily)\n\nWould you like tips for a specific dietary goal?",
      "Nutrition tip: Try the 'rainbow diet' — eat fruits and vegetables of different colors each day. Each color provides different nutrients and antioxidants your body needs."
    ],
    exercise: [
      "The WHO recommends adults get:\n\n• 150-300 minutes of moderate activity per week\n• OR 75-150 minutes of vigorous activity\n• Plus muscle-strengthening activities 2+ days/week\n\nStart small if you're new — even 10-minute walks count! Consistency matters more than intensity.",
      "Great that you're thinking about exercise! Find something you enjoy — walking, dancing, swimming, yoga. You're much more likely to stick with it. Start with 20 minutes, 3 times a week."
    ],
    water: [
      "Staying hydrated is essential! Guidelines:\n\n• Aim for 8-10 glasses (2-2.5 liters) daily\n• More if you exercise or it's hot\n• Watch for signs of dehydration: dark urine, dry mouth, fatigue\n• Fruits and vegetables also contribute to hydration\n\nTip: Keep a water bottle with you and set hourly reminders.",
    ],
    weight: [
      "Healthy weight management is about sustainable habits, not crash diets:\n\n• Create a modest calorie deficit (300-500 cal/day)\n• Focus on whole, nutrient-dense foods\n• Include protein at every meal for satiety\n• Stay active — both cardio and strength training help\n• Get enough sleep — poor sleep affects hunger hormones\n\nWould you like me to suggest a starting plan based on your profile?",
    ],
    anxiety: [
      "Anxiety is very common and manageable. Strategies that help:\n\n• Grounding technique: Name 5 things you see, 4 you hear, 3 you touch, 2 you smell, 1 you taste\n• Regular exercise reduces anxiety hormones\n• Limit caffeine and alcohol\n• Practice mindfulness meditation\n• Consider speaking with a therapist\n\nYou're not alone in this. 💚",
    ],
    diabetes: [
      "Diabetes management involves several key areas:\n\n• Monitor blood sugar regularly\n• Follow a consistent meal schedule\n• Choose low-glycemic index foods\n• Stay active — exercise helps insulin sensitivity\n• Take medications as prescribed\n• Get regular A1C tests (every 3-6 months)\n\nWould you like specific meal suggestions?",
    ],
    blood_pressure: [
      "Managing blood pressure naturally:\n\n• Reduce sodium (aim for <2,300mg/day)\n• Eat potassium-rich foods (bananas, spinach, sweet potatoes)\n• Exercise regularly (150 min/week)\n• Maintain a healthy weight\n• Limit alcohol and quit smoking\n• Manage stress\n\nNormal BP is below 120/80 mmHg. Check regularly!",
    ],
    cold: [
      "For cold and flu symptoms:\n\n• Rest as much as possible\n• Stay hydrated (water, herbal tea, warm broth)\n• Honey and lemon in warm water soothes sore throats\n• Use saline nasal spray for congestion\n• Over-the-counter pain relievers can help\n\nSee a doctor if: fever above 103°F, symptoms last more than 10 days, or you have difficulty breathing.",
    ],
    vitamins: [
      "Essential vitamins and their sources:\n\n• Vitamin D: Sunlight, fatty fish, fortified milk\n• Vitamin C: Citrus fruits, bell peppers, strawberries\n• B12: Meat, fish, dairy (supplement if vegan)\n• Iron: Red meat, spinach, lentils\n• Omega-3: Salmon, walnuts, flaxseed\n\nA blood test can reveal specific deficiencies. Consult your doctor before starting supplements.",
    ],
    back_pain: [
      "Back pain management tips:\n\n• Maintain good posture — ears over shoulders over hips\n• Strengthen your core muscles\n• Take breaks from sitting every 30 minutes\n• Apply ice (first 48hrs) then heat\n• Gentle stretches: cat-cow, knee-to-chest, child's pose\n\nSee a doctor if pain radiates down your leg, is accompanied by numbness, or doesn't improve in a few weeks.",
    ],
    default: [
      "That's a great question! While I can provide general wellness guidance, I'd recommend consulting with a healthcare professional for specific medical concerns. In the meantime, here are some universal health tips:\n\n• Stay hydrated\n• Get 7-9 hours of sleep\n• Move your body daily\n• Eat whole, nutritious foods\n• Manage stress proactively\n\nIs there something specific I can help with?",
      "I appreciate your question! I'm designed to give general health guidance. For specific medical conditions, please consult a doctor. Can I help with topics like nutrition, exercise, sleep, stress, or common symptoms?",
      "I want to help! Could you tell me more about what you're experiencing? I can offer guidance on topics like diet, exercise, sleep, stress management, vitamins, and common health concerns."
    ]
  },

  init() {
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSendBtn');

    sendBtn.addEventListener('click', () => this.sendMessage());
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.sendMessage();
    });

    this.addBotMessage(this.pickRandom(this.responses.greeting));
  },

  sendMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    this.addUserMessage(text);
    input.value = '';

    this.showTyping();
    setTimeout(() => {
      this.hideTyping();
      const response = this.getResponse(text);
      this.addBotMessage(response);
    }, 800 + Math.random() * 1200);
  },

  getResponse(text) {
    const lower = text.toLowerCase();
    const keywords = {
      headache: ['headache', 'head hurts', 'migraine', 'head pain'],
      sleep: ['sleep', 'insomnia', 'can\'t sleep', 'tired', 'fatigue', 'exhausted', 'rest'],
      stress: ['stress', 'stressed', 'overwhelmed', 'burnout', 'tension', 'nervous'],
      diet: ['diet', 'food', 'eat', 'nutrition', 'meal', 'healthy eating', 'calorie'],
      exercise: ['exercise', 'workout', 'fitness', 'gym', 'running', 'walking', 'active'],
      water: ['water', 'hydration', 'dehydrated', 'thirsty', 'drink'],
      weight: ['weight', 'lose weight', 'gain weight', 'bmi', 'fat', 'obesity', 'overweight'],
      anxiety: ['anxiety', 'anxious', 'panic', 'worry', 'worried', 'mental health'],
      diabetes: ['diabetes', 'blood sugar', 'glucose', 'insulin', 'diabetic'],
      blood_pressure: ['blood pressure', 'bp', 'hypertension', 'high blood pressure'],
      cold: ['cold', 'flu', 'cough', 'sneeze', 'sore throat', 'fever', 'congestion', 'runny nose'],
      vitamins: ['vitamin', 'supplement', 'mineral', 'nutrient', 'deficiency', 'iron', 'calcium'],
      back_pain: ['back pain', 'back hurts', 'backache', 'spine', 'posture', 'lower back'],
      greeting: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'howdy', 'what\'s up'],
    };

    for (const [category, words] of Object.entries(keywords)) {
      if (words.some(w => lower.includes(w))) {
        return this.pickRandom(this.responses[category]);
      }
    }

    // Context-aware based on profile
    const profile = JSON.parse(localStorage.getItem('vitalai_profile') || 'null');
    if (profile && lower.includes('advice')) {
      let advice = "Based on your profile, here are my top recommendations:\n\n";
      if (profile.age >= 40) advice += "• Schedule regular health screenings appropriate for your age\n";
      if (profile.activity === 'sedentary') advice += "• Start with short daily walks and gradually increase activity\n";
      if (profile.conditions && profile.conditions.includes('diabetes')) advice += "• Keep a consistent meal schedule to stabilize blood sugar\n";
      if (profile.smoking === 'current') advice += "• Consider a smoking cessation program — it's never too late\n";
      advice += "• Stay hydrated and aim for 7-9 hours of sleep\n\nWould you like to dive deeper into any of these?";
      return advice;
    }

    return this.pickRandom(this.responses.default);
  },

  addUserMessage(text) {
    const el = document.createElement('div');
    el.className = 'message user';
    el.textContent = text;
    document.getElementById('chatMessages').appendChild(el);
    this.scrollToBottom();
  },

  addBotMessage(text) {
    const el = document.createElement('div');
    el.className = 'message bot';
    el.innerHTML = text.replace(/\n/g, '<br>');
    document.getElementById('chatMessages').appendChild(el);
    this.scrollToBottom();
  },

  showTyping() {
    const el = document.createElement('div');
    el.className = 'typing-indicator';
    el.id = 'typingIndicator';
    el.innerHTML = '<span></span><span></span><span></span>';
    document.getElementById('chatMessages').appendChild(el);
    this.scrollToBottom();
  },

  hideTyping() {
    const el = document.getElementById('typingIndicator');
    if (el) el.remove();
  },

  scrollToBottom() {
    const msgs = document.getElementById('chatMessages');
    msgs.scrollTop = msgs.scrollHeight;
  },

  pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
};

Chat.init();
