// ── Symptoms Module ──
const Symptoms = {
  selectedCategory: null,
  selectedSymptoms: new Set(),
  severity: null,

  symptomDB: {
    head: {
      symptoms: ['Headache', 'Dizziness', 'Blurred vision', 'Ear pain', 'Sore throat', 'Jaw pain', 'Scalp tenderness', 'Confusion', 'Memory issues'],
      conditions: {
        'Tension Headache': { symptoms: ['Headache', 'Jaw pain', 'Scalp tenderness'], likelihood: 'high', advice: 'Rest, hydrate, OTC pain relief. See a doctor if persistent.' },
        'Migraine': { symptoms: ['Headache', 'Blurred vision', 'Dizziness'], likelihood: 'medium', advice: 'Rest in a dark room. Avoid triggers. Consult a neurologist if frequent.' },
        'Inner Ear Infection': { symptoms: ['Dizziness', 'Ear pain'], likelihood: 'medium', advice: 'See a doctor for antibiotics if needed. Avoid sudden head movements.' },
        'Vertigo': { symptoms: ['Dizziness', 'Blurred vision'], likelihood: 'medium', advice: 'Try the Epley maneuver. See an ENT specialist if recurring.' },
        'Concussion': { symptoms: ['Headache', 'Confusion', 'Dizziness', 'Memory issues'], likelihood: 'high', advice: '⚠️ Seek immediate medical attention. Do not sleep alone.' },
      }
    },
    chest: {
      symptoms: ['Chest pain', 'Shortness of breath', 'Heart palpitations', 'Cough', 'Wheezing', 'Chest tightness', 'Pain when breathing'],
      conditions: {
        'Anxiety/Panic Attack': { symptoms: ['Chest pain', 'Heart palpitations', 'Shortness of breath'], likelihood: 'medium', advice: 'Practice deep breathing. If first occurrence, see a doctor to rule out cardiac issues.' },
        'Asthma': { symptoms: ['Wheezing', 'Shortness of breath', 'Chest tightness', 'Cough'], likelihood: 'high', advice: 'Use rescue inhaler. See a pulmonologist for management plan.' },
        'Bronchitis': { symptoms: ['Cough', 'Chest tightness', 'Wheezing'], likelihood: 'medium', advice: 'Rest, fluids, and humidifier. See doctor if cough lasts >3 weeks.' },
        'Cardiac Event': { symptoms: ['Chest pain', 'Shortness of breath', 'Pain when breathing'], likelihood: 'high', advice: '🚨 CALL EMERGENCY SERVICES IMMEDIATELY if pain is severe, radiating, or accompanied by sweating.' },
      }
    },
    abdomen: {
      symptoms: ['Stomach pain', 'Nausea', 'Bloating', 'Diarrhea', 'Constipation', 'Heartburn', 'Loss of appetite', 'Vomiting'],
      conditions: {
        'Gastritis': { symptoms: ['Stomach pain', 'Nausea', 'Bloating', 'Heartburn'], likelihood: 'high', advice: 'Avoid spicy/acidic foods. Try antacids. See a doctor if persistent.' },
        'Food Poisoning': { symptoms: ['Nausea', 'Vomiting', 'Diarrhea', 'Stomach pain'], likelihood: 'high', advice: 'Stay hydrated. Rest. Seek medical care if symptoms last >48 hours.' },
        'IBS': { symptoms: ['Bloating', 'Diarrhea', 'Constipation', 'Stomach pain'], likelihood: 'medium', advice: 'Track food triggers. Consider low-FODMAP diet. Consult gastroenterologist.' },
        'GERD': { symptoms: ['Heartburn', 'Nausea', 'Bloating'], likelihood: 'medium', advice: 'Avoid eating 3hrs before bed. Elevate head while sleeping. Avoid trigger foods.' },
      }
    },
    limbs: {
      symptoms: ['Joint pain', 'Muscle ache', 'Swelling', 'Numbness', 'Tingling', 'Weakness', 'Stiffness', 'Cramping'],
      conditions: {
        'Muscle Strain': { symptoms: ['Muscle ache', 'Stiffness', 'Swelling'], likelihood: 'high', advice: 'RICE method: Rest, Ice, Compression, Elevation. See doctor if not improving in a week.' },
        'Arthritis': { symptoms: ['Joint pain', 'Stiffness', 'Swelling'], likelihood: 'medium', advice: 'Low-impact exercise, anti-inflammatory diet, consult rheumatologist.' },
        'Carpal Tunnel': { symptoms: ['Numbness', 'Tingling', 'Weakness'], likelihood: 'medium', advice: 'Wrist splint, ergonomic workspace, stretching exercises. See doctor if persistent.' },
        'Peripheral Neuropathy': { symptoms: ['Numbness', 'Tingling', 'Weakness', 'Cramping'], likelihood: 'medium', advice: 'May indicate diabetes or B12 deficiency. See a doctor for blood tests.' },
      }
    },
    skin: {
      symptoms: ['Rash', 'Itching', 'Redness', 'Dry skin', 'Swelling', 'Bruising', 'Hives', 'Skin discoloration'],
      conditions: {
        'Allergic Reaction': { symptoms: ['Hives', 'Itching', 'Redness', 'Swelling'], likelihood: 'high', advice: 'Take antihistamine. Identify and avoid allergen. Seek emergency care if breathing is affected.' },
        'Eczema': { symptoms: ['Itching', 'Redness', 'Dry skin', 'Rash'], likelihood: 'medium', advice: 'Moisturize frequently. Avoid harsh soaps. See dermatologist for prescription options.' },
        'Contact Dermatitis': { symptoms: ['Rash', 'Redness', 'Itching'], likelihood: 'medium', advice: 'Wash affected area. Apply hydrocortisone cream. Identify and avoid the irritant.' },
      }
    },
    general: {
      symptoms: ['Fever', 'Fatigue', 'Weight loss', 'Night sweats', 'Chills', 'Body aches', 'Loss of appetite', 'Dehydration'],
      conditions: {
        'Common Cold/Flu': { symptoms: ['Fever', 'Body aches', 'Fatigue', 'Chills'], likelihood: 'high', advice: 'Rest, fluids, OTC medication for symptoms. See doctor if fever >103°F or lasting >5 days.' },
        'Dehydration': { symptoms: ['Fatigue', 'Dehydration', 'Dizziness'], likelihood: 'medium', advice: 'Drink water and electrolyte solutions. Rest in a cool place. Seek help if severe.' },
        'Chronic Fatigue': { symptoms: ['Fatigue', 'Body aches', 'Loss of appetite'], likelihood: 'low', advice: 'Rule out thyroid issues, anemia, or depression. See doctor for comprehensive blood work.' },
        'Infection': { symptoms: ['Fever', 'Night sweats', 'Chills', 'Fatigue'], likelihood: 'medium', advice: 'Monitor temperature. See doctor promptly. May need antibiotics or antiviral treatment.' },
      }
    }
  },

  init() {
    document.querySelectorAll('.body-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.body-cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedCategory = btn.dataset.cat;
        this.selectedSymptoms.clear();
        this.renderSymptoms();
      });
    });
  },

  renderSymptoms() {
    const list = document.getElementById('symptomList');
    const cat = this.symptomDB[this.selectedCategory];
    if (!cat) { list.innerHTML = '<p class="text-muted">Select a body area first</p>'; return; }

    list.innerHTML = cat.symptoms.map(s =>
      `<div class="checkbox-pill" data-symptom="${s}" onclick="Symptoms.toggleSymptom(this, '${s}')">${s}</div>`
    ).join('');
  },

  toggleSymptom(el, symptom) {
    el.classList.toggle('selected');
    if (el.classList.contains('selected')) this.selectedSymptoms.add(symptom);
    else this.selectedSymptoms.delete(symptom);
  },

  checkResults() {
    if (!this.selectedCategory || this.selectedSymptoms.size === 0) {
      alert('Please select a body area and at least one symptom.');
      return;
    }

    const cat = this.symptomDB[this.selectedCategory];
    const results = [];

    for (const [name, cond] of Object.entries(cat.conditions)) {
      const matchCount = cond.symptoms.filter(s => this.selectedSymptoms.has(s)).length;
      if (matchCount > 0) {
        const matchPct = matchCount / cond.symptoms.length;
        let likelihood = 'low';
        if (matchPct >= 0.7) likelihood = 'high';
        else if (matchPct >= 0.4) likelihood = 'medium';

        // Severity modifier
        if (this.severity === 'severe' && likelihood === 'medium') likelihood = 'high';

        results.push({ name, likelihood, advice: cond.advice, matchPct, matchCount });
      }
    }

    results.sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.likelihood] - order[b.likelihood];
    });

    this.renderResults(results);
  },

  renderResults(results) {
    const container = document.getElementById('symptomResults');
    const cards = document.getElementById('symptomResultCards');

    if (results.length === 0) {
      cards.innerHTML = '<div class="card"><p class="text-muted">No matching conditions found. If you\'re concerned, please consult a healthcare provider.</p></div>';
    } else {
      cards.innerHTML = results.map(r => `
        <div class="result-card">
          <div class="flex-between" style="margin-bottom:8px;">
            <div class="condition-name">${r.name}</div>
            <span class="likelihood ${r.likelihood}">${r.likelihood} match</span>
          </div>
          <p style="font-size:0.85rem;color:var(--text-muted);line-height:1.5;">${r.advice}</p>
        </div>`).join('');

      cards.innerHTML += `
        <div class="disclaimer-banner mt-2">
          <span>🏥</span>
          <span>These results are for <strong>informational purposes only</strong>. Always consult a qualified healthcare professional for proper diagnosis and treatment.</span>
        </div>`;
    }

    container.classList.remove('hidden');
    container.scrollIntoView({ behavior: 'smooth' });
  }
};

function setSeverity(level) {
  Symptoms.severity = level;
  document.querySelectorAll('.severity-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.sev === level);
  });
}

function checkSymptoms() {
  Symptoms.checkResults();
}

Symptoms.init();

function quickSymptomStart(cat) {
  navigateTo('symptoms');
  const btn = document.querySelector(`.body-cat-btn[data-cat="${cat}"]`);
  if (btn) {
    btn.click();
  }
}

