<script setup lang="ts">
import { weddingData } from '../../data/wedding';
</script>

<template>
  <div class="closing-wrapper">
    <!-- Viding Theme 79 Thank Section -->
    <section class="thank-section">
      <div class="thank-container">
        <div class="thank-split">
          <div class="thank-text-card">
            <span class="thank-eyebrow">WITH LOVE &amp; GRATITUDE</span>
            <h2>Terima Kasih</h2>
            <p class="thank-body">
              Terima kasih telah menjadi bagian dari momen istimewa kami.
              Doa restu dan kehadiran Anda adalah hadiah terindah bagi awal perjalanan baru kami.
            </p>
            <div class="thank-couple">{{ weddingData.couple.display }}</div>
            <div class="thank-date">{{ weddingData.date.display }}</div>
          </div>

          <div class="thank-image-frame">
            <img
              src="/assets/images/starry-castle-hero.svg"
              alt="Starry Night Princess Castle"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>

    <footer class="viding-footer">
      <p>
        © 2027 The Wedding of {{ weddingData.couple.display }} • Starry Castle Royal Blue Edition
      </p>
    </footer>
  </div>
</template>

<style scoped>
.thank-section {
  padding: 2.5rem 1.25rem 4rem;
}

.thank-container {
  max-width: 920px;
  margin: 0 auto;
}

.thank-split {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  align-items: center;
  gap: 1.5rem;
  background: var(--blue-glass);
  border: 1px solid var(--border-royal);
  border-radius: 24px;
  padding: 1.5rem;
  box-shadow: var(--shadow-royal);
  backdrop-filter: blur(12px);
}

.thank-text-card {
  padding: 1.25rem;
  text-align: center;
}

.thank-eyebrow {
  display: block;
  font-size: 0.7rem;
  letter-spacing: 0.24em;
  color: var(--blue-cobalt);
  font-weight: 600;
  margin-bottom: 0.4rem;
}

.thank-text-card h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.5vw, 2.5rem);
  color: var(--ink-navy);
  font-weight: 400;
  margin-bottom: 0.8rem;
}

.thank-body {
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--ink-muted);
  margin-bottom: 1.4rem;
}

.thank-couple {
  font-family: var(--font-display);
  font-size: 1.65rem;
  color: var(--blue-prussian);
  margin-bottom: 0.25rem;
}

.thank-date {
  font-size: 0.78rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--blue-cobalt);
  font-weight: 600;
}

.thank-image-frame {
  border-radius: 18px;
  overflow: hidden;
  aspect-ratio: 6 / 4;
  border: 3px solid #ffffff;
  box-shadow: 0 16px 36px rgba(10, 32, 74, 0.22);
}

.thank-image-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.viding-footer {
  background: linear-gradient(90deg, #0d234d 0%, #173d7c 50%, #0d234d 100%);
  color: #e6f0ff;
  text-align: center;
  padding: 1.1rem 1rem 4.8rem;
  font-size: 0.78rem;
  letter-spacing: 0.04em;
}

@media (max-width: 760px) {
  .thank-split {
    grid-template-columns: 1fr;
  }
}
</style>
