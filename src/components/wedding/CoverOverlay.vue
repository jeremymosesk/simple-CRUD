<script setup lang="ts">
import { computed, ref } from 'vue';
import { weddingData, type GuestInfo } from '../../data/wedding';

const props = defineProps<{
  guest?: GuestInfo | null;
}>();

const emit = defineEmits<{
  (e: 'open'): void;
}>();

const isOpening = ref(false);

const displayGreeting = computed(() => props.guest?.greeting?.trim() || 'Halo');
const displayGuestName = computed(() => props.guest?.name?.trim() || 'Bapak/Ibu/Saudara/i');

function handleOpen() {
  if (isOpening.value) return;
  isOpening.value = true;
  setTimeout(() => {
    emit('open');
  }, 550);
}
</script>

<template>
  <section class="cover-section" :class="{ 'is-opening': isOpening }" aria-label="Sampul Undangan">
    <!-- Full-bleed Van Gogh Starry Night x Princess Castle backdrop -->
    <div class="cover-bg-layer" aria-hidden="true">
      <img src="/assets/images/starry-castle-hero.svg" alt="" class="cover-bg-art" />
      <div class="cover-scrim"></div>
    </div>

    <div class="cover-wrapper">
      <div class="cover-content">
        <div class="cover-body">
          <!-- Frosted Ice-Blue Background Sheet (Viding theme 79 cover-body signature) -->
          <div class="cover-sheet"></div>

          <!-- Arched Castle Window Artwork -->
          <div class="cover-arch-frame">
            <img
              src="/assets/images/starry-castle-hero.svg"
              alt="Van Gogh Starry Night Castle"
              class="cover-arch-img"
            />
            <div class="arch-crest-badge">
              <img src="/assets/images/castle-crest.svg" alt="" aria-hidden="true" />
            </div>
          </div>

          <!-- Editorial Text + Personalized Guest Block -->
          <div class="cover-description">
            <div class="guest-greeting-block">
              <p class="greeting-text">{{ displayGreeting }}</p>
              <p class="greeting-name-text">{{ displayGuestName }}</p>
            </div>

            <p class="cover-eyebrow">The Wedding of</p>
            <h1 class="cover-title">{{ weddingData.couple.display }}</h1>
            <p class="cover-datetime">{{ weddingData.date.shortTime }}</p>
          </div>
        </div>

        <!-- Viding-style bottom overlapping CTA button -->
        <div class="cover-cta-wrap">
          <button
            type="button"
            class="btn-open-invitation"
            @click="handleOpen"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <span>Buka Undangan</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cover-section {
  position: fixed;
  inset: 0;
  z-index: 1000;
  min-block-size: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--blue-midnight);
  overflow-y: auto;
  overscroll-behavior: contain;
  transition: transform 0.75s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.75s ease;
}

.cover-section.is-opening {
  transform: translateY(-100%);
  opacity: 0;
  pointer-events: none;
}

.cover-bg-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.cover-bg-art {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(4px) brightness(0.72);
  transform: scale(1.04);
}

.cover-scrim {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 35%, rgba(16, 48, 108, 0.35), rgba(6, 17, 41, 0.78));
}

.cover-wrapper {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 440px;
  padding: 2rem 1.25rem 2.5rem;
  display: flex;
  justify-content: center;
}

.cover-content {
  position: relative;
  width: 100%;
  text-align: center;
}

.cover-body {
  position: relative;
  padding: 1.5rem 1.5rem 2.8rem;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.55);
  box-shadow: 0 28px 70px rgba(4, 14, 36, 0.6);
}

.cover-sheet {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(238, 245, 255, 0.88) 0%, rgba(220, 235, 255, 0.92) 100%);
  backdrop-filter: blur(16px);
  z-index: 0;
}

.cover-arch-frame {
  position: relative;
  z-index: 1;
  width: min(260px, 78%);
  aspect-ratio: 4 / 5;
  margin: 0 auto 1.25rem;
  border-radius: 999px 999px 20px 20px;
  overflow: hidden;
  border: 3px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0 14px 35px rgba(15, 42, 92, 0.28);
}

.cover-arch-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.arch-crest-badge {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 78px;
  height: 52px;
  background: rgba(242, 247, 255, 0.9);
  border-radius: 999px;
  padding: 4px 8px;
  border: 1px solid rgba(35, 87, 164, 0.25);
  box-shadow: 0 6px 16px rgba(9, 25, 62, 0.2);
}

.arch-crest-badge img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cover-description {
  position: relative;
  z-index: 1;
  color: var(--ink-navy);
}

.guest-greeting-block {
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(35, 87, 164, 0.2);
  border-radius: 14px;
  padding: 0.7rem 1rem;
  margin-bottom: 1.05rem;
}

.greeting-text {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 0.98rem;
  color: var(--blue-cobalt);
  margin-bottom: 0.15rem;
}

.greeting-name-text {
  font-family: var(--font-serif);
  font-size: 1.32rem;
  font-weight: 700;
  color: var(--ink-navy);
  line-height: 1.25;
}

.cover-eyebrow {
  font-size: 0.78rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--blue-cobalt);
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.cover-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 7vw, 2.75rem);
  font-weight: 400;
  color: var(--ink-navy);
  line-height: 1.1;
  margin-bottom: 0.45rem;
}

.cover-datetime {
  font-size: 0.82rem;
  color: var(--ink-muted);
  font-weight: 500;
  letter-spacing: 0.04em;
}

.cover-cta-wrap {
  position: relative;
  z-index: 3;
  margin-top: -1.35rem;
  display: flex;
  justify-content: center;
}

.btn-open-invitation {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.85rem 2.1rem;
  border-radius: 999px;
  border: 2px solid rgba(255, 255, 255, 0.75);
  background: linear-gradient(135deg, #1b468c 0%, #2a63b8 100%);
  color: #ffffff;
  font-family: var(--font-sans);
  font-size: 0.88rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  box-shadow: 0 12px 30px rgba(13, 40, 92, 0.42);
  transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
}

.btn-open-invitation:hover {
  transform: translateY(-2px);
  background: linear-gradient(135deg, #153872 0%, #2357a4 100%);
  box-shadow: 0 16px 38px rgba(13, 40, 92, 0.55);
}

.btn-open-invitation:active {
  transform: translateY(0);
}
</style>
