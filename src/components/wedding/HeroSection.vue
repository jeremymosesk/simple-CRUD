<script setup lang="ts">
import { weddingData } from '../../data/wedding';
</script>

<template>
  <div class="hero-and-couple">
    <!-- Viding Theme 79 Header Hero Section -->
    <section class="header-section" id="home">
      <div class="header-bg-wrap" aria-hidden="true">
        <img src="/assets/images/starry-castle-hero.svg" alt="" class="header-bg-img" />
        <div class="header-overlay-gradient"></div>
      </div>

      <div class="header-inner">
        <div class="header-glass-card">
          <div class="header-eyebrow">THE WEDDING CELEBRATION</div>
          <h1 class="header-couple-title">
            {{ weddingData.couple.groom }} &amp;<br />
            {{ weddingData.couple.bride }}
          </h1>
          <div class="header-date-line">
            <span></span>
            <p>{{ weddingData.date.display }}</p>
            <span></span>
          </div>

          <div class="header-quote">
            <p class="quote-body">“{{ weddingData.quote.text }}”</p>
            <p class="quote-verse">({{ weddingData.quote.verse }})</p>
          </div>

          <a href="#couple" class="scroll-cue" aria-label="Gulir ke bagian mempelai">
            <span>Scroll</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 5v14M5 12l7 7 7-7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>

    <!-- Viding Theme 79 Couple Section -->
    <section class="couple-section" id="couple">
      <div class="section-container">
        <div class="couple-intro">
          <div class="starry-ornament" aria-hidden="true">✦ ☽ ✦</div>
          <h2 class="couple-blessing">Assalamu’alaikum / Shalom &amp; Salam Sejahtera</h2>
          <p class="couple-invite-text">
            Dengan memohon kasih dan berkat Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i
            untuk menghadiri hari bahagia pernikahan kami:
          </p>
        </div>

        <div class="couple-grid">
          <!-- Groom Card -->
          <article class="couple-card">
            <div class="portrait-arch">
              <img :src="weddingData.couple.groomPhoto" :alt="weddingData.couple.groomFullName" />
            </div>
            <div class="couple-details">
              <span class="couple-role-pill">The Groom</span>
              <h3 class="couple-fullname">{{ weddingData.couple.groomFullName }}</h3>
              <p class="parent-order">{{ weddingData.couple.groomOrder }}</p>
              <p class="parent-names">{{ weddingData.couple.groomParents }}</p>
              <a
                v-if="weddingData.couple.groomInstagram"
                :href="`https://instagram.com/${weddingData.couple.groomInstagram}`"
                target="_blank"
                rel="noopener noreferrer"
                class="sosmed-pill"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <span>@{{ weddingData.couple.groomInstagram }}</span>
              </a>
            </div>
          </article>

          <div class="couple-amp" aria-hidden="true">&amp;</div>

          <!-- Bride Card -->
          <article class="couple-card">
            <div class="portrait-arch">
              <img :src="weddingData.couple.bridePhoto" :alt="weddingData.couple.brideFullName" />
            </div>
            <div class="couple-details">
              <span class="couple-role-pill">The Bride</span>
              <h3 class="couple-fullname">{{ weddingData.couple.brideFullName }}</h3>
              <p class="parent-order">{{ weddingData.couple.brideOrder }}</p>
              <p class="parent-names">{{ weddingData.couple.brideParents }}</p>
              <a
                v-if="weddingData.couple.brideInstagram"
                :href="`https://instagram.com/${weddingData.couple.brideInstagram}`"
                target="_blank"
                rel="noopener noreferrer"
                class="sosmed-pill"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <span>@{{ weddingData.couple.brideInstagram }}</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.header-section {
  position: relative;
  min-block-size: min(88dvh, 760px);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 5.5rem 1.25rem 5rem;
}

.header-bg-wrap {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.header-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.header-overlay-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(6, 18, 42, 0.35) 0%,
    rgba(12, 34, 76, 0.25) 55%,
    rgba(231, 240, 255, 0.96) 100%
  );
}

.header-inner {
  position: relative;
  z-index: 2;
  width: min(640px, 100%);
  text-align: center;
}

.header-glass-card {
  background: rgba(11, 31, 68, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 26px;
  padding: 2.6rem 2rem;
  backdrop-filter: blur(14px);
  color: #f4f8ff;
  box-shadow: 0 24px 60px rgba(5, 16, 40, 0.42);
}

.header-eyebrow {
  font-size: 0.72rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--star-gold);
  font-weight: 600;
  margin-bottom: 0.8rem;
}

