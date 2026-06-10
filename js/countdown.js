/* js/countdown.js */

class WeddingCountdown {
  constructor(targetDateString, elementIds) {
    this.targetDate = new Date(targetDateString).getTime();
    this.elements = {
      days: document.getElementById(elementIds.days),
      hours: document.getElementById(elementIds.hours),
      minutes: document.getElementById(elementIds.minutes),
      seconds: document.getElementById(elementIds.seconds)
    };
    this.interval = null;
  }

  start() {
    this.update(); // run immediately to prevent initial 00 values showing
    this.interval = setInterval(() => this.update(), 1000);
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  update() {
    const now = new Date().getTime();
    const distance = this.targetDate - now;

    if (distance < 0) {
      this.stop();
      this.renderZero();
      return;
    }

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    this.render(days, hours, minutes, seconds);
  }

  render(d, h, m, s) {
    if (this.elements.days) this.elements.days.innerText = String(d).padStart(2, '0');
    if (this.elements.hours) this.elements.hours.innerText = String(h).padStart(2, '0');
    if (this.elements.minutes) this.elements.minutes.innerText = String(m).padStart(2, '0');
    if (this.elements.seconds) this.elements.seconds.innerText = String(s).padStart(2, '0');
  }

  renderZero() {
    this.render(0, 0, 0, 0);
  }
}

// Initialize countdown on DOM load
document.addEventListener('DOMContentLoaded', () => {
  // Set target wedding date: August 30, 2026 at 11:15:00 IST (UTC+5:30)
  const countdown = new WeddingCountdown('2026-08-30T11:15:00+05:30', {
    days: 'countdown-days',
    hours: 'countdown-hours',
    minutes: 'countdown-minutes',
    seconds: 'countdown-seconds'
  });
  countdown.start();
});
