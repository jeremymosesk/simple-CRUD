<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { weddingData } from '../../data/wedding';

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const targetDate = new Date(weddingData.date.countdownTarget).getTime();
const now = ref(Date.now());
let timer: ReturnType<typeof setInterval> | null = null;

const countdown = computed<Countdown>(() => {
  const diff = Math.max(targetDate - now.value, 0);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
});

function generateCalendarIcs() {
  const icsData = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
UID:wedding-jeremy-sylvania-2027
SUMMARY:The Wedding of ${weddingData.couple.display}
DTSTART;TZID=Asia/Jakarta:20270227T100000
DTEND;TZID=Asia/Jakarta:20270227T210000
DESCRIPTION:The Wedding Celebration of ${weddingData.couple.groomFullName} & ${weddingData.couple.brideFullName}
LOCATION:${weddingData.venue}, ${weddingData.city}
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'The-Wedding-Jeremy-and-Sylvania.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

onMounted(() => {
  timer = setInterval(() => {
    now.value = Date.now();
  }, 1000);
});

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <section class="countdown-section" id="countdown">
    <div class="reminder-wrap">
      <img
        src="/assets/images/starry-castle-hero.svg"
        alt=""
        class="reminder-bg-img"
        aria-hidden="true"
      />
      <div class="reminder-tint" aria-hidden="true"></div>

      <div class="reminder-inner">
        <div class="reminder-eyebrow">COUNTING THE STARLIGHT MOMENTS</div>
        <h2 class="reminder-heading">Menuju Hari Bahagia</h2>

        <div class="countdown-row">
          <div class="cd-unit">
            <span class="cd-num">{{ String(countdown.days).padStart(2, '0') }}</span>
            <span class="cd-label">Hari</span>
          </div>
          <div class="cd-unit">
            <span class="cd-num">{{ String(countdown.hours).padStart(2, '0') }}</span>
            <span class="cd-label">Jam</span>
          </div>
          <div class="cd-unit">
            <span class="cd-num">{{ String(countdown.minutes).padStart(2, '0') }}</span>
            <span class="cd-label">Menit</span>
          </div>
          <div class="cd-unit">
            <span class="cd-num">{{ String(countdown.seconds).padStart(2, '0') }}</span>
            <span class="cd-label">Detik</span>
          </div>
        </div>
      </div>

      <!-- Viding Theme 79 overlapping Simpan Tanggal button -->
      <div class="reminder-actions">
        <a
          :href="weddingData.date.googleCalendarUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-reminder"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>Simpan Tanggal</span>
        </a>
        <button type="button" class="btn-reminder-outline" @click="generateCalendarIcs">
          Unduh .ICS
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.countdown-section {
  padding: 1.5rem 1.25rem 3.5rem;
  max-width: 820px;
  margin: 0 auto;
}

.reminder-wrap {
  position: relative;
  border-radius: 22px;
  padding: 2.5rem 1.5rem 0;
  text-align: center;
  overflow: visible;
  box-shadow: var(--shadow-royal);
}

.reminder-bg-img,
.reminder-tint {
  position: absolute;
  inset: 0;
  border-radius: 22px;
  pointer-events: none;
}

.reminder-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.reminder-tint {
  background: linear-gradient(135deg, rgba(10, 29, 66, 0.82) 0%, rgba(27, 72, 145, 0.78) 100%);
  border: 1px solid rgba(255, 255, 255, 0.28);
}

.reminder-inner {
  position: relative;
  z-index: 2;
  color: #ffffff;
}

.reminder-eyebrow {
  font-size: 0.7rem;
  letter-spacing: 0.25em;
  color: var(--star-gold);
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.reminder-heading {
  font-family: var(--font-display);
  font-size: clamp(1.7rem, 4vw, 2.2rem);
  font-weight: 400;
  margin-bottom: 1.5rem;
}

.countdown-row {
  display: flex;
  justify-content: center;
  gap: clamp(0.6rem, 3vw, 1.8rem);
  padding-bottom: 1.6rem;
}

.cd-unit {
  min-width: 70px;
  padding: 0.75rem 0.6rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.24);
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cd-num {
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 5vw, 2.6rem);
  line-height: 1;
  color: #ffffff;
  margin-bottom: 0.25rem;
}

.cd-label {
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #dbeafe;
}

.reminder-actions {
  position: relative;
  z-index: 3;
  display: flex;
  justify-content: center;
  gap: 0.65rem;
  flex-wrap: wrap;
  transform: translateY(50%);
}

.btn-reminder,
.btn-reminder-outline {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-reminder {
  background: linear-gradient(135deg, #1b468c 0%, #2d68bf 100%);
  color: #ffffff;
  border: 2px solid #ffffff;
  box-shadow: 0 10px 24px rgba(10, 29, 66, 0.3);
}

.btn-reminder-outline {
  background: #ffffff;
  color: var(--blue-prussian);
  border: 2px solid rgba(35, 87, 164, 0.28);
  box-shadow: 0 10px 24px rgba(10, 29, 66, 0.16);
}

.btn-reminder:hover,
.btn-reminder-outline:hover {
  transform: translateY(-2px);
}

@media (max-width: 480px) {
  .cd-unit {
    min-width: 60px;
    padding: 0.65rem 0.4rem;
  }
}
</style>
