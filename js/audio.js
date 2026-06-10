/* js/audio.js */

class WeddingAudioController {
  constructor(audioUrl, buttonId) {
    this.audio = new Audio(audioUrl);
    this.audio.loop = true;
    this.audio.volume = 0; // start muted for fading in
    this.button = document.getElementById(buttonId);
    this.isPlaying = false;
    this.fadeInterval = null;
    
    if (this.button) {
      this.button.addEventListener('click', () => this.toggle());
    }
  }

  play() {
    this.audio.play()
      .then(() => {
        this.isPlaying = true;
        this.updateButtonUI(true);
        this.fadeInVolume(0.5, 2000); // fade to 50% volume over 2 seconds
      })
      .catch(err => {
        console.warn('Audio play failed or was blocked by browser:', err);
      });
  }

  pause() {
    this.fadeOutVolume(0, 1000, () => {
      this.audio.pause();
      this.isPlaying = false;
      this.updateButtonUI(false);
    });
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  fadeInVolume(targetVolume, durationMs) {
    if (this.fadeInterval) clearInterval(this.fadeInterval);
    
    const steps = 20;
    const intervalMs = durationMs / steps;
    const volumeStep = targetVolume / steps;
    
    this.fadeInterval = setInterval(() => {
      if (this.audio.volume + volumeStep >= targetVolume) {
        this.audio.volume = targetVolume;
        clearInterval(this.fadeInterval);
      } else {
        this.audio.volume += volumeStep;
      }
    }, intervalMs);
  }

  fadeOutVolume(targetVolume, durationMs, callback) {
    if (this.fadeInterval) clearInterval(this.fadeInterval);
    
    const steps = 20;
    const intervalMs = durationMs / steps;
    const currentVolume = this.audio.volume;
    const volumeStep = currentVolume / steps;
    
    this.fadeInterval = setInterval(() => {
      if (this.audio.volume - volumeStep <= targetVolume) {
        this.audio.volume = targetVolume;
        clearInterval(this.fadeInterval);
        if (callback) callback();
      } else {
        this.audio.volume -= volumeStep;
      }
    }, intervalMs);
  }

  updateButtonUI(isPlaying) {
    if (!this.button) return;

    if (isPlaying) {
      this.button.innerHTML = `
        <svg viewBox="0 0 24 24">
          <!-- Play icon (shown when active so click pauses) or Pause bars -->
          <rect x="6" y="4" width="4" height="16" />
          <rect x="14" y="4" width="4" height="16" />
        </svg>
      `;
      this.button.classList.add('anim-pulse');
      this.button.setAttribute('aria-label', 'Pause Music');
    } else {
      this.button.innerHTML = `
        <svg viewBox="0 0 24 24">
          <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" />
          <line x1="22" y1="9" x2="16" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <line x1="16" y1="9" x2="22" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `;
      this.button.classList.remove('anim-pulse');
      this.button.setAttribute('aria-label', 'Play Music');
    }
  }
}

// Global scope availability so main.js can trigger it on reveal
window.weddingAudio = null;

document.addEventListener('DOMContentLoaded', () => {
  // Setup audio player using a royalty-free wedding shehnai loop or flute placeholder
  window.weddingAudio = new WeddingAudioController('assets/audio/background-music.mp3', 'audio-toggle-btn');
});
