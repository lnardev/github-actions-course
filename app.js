// ── State ──────────────────────────────────────────
let currentSlide = 0;
const totalSlides = document.querySelectorAll('.slide').length;

// ── Navigation ─────────────────────────────────────
function goToSlide(idx) {
  const slides = document.querySelectorAll('.slide');
  const navItems = document.querySelectorAll('.slide-nav-item');

  if (idx < 0 || idx >= totalSlides) return;

  // Mark prev as done
  if (currentSlide !== idx) {
    navItems[currentSlide]?.classList.add('done');
  }

  slides[currentSlide]?.classList.remove('active');
  navItems[currentSlide]?.classList.remove('active');

  currentSlide = idx;

  slides[currentSlide]?.classList.add('active');
  navItems[currentSlide]?.classList.add('active');
  navItems[currentSlide]?.classList.remove('done');

  updateProgress();
  updateNavButtons();
  scrollToNav(navItems[currentSlide]);
}

function updateProgress() {
  const pct = Math.round(((currentSlide + 1) / totalSlides) * 100);
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-label').textContent = `${currentSlide + 1} / ${totalSlides}`;
}

function updateNavButtons() {
  const prev = document.getElementById('btn-prev');
  const next = document.getElementById('btn-next');
  if (prev) prev.disabled = currentSlide === 0;
  if (next) {
    if (currentSlide === totalSlides - 1) {
      next.textContent = '🎉 Finalizar';
      next.onclick = () => alert('¡Felicidades! Completaste el curso de GitHub Actions 🎉');
    } else {
      next.innerHTML = 'Siguiente <span>→</span>';
      next.onclick = () => goToSlide(currentSlide + 1);
    }
  }
}

function scrollToNav(el) {
  el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

// ── Tabs ────────────────────────────────────────────
function initTabs(containerSel) {
  document.querySelectorAll(containerSel).forEach(container => {
    const tabs = container.querySelectorAll('.tab');
    const panels = container.querySelectorAll('.tab-panel');
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        panels[i]?.classList.add('active');
      });
    });
  });
}

// ── Copy Button ─────────────────────────────────────
function initCopyBtns() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.closest('.code-block').querySelector('.code-body');
      const text = code ? code.innerText.replace(/^\d+\t/gm, '').trim() : '';
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = '✓ Copiado';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = 'Copiar';
          btn.classList.remove('copied');
        }, 2000);
      }).catch(() => {
        btn.textContent = '✗ Error';
        setTimeout(() => { btn.textContent = 'Copiar'; }, 1500);
      });
    });
  });
}

// ── Trigger Interactive (Slide 3) ───────────────────
const triggerYaml = {
  push: `on:
  push:
    branches: [ "main", "develop" ]
    paths:
      - 'src/**'
      - '**.py'`,
  pull_request: `on:
  pull_request:
    branches: [ "main" ]
    types: [opened, synchronize, reopened]`,
  schedule: `on:
  schedule:
    # Cron: minuto hora día mes día-semana
    - cron: '0 6 * * 1-5'   # Lun–Vie a las 6am UTC`,
  workflow_dispatch: `on:
  workflow_dispatch:
    inputs:
      environment:
        description: 'Deploy environment'
        required: true
        default: 'staging'
        type: choice
        options: [staging, production]`,
  release: `on:
  release:
    types: [created, published]
  # Se dispara cuando publicas un release en GitHub`,
};

function initTriggerDemo() {
  const btns = document.querySelectorAll('.trig-btn');
  const preview = document.getElementById('trigger-yaml-preview');
  if (!btns.length || !preview) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const key = btn.dataset.trigger;
      preview.textContent = triggerYaml[key] || '';
    });
  });

  // default
  btns[0]?.click();
}

// ── Runner Selector (Slide 5) ───────────────────────
function initRunnerSelector() {
  const cards = document.querySelectorAll('.runner-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      cards.forEach(c => {
        c.classList.remove('selected');
        c.querySelector('.runner-detail')?.classList.remove('show');
      });
      card.classList.add('selected');
      card.querySelector('.runner-detail')?.classList.add('show');
    });
  });
}

// ── Quiz ────────────────────────────────────────────
function initQuizzes() {
  document.querySelectorAll('.quiz-opts-wrap').forEach(wrap => {
    const opts = wrap.querySelectorAll('.quiz-opt');
    const feedback = wrap.nextElementSibling;
    let answered = false;

    opts.forEach(opt => {
      opt.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const correct = opt.dataset.correct === 'true';
        opts.forEach(o => {
          if (o.dataset.correct === 'true') o.classList.add('correct');
          else o.classList.add('wrong');
        });
        if (feedback) {
          feedback.classList.add('show');
          if (correct) {
            feedback.classList.add('ok');
            feedback.textContent = '✓ ' + (opt.dataset.msg || '¡Correcto!');
          } else {
            feedback.classList.add('fail');
            feedback.textContent = '✗ ' + (opt.dataset.msg || 'Incorrecto, intenta de nuevo.');
          }
        }
      });
    });
  });
}

// ── Collapse Steps ───────────────────────────────────
function initSteps() {
  document.querySelectorAll('.step').forEach(step => {
    step.addEventListener('click', () => {
      step.classList.toggle('active');
    });
  });
}

// ── Init ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Sidebar nav
  document.querySelectorAll('.slide-nav-item').forEach((item, idx) => {
    item.addEventListener('click', () => goToSlide(idx));
  });

  // Footer nav
  document.getElementById('btn-prev')?.addEventListener('click', () => goToSlide(currentSlide - 1));
  document.getElementById('btn-next')?.addEventListener('click', () => goToSlide(currentSlide + 1));

  initTabs('.tabs-container');
  initCopyBtns();
  initTriggerDemo();
  initRunnerSelector();
  initQuizzes();
  initSteps();

  goToSlide(0);
});
