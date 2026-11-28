<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { weddingData } from '../../data/wedding';

interface GuestItem {
  id: number | string;
  code: string;
  greeting: string;
  name: string;
  guest_quota: number;
  notes?: string;
  created_at: string;
}

const mode = ref<'single' | 'bulk'>('single');
const greeting = ref('Halo');
const guestName = ref('');
const bulkNames = ref('');
const guestQuota = ref(2);
const notes = ref('');

const guests = ref<GuestItem[]>([]);
const searchQuery = ref('');
const isLoading = ref(false);
const isCreating = ref(false);
const feedbackError = ref('');
const feedbackSuccess = ref('');
const originUrl = ref('');
const copiedKey = ref<string | null>(null);
const copyStatus = ref<Record<string, string>>({});
const copyTimers = new Map<string, ReturnType<typeof setTimeout>>();

const filteredGuests = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return guests.value;
  return guests.value.filter(
    (g) =>
      g.name.toLowerCase().includes(q) ||
      g.code.toLowerCase().includes(q) ||
      (g.notes || '').toLowerCase().includes(q)
  );
});

function buildGuestUrl(code: string): string {
  const base = originUrl.value || '';
  return `${base}/u/${code}`;
}

function buildWhatsappMessage(item: GuestItem): string {
  const url = buildGuestUrl(item.code);
  return `${item.greeting} ${item.name},\n\nTanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir di pernikahan ${weddingData.couple.display}.\n\nBuka undangan digital Anda melalui tautan berikut:\n${url}\n\nMerupakan suatu kehormatan & kebahagiaan bagi kami atas kehadiran dan doa restu Anda.\n\nTerima kasih.`;
}

function buildWhatsappUrl(item: GuestItem): string {
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(buildWhatsappMessage(item))}`;
}

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

async function copyText(text: string, key: string, okText = 'Tersalin') {
  clearTimeout(copyTimers.get(key));
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    ok = legacyCopy(text);
  }
  copiedKey.value = ok ? key : null;
  copyStatus.value[key] = ok ? okText : 'Gagal menyalin';
  copyTimers.set(
    key,
    setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = null;
      copyStatus.value[key] = '';
    }, 2000)
  );
}

async function fetchGuests() {
  isLoading.value = true;
  try {
    const res = await fetch('/api/guests');
    if (res.ok) {
      guests.value = await res.json();
    }
  } catch (err) {
    console.error('Failed to load guests:', err);
  } finally {
    isLoading.value = false;
  }
}

async function handleCreate() {
  feedbackError.value = '';
  feedbackSuccess.value = '';

  if (mode.value === 'single') {
    if (!guestName.value.trim()) {
      feedbackError.value = 'Nama tamu wajib diisi.';
      return;
    }
  } else {
    const lines = bulkNames.value
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) {
      feedbackError.value = 'Masukkan minimal satu nama tamu (satu nama per baris).';
      return;
    }
  }

  isCreating.value = true;
  try {
    const payload =
      mode.value === 'single'
        ? {
            greeting: greeting.value.trim() || 'Halo',
            name: guestName.value.trim(),
            guest_quota: guestQuota.value,
            notes: notes.value.trim(),
          }
        : {
            greeting: greeting.value.trim() || 'Halo',
            names: bulkNames.value
              .split('\n')
              .map((l) => l.trim())
              .filter(Boolean),
            guest_quota: guestQuota.value,
            notes: notes.value.trim(),
          };

    const res = await fetch('/api/guests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      feedbackError.value = data.error || 'Gagal membuat tautan tamu.';
      return;
    }

    if (Array.isArray(data)) {
      guests.value = [...data, ...guests.value];
      bulkNames.value = '';
      feedbackSuccess.value = `${data.length} tautan undangan tamu berhasil dibuat.`;
    } else {
      guests.value.unshift(data);
      guestName.value = '';
      notes.value = '';
      feedbackSuccess.value = `Tautan untuk ${data.name} berhasil dibuat: /u/${data.code}`;
    }
  } catch (err) {
    console.error('Create guest failed:', err);
    feedbackError.value = 'Terjadi gangguan jaringan saat membuat tautan tamu.';
  } finally {
    isCreating.value = false;
  }
}

async function handleDelete(item: GuestItem) {
  try {
    const res = await fetch(`/api/guests/${encodeURIComponent(String(item.id))}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      guests.value = guests.value.filter((g) => g.code !== item.code);
    }
  } catch (err) {
    console.error('Delete guest error:', err);
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    originUrl.value = window.location.origin;
  }
  fetchGuests();
});
</script>

