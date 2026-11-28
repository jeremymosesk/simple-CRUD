<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { weddingData } from '../../data/wedding';

const isOpen = ref(false);
const isPlaying = ref(false);
const volume = ref(0.7);
const isMuted = ref(false);
const playerType = ref<'local' | 'youtube'>('local');
const currentTime = ref(0);
const duration = ref(0);
const localAudio = ref<HTMLAudioElement | null>(null);

function toggleWidget() {
  isOpen.value = !isOpen.value;
}

function formatTime(seconds: number): string {
  if (Number.isNaN(seconds) || seconds === 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

const progressPercentage = computed(() => {
  if (!duration.value) return 0;
  return (currentTime.value / duration.value) * 100;
});

function togglePlay() {
  if (playerType.value === 'local') {
    if (!localAudio.value) return;
    if (isPlaying.value) {
      localAudio.value.pause();
      isPlaying.value = false;
    } else {
      localAudio.value
        .play()
        .then(() => {
          isPlaying.value = true;
        })
        .catch(() => {
          isPlaying.value = false;
        });
    }
  } else {
    isPlaying.value = !isPlaying.value;
  }
}

function onTimeUpdate() {
  if (localAudio.value) {
    currentTime.value = localAudio.value.currentTime;
    duration.value = localAudio.value.duration || 0;
  }
}

function onLoadedMetadata() {
  if (localAudio.value) {
    duration.value = localAudio.value.duration || 0;
  }
}

function onAudioEnded() {
  isPlaying.value = false;
  currentTime.value = 0;
}

function seekAudio(event: MouseEvent) {
  if (!localAudio.value || !duration.value) return;
  const target = event.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const newTime = (clickX / rect.width) * duration.value;
  localAudio.value.currentTime = newTime;
  currentTime.value = newTime;
}

function toggleMute() {
  isMuted.value = !isMuted.value;
  if (localAudio.value) {
    localAudio.value.muted = isMuted.value;
  }
}

watch(volume, (newVol) => {
  if (localAudio.value) {
    localAudio.value.volume = newVol;
    if (newVol > 0 && isMuted.value) {
      isMuted.value = false;
      localAudio.value.muted = false;
    }
  }
});

function startPlaying() {
  if (playerType.value === 'local' && localAudio.value) {
    localAudio.value
      .play()
      .then(() => {
        isPlaying.value = true;
      })
      .catch(() => {
        isPlaying.value = false;
      });
  } else {
    isPlaying.value = true;
  }
}

defineExpose({
  startPlaying,
  togglePlay,
});
</script>

<template>
  <div class="music-floating-container" aria-label="Pemutar Musik Undangan">
    <audio
      ref="localAudio"
      :src="weddingData.localAudio.src"
      loop
      preload="metadata"
      @timeupdate="onTimeUpdate"
      @loadedmetadata="onLoadedMetadata"
      @ended="onAudioEnded"
    ></audio>

    <div v-if="isOpen" class="music-card-window">
      <div class="card-header">
        <div class="card-title-group">
          <div class="music-disc-mini" :class="{ spinning: isPlaying }">♪</div>
          <div>
            <div class="card-title">Starlight Soundtrack</div>
            <div class="card-status">{{ isPlaying ? 'Sedang Memutar' : 'Musik Jeda' }}</div>
          </div>
        </div>
        <button type="button" class="close-btn" @click="isOpen = false" aria-label="Tutup pemutar musik">
          ✕
        </button>
      </div>

      <div class="source-switcher">
        <button type="button" :class="{ active: playerType === 'local' }" @click="playerType = 'local'">
          Audio Musik
        </button>
        <button type="button" :class="{ active: playerType === 'youtube' }" @click="playerType = 'youtube'">
          YouTube
        </button>
      </div>

      <div v-if="playerType === 'local'" class="player-body">
        <div class="track-info">
          <div class="track-title">{{ weddingData.localAudio.title }}</div>
          <div class="track-artist">{{ weddingData.couple.display }}</div>
        </div>

        <div class="progress-section">
          <div class="progress-bar-bg" @click="seekAudio">
            <div class="progress-bar-fill" :style="{ width: `${progressPercentage}%` }"></div>
          </div>
          <div class="time-display">
            <span>{{ formatTime(currentTime) }}</span>
            <span>{{ formatTime(duration) }}</span>
          </div>
        </div>

        <div class="main-controls">
          <button
            type="button"
            class="ctrl-btn"
            @click="toggleMute"
            :aria-label="isMuted ? 'Nyalakan suara' : 'Bisukan suara'"
          >
            {{ isMuted || volume === 0 ? '🔇' : '🔊' }}
          </button>

          <button
            type="button"
            class="play-pause-btn"
            @click="togglePlay"
            :aria-label="isPlaying ? 'Jeda musik' : 'Putar musik'"
          >
            {{ isPlaying ? '❚❚' : '▶' }}
          </button>

          <input
            v-model.number="volume"
            type="range"
            min="0"
            max="1"
            step="0.05"
            class="vol-range"
            aria-label="Pengatur volume"
          />
        </div>
      </div>

      <div v-else class="youtube-body">
        <iframe
          :src="`https://www.youtube.com/embed/${weddingData.youtube.videoId}?enablejsapi=1&rel=0`"
          title="Wedding Soundtrack YouTube"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    </div>

    <div class="launcher-group">
      <button
        type="button"
        class="floating-launcher-btn"
        :class="{ 'is-playing': isPlaying }"
        @click="togglePlay"
        :aria-label="isPlaying ? 'Jeda musik latar' : 'Putar musik latar'"
      >
        <span class="disc-glyph" :class="{ spin: isPlaying }">{{ isPlaying ? '❚❚' : '♪' }}</span>
      </button>
      <button
        type="button"
        class="launcher-expand-btn"
        @click="toggleWidget"
        aria-label="Buka panel pemutar musik"
      >
        ⋯
      </button>
    </div>
  </div>
</template>

<style scoped>
.music-floating-container {
  position: fixed;
  bottom: 14px;
  right: 14px;
  z-index: 950;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.music-card-window {
  width: min(300px, calc(100dvw - 28px));
  background: rgba(11, 31, 68, 0.96);
  color: #eef5ff;
  border: 1px solid rgba(138, 184, 240, 0.35);
  border-radius: 18px;
  margin-bottom: 0.65rem;
  box-shadow: 0 20px 45px rgba(4, 14, 36, 0.55);
  backdrop-filter: blur(16px);
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.card-title-group {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.music-disc-mini {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2d68bf, #8ab8f0);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.music-disc-mini.spinning {
  @media (prefers-reduced-motion: no-preference) {
    animation: spin 4s linear infinite;
  }
}

.card-title {
  font-size: 0.85rem;
  font-weight: 600;
}

.card-status {
  font-size: 0.7rem;
  color: #bfdbfe;
}

.close-btn {
  background: transparent;
  border: none;
  color: #dbeafe;
  cursor: pointer;
  font-size: 1rem;
}

.source-switcher {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.4rem;
  padding: 0.6rem 0.9rem 0;
}

.source-switcher button {
  padding: 0.38rem;
  border-radius: 8px;
  border: 1px solid rgba(138, 184, 240, 0.25);
  background: rgba(255, 255, 255, 0.08);
  color: #dbeafe;
  font-size: 0.75rem;
  cursor: pointer;
}

.source-switcher button.active {
  background: #ffffff;
  color: var(--blue-prussian);
  font-weight: 600;
}

.player-body {
  padding: 0.85rem 1rem 1rem;
}

.track-info {
  text-align: center;
  margin-bottom: 0.7rem;
}

.track-title {
  font-size: 0.84rem;
  font-weight: 600;
}

.track-artist {
  font-size: 0.72rem;
  color: #93c5fd;
}

.progress-bar-bg {
  width: 100%;
  height: 5px;
  background: rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  cursor: pointer;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #67a1eb, #f0d48a);
}

.time-display {
  display: flex;
  justify-content: space-between;
  font-size: 0.68rem;
  color: #bfdbfe;
  margin-top: 0.25rem;
}

.main-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  margin-top: 0.7rem;
}

.ctrl-btn {
  background: transparent;
  border: none;
  font-size: 1rem;
  cursor: pointer;
}

.play-pause-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  background: #ffffff;
  color: var(--blue-prussian);
  font-weight: 700;
  cursor: pointer;
}

.vol-range {
  width: 72px;
  accent-color: #8ab8f0;
}

.youtube-body {
  padding: 0.8rem;
}

.youtube-body iframe {
  width: 100%;
  height: 150px;
  border: none;
  border-radius: 10px;
}

.launcher-group {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.floating-launcher-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.65);
  background: linear-gradient(135deg, #1b468c, #2d68bf);
  color: #ffffff;
  font-size: 1rem;
  cursor: pointer;
  box-shadow: 0 10px 26px rgba(6, 18, 42, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
}

.launcher-expand-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.45);
  background: rgba(11, 31, 68, 0.88);
  color: #eef5ff;
  font-size: 0.9rem;
  cursor: pointer;
}

.disc-glyph.spin {
  @media (prefers-reduced-motion: no-preference) {
    animation: spin 4s linear infinite;
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
