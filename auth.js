// ── Auth Module ──
const Auth = {
  getUser() {
    const data = localStorage.getItem('vitalai_user');
    return data ? JSON.parse(data) : null;
  },

  saveUser(name, email) {
    localStorage.setItem('vitalai_user', JSON.stringify({ name, email, joinedAt: new Date().toISOString() }));
  },

  logout() {
    localStorage.removeItem('vitalai_user');
    location.reload();
  },

  init() {
    const overlay = document.getElementById('authOverlay');
    const form = document.getElementById('authForm');
    const user = this.getUser();

    if (user) {
      overlay.classList.add('hidden');
      document.getElementById('appContainer').style.display = 'flex';
      this.updateUI(user);
      return;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('authName').value.trim();
      const email = document.getElementById('authEmail').value.trim();
      let valid = true;

      if (!name) {
        document.getElementById('nameError').style.display = 'block';
        valid = false;
      } else {
        document.getElementById('nameError').style.display = 'none';
      }

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('emailError').style.display = 'block';
        valid = false;
      } else {
        document.getElementById('emailError').style.display = 'none';
      }

      if (valid) {
        this.saveUser(name, email);
        overlay.classList.add('hidden');
        document.getElementById('appContainer').style.display = 'flex';
        this.updateUI({ name, email });
        if (typeof initApp === 'function') initApp();
      }
    });
  },

  updateUI(user) {
    const firstName = user.name.split(' ')[0];
    document.getElementById('sidebarUserName').textContent = user.name;
    document.getElementById('sidebarUserEmail').textContent = user.email;
    document.getElementById('userAvatar').textContent = user.name.charAt(0).toUpperCase();
    document.getElementById('dashUserName').textContent = firstName;

    document.getElementById('signOutBtn').addEventListener('click', () => this.logout());
  }
};

Auth.init();
