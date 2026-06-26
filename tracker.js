// ── Tracker Module ──
const Tracker = {
  metrics: null,

  init() {
    this.metrics = JSON.parse(localStorage.getItem('vitalai_metrics') || '[]');
    document.getElementById('saveMetricsBtn').addEventListener('click', () => this.saveEntry());
    document.getElementById('chartMetricSelect').addEventListener('change', () => this.drawChart());
    this.updateDashboard();
    this.renderRings();
    this.drawChart();
  },

  saveEntry() {
    const entry = {
      date: new Date().toISOString().split('T')[0],
      water: parseFloat(document.getElementById('trackWater').value) || 0,
      sleep: parseFloat(document.getElementById('trackSleep').value) || 0,
      steps: parseInt(document.getElementById('trackSteps').value) || 0,
      bpSys: parseInt(document.getElementById('trackBPSys').value) || 0,
      bpDia: parseInt(document.getElementById('trackBPDia').value) || 0,
      sugar: parseInt(document.getElementById('trackSugar').value) || 0,
    };

    // Replace if same date exists
    const idx = this.metrics.findIndex(m => m.date === entry.date);
    if (idx >= 0) this.metrics[idx] = entry;
    else this.metrics.push(entry);

    // Keep last 30 days
    this.metrics = this.metrics.slice(-30);
    localStorage.setItem('vitalai_metrics', JSON.stringify(this.metrics));

    this.updateDashboard();
    this.renderRings();
    this.drawChart();

    // Clear form
    ['trackWater','trackSleep','trackSteps','trackBPSys','trackBPDia','trackSugar'].forEach(id => {
      document.getElementById(id).value = '';
    });

    // Quick feedback
    const btn = document.getElementById('saveMetricsBtn');
    btn.textContent = 'Saved! ✅';
    setTimeout(() => btn.textContent = 'Save Today\'s Entry 📝', 2000);
  },

  getToday() {
    const today = new Date().toISOString().split('T')[0];
    return this.metrics.find(m => m.date === today);
  },

  updateDashboard() {
    const today = this.getToday();
    if (!today) return;
    document.getElementById('statWater').textContent = today.water || '0';
    document.getElementById('statSleep').textContent = today.sleep || '--';
    document.getElementById('statSteps').textContent = today.steps ? today.steps.toLocaleString() : '--';
    document.getElementById('statBP').textContent = (today.bpSys && today.bpDia) ? today.bpSys + '/' + today.bpDia : '--';
  },

  renderRings() {
    const today = this.getToday() || {};
    const ringsContainer = document.getElementById('trackerRings');

    const ringData = [
      { label: 'Water', value: today.water || 0, max: 8, color: '#4ECDC4', unit: '/8 glasses' },
      { label: 'Sleep', value: today.sleep || 0, max: 9, color: '#A78BFA', unit: '/9 hours' },
      { label: 'Steps', value: today.steps || 0, max: 10000, color: '#F5A623', unit: '/10k steps' },
      { label: 'Blood Sugar', value: today.sugar || 0, max: 140, color: '#FF6B6B', unit: ' mg/dL' },
    ];

    ringsContainer.innerHTML = ringData.map((r, i) => `
      <div class="stat-card metric-card">
        <div class="metric-ring">
          <canvas id="ring${i}" width="160" height="160"></canvas>
          <div class="ring-value" style="color:${r.color};">${r.value}</div>
        </div>
        <div style="font-size:0.85rem;font-weight:600;">${r.label}</div>
        <div style="font-size:0.7rem;color:var(--text-muted);">${r.value}${r.unit}</div>
      </div>`).join('');

    ringData.forEach((r, i) => {
      this.drawRing(document.getElementById('ring' + i), r.value / r.max, r.color);
    });
  },

  drawRing(canvas, pct, color) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const cx = 80, cy = 80, r = 60, lw = 10;
    pct = Math.min(pct, 1);

    ctx.clearRect(0, 0, 160, 160);

    // Background ring
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Progress ring
    if (pct > 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  },

  drawChart() {
    const canvas = document.getElementById('trendChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const metric = document.getElementById('chartMetricSelect').value;

    const W = canvas.parentElement.clientWidth - 48;
    canvas.width = W * 2;
    canvas.height = 500;
    canvas.style.width = W + 'px';
    canvas.style.height = '250px';

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const data = this.metrics.map(m => m[metric] || 0);
    const labels = this.metrics.map(m => m.date.slice(5));

    if (data.length < 2) {
      ctx.fillStyle = '#8899AA';
      ctx.font = '24px Inter';
      ctx.textAlign = 'center';
      ctx.fillText('Log at least 2 days of data to see trends', canvas.width / 2, 250);
      return;
    }

    const max = Math.max(...data) * 1.2 || 1;
    const padL = 80, padR = 40, padT = 40, padB = 60;
    const chartW = canvas.width - padL - padR;
    const chartH = canvas.height - padT - padB;

    // Grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padT + (chartH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + chartW, y);
      ctx.stroke();

      ctx.fillStyle = '#8899AA';
      ctx.font = '20px Inter';
      ctx.textAlign = 'right';
      ctx.fillText(Math.round(max - (max / 4) * i), padL - 12, y + 6);
    }

    // Line
    const colorMap = { water: '#4ECDC4', sleep: '#A78BFA', steps: '#F5A623', bpSys: '#FF6B6B', sugar: '#FF6B6B' };
    const lineColor = colorMap[metric] || '#F5A623';

    // Gradient fill
    const gradient = ctx.createLinearGradient(0, padT, 0, padT + chartH);
    gradient.addColorStop(0, lineColor + '33');
    gradient.addColorStop(1, lineColor + '00');

    ctx.beginPath();
    data.forEach((val, i) => {
      const x = padL + (chartW / (data.length - 1)) * i;
      const y = padT + chartH - (val / max) * chartH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    // Fill under line
    const lastX = padL + chartW;
    const firstX = padL;
    ctx.lineTo(lastX, padT + chartH);
    ctx.lineTo(firstX, padT + chartH);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw the line itself
    ctx.beginPath();
    data.forEach((val, i) => {
      const x = padL + (chartW / (data.length - 1)) * i;
      const y = padT + chartH - (val / max) * chartH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Dots
    data.forEach((val, i) => {
      const x = padL + (chartW / (data.length - 1)) * i;
      const y = padT + chartH - (val / max) * chartH;
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = lineColor;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#1A2332';
      ctx.fill();
    });

    // X labels
    labels.forEach((label, i) => {
      const x = padL + (chartW / (data.length - 1)) * i;
      ctx.fillStyle = '#8899AA';
      ctx.font = '18px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, canvas.height - 16);
    });
  }
};

Tracker.init();
