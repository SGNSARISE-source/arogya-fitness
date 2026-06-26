// ── Tips Module ──
const Tips = {
  allTips: [
    { category: 'Hydration', icon: '💧', color: 'var(--accent-blue)', title: 'Start Your Day with Water', text: 'Drink a glass of water first thing in the morning to kickstart your metabolism and rehydrate after sleep.', age: 'all' },
    { category: 'Nutrition', icon: '🥗', color: 'var(--accent-sage)', title: 'Eat the Rainbow', text: 'Include fruits and vegetables of at least 5 different colors daily. Each color provides unique phytonutrients and antioxidants.', age: 'all' },
    { category: 'Exercise', icon: '🏃', color: 'var(--accent-warm)', title: 'Move Every Hour', text: 'Set a reminder to stand and stretch every hour. Even 2 minutes of movement reduces health risks from prolonged sitting.', age: 'all' },
    { category: 'Sleep', icon: '😴', color: 'var(--accent-purple)', title: 'Consistent Sleep Schedule', text: 'Go to bed and wake up at the same time daily, even on weekends. This regulates your circadian rhythm and improves sleep quality.', age: 'all' },
    { category: 'Mental Health', icon: '🧘', color: 'var(--accent-coral)', title: 'Practice Gratitude', text: 'Write down 3 things you\'re grateful for each day. Studies show this simple habit improves mood and reduces stress hormones.', age: 'all' },
    { category: 'Nutrition', icon: '🥜', color: 'var(--accent-sage)', title: 'Healthy Snacking', text: 'Keep nuts, seeds, and fruit within reach. A handful of almonds provides protein, fiber, and healthy fats to keep you satisfied.', age: 'all' },
    { category: 'Heart Health', icon: '❤️', color: 'var(--accent-coral)', title: 'Know Your Numbers', text: 'Track your blood pressure, cholesterol, and blood sugar regularly. Early detection of abnormalities is key to prevention.', age: '40+' },
    { category: 'Bone Health', icon: '🦴', color: 'var(--text-primary)', title: 'Calcium & Vitamin D', text: 'After 50, bone density decreases faster. Ensure adequate calcium (1000-1200mg/day) and vitamin D (600-800 IU/day) intake.', age: '50+' },
    { category: 'Eye Health', icon: '👁️', color: 'var(--accent-blue)', title: 'The 20-20-20 Rule', text: 'Every 20 minutes of screen time, look at something 20 feet away for 20 seconds. This reduces digital eye strain significantly.', age: 'all' },
    { category: 'Immunity', icon: '🛡️', color: 'var(--accent-sage)', title: 'Gut Health Matters', text: 'Eat probiotic-rich foods like yogurt, kimchi, and sauerkraut. A healthy gut microbiome supports 70% of your immune system.', age: 'all' },
    { category: 'Exercise', icon: '💪', color: 'var(--accent-warm)', title: 'Strength Training', text: 'Include resistance training 2-3 times per week. It builds muscle, boosts metabolism, and helps prevent age-related muscle loss.', age: '30+' },
    { category: 'Hydration', icon: '🍵', color: 'var(--accent-blue)', title: 'Green Tea Benefits', text: 'Green tea contains catechins — powerful antioxidants that support heart health, brain function, and may reduce cancer risk.', age: 'all' },
    { category: 'Mental Health', icon: '📵', color: 'var(--accent-coral)', title: 'Digital Detox', text: 'Take at least 1 hour of screen-free time before bed. Blue light suppresses melatonin and disrupts sleep quality.', age: 'all' },
    { category: 'Nutrition', icon: '🐟', color: 'var(--accent-sage)', title: 'Omega-3 Power', text: 'Eat fatty fish (salmon, sardines) twice a week, or take an omega-3 supplement. It reduces inflammation and supports brain health.', age: 'all' },
    { category: 'Heart Health', icon: '🧂', color: 'var(--accent-coral)', title: 'Watch Your Sodium', text: 'Limit sodium to less than 2,300mg daily. Read labels carefully — processed foods are the biggest hidden sodium source.', age: '30+' },
    { category: 'Exercise', icon: '🚶', color: 'var(--accent-warm)', title: '10,000 Steps Goal', text: 'Aim for 10,000 steps daily. Use stairs instead of elevators, park farther away, or take a walking meeting.', age: 'all' },
    { category: 'Sleep', icon: '🌙', color: 'var(--accent-purple)', title: 'Cool Sleep Environment', text: 'Keep your bedroom between 65-68°F (18-20°C). A cooler room promotes deeper, more restorative sleep cycles.', age: 'all' },
    { category: 'Mental Health', icon: '🌿', color: 'var(--accent-sage)', title: 'Nature Time', text: 'Spend at least 20 minutes in nature daily. Studies show it lowers cortisol, blood pressure, and anxiety levels.', age: 'all' },
    { category: 'Nutrition', icon: '🫐', color: 'var(--accent-blue)', title: 'Brain Food', text: 'Blueberries, dark chocolate, and walnuts are top brain-boosting foods. They improve memory, focus, and cognitive function.', age: 'all' },
    { category: 'Prevention', icon: '🩺', color: 'var(--accent-warm)', title: 'Annual Check-ups', text: 'Don\'t skip your annual physical exam. Preventive care catches issues early when they\'re most treatable.', age: 'all' },
  ],

  currentSlide: 0,

  init() {
    this.renderCarousel();
    this.renderAllTips();
    this.setDashboardTip();
  },

  getFilteredTips() {
    const profile = JSON.parse(localStorage.getItem('vitalai_profile') || 'null');
    const age = profile?.age || 25;

    return this.allTips.filter(tip => {
      if (tip.age === 'all') return true;
      if (tip.age === '30+' && age >= 30) return true;
      if (tip.age === '40+' && age >= 40) return true;
      if (tip.age === '50+' && age >= 50) return true;
      return false;
    });
  },

  renderCarousel() {
    const tips = this.getFilteredTips();
    const featured = tips.slice(0, 6);
    const track = document.getElementById('tipsTrack');
    const controls = document.getElementById('carouselControls');

    track.innerHTML = featured.map((tip, i) => `
      <div class="tip-slide">
        <span class="tip-category" style="background:${tip.color}22;color:${tip.color};">${tip.icon} ${tip.category}</span>
        <h3>${tip.title}</h3>
        <p>${tip.text}</p>
      </div>`).join('');

    controls.innerHTML = featured.map((_, i) => `
      <button class="carousel-dot ${i === 0 ? 'active' : ''}" onclick="Tips.goToSlide(${i})"></button>`).join('');

    // Auto-advance
    setInterval(() => {
      this.goToSlide((this.currentSlide + 1) % featured.length);
    }, 6000);
  },

  goToSlide(index) {
    this.currentSlide = index;
    document.getElementById('tipsTrack').style.transform = `translateX(-${index * 100}%)`;
    document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  },

  renderAllTips() {
    const tips = this.getFilteredTips();
    const grid = document.getElementById('allTipsGrid');
    grid.innerHTML = tips.map(tip => `
      <div class="card" style="border-left:3px solid ${tip.color};">
        <span class="tip-category" style="background:${tip.color}22;color:${tip.color};">${tip.icon} ${tip.category}</span>
        <h3 style="font-size:1rem;margin:8px 0;">${tip.title}</h3>
        <p style="font-size:0.85rem;color:var(--text-muted);line-height:1.5;">${tip.text}</p>
      </div>`).join('');
  },

  setDashboardTip() {
    const tips = this.getFilteredTips();
    // Use day of year for consistent daily tip
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const tip = tips[dayOfYear % tips.length];
    const el = document.getElementById('dashTipText');
    if (el && tip) el.textContent = tip.text;
  }
};

Tips.init();
