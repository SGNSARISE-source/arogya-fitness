// ── Profile Module ──
const Profile = {
  data: null,
  selectedConditions: new Set(),

  init() {
    this.data = JSON.parse(localStorage.getItem('vitalai_profile') || 'null');

    // Checkbox pills
    document.querySelectorAll('#conditionsGroup .checkbox-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const val = pill.dataset.value;
        if (val === 'none') {
          this.selectedConditions.clear();
          document.querySelectorAll('#conditionsGroup .checkbox-pill').forEach(p => p.classList.remove('selected'));
          pill.classList.add('selected');
          this.selectedConditions.add('none');
        } else {
          const nonePill = document.querySelector('[data-value="none"]');
          nonePill.classList.remove('selected');
          this.selectedConditions.delete('none');
          pill.classList.toggle('selected');
          if (pill.classList.contains('selected')) {
            this.selectedConditions.add(val);
          } else {
            this.selectedConditions.delete(val);
          }
        }
      });
    });

    if (this.data) this.populateForm();
  },

  populateForm() {
    const d = this.data;
    if (d.age) document.getElementById('profileAge').value = d.age;
    if (d.gender) document.getElementById('profileGender').value = d.gender;
    if (d.height) document.getElementById('profileHeight').value = d.height;
    if (d.weight) document.getElementById('profileWeight').value = d.weight;
    if (d.activity) document.getElementById('profileActivity').value = d.activity;
    if (d.diet) document.getElementById('profileDiet').value = d.diet;
    if (d.smoking) document.getElementById('profileSmoking').value = d.smoking;
    if (d.alcohol) document.getElementById('profileAlcohol').value = d.alcohol;
    if (d.conditions) {
      d.conditions.forEach(c => {
        this.selectedConditions.add(c);
        const pill = document.querySelector(`[data-value="${c}"]`);
        if (pill) pill.classList.add('selected');
      });
    }
    this.showResults();
  },

  save() {
    this.data = {
      age: parseInt(document.getElementById('profileAge').value) || null,
      gender: document.getElementById('profileGender').value,
      height: parseInt(document.getElementById('profileHeight').value) || null,
      weight: parseInt(document.getElementById('profileWeight').value) || null,
      activity: document.getElementById('profileActivity').value,
      conditions: [...this.selectedConditions],
      diet: document.getElementById('profileDiet').value,
      smoking: document.getElementById('profileSmoking').value,
      alcohol: document.getElementById('profileAlcohol').value,
    };
    localStorage.setItem('vitalai_profile', JSON.stringify(this.data));
  },

  getBMI() {
    if (!this.data || !this.data.height || !this.data.weight) return null;
    const h = this.data.height / 100;
    return (this.data.weight / (h * h)).toFixed(1);
  },

  getBMICategory(bmi) {
    if (bmi < 18.5) return { label: 'Underweight', color: 'var(--accent-blue)', risk: 'medium' };
    if (bmi < 25) return { label: 'Normal', color: 'var(--accent-sage)', risk: 'low' };
    if (bmi < 30) return { label: 'Overweight', color: 'var(--accent-warm)', risk: 'medium' };
    return { label: 'Obese', color: 'var(--accent-coral)', risk: 'high' };
  },

  generateRisks() {
    if (!this.data) return [];
    const risks = [];
    const age = this.data.age || 0;
    const conditions = this.data.conditions || [];
    const bmi = this.getBMI();

    // Age-based risks
    if (age >= 40 && age < 55) {
      risks.push({ level: 'medium', title: 'Cardiovascular Monitoring', text: 'At age ' + age + ', regular blood pressure and cholesterol checks are recommended. Consider annual cardiac screening.' });
      risks.push({ level: 'low', title: 'Eye Health', text: 'Vision changes may begin around this age. Annual eye exams are recommended, especially if you work at screens.' });
    }
    if (age >= 55) {
      risks.push({ level: 'high', title: 'Heart Disease Risk', text: 'Risk of heart disease increases significantly after 55. Monitor blood pressure, cholesterol, and maintain an active lifestyle.' });
      risks.push({ level: 'medium', title: 'Bone Health', text: 'Bone density decreases with age. Ensure adequate calcium and vitamin D intake. Consider a bone density scan.' });
      risks.push({ level: 'medium', title: 'Cancer Screenings', text: 'Regular cancer screenings (colon, prostate/breast) are crucial at this age. Consult your doctor about scheduling.' });
    }
    if (age >= 30 && age < 40) {
      risks.push({ level: 'low', title: 'Metabolic Health', text: 'Metabolism begins to slow. Focus on maintaining a balanced diet and regular exercise routine.' });
    }
    if (age >= 18 && age < 30) {
      risks.push({ level: 'low', title: 'Mental Wellness', text: 'Young adulthood can bring stress. Prioritize sleep, social connections, and stress management techniques.' });
    }

    // BMI-based risks
    if (bmi) {
      const bmiVal = parseFloat(bmi);
      if (bmiVal >= 30) {
        risks.push({ level: 'high', title: 'Obesity-Related Risks', text: 'A BMI of ' + bmi + ' increases risk for diabetes, heart disease, and joint problems. A structured weight loss plan is recommended.' });
      } else if (bmiVal >= 25) {
        risks.push({ level: 'medium', title: 'Weight Management', text: 'A BMI of ' + bmi + ' puts you in the overweight category. Small dietary changes and increased activity can help.' });
      } else if (bmiVal < 18.5) {
        risks.push({ level: 'medium', title: 'Underweight Concerns', text: 'A BMI of ' + bmi + ' suggests underweight. Ensure adequate nutrition and consult a dietitian if needed.' });
      }
    }

    // Condition-based
    if (conditions.includes('diabetes')) {
      risks.push({ level: 'high', title: 'Diabetes Management', text: 'Monitor blood sugar levels regularly. Maintain a low-glycemic diet and stay physically active. Regular A1C testing is essential.' });
    }
    if (conditions.includes('hypertension')) {
      risks.push({ level: 'high', title: 'Blood Pressure Control', text: 'Keep blood pressure below 130/80. Reduce sodium intake, manage stress, and take medications as prescribed.' });
    }
    if (conditions.includes('asthma')) {
      risks.push({ level: 'medium', title: 'Respiratory Health', text: 'Avoid known triggers, carry your rescue inhaler, and maintain regular check-ups with your pulmonologist.' });
    }
    if (conditions.includes('anxiety') || conditions.includes('depression')) {
      risks.push({ level: 'medium', title: 'Mental Health Support', text: 'Regular exercise, adequate sleep, and mindfulness practices can help. Don\'t hesitate to seek professional counseling.' });
    }
    if (conditions.includes('heart_disease')) {
      risks.push({ level: 'high', title: 'Cardiac Care', text: 'Follow your cardiologist\'s treatment plan closely. Monitor for warning signs like chest pain, shortness of breath, or irregular heartbeat.' });
    }

    // Lifestyle
    if (this.data.smoking === 'current') {
      risks.push({ level: 'high', title: 'Smoking Cessation', text: 'Smoking significantly increases risk of lung cancer, heart disease, and stroke. Quitting is the single best thing you can do for your health.' });
    }
    if (this.data.alcohol === 'heavy') {
      risks.push({ level: 'high', title: 'Alcohol Consumption', text: 'Heavy alcohol use damages the liver, heart, and brain. Consider reducing intake and speak with your doctor about support resources.' });
    }
    if (this.data.activity === 'sedentary') {
      risks.push({ level: 'medium', title: 'Physical Inactivity', text: 'Sedentary lifestyle increases risk of obesity, heart disease, and depression. Aim for at least 150 minutes of moderate exercise weekly.' });
    }

    return risks;
  },

  showResults() {
    const bmi = this.getBMI();
    const bmiCard = document.getElementById('bmiCard');
    const riskCards = document.getElementById('riskCards');
    const resultsEl = document.getElementById('profileResults');

    if (bmi) {
      const cat = this.getBMICategory(parseFloat(bmi));
      bmiCard.innerHTML = `
        <div style="display:flex;align-items:center;gap:20px;">
          <div style="text-align:center;">
            <div style="font-size:2.5rem;font-weight:700;font-family:'Playfair Display',serif;color:${cat.color};">${bmi}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);">BMI</div>
          </div>
          <div>
            <div style="font-weight:600;color:${cat.color};margin-bottom:4px;">${cat.label}</div>
            <div style="font-size:0.85rem;color:var(--text-muted);">Height: ${this.data.height}cm · Weight: ${this.data.weight}kg</div>
          </div>
        </div>`;

      // Update dashboard widget
      const dashBMI = document.getElementById('dashBMIResults');
      if (dashBMI) {
        dashBMI.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;background:rgba(255,255,255,0.02);padding:12px;border-radius:var(--radius-sm);border:1px solid rgba(255,255,255,0.06);">
            <div style="font-size:2rem;font-weight:700;color:${cat.color};">${bmi}</div>
            <div>
              <div style="font-weight:600;font-size:0.9rem;color:${cat.color};">${cat.label} BMI</div>
              <div style="font-size:0.75rem;color:var(--text-muted);">Age: ${this.data.age} · Weight: ${this.data.weight}kg</div>
            </div>
          </div>`;
      }
    }

    const risks = this.generateRisks();
    if (risks.length) {
      riskCards.innerHTML = risks.map(r => `
        <div class="risk-card ${r.level}">
          <h4>${r.title}</h4>
          <p>${r.text}</p>
        </div>`).join('');
      resultsEl.classList.remove('hidden');

      // Update dashboard
      const dashRisks = document.getElementById('dashRisks');
      if (dashRisks) {
        dashRisks.innerHTML = risks.slice(0, 3).map(r => `
          <div class="risk-card ${r.level}" style="margin-bottom:8px;">
            <h4 style="font-size:0.9rem;">${r.title}</h4>
            <p style="font-size:0.8rem;">${r.text.substring(0, 100)}...</p>
          </div>`).join('');
      }
    } else {
      resultsEl.classList.add('hidden');
    }
  }
};

function profileNextStep(step) {
  document.querySelectorAll('.profile-step').forEach(s => s.classList.remove('active'));
  document.getElementById('profileStep' + step).classList.add('active');

  document.querySelectorAll('.step-dot').forEach((dot, i) => {
    dot.classList.remove('active', 'done');
    if (i < step - 1) dot.classList.add('done');
    if (i === step - 1) dot.classList.add('active');
  });
}

function saveProfile() {
  Profile.save();
  Profile.showResults();
}

Profile.init();