<template>
  <div class="generator-page">
    <header class="gen-hero">
      <div class="gen-hero-inner">
        <a href="/" class="back-link">← Lihat Undangan Utama</a>
        <span class="gen-eyebrow">GUEST LINK MANAGER</span>
        <h1>Generator Link Tamu Undangan</h1>
        <p>
          Buat tautan personal berformat singkat seperti
          <code>/u/mNs5ix2pdEuM</code> untuk pernikahan {{ weddingData.couple.display }}.
        </p>
      </div>
    </header>

    <main class="gen-main">
      <!-- Form Card -->
      <section class="gen-card">
        <div class="mode-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            :aria-selected="mode === 'single'"
            :class="{ active: mode === 'single' }"
            @click="mode = 'single'"
          >
            Satu Tamu
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="mode === 'bulk'"
            :class="{ active: mode === 'bulk' }"
            @click="mode = 'bulk'"
          >
            Banyak Tamu Sekaligus
          </button>
        </div>

        <form class="gen-form" @submit.prevent="handleCreate">
          <div class="form-row-2">
            <div class="field">
              <label for="gen-greeting">Sapaan</label>
              <select id="gen-greeting" v-model="greeting">
                <option value="Halo">Halo</option>
                <option value="Kepada Yth.">Kepada Yth.</option>
                <option value="Dear">Dear</option>
                <option value="Yth. Bapak/Ibu/Saudara/i">Yth. Bapak/Ibu/Saudara/i</option>
              </select>
            </div>

            <div class="field">
              <label for="gen-quota">Kuota Tamu (RSVP)</label>
              <select id="gen-quota" v-model.number="guestQuota">
                <option :value="1">1 Orang</option>
                <option :value="2">2 Orang</option>
                <option :value="3">3 Orang</option>
                <option :value="4">4 Orang</option>
                <option :value="5">5 Orang</option>
              </select>
            </div>
          </div>

          <div v-if="mode === 'single'" class="field">
            <label for="gen-name">Nama Tamu / Partner</label>
            <input
              id="gen-name"
              v-model="guestName"
              type="text"
              placeholder="Contoh: Jeremy & Partner"
              required
            />
          </div>

          <div v-else class="field">
            <label for="gen-bulk">Daftar Nama Tamu (1 nama per baris)</label>
            <textarea
              id="gen-bulk"
              v-model="bulkNames"
              rows="5"
              placeholder="Bpk. Hendra & Keluarga&#10;Clarissa & Partner&#10;Tim Kantor Divisi Produk"
              required
            ></textarea>
          </div>

          <div class="field">
            <label for="gen-notes">Catatan / Grup (opsional)</label>
            <input
              id="gen-notes"
              v-model="notes"
              type="text"
              placeholder="Contoh: Keluarga, Teman SMA, Rekan Kerja"
            />
          </div>

          <div v-if="feedbackError" class="alert error">{{ feedbackError }}</div>
          <div v-if="feedbackSuccess" class="alert success">{{ feedbackSuccess }}</div>

          <button type="submit" class="btn-generate" :disabled="isCreating">
            {{ isCreating ? 'Membuat Tautan...' : '✦ Generate Link Undangan' }}
          </button>
        </form>
      </section>

      <!-- Guest List Card -->
      <section class="gen-card">
        <div class="list-header">
          <div>
            <h2>Daftar Tautan Tamu</h2>
            <p class="list-sub">{{ guests.length }} tautan undangan tersimpan</p>
          </div>
          <input
            v-model="searchQuery"
            type="search"
            class="search-input"
            placeholder="Cari nama atau kode..."
            aria-label="Cari tamu"
          />
        </div>

        <div v-if="isLoading" class="empty-msg">Memuat daftar tamu...</div>
        <div v-else-if="filteredGuests.length === 0" class="empty-msg">
          Belum ada tamu yang cocok. Buat tautan tamu pertama Anda di atas.
        </div>

        <div v-else class="guest-list">
          <article v-for="item in filteredGuests" :key="item.code" class="guest-row">
            <div class="guest-main">
              <div class="guest-title-line">
                <span class="greeting-badge">{{ item.greeting }}</span>
                <h3>{{ item.name }}</h3>
                <span class="quota-pill">Maks. {{ item.guest_quota }} org</span>
                <span v-if="item.notes" class="note-pill">{{ item.notes }}</span>
              </div>

              <div class="guest-url-line">
                <code>{{ buildGuestUrl(item.code) }}</code>
              </div>
            </div>

            <div class="guest-actions">
              <div class="btn-with-status">
                <button
                  type="button"
                  class="action-btn primary"
                  @click="copyText(buildGuestUrl(item.code), `url-${item.code}`, 'Link tersalin')"
                >
                  {{ copiedKey === `url-${item.code}` ? '✓ Tersalin' : 'Salin Link' }}
                </button>
                <span class="sr-only-status" role="status">{{ copyStatus[`url-${item.code}`] || '' }}</span>
              </div>

              <button
                type="button"
                class="action-btn"
                @click="copyText(buildWhatsappMessage(item), `msg-${item.code}`, 'Teks WA tersalin')"
              >
                {{ copiedKey === `msg-${item.code}` ? '✓ Teks Tersalin' : 'Salin Pesan' }}
              </button>

              <a
                :href="buildWhatsappUrl(item)"
                target="_blank"
                rel="noopener noreferrer"
                class="action-btn wa"
              >
                WhatsApp
              </a>

              <a
                :href="`/u/${item.code}`"
                target="_blank"
                rel="noopener noreferrer"
                class="action-btn"
              >
                Buka ↗
              </a>

              <button
                type="button"
                class="action-btn danger"
                @click="handleDelete(item)"
                :aria-label="`Hapus ${item.name}`"
              >
                Hapus
              </button>
            </div>
          </article>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.generator-page {
  min-block-size: 100dvh;
  padding-bottom: 3rem;
}

