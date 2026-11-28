<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { weddingData, type GuestInfo } from '../../data/wedding';

const props = defineProps<{
  guest?: GuestInfo | null;
  isGuestRoute?: boolean;
}>();

interface RSVP {
  id: number | string;
  name: string;
  attendance: 'hadir' | 'tidak_hadir';
  guests_count: number;
  message: string;
  guest_code?: string | null;
  created_at: string;
}

const rsvps = ref<RSVP[]>([]);
const isLoading = ref(false);
const isSubmitting = ref(false);
const submitSuccess = ref(false);
const errorMessage = ref('');

const name = ref(props.guest?.name || '');
const attendance = ref<'hadir' | 'tidak_hadir'>('hadir');
const guestsCount = ref(1);
const message = ref('');

const quotaOptions = computed(() => {
  const maxQuota = Math.max(1, Math.min(10, props.guest?.guest_quota || 5));
  return Array.from({ length: maxQuota }, (_, i) => i + 1);
});

const totalAttending = computed(() =>
  rsvps.value.filter((r) => r.attendance === 'hadir').length
);
const totalNotAttending = computed(() =>
  rsvps.value.filter((r) => r.attendance === 'tidak_hadir').length
);

async function fetchRSVPs() {
  isLoading.value = true;
  try {
    const res = await fetch('/api/rsvps');
    if (res.ok) {
      rsvps.value = await res.json();
    }
  } catch (err) {
    console.error('Error fetching RSVPs:', err);
  } finally {
    isLoading.value = false;
  }
}

async function handleSubmit() {
  if (!name.value.trim()) {
    errorMessage.value = 'Silakan tuliskan nama Anda terlebih dahulu.';
    return;
  }
  if (!message.value.trim()) {
    errorMessage.value = 'Silakan tuliskan ucapan & doa restu Anda.';
    return;
  }

  errorMessage.value = '';
  isSubmitting.value = true;

  try {
    const res = await fetch('/api/rsvps', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.value.trim(),
        attendance: attendance.value,
        guests_count: attendance.value === 'hadir' ? guestsCount.value : 0,
        message: message.value.trim(),
        guest_code: props.guest?.code || null,
      }),
    });

    if (res.ok) {
      const newEntry = await res.json();
      rsvps.value.unshift(newEntry);
      message.value = '';
      submitSuccess.value = true;
      setTimeout(() => {
        submitSuccess.value = false;
      }, 4500);
    } else {
      const err = await res.json();
      errorMessage.value = err.error || 'Gagal menyimpan RSVP. Silakan coba lagi.';
    }
  } catch (err) {
    console.error('Error submitting RSVP:', err);
    errorMessage.value = 'Terjadi gangguan koneksi saat menyimpan ucapan.';
  } finally {
    isSubmitting.value = false;
  }
}

