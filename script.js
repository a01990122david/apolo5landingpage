const timer = document.querySelector('#missionTimer');
if (timer) timer.textContent = 'MISIÓN CONCLUIDA';

const soundtrackToggle = document.querySelector('#soundtrackToggle');
const soundtrackAudio = document.querySelector('#soundtrackAudio');
if (soundtrackToggle && soundtrackAudio) {
  soundtrackToggle.addEventListener('click', async () => {
    if (soundtrackAudio.paused) {
      try {
        await soundtrackAudio.play();
        soundtrackToggle.setAttribute('aria-pressed', 'true');
        soundtrackToggle.querySelector('.sound-label').textContent = 'Pausar soundtrack';
      } catch (error) {
        soundtrackToggle.querySelector('.sound-label').textContent = 'No se pudo reproducir';
      }
    } else {
      soundtrackAudio.pause();
      soundtrackToggle.setAttribute('aria-pressed', 'false');
      soundtrackToggle.querySelector('.sound-label').textContent = 'Activar soundtrack';
    }
  });
}

const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', event => {
  if (glow) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});

const reveal = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.section-shell').forEach(section => reveal.observe(section));
