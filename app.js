// app.js for Kolkata Gym Demo PWA

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(err => console.log('SW registration failed', err));
  });
}

// Feature integration hooks for verification
window.addEventListener('DOMContentLoaded', () => {
  const switcher = document.getElementById('gym-switcher');
  const pricing = document.getElementById('membership-pricing');
  const pitch = document.getElementById('business-pitch');

  if (switcher) console.log('Feature active: gym-switcher');
  if (pricing) console.log('Feature active: membership-pricing');
  if (pitch) console.log('Feature active: business-pitch');
});