function timeAgo(dateStr: string): string {
  if (!dateStr) return 'Baru saja';
  const diffMins = Math.floor((Date.now() - new Date(dateStr).getTime()) / 60000);
  if (diffMins < 1) return 'Baru saja';
  if (diffMins < 60) return `${diffMins} menit lalu`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} jam lalu`;
  const diffDays = Math.floor(diffHours / 24);
  return diffDays === 1 ? 'Kemarin' : `${diffDays} hari lalu`;
}

onMounted(() => {
  if (!name.value && typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to') || params.get('u') || params.get('guest');
    if (to && to.trim()) {
      name.value = to.trim();
    }
  }
  fetchRSVPs();
});
</script>

<template>
  <section class="rsvp-wishes-section" id="rsvp">
    <div class="rsvp-container">
      <!-- Viding Theme 79 Split RSVP + Wishes Layout -->
      <div class="rsvp-split-card">
        <!-- Left Artwork Frame -->
        <div class="rsvp-art-col">
          <img
            src="/assets/images/gallery-2.svg"
            alt="RSVP Starry Night Illustration"
            class="rsvp-art-img"
            loading="lazy"
          />
          <div class="rsvp-art-caption">
            <span class="art-badge">RSVP &amp; WISHES</span>
            <h3>Konfirmasi Kehadiran</h3>
            <p>
              Doa &amp; kehadiran Anda melengkapi sukacita hari pernikahan {{ weddingData.couple.display }}.
            </p>
          </div>
        </div>

        <!-- Right Form Column -->
        <form class="rsvp-form-col" @submit.prevent="handleSubmit">
          <div v-if="guest?.name" class="guest-tag-banner">
            <span>Undangan personal untuk:</span>
            <strong>{{ guest.name }}</strong>
          </div>

          <div class="field-group">
            <label for="rsvp-name">Nama Lengkap / Keluarga</label>
            <input
              id="rsvp-name"
              v-model="name"
              type="text"
              placeholder="Tuliskan nama Anda..."
              :readonly="Boolean(guest?.code)"
              required
            />
          </div>

          <div class="field-group">
            <label>Konfirmasi Kehadiran</label>
            <div class="attendance-toggle">
              <button
                type="button"
                class="att-pill"
                :class="{ active: attendance === 'hadir' }"
                @click="attendance = 'hadir'"
              >
                ✓ Berkenan Hadir
              </button>
              <button
                type="button"
                class="att-pill"
                :class="{ active: attendance === 'tidak_hadir' }"
                @click="attendance = 'tidak_hadir'"
              >
                ✕ Berhalangan
              </button>
            </div>
          </div>

          <div v-if="attendance === 'hadir'" class="field-group">
            <label for="rsvp-quota">Jumlah Tamu (Maks. {{ quotaOptions.length }} orang)</label>
            <select id="rsvp-quota" v-model.number="guestsCount">
              <option v-for="q in quotaOptions" :key="q" :value="q">
                {{ q }} Orang
              </option>
            </select>
          </div>

          <div class="field-group">
            <label for="rsvp-message">Ucapan &amp; Doa Restu</label>
            <textarea
              id="rsvp-message"
              v-model="message"
              rows="4"
              placeholder="Tuliskan harapan dan doa terbaik Anda..."
              required
            ></textarea>
          </div>

          <div v-if="errorMessage" class="feedback error">{{ errorMessage }}</div>
          <div v-if="submitSuccess" class="feedback success">
            Terima kasih! Konfirmasi &amp; ucapan Anda telah tersimpan.
          </div>

          <button type="submit" class="btn-submit-rsvp" :disabled="isSubmitting">
            {{ isSubmitting ? 'Mengirim...' : 'Kirim Konfirmasi & Ucapan' }}
          </button>
        </form>
      </div>

      <!-- Wishes Wall -->
      <div class="wishes-wall-card">
        <div class="wishes-header">
          <div>
            <h3>Wedding Wishes</h3>
            <p class="wishes-sub">{{ rsvps.length }} ucapan dan doa restu</p>
          </div>
          <div class="wishes-stats">
            <span class="stat-chip hadir">✦ {{ totalAttending }} Hadir</span>
            <span class="stat-chip absen">{{ totalNotAttending }} Berhalangan</span>
          </div>
        </div>

        <div v-if="isLoading" class="wishes-empty">Memuat ucapan dari database...</div>
        <div v-else-if="rsvps.length === 0" class="wishes-empty">
          Belum ada ucapan tertulis. Jadilah yang pertama memberikan doa restu!
        </div>

        <div v-else class="wishes-scroll-list">
          <article v-for="item in rsvps" :key="item.id" class="wish-card">
            <div class="wish-top">
              <div class="wish-author">
                <div class="wish-avatar">{{ item.name.charAt(0).toUpperCase() }}</div>
                <div>
                  <div class="wish-name">{{ item.name }}</div>
                  <div class="wish-time">{{ timeAgo(item.created_at) }}</div>
                </div>
              </div>
              <span class="wish-badge" :class="item.attendance">
                {{ item.attendance === 'hadir' ? `Hadir (${item.guests_count})` : 'Berhalangan' }}
              </span>
            </div>
            <p class="wish-message">{{ item.message }}</p>
          </article>
        </div>
      </div>

      <!-- Host-only shortcut to Guest Generator (hidden on /u/[code] guest view) -->
      <div v-if="!isGuestRoute" class="host-generator-cta">
        <div>
          <h4>Generator Tautan Tamu Khusus</h4>
          <p>Buat tautan personal seperti <code>/u/mNs5ix2pdEuM</code> untuk dibagikan ke tamu undangan.</p>
        </div>
        <a href="/generate" class="btn-open-generator">
          Buka Generator Tamu →
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rsvp-wishes-section {
  padding: 3.5rem 1.25rem 2.5rem;
}

.rsvp-container {
  max-width: 920px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.rsvp-split-card {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 1.5rem;
  background: var(--blue-glass);
  border: 1px solid var(--border-royal);
  border-radius: 24px;
  padding: 1.5rem;
  box-shadow: var(--shadow-royal);
  backdrop-filter: blur(12px);
}

.rsvp-art-col {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  min-block-size: 320px;
  display: flex;
  align-items: flex-end;
}

.rsvp-art-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.rsvp-art-caption {
  position: relative;
  z-index: 1;
  width: 100%;
  padding: 1.5rem 1.25rem;
  background: linear-gradient(to top, rgba(7, 19, 41, 0.92), rgba(7, 19, 41, 0.2));
  color: #ffffff;
}

.art-badge {
  display: inline-block;
  font-size: 0.68rem;
  letter-spacing: 0.22em;
  color: var(--star-gold);
  font-weight: 600;
  margin-bottom: 0.3rem;
}

.rsvp-art-caption h3 {
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 400;
  margin-bottom: 0.35rem;
}

.rsvp-art-caption p {
  font-size: 0.84rem;
  color: #dbeafe;
  line-height: 1.5;
}

.rsvp-form-col {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 0.4rem 0.25rem;
}

.guest-tag-banner {
  background: rgba(35, 87, 164, 0.1);
  border: 1px solid rgba(35, 87, 164, 0.25);
  border-radius: 12px;
  padding: 0.65rem 0.9rem;
  font-size: 0.84rem;
  color: var(--ink-navy);
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field-group label {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--ink-navy);
}

.field-group input,
.field-group select,
.field-group textarea {
  width: 100%;
  background: #ffffff;
  border: 1px solid rgba(35, 87, 164, 0.24);
  border-radius: 12px;
  padding: 0.72rem 0.95rem;
  font-family: inherit;
  font-size: 0.92rem;
  color: var(--ink-navy);
}

.field-group input[readonly] {
  background: #eef4ff;
  color: var(--blue-prussian);
  font-weight: 600;
}

.field-group input:focus,
.field-group select:focus,
.field-group textarea:focus {
  outline: 2px solid rgba(75, 132, 211, 0.4);
  border-color: var(--blue-cobalt);
}

.attendance-toggle {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem;
}

.att-pill {
  padding: 0.65rem 0.75rem;
  border-radius: 12px;
  border: 1px solid rgba(35, 87, 164, 0.25);
  background: #ffffff;
  color: var(--ink-muted);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.att-pill.active {
  background: linear-gradient(135deg, #1b468c 0%, #2d68bf 100%);
  color: #ffffff;
  border-color: transparent;
}

.feedback {
  padding: 0.7rem 0.95rem;
  border-radius: 10px;
  font-size: 0.84rem;
}

.feedback.error {
  background: #fee2e2;
  color: #991b1b;
}

.feedback.success {
  background: #dcfce7;
  color: #166534;
}

.btn-submit-rsvp {
  padding: 0.85rem 1.4rem;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, #1b468c 0%, #2d68bf 100%);
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(13, 40, 92, 0.28);
  transition: transform 0.2s ease;
}

.btn-submit-rsvp:hover:not(:disabled) {
  transform: translateY(-2px);
}

.btn-submit-rsvp:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Wishes Wall */
.wishes-wall-card {
  background: var(--blue-glass);
  border: 1px solid var(--border-royal);
  border-radius: 24px;
  padding: 1.6rem;
  box-shadow: var(--shadow-royal);
  backdrop-filter: blur(12px);
}

.wishes-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.8rem;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid rgba(35, 87, 164, 0.14);
}

.wishes-header h3 {
  font-family: var(--font-display);
  font-size: 1.7rem;
  color: var(--ink-navy);
  font-weight: 400;
}

.wishes-sub {
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.wishes-stats {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.stat-chip {
  font-size: 0.76rem;
  font-weight: 600;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
}

.stat-chip.hadir {
  background: rgba(35, 87, 164, 0.14);
  color: var(--blue-prussian);
}

.stat-chip.absen {
  background: rgba(15, 36, 71, 0.08);
  color: var(--ink-muted);
}

.wishes-scroll-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  max-block-size: 400px;
  overflow-y: auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
  padding-right: 0.35rem;
}

.wish-card {
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(35, 87, 164, 0.15);
  border-radius: 16px;
  padding: 1rem 1.15rem;
}

.wish-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.55rem;
}

.wish-author {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.wish-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1b468c, #4b84d3);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 1rem;
}

.wish-name {
  font-weight: 600;
  font-size: 0.92rem;
  color: var(--ink-navy);
}

.wish-time {
  font-size: 0.74rem;
  color: var(--ink-muted);
}

.wish-badge {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
}

.wish-badge.hadir {
  background: rgba(35, 87, 164, 0.14);
  color: var(--blue-prussian);
}

.wish-badge.tidak_hadir {
  background: rgba(100, 116, 139, 0.14);
  color: #475569;
}

.wish-message {
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--ink-muted);
  white-space: pre-line;
}

.wishes-empty {
  text-align: center;
  padding: 2rem 1rem;
  color: var(--ink-muted);
  font-size: 0.9rem;
}

/* Host Generator CTA */
.host-generator-cta {
  background: linear-gradient(135deg, rgba(16, 44, 96, 0.94), rgba(29, 73, 146, 0.94));
  color: #eef5ff;
  border-radius: 20px;
  padding: 1.3rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  box-shadow: var(--shadow-royal);
}

.host-generator-cta h4 {
  font-family: var(--font-serif);
  font-size: 1.2rem;
  margin-bottom: 0.2rem;
}

.host-generator-cta p {
  font-size: 0.84rem;
  color: #cfe3fc;
}

.host-generator-cta code {
  background: rgba(255, 255, 255, 0.15);
  padding: 0.1rem 0.4rem;
  border-radius: 6px;
  color: var(--star-gold);
}

.btn-open-generator {
  display: inline-flex;
  align-items: center;
  padding: 0.7rem 1.35rem;
  border-radius: 999px;
  background: #ffffff;
  color: var(--blue-prussian);
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.2s ease;
}

.btn-open-generator:hover {
  transform: translateY(-2px);
}

@media (max-width: 780px) {
  .rsvp-split-card {
    grid-template-columns: 1fr;
  }
  .rsvp-art-col {
    min-block-size: 220px;
  }
}
</style>
