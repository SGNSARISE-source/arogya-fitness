// ── Health & Fitness System ──
const Fitness = {
  ranks: [
    { name: 'Wellness Beginner', minXP: 0, color: '#8899AA', icon: '🌱' },
    { name: 'Active Walker', minXP: 200, color: '#7BC67E', icon: '🚶' },
    { name: 'Fitness Enthusiast', minXP: 600, color: '#4ECDC4', icon: '🏃' },
    { name: 'Health Achiever', minXP: 1500, color: '#A78BFA', icon: '🚴' },
    { name: 'Wellness Champion', minXP: 3500, color: '#F5A623', icon: '💪' },
    { name: 'Vitality Master', minXP: 7000, color: '#FF6B6B', icon: '✨' },
    { name: 'Peak Performer', minXP: 15000, color: '#FF4444', icon: '🔥' },
    { name: 'Zen Master', minXP: 30000, color: '#6C3FEE', icon: '🧘' },
  ],

  dailyQuests: [
    { id: 'pushups', name: 'Push-ups', target: 30, unit: 'reps', xp: 30, icon: '💪', desc: 'Complete 30 push-ups for muscular endurance' },
    { id: 'situps', name: 'Sit-ups / Crunches', target: 30, unit: 'reps', xp: 30, icon: '🔥', desc: 'Complete 30 crunches for core strength' },
    { id: 'squats', name: 'Squats', target: 40, unit: 'reps', xp: 30, icon: '🦵', desc: 'Complete 40 squats to strengthen your legs' },
    { id: 'run', name: 'Active Walking/Jogging', target: 5, unit: 'km', xp: 50, icon: '🏃', desc: 'Cover 5 kilometers of active cardio' },
    { id: 'water', name: 'Hydration Goal', target: 8, unit: 'glasses', xp: 15, icon: '💧', desc: 'Drink 8 glasses of pure water' },
    { id: 'sleep', name: 'Restorative Sleep', target: 8, unit: 'hours', xp: 20, icon: '😴', desc: 'Get at least 8 hours of quality sleep' },
  ],

  weeklyPlans: {
    beginner: {
      name: 'Healthy Habits Plan',
      subtitle: 'Gentle Cardio & Core focus',
      days: [
        { day: 'Monday', focus: 'Upper Body', exercises: ['10 Push-ups (3 sets)', '10 Knee Push-ups (3 sets)', '15s Plank Hold (3 sets)', 'Arm stretches'] },
        { day: 'Tuesday', focus: 'Cardio Walk', exercises: ['20 min Brisk Walk', '10 Jumping Jacks (3 sets)', '10 High Knees (3 sets)'] },
        { day: 'Wednesday', focus: 'Rest & Mobility', exercises: ['Full body stretching', '10 min Yoga', 'Focus on deep breathing'] },
        { day: 'Thursday', focus: 'Lower Body Strength', exercises: ['15 Bodyweight Squats (3 sets)', '10 lunges each leg (3 sets)', '15 Calf Raises (3 sets)'] },
        { day: 'Friday', focus: 'Core & Stability', exercises: ['15 crunches (3 sets)', '20s Plank hold (3 sets)', '10 bird-dogs (3 sets)'] },
        { day: 'Saturday', focus: 'Aerobic Activity', exercises: ['30 min Outdoor Walk or Cycle', 'Light stretching'] },
        { day: 'Sunday', focus: 'Active Recovery', exercises: ['Easy walk', 'Full body stretching', 'Relax and reset'] },
      ]
    },
    intermediate: {
      name: 'Active Living Routine',
      subtitle: 'Strength & Conditioning',
      days: [
        { day: 'Monday', focus: 'Push & Core', exercises: ['20 Push-ups (4 sets)', '10 Dips (3 sets)', '45s Plank (3 sets)', '15 Mountain Climbers (3 sets)'] },
        { day: 'Tuesday', focus: 'Pull & Back', exercises: ['5 Pull-ups (4 sets)', '15 Bodyweight Rows (3 sets)', '15 Supermans (3 sets)'] },
        { day: 'Wednesday', focus: 'Lower Body & Cardio', exercises: ['25 Squats (4 sets)', '15 Walking Lunges (3 sets)', '3km Jog'] },
        { day: 'Thursday', focus: 'Rest & Flex', exercises: ['Deep flexibility stretching', '20 min Yoga', 'Core stability exercises'] },
        { day: 'Friday', focus: 'Full Body HIIT', exercises: ['8 Burpees (3 sets)', '15 Push-ups (4 sets)', '20 Squats (4 sets)', '30s Plank (3 sets)'] },
        { day: 'Saturday', focus: 'Endurance Run', exercises: ['5km Jog', '30 Squats', '1 min Plank'] },
        { day: 'Sunday', focus: 'Active Recovery', exercises: ['Light walk', 'Mobility work', 'Mental wellness breathing'] },
      ]
    },
    advanced: {
      name: 'Peak Vitality Protocol',
      subtitle: 'High Performance Training',
      days: [
        { day: 'Monday', focus: 'Advanced Push', exercises: ['40 Push-ups (5 sets)', '20 Diamond Push-ups (4 sets)', '15 Dips (4 sets)', '2 min Plank (3 sets)'] },
        { day: 'Tuesday', focus: 'Advanced Pull', exercises: ['15 Pull-ups (5 sets)', '15 Chin-ups (4 sets)', '15 Inverted Rows (4 sets)'] },
        { day: 'Wednesday', focus: 'Advanced Legs', exercises: ['50 Squats (5 sets)', '15 Pistol Squats (3 sets)', '8km Run'] },
        { day: 'Thursday', focus: 'Full Body Work', exercises: ['25 Burpees (4 sets)', '50 Push-ups', '50 Squats', '10 Pull-ups'] },
        { day: 'Friday', focus: 'Endurance Run', exercises: ['10km Run', 'Light dynamic stretches'] },
        { day: 'Saturday', focus: 'Power Intervals', exercises: ['Sprint intervals 5x', 'Core strength exercises', 'Cool down'] },
        { day: 'Sunday', focus: 'Deep Recovery', exercises: ['Yoga session 30 min', 'Stretch routine', 'Rest day'] },
      ]
    }
  },

  state: null,

  init() {
    this.state = JSON.parse(localStorage.getItem('vitalai_fitness') || 'null') || {
      xp: 0,
      level: 1,
      streak: 0,
      lastQuestDate: null,
      questProgress: {},
      completedQuests: [],
      selectedPlan: 'beginner',
    };
    this.checkDayReset();
    this.render();
  },

  checkDayReset() {
    const today = new Date().toISOString().split('T')[0];
    if (this.state.lastQuestDate !== today) {
      // Check streak
      if (this.state.lastQuestDate) {
        const last = new Date(this.state.lastQuestDate);
        const now = new Date(today);
        const diff = (now - last) / 86400000;
        if (diff > 1) this.state.streak = 0;
      }
      this.state.questProgress = {};
      this.state.completedQuests = [];
      this.state.lastQuestDate = today;
      this.save();
    }
  },

  save() {
    localStorage.setItem('vitalai_fitness', JSON.stringify(this.state));
  },

  getRank() {
    let rank = this.ranks[0];
    for (const r of this.ranks) {
      if (this.state.xp >= r.minXP) rank = r;
    }
    return rank;
  },

  getNextRank() {
    const current = this.getRank();
    const idx = this.ranks.indexOf(current);
    return idx < this.ranks.length - 1 ? this.ranks[idx + 1] : null;
  },

  getXPProgress() {
    const rank = this.getRank();
    const next = this.getNextRank();
    if (!next) return 1;
    return (this.state.xp - rank.minXP) / (next.minXP - rank.minXP);
  },

  completeQuest(questId) {
    if (this.state.completedQuests.includes(questId)) return;
    const quest = this.dailyQuests.find(q => q.id === questId);
    if (!quest) return;

    this.state.completedQuests.push(questId);
    this.state.xp += quest.xp;

    // Streak bonus if all daily quests done
    if (this.state.completedQuests.length === this.dailyQuests.length) {
      this.state.streak++;
      this.state.xp += 50; // Streak bonus
    }

    // Level calc (every 100 XP = 1 level roughly)
    this.state.level = Math.floor(this.state.xp / 100) + 1;

    this.save();
    this.render();
  },

  updateQuestProgress(questId, value) {
    this.state.questProgress[questId] = parseInt(value) || 0;
    this.save();
    this.renderQuests();
  },

  render() {
    this.renderRankCard();
    this.renderQuests();
    this.renderPlan();
  },

  renderRankCard() {
    const rank = this.getRank();
    const next = this.getNextRank();
    const progress = this.getXPProgress();
    const container = document.getElementById('rankCard');
    if (!container) return;

    const nextInfo = next ? `<div class="sl-next-rank">Next Rank: ${next.icon} ${next.name} — ${next.minXP - this.state.xp} XP remaining</div>` : `<div class="sl-next-rank text-warm">PEAK HEALTH LEVEL ACHIEVED</div>`;

    container.innerHTML = `
      <div class="sl-rank-display">
        <div class="sl-rank-icon" style="color:${rank.color};text-shadow:0 0 30px ${rank.color};">${rank.icon}</div>
        <div class="sl-rank-info">
          <div class="sl-rank-name" style="color:${rank.color};">${rank.name}</div>
          <div class="sl-level">Wellness Stage ${this.state.level}</div>
        </div>
        <div class="sl-xp-badge">${this.state.xp} XP</div>
      </div>
      <div class="sl-xp-bar-wrap">
        <div class="sl-xp-bar" style="width:${progress * 100}%;background:linear-gradient(90deg,${rank.color},${next ? next.color : rank.color});"></div>
      </div>
      ${nextInfo}
      <div class="sl-stats-row">
        <div class="sl-stat"><span class="sl-stat-val">🔥 ${this.state.streak}</span><span class="sl-stat-label">Daily Streak</span></div>
        <div class="sl-stat"><span class="sl-stat-val">✅ ${this.state.completedQuests.length}/${this.dailyQuests.length}</span><span class="sl-stat-label">Daily Tasks</span></div>
        <div class="sl-stat"><span class="sl-stat-val">⭐ ${this.state.level}</span><span class="sl-stat-label">Wellness Level</span></div>
      </div>`;
  },

  renderQuests() {
    const container = document.getElementById('questList');
    if (!container) return;

    container.innerHTML = this.dailyQuests.map(q => {
      const done = this.state.completedQuests.includes(q.id);
      const progress = this.state.questProgress[q.id] || 0;
      const pct = Math.min(progress / q.target, 1);

      return `
        <div class="sl-quest-card ${done ? 'completed' : ''}" id="quest-${q.id}">
          <div class="sl-quest-header">
            <div class="sl-quest-icon">${q.icon}</div>
            <div class="sl-quest-info">
              <div class="sl-quest-name">${q.name}</div>
              <div class="sl-quest-desc">${q.desc}</div>
            </div>
            <div class="sl-quest-xp">+${q.xp} XP</div>
          </div>
          <div class="sl-quest-progress-wrap">
            <div class="sl-quest-progress" style="width:${pct * 100}%;"></div>
          </div>
          <div class="sl-quest-actions">
            <input type="number" class="form-input sl-quest-input" value="${progress}" min="0" max="${q.target * 2}" placeholder="0"
              onchange="Fitness.updateQuestProgress('${q.id}', this.value)" ${done ? 'disabled' : ''}>
            <span class="sl-quest-unit">/ ${q.target} ${q.unit}</span>
            <button class="btn btn-sm ${done ? 'btn-secondary' : 'btn-primary sl-glow'}" 
              onclick="Fitness.completeQuest('${q.id}')" ${done ? 'disabled' : ''}>
              ${done ? '✅ COMPLETED' : '⚡ RECORD WORKOUT'}
            </button>
          </div>
        </div>`;
    }).join('');
  },

  renderPlan() {
    const select = document.getElementById('planSelect');
    const container = document.getElementById('planGrid');
    if (!container || !select) return;

    select.value = this.state.selectedPlan;
    select.onchange = () => {
      this.state.selectedPlan = select.value;
      this.save();
      this.renderPlan();
    };

    const plan = this.weeklyPlans[this.state.selectedPlan];
    const today = new Date().getDay(); // 0=Sun
    const dayMap = { Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6, Sunday: 0 };

    document.getElementById('planTitle').textContent = plan.name;
    document.getElementById('planSubtitle').textContent = plan.subtitle;

    container.innerHTML = plan.days.map(d => {
      const isToday = dayMap[d.day] === today;
      return `
        <div class="sl-day-card ${isToday ? 'today' : ''}">
          <div class="sl-day-header">
            <span class="sl-day-name">${d.day}</span>
            ${isToday ? '<span class="sl-today-badge">TODAY</span>' : ''}
          </div>
          <div class="sl-day-focus">${d.focus}</div>
          <ul class="sl-exercise-list">
            ${d.exercises.map(e => `<li>${e}</li>`).join('')}
          </ul>
        </div>`;
    }).join('');
  }
};

Fitness.init();
