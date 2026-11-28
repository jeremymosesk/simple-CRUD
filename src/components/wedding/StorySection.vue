<script setup lang="ts">
import { weddingData } from '../../data/wedding';
</script>

<template>
  <section class="story-section" id="story">
    <div class="story-container">
      <!-- Viding Theme 79 Split Story Card -->
      <div class="story-content-wrap">
        <div class="story-background-sheet"></div>

        <div class="story-visual-col">
          <div class="story-arch-card">
            <img
              src="/assets/images/gallery-4.svg"
              alt="Our Starry Night Story"
              loading="lazy"
            />
          </div>
        </div>

        <div class="story-text-col">
          <div class="story-header">
            <span class="story-eyebrow">A FAIRYTALE UNDER THE STARS</span>
            <h2>Our Story</h2>
          </div>

          <div class="story-chapters">
            <article
              v-for="item in weddingData.story"
              :key="item.year + item.title"
              class="story-chapter"
            >
              <div class="chapter-meta">
                <span class="chapter-star" aria-hidden="true">✦</span>
                <span class="chapter-date">{{ item.year }}</span>
              </div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.story-section {
  padding: 4rem 1.25rem;
}

.story-container {
  max-width: 980px;
  margin: 0 auto;
}

.story-content-wrap {
  position: relative;
  display: grid;
  grid-template-columns: 0.9fr 1.15fr;
  align-items: center;
  gap: 2rem;
  padding: 2rem 1.5rem;
}

.story-background-sheet {
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  width: 74%;
  border-radius: 22px;
  background: var(--blue-glass);
  border: 1px solid var(--border-royal);
  box-shadow: var(--shadow-royal);
  backdrop-filter: blur(12px);
  z-index: 0;
}

.story-visual-col,
.story-text-col {
  position: relative;
  z-index: 1;
}

.story-arch-card {
  border-radius: 999px 999px 22px 22px;
  overflow: hidden;
  aspect-ratio: 3 / 4;
  border: 4px solid #ffffff;
  box-shadow: 0 18px 42px rgba(10, 32, 74, 0.24);
}

.story-arch-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.story-header {
  margin-bottom: 1.4rem;
}

.story-eyebrow {
  display: block;
  font-size: 0.7rem;
  letter-spacing: 0.24em;
  color: var(--blue-cobalt);
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.story-header h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.5vw, 2.6rem);
  color: var(--ink-navy);
  font-weight: 400;
}

.story-chapters {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.story-chapter {
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(35, 87, 164, 0.14);
}

.story-chapter:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.chapter-meta {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.2rem;
}

.chapter-star {
  color: var(--star-gold-deep);
  font-size: 0.85rem;
}

.chapter-date {
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--blue-cobalt);
  font-weight: 600;
}

.story-chapter h3 {
  font-family: var(--font-serif);
  font-size: 1.24rem;
  color: var(--ink-navy);
  margin-bottom: 0.3rem;
}

.story-chapter p {
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--ink-muted);
}

@media (max-width: 820px) {
  .story-content-wrap {
    grid-template-columns: 1fr;
    padding: 1.5rem;
  }

  .story-background-sheet {
    width: 100%;
  }

  .story-arch-card {
    max-width: 280px;
    margin: 0 auto;
  }

  .story-header {
    text-align: center;
  }
}
</style>
