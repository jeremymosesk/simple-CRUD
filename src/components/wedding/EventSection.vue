<script setup lang="ts">
import { weddingData } from '../../data/wedding';
</script>

<template>
  <section class="venue-section" id="event">
    <div class="venue-container">
      <!-- Viding Theme 79 Venue Header Banner -->
      <div class="venue-banner-card">
        <span class="venue-eyebrow">ROYAL WEDDING ITINERARY</span>
        <h2>Venue &amp; Acara</h2>
        <p class="venue-place-name">{{ weddingData.venue }} • {{ weddingData.city }}</p>
        <p class="venue-address">{{ weddingData.venueAddress }}</p>
        <p class="venue-note">
          Mohon untuk mengisi konfirmasi RSVP di bawah agar kami dapat menyambut kehadiran Anda dengan sebaik mungkin.
        </p>
      </div>

      <!-- 2 Side-by-Side Event Cards with Viding Date Ribbon -->
      <div class="events-grid">
        <article
          v-for="(ev, idx) in weddingData.events"
          :key="ev.title"
          class="event-card"
          :class="{ 'is-featured': idx === 1 }"
        >
          <div class="event-card-top">
            <div class="event-ribbon">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M12 2l2.4 4.8L20 7.6l-4 3.9.9 5.5L12 14.4 7.1 17l.9-5.5-4-3.9 5.6-.8L12 2z" />
              </svg>
            </div>
            <span class="event-sub">{{ ev.subtitle }}</span>
            <h3>{{ ev.title }}</h3>
          </div>

          <div class="event-date-box">
            <span class="ev-day">{{ ev.dayName }}</span>
            <span class="ev-num">{{ ev.dayNumber }}</span>
            <span class="ev-month">{{ ev.monthYear }}</span>
            <span class="ev-time">{{ ev.time }}</span>
          </div>

          <div class="event-location-box">
            <h4>{{ ev.locationName }}</h4>
            <p>{{ ev.address }}</p>
            <p v-if="ev.notes" class="ev-notes">{{ ev.notes }}</p>
          </div>

          <a
            :href="ev.mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-maps"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Lokasi</span>
          </a>
        </article>
      </div>

      <!-- Dresscode Pill Banner -->
      <div class="dresscode-bar">
        <span class="dc-label">Dresscode</span>
        <span class="dc-value">{{ weddingData.dresscode }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.venue-section {
  padding: 3.5rem 1.25rem;
}

.venue-container {
  max-width: 920px;
  margin: 0 auto;
}

.venue-banner-card {
  background: var(--blue-glass);
  border: 1px solid var(--border-royal);
  border-radius: 22px;
  padding: 2.2rem 1.6rem;
  text-align: center;
  box-shadow: var(--shadow-royal);
  backdrop-filter: blur(12px);
  margin-bottom: 1.75rem;
}

.venue-eyebrow {
  display: block;
  font-size: 0.7rem;
  letter-spacing: 0.26em;
  color: var(--blue-cobalt);
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.venue-banner-card h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.5vw, 2.6rem);
  color: var(--ink-navy);
  font-weight: 400;
  margin-bottom: 0.5rem;
}

.venue-place-name {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--blue-prussian);
  margin-bottom: 0.25rem;
}

.venue-address {
  font-size: 0.88rem;
  color: var(--ink-muted);
  margin-bottom: 0.85rem;
}

.venue-note {
  font-size: 0.85rem;
  color: var(--ink-muted);
  max-width: 560px;
  margin: 0 auto;
  line-height: 1.55;
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.4rem;
  margin-bottom: 1.4rem;
}

.event-card {
  position: relative;
  background: var(--blue-glass);
  border: 1px solid var(--border-royal);
  border-radius: 22px;
  padding: 2rem 1.5rem;
  text-align: center;
  box-shadow: var(--shadow-royal);
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.event-card.is-featured {
  background: linear-gradient(180deg, rgba(16, 44, 96, 0.94) 0%, rgba(11, 30, 68, 0.96) 100%);
  color: #eef5ff;
  border-color: rgba(240, 212, 138, 0.45);
}

.event-ribbon {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  margin: 0 auto 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(75, 132, 211, 0.14);
  color: var(--blue-cobalt);
}

.event-card.is-featured .event-ribbon {
  background: rgba(240, 212, 138, 0.16);
  color: var(--star-gold);
}

.event-sub {
  display: block;
  font-size: 0.68rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--blue-cobalt);
  font-weight: 600;
  margin-bottom: 0.3rem;
}

.event-card.is-featured .event-sub {
  color: var(--star-gold);
}

.event-card h3 {
  font-family: var(--font-display);
  font-size: 1.7rem;
  font-weight: 400;
  margin-bottom: 1.1rem;
}

.event-date-box {
  width: 100%;
  padding: 1rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(35, 87, 164, 0.16);
  margin-bottom: 1.15rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.event-card.is-featured .event-date-box {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}

.ev-day {
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-weight: 600;
}

.ev-num {
  font-family: var(--font-display);
  font-size: 2.8rem;
  line-height: 1.05;
}

.ev-month {
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 0.35rem;
}

.ev-time {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--blue-cobalt);
}

.event-card.is-featured .ev-time {
  color: var(--star-gold);
}

.event-location-box {
  margin-bottom: 1.4rem;
  flex: 1;
}

.event-location-box h4 {
  font-family: var(--font-serif);
  font-size: 1.2rem;
  margin-bottom: 0.3rem;
}

.event-location-box p {
  font-size: 0.84rem;
  line-height: 1.5;
  opacity: 0.86;
}

.ev-notes {
  margin-top: 0.45rem;
  font-style: italic;
  font-size: 0.8rem;
}

.btn-maps {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.65rem 1.5rem;
  border-radius: 999px;
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 600;
  background: var(--blue-prussian);
  color: #ffffff;
  transition: transform 0.2s ease, background 0.2s ease;
}

.event-card.is-featured .btn-maps {
  background: #ffffff;
  color: var(--blue-prussian);
}

.btn-maps:hover {
  transform: translateY(-2px);
}

.dresscode-bar {
  background: var(--blue-glass);
  border: 1px solid var(--border-royal);
  border-radius: 16px;
  padding: 1rem 1.4rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.6rem 1.2rem;
  text-align: center;
}

.dc-label {
  font-size: 0.72rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  font-weight: 700;
  color: var(--blue-cobalt);
}

.dc-value {
  font-family: var(--font-serif);
  font-size: 1.06rem;
  font-weight: 600;
  color: var(--ink-navy);
}

@media (max-width: 720px) {
  .events-grid {
    grid-template-columns: 1fr;
  }
}
</style>