.header-couple-title {
  font-family: var(--font-display);
  font-size: clamp(2.6rem, 7vw, 4.2rem);
  font-weight: 400;
  line-height: 1.08;
  color: #ffffff;
  margin-bottom: 1.1rem;
  text-shadow: 0 6px 24px rgba(4, 12, 32, 0.45);
}

.header-date-line {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  margin-bottom: 1.5rem;
}

.header-date-line span {
  width: 36px;
  height: 1px;
  background: rgba(240, 212, 138, 0.65);
}

.header-date-line p {
  font-size: 0.84rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #dbeafe;
  font-weight: 500;
}

.header-quote {
  max-width: 490px;
  margin: 0 auto 1.6rem;
  padding-top: 1.1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.22);
}

.quote-body {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1.08rem;
  line-height: 1.6;
  color: #eef5ff;
  margin-bottom: 0.45rem;
}

.quote-verse {
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  color: var(--star-gold);
  font-weight: 600;
}

.scroll-cue {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  text-decoration: none;
  color: #ffffff;
  font-size: 0.76rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  padding: 0.5rem 1.15rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(35, 87, 164, 0.45);
  transition: transform 0.2s ease, background 0.2s ease;
}

.scroll-cue:hover {
  transform: translateY(2px);
  background: rgba(35, 87, 164, 0.75);
}

/* Couple Section */
.couple-section {
  padding: 3.5rem 1.25rem 2.5rem;
}

.section-container {
  max-width: 920px;
  margin: 0 auto;
}

.couple-intro {
  text-align: center;
  max-width: 620px;
  margin: 0 auto 2.5rem;
}

.starry-ornament {
  color: var(--blue-cobalt);
  letter-spacing: 0.3em;
  font-size: 0.95rem;
  margin-bottom: 0.65rem;
}

.couple-blessing {
  font-family: var(--font-display);
  font-size: clamp(1.55rem, 4vw, 2.1rem);
  color: var(--ink-navy);
  font-weight: 500;
  margin-bottom: 0.65rem;
}

.couple-invite-text {
  font-size: 0.94rem;
  line-height: 1.65;
  color: var(--ink-muted);
}

.couple-grid {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1.5rem;
}

.couple-card {
  background: var(--blue-glass);
  border: 1px solid rgba(35, 87, 164, 0.22);
  border-radius: 22px;
  padding: 1.75rem 1.4rem;
  text-align: center;
  box-shadow: var(--shadow-royal);
  backdrop-filter: blur(12px);
  transition: transform 0.25s ease, border-color 0.25s ease;
}

.couple-card:hover {
  transform: translateY(-3px);
  border-color: rgba(35, 87, 164, 0.45);
}

.portrait-arch {
  width: min(210px, 75%);
  aspect-ratio: 3 / 4;
  margin: 0 auto 1.25rem;
  border-radius: 999px 999px 18px 18px;
  overflow: hidden;
  border: 3px solid #ffffff;
  box-shadow: 0 12px 28px rgba(16, 48, 108, 0.2);
}

.portrait-arch img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.couple-role-pill {
  display: inline-block;
  font-size: 0.68rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--blue-cobalt);
  background: rgba(75, 132, 211, 0.12);
  padding: 0.25rem 0.8rem;
  border-radius: 999px;
  font-weight: 600;
  margin-bottom: 0.55rem;
}

.couple-fullname {
  font-family: var(--font-display);
  font-size: 1.55rem;
  color: var(--ink-navy);
  margin-bottom: 0.65rem;
}

.parent-order {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 0.96rem;
  color: var(--blue-cobalt);
  margin-bottom: 0.2rem;
}

.parent-names {
  font-size: 0.86rem;
  line-height: 1.5;
  color: var(--ink-muted);
  margin-bottom: 1rem;
}

.sosmed-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.95rem;
  border-radius: 999px;
  background: var(--blue-prussian);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 500;
  transition: background 0.2s ease, transform 0.2s ease;
}

.sosmed-pill:hover {
  background: var(--blue-cobalt);
  transform: translateY(-1px);
}

.couple-amp {
  font-family: var(--font-display);
  font-size: 3rem;
  color: var(--blue-cobalt);
  line-height: 1;
}

@media (max-width: 760px) {
  .couple-grid {
    grid-template-columns: 1fr;
    gap: 1.1rem;
  }
  .couple-amp {
    font-size: 2.2rem;
  }
}
</style>
