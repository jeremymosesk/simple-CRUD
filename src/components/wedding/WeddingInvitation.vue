<script setup lang="ts">
import { ref } from 'vue';
import { weddingData, type GuestInfo } from '../../data/wedding';
import CoverOverlay from './CoverOverlay.vue';
import HeroSection from './HeroSection.vue';
import CountdownSection from './CountdownSection.vue';
import StorySection from './StorySection.vue';
import GallerySection from './GallerySection.vue';
import EventSection from './EventSection.vue';
import RSVPSection from './RSVPSection.vue';
import GiftSection from './GiftSection.vue';
import FooterSection from './FooterSection.vue';
import MusicPlayer from './MusicPlayer.vue';

defineProps<{
  guest?: GuestInfo | null;
  isGuestRoute?: boolean;
}>();

const isInvitationOpened = ref(false);
const musicPlayerRef = ref<{ startPlaying: () => void } | null>(null);

function handleOpenInvitation() {
  isInvitationOpened.value = true;
  musicPlayerRef.value?.startPlaying();
}
</script>

<template>
  <div class="invitation-root">
    <CoverOverlay
      v-if="!isInvitationOpened"
      :guest="guest"
      @open="handleOpenInvitation"
    />

    <main class="main-app" :class="{ 'is-revealed': isInvitationOpened }">
      <HeroSection />
      <CountdownSection />
      <StorySection />
      <GallerySection />
      <EventSection />
      <RSVPSection :guest="guest" :is-guest-route="isGuestRoute" />
      <GiftSection />
      <FooterSection />
    </main>

    <!-- Floating Viding-style Bottom Quick Navigation -->
    <nav v-if="isInvitationOpened" class="floating-bottom-nav" aria-label="Navigasi Undangan">
      <a href="#home">Home</a>
      <a href="#couple">Couple</a>
      <a href="#story">Story</a>
      <a href="#gallery">Gallery</a>
      <a href="#event">Event</a>
      <a href="#rsvp">RSVP</a>
      <a href="#gift">E-Gift</a>
    </nav>

    <MusicPlayer ref="musicPlayerRef" />
  </div>
</template>

<style scoped>
.invitation-root {
  position: relative;
  width: 100%;
}

.main-app {
  width: 100%;
  opacity: 0.96;
  transition: opacity 0.5s ease;
}

.main-app.is-revealed {
  opacity: 1;
}

.floating-bottom-nav {
  position: fixed;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 900;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.45rem 0.7rem;
  border-radius: 999px;
  background: rgba(11, 31, 68, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.24);
  backdrop-filter: blur(14px);
  box-shadow: 0 12px 32px rgba(6, 18, 42, 0.38);
  max-width: calc(100dvw - 88px);
  overflow-x: auto;
}

.floating-bottom-nav a {
  text-decoration: none;
  color: #dbeafe;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  padding: 0.38rem 0.65rem;
  border-radius: 999px;
  white-space: nowrap;
  transition: background 0.2s ease, color 0.2s ease;
}

.floating-bottom-nav a:hover {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

@media (max-width: 640px) {
  .floating-bottom-nav {
    left: 12px;
    transform: none;
    max-width: calc(100dvw - 84px);
  }
}
</style>
