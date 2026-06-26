// ── App Router & Init ──
function navigateTo(page) {
  // Update pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  // Update sidebar nav
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navBtn = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (navBtn) navBtn.classList.add('active');

  // Update mobile nav
  document.querySelectorAll('.mobile-nav-item').forEach(n => n.classList.remove('active'));
  const mobBtn = document.querySelector(`.mobile-nav-item[data-page="${page}"]`);
  if (mobBtn) mobBtn.classList.add('active');

  // Re-render fitness components
  if (page === 'fitness' && typeof Fitness !== 'undefined') {
    setTimeout(() => Fitness.render(), 100);
  }
  if (page === 'dashboard') {
    setTimeout(() => renderDashboard(), 100);
  }

  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');

  window.location.hash = page;
}

function setGreeting() {
  const hour = new Date().getHours();
  let greet = 'Morning';
  if (hour >= 12 && hour < 17) greet = 'Afternoon';
  else if (hour >= 17) greet = 'Evening';
}

function renderDashboard() {
  if (typeof Fitness === 'undefined') return;

  const state = Fitness.state;
  const rank = Fitness.getRank();

  // Update stat cards
  document.getElementById('statQuestsDone').textContent = state.completedQuests.length + '/' + Fitness.dailyQuests.length;
  document.getElementById('statStreak').textContent = state.streak;
  document.getElementById('statLevel').textContent = state.level;
  document.getElementById('statXP').textContent = state.xp;

  // Update quest status text
  const questStatus = document.getElementById('dashQuestStatus');
  if (questStatus) {
    const remaining = Fitness.dailyQuests.length - state.completedQuests.length;
    if (remaining === 0) {
      questStatus.textContent = '✅ All goals cleared for today! Keep up the good work.';
    } else {
      questStatus.textContent = remaining + ' health goal' + (remaining > 1 ? 's' : '') + ' remaining for today.';
    }
  }

  // Render rank card on dashboard
  const dashRankCard = document.getElementById('dashRankCard');
  if (dashRankCard) {
    const next = Fitness.getNextRank();
    const progress = Fitness.getXPProgress();
    const nextInfo = next
      ? `<div class="sl-next-rank">Next Rank: ${next.icon} ${next.name} — ${next.minXP - state.xp} XP remaining</div>`
      : `<div class="sl-next-rank text-warm">PEAK HEALTH STAGE ACHIEVED</div>`;

    dashRankCard.innerHTML = `
      <div class="sl-rank-display">
        <div class="sl-rank-icon" style="color:${rank.color};text-shadow:0 0 30px ${rank.color};">${rank.icon}</div>
        <div class="sl-rank-info">
          <div class="sl-rank-name" style="color:${rank.color};">${rank.name}</div>
          <div class="sl-level">Wellness Stage ${state.level}</div>
        </div>
        <div class="sl-xp-badge">${state.xp} XP</div>
      </div>
      <div class="sl-xp-bar-wrap">
        <div class="sl-xp-bar" style="width:${progress * 100}%;background:linear-gradient(90deg,${rank.color},${next ? next.color : rank.color});"></div>
      </div>
      ${nextInfo}
      <div class="sl-stats-row">
        <div class="sl-stat"><span class="sl-stat-val">🔥 ${state.streak}</span><span class="sl-stat-label">Daily Streak</span></div>
        <div class="sl-stat"><span class="sl-stat-val">✅ ${state.completedQuests.length}/${Fitness.dailyQuests.length}</span><span class="sl-stat-label">Goals Done</span></div>
        <div class="sl-stat"><span class="sl-stat-val">⭐ ${state.level}</span><span class="sl-stat-label">Wellness Level</span></div>
      </div>`;
  }

  // Render quests on dashboard
  const dashQuestList = document.getElementById('dashQuestList');
  if (dashQuestList) {
    dashQuestList.innerHTML = Fitness.dailyQuests.map(q => {
      const done = state.completedQuests.includes(q.id);
      const progress = state.questProgress[q.id] || 0;
      const pct = Math.min(progress / q.target, 1);

      return `
        <div class="sl-quest-card ${done ? 'completed' : ''}">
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
              onchange="Fitness.updateQuestProgress('${q.id}', this.value); renderDashboard();" ${done ? 'disabled' : ''}>
            <span class="sl-quest-unit">/ ${q.target} ${q.unit}</span>
            <button class="btn btn-sm ${done ? 'btn-secondary' : 'btn-primary sl-glow'}" 
              onclick="Fitness.completeQuest('${q.id}'); renderDashboard();" ${done ? 'disabled' : ''}>
              ${done ? '✅ COMPLETED' : '⚡ RECORD WORKOUT'}
            </button>
          </div>
        </div>`;
    }).join('');
  }

  // Render profile/results on dashboard
  if (typeof Profile !== 'undefined' && Profile.data) {
    Profile.showResults();
  }
}

function initApp() {
  setGreeting();

  // Nav click handlers
  document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.page));
  });

  // Handle hash routing
  const hash = window.location.hash.slice(1);
  if (hash) navigateTo(hash);

  // Render dashboard with fitness data
  setTimeout(() => renderDashboard(), 200);

  // Re-init profile results on dashboard
  if (typeof Profile !== 'undefined' && Profile.data) {
    Profile.showResults();
  }
}

// Run if user already authenticated
if (Auth.getUser()) {
  initApp();
}

// Handle browser back/forward
window.addEventListener('hashchange', () => {
  const hash = window.location.hash.slice(1);
  if (hash) navigateTo(hash);
});
