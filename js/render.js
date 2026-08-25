async function main() {
  const res = await fetch('data/resume.json');
  const data = await res.json();

  // Header
  document.getElementById('name').textContent = data.meta.name;
  document.getElementById('tagline').textContent = data.meta.tagline;
  document.getElementById('location').textContent = data.meta.location;
  document.title = `${data.meta.name} — Resume`;
  document.getElementById('footer-location').textContent = data.meta.location;

  const emailLink = document.getElementById('email-link');
  if (data.meta.contact.email) {
    emailLink.href = `mailto:${data.meta.contact.email}`;
  } else {
    emailLink.hidden = true;
  }

  const pdfLink = document.getElementById('pdf-link');
  if (data.meta.pdf) {
    pdfLink.href = data.meta.pdf;
  } else {
    pdfLink.hidden = true;
  }

  // Stats
  const statsEl = document.getElementById('stats');
  statsEl.innerHTML = data.stats.map(s => `
    <div class="stat-card">
      <div class="stat-value">${s.value}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');

  // Profile
  document.getElementById('profile-short').textContent = data.profile.short;
  const fullEl = document.getElementById('profile-full');
  fullEl.innerHTML = data.profile.full.map(p => `<p>${p}</p>`).join('');
  const profileToggle = document.getElementById('profile-toggle');
  profileToggle.addEventListener('click', () => {
    const expanded = profileToggle.getAttribute('aria-expanded') === 'true';
    fullEl.hidden = expanded;
    profileToggle.setAttribute('aria-expanded', String(!expanded));
    profileToggle.textContent = expanded ? 'Read full profile ↓' : 'Show less ↑';
  });

  // Skills
  const skillsGrid = document.getElementById('skills-grid');
  skillsGrid.innerHTML = data.skillCategories.map(cat => `
    <div class="skill-category">
      <h3>${cat.name}</h3>
      <ul>${cat.skills.map(s => `<li>${s}</li>`).join('')}</ul>
    </div>
  `).join('');

  // Programmes
  const programmesGrid = document.getElementById('programmes-grid');
  programmesGrid.innerHTML = data.programmes.map((p, i) => `
    <div class="programme-card" data-index="${i}">
      <h3>${p.title}</h3>
      <div class="programme-meta">
        <span>${p.value}</span>
        ${p.team && p.team !== '—' ? `<span>Team ${p.team}</span>` : ''}
      </div>
      <div class="programme-summary">${p.summary}</div>
    </div>
  `).join('');
  programmesGrid.querySelectorAll('.programme-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('open'));
  });

  // Career timeline
  const timelineEl = document.getElementById('career-timeline');
  timelineEl.innerHTML = data.career.map((c, i) => `
    <div class="timeline-entry">
      <div class="timeline-period">${c.period}</div>
      <div class="timeline-role">${c.role}</div>
      <div class="timeline-org">${c.org}</div>
      <p class="timeline-summary">${c.summary}</p>
      <ul class="timeline-details" id="career-details-${i}" hidden>
        ${c.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
      <button class="timeline-toggle" data-target="career-details-${i}" aria-expanded="false">Show detail ↓</button>
    </div>
  `).join('');
  timelineEl.querySelectorAll('.timeline-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      target.hidden = expanded;
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.textContent = expanded ? 'Show detail ↓' : 'Hide detail ↑';
    });
  });

  // Functional experience
  const funcEl = document.getElementById('functional-tags');
  funcEl.innerHTML = data.functionalExperience.map(f => `<span class="tag">${f}</span>`).join('');

  // Education & certifications
  const eduEl = document.getElementById('education-list');
  eduEl.innerHTML = data.education.map(e => `<li><strong>${e.qualification}</strong> — ${e.institution}, ${e.year}</li>`).join('');

  const certEl = document.getElementById('cert-list');
  certEl.innerHTML = data.certifications.map(c => `<li>${c}</li>`).join('');
}

main().catch(err => {
  console.error('Failed to render resume:', err);
  document.body.innerHTML = '<p style="padding:40px;font-family:sans-serif;">Could not load resume data. Check that data/resume.json is reachable.</p>';
});
