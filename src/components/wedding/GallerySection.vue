<script setup lang="ts">
import { ref } from 'vue';
import { weddingData } from '../../data/wedding';

const dialogRef = ref<HTMLDialogElement | null>(null);
const activeIndex = ref(0);

function openLightbox(index: number) {
  activeIndex.value = index;
  dialogRef.value?.showModal();
}

function closeLightbox() {
  dialogRef.value?.close();
}

function showPrev() {
  activeIndex.value =
    (activeIndex.value - 1 + weddingData.gallery.length) % weddingData.gallery.length;
}

function showNext() {
  activeIndex.value = (activeIndex.value + 1) % weddingData.gallery.length;
}
</script>

<template>
  <section class="gallery-section" id="gallery">
    <div class="gallery-container">
      <div class="section-header">
        <span class="eyebrow">STARLIGHT MEMORIES</span>
        <h2>Galeri Momen</h2>
        <p>Potret perjalanan kasih kami di bawah langit biru berbintang.</p>
      </div>

      <!-- Viding-style multi-tile mosaic grid -->
      <div class="gallery-mosaic">
        <button
          v-for="(item, idx) in weddingData.gallery"
          :key="item.src"
          type="button"
          class="gallery-tile"
          :class="{ 'is-tall': idx === 3 }"
          @click="openLightbox(idx)"
          :aria-label="`Lihat foto: ${item.alt}`"
        >
          <img :src="item.src" :alt="item.alt" loading="lazy" />
          <span class="tile-overlay">Perbesar ✦</span>
        </button>
      </div>
    </div>

    <!-- Native modal dialog with scroll containment per modern-web-guidance -->
    <dialog ref="dialogRef" class="lightbox-dialog" @click.self="closeLightbox">
      <div class="lightbox-frame">
        <button
          type="button"
          class="lightbox-close"
          @click="closeLightbox"
          aria-label="Tutup pratinjau foto"
        >
          ✕
        </button>

        <img
          :src="weddingData.gallery[activeIndex]?.src"
          :alt="weddingData.gallery[activeIndex]?.alt"
          class="lightbox-img"
        />

        <div class="lightbox-controls">
          <button type="button" class="nav-pill" @click="showPrev" aria-label="Foto sebelumnya">
            ← Sebelumnya
          </button>
          <span class="lightbox-caption">
            {{ activeIndex + 1 }} / {{ weddingData.gallery.length }}
          </span>
          <button type="button" class="nav-pill" @click="showNext" aria-label="Foto berikutnya">
            Berikutnya →
          </button>
        </div>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.gallery-section {
  padding: 3.5rem 1.25rem;
}

.gallery-container {
  max-width: 960px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 2rem;
}

.eyebrow {
  display: block;
  font-size: 0.72rem;
  letter-spacing: 0.26em;
  color: var(--blue-cobalt);
  font-weight: 600;
  margin-bottom: 0.35rem;
}

h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.5vw, 2.6rem);
  color: var(--ink-navy);
  font-weight: 400;
  margin-bottom: 0.45rem;
}

.section-header p {
  color: var(--ink-muted);
  font-size: 0.92rem;
}

.gallery-mosaic {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.9rem;
}

.gallery-tile {
  position: relative;
  border: 2px solid rgba(255, 255, 255, 0.85);
  border-radius: 16px;
  overflow: hidden;
  padding: 0;
  background: var(--blue-prussian);
  cursor: pointer;
  box-shadow: var(--shadow-royal);
  aspect-ratio: 4 / 3;
}

.gallery-tile.is-tall {
  grid-row: span 2;
  aspect-ratio: auto;
}

.gallery-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.gallery-tile:hover img {
  transform: scale(1.05);
}

.tile-overlay {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  padding: 0.6rem;
  background: linear-gradient(to top, rgba(7, 19, 41, 0.78), transparent);
  color: #eef5ff;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.gallery-tile:hover .tile-overlay,
.gallery-tile:focus-visible .tile-overlay {
  opacity: 1;
}

/* Native <dialog> lightbox */
.lightbox-dialog {
  margin: auto;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 20px;
  background: rgba(9, 25, 62, 0.95);
  color: #eef5ff;
  padding: 1rem;
  max-width: min(760px, 92dvw);
  overscroll-behavior: contain;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.65);
}

.lightbox-dialog::backdrop {
  background: rgba(6, 16, 38, 0.78);
  backdrop-filter: blur(6px);
  overflow: hidden;
  overscroll-behavior: contain;
}

.lightbox-frame {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.lightbox-close {
  align-self: flex-end;
  min-inline-size: 32px;
  min-block-size: 32px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  cursor: pointer;
}

.lightbox-img {
  width: 100%;
  max-height: 70dvh;
  object-fit: contain;
  border-radius: 12px;
}

.lightbox-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.nav-pill {
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  border: 1px solid rgba(138, 184, 240, 0.45);
  background: rgba(35, 87, 164, 0.5);
  color: #ffffff;
  font-size: 0.8rem;
  cursor: pointer;
}

.lightbox-caption {
  font-size: 0.82rem;
  color: #bfdbfe;
}

@media (max-width: 720px) {
  .gallery-mosaic {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .gallery-tile.is-tall {
    grid-row: auto;
    aspect-ratio: 4 / 3;
  }
}
</style>