.gen-hero {
  background: linear-gradient(135deg, #091939 0%, #173d7c 65%, #2b64b8 100%);
  color: #eef5ff;
  padding: 2.4rem 1.25rem 3rem;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.gen-hero-inner {
  max-width: 860px;
  margin: 0 auto;
}

.back-link {
  display: inline-block;
  color: #dbeafe;
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 600;
  margin-bottom: 1rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.28);
}

.gen-eyebrow {
  display: block;
  font-size: 0.72rem;
  letter-spacing: 0.25em;
  color: var(--star-gold);
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.gen-hero h1 {
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 5vw, 2.7rem);
  font-weight: 400;
  margin-bottom: 0.5rem;
}

.gen-hero p {
  font-size: 0.92rem;
  color: #dbeafe;
}

.gen-hero code {
  background: rgba(255, 255, 255, 0.14);
  padding: 0.15rem 0.45rem;
  border-radius: 6px;
  color: var(--star-gold);
}

.gen-main {
  max-width: 920px;
  margin: -1.5rem auto 0;
  padding: 0 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.gen-card {
  background: var(--blue-glass-strong);
  border: 1px solid var(--border-royal);
  border-radius: 22px;
  padding: 1.6rem;
  box-shadow: var(--shadow-royal);
  backdrop-filter: blur(12px);
}

.mode-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem;
  margin-bottom: 1.25rem;
}

.mode-tabs button {
  padding: 0.65rem;
  border-radius: 12px;
  border: 1px solid rgba(35, 87, 164, 0.22);
  background: #ffffff;
  color: var(--ink-muted);
  font-weight: 600;
  cursor: pointer;
}

.mode-tabs button.active {
  background: linear-gradient(135deg, #1b468c, #2d68bf);
  color: #ffffff;
  border-color: transparent;
}

.gen-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field label {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--ink-navy);
}

.field input,
.field select,
.field textarea,
.search-input {
  width: 100%;
  background: #ffffff;
  border: 1px solid rgba(35, 87, 164, 0.24);
  border-radius: 12px;
  padding: 0.7rem 0.9rem;
  font-family: inherit;
  font-size: 0.9rem;
  color: var(--ink-navy);
}

.alert {
  padding: 0.7rem 0.95rem;
  border-radius: 10px;
  font-size: 0.84rem;
}

.alert.error {
  background: #fee2e2;
  color: #991b1b;
}

.alert.success {
  background: #dcfce7;
  color: #166534;
}

.btn-generate {
  padding: 0.85rem 1.4rem;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, #1b468c, #2d68bf);
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(13, 40, 92, 0.25);
}

.list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.list-header h2 {
  font-family: var(--font-display);
  font-size: 1.7rem;
  color: var(--ink-navy);
  font-weight: 400;
}

.list-sub {
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.search-input {
  max-width: 260px;
}

.guest-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.guest-row {
  background: #ffffff;
  border: 1px solid rgba(35, 87, 164, 0.16);
  border-radius: 16px;
  padding: 1rem 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.guest-main {
  min-inline-size: 0;
}

.guest-title-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.35rem;
}

.guest-title-line h3 {
  font-family: var(--font-serif);
  font-size: 1.22rem;
  color: var(--ink-navy);
}

.greeting-badge,
.quota-pill,
.note-pill {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
}

.greeting-badge {
  background: rgba(35, 87, 164, 0.12);
  color: var(--blue-prussian);
}

.quota-pill {
  background: #eef5ff;
  color: var(--blue-cobalt);
}

.note-pill {
  background: #fef3c7;
  color: #92400e;
}

.guest-url-line code {
  display: block;
  font-size: 0.8rem;
  color: var(--blue-cobalt);
  word-break: break-all;
}

.guest-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.btn-with-status {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.sr-only-status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.action-btn {
  padding: 0.42rem 0.85rem;
  border-radius: 999px;
  border: 1px solid rgba(35, 87, 164, 0.25);
  background: #f8fbff;
  color: var(--ink-navy);
  font-size: 0.78rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}

.action-btn.primary {
  background: var(--blue-prussian);
  color: #ffffff;
  border-color: transparent;
}

.action-btn.wa {
  background: #16a34a;
  color: #ffffff;
  border-color: transparent;
}

.action-btn.danger {
  color: #b91c1c;
  border-color: rgba(185, 28, 28, 0.25);
  background: #fef2f2;
}

.empty-msg {
  text-align: center;
  padding: 2rem 1rem;
  color: var(--ink-muted);
}

@media (max-width: 600px) {
  .form-row-2 {
    grid-template-columns: 1fr;
  }
  .search-input {
    max-width: 100%;
  }
}
</style>
