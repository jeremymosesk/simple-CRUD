<script setup lang="ts">
import { ref } from 'vue';
import { weddingData } from '../../data/wedding';

const showAccounts = ref(false);
const copiedIndex = ref<number | null>(null);
const statusMessages = ref<Record<number, string>>({});
const timers = new Map<number, ReturnType<typeof setTimeout>>();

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

async function copyAccount(accountNumber: string, idx: number) {
  clearTimeout(timers.get(idx));
  let ok = false;
  try {
    await navigator.clipboard.writeText(accountNumber);
    ok = true;
  } catch {
    ok = legacyCopy(accountNumber);
  }

  copiedIndex.value = ok ? idx : null;
  statusMessages.value[idx] = ok ? 'Nomor rekening tersalin' : 'Gagal menyalin';

  timers.set(
    idx,
    setTimeout(() => {
      if (copiedIndex.value === idx) copiedIndex.value = null;
      statusMessages.value[idx] = '';
    }, 2200)
  );
}
</script>

<template>
  <section class="gift-section" id="gift">
    <div class="gift-container">
      <div class="gift-card-wrap">
        <span class="gift-eyebrow">TANDA KASIH</span>
        <h2>E-Gift</h2>
        <p class="gift-desc">
          Kehadiran dan doa restu dari Bapak/Ibu/Saudara/i sangat berarti bagi kami.
          Namun, tanpa mengurangi rasa hormat, bagi yang ingin memberikan tanda kasih
          untuk kedua mempelai, dengan senang hati kami menerimanya melalui tautan di bawah ini.
        </p>

        <button
          type="button"
          class="btn-toggle-gift"
          :aria-expanded="showAccounts"
          @click="showAccounts = !showAccounts"
        >
          <span>{{ showAccounts ? 'Tutup Detail Rekening' : 'Kirim Tanda Kasih' }}</span>
        </button>

        <div v-if="showAccounts" class="accounts-grid">
          <article
            v-for="(acc, idx) in weddingData.bankAccounts"
            :key="acc.accountNumber + idx"
            class="bank-card"
          >
            <div class="bank-badge">{{ acc.bank }} • {{ acc.currency }}</div>
            <div class="bank-number" :id="`acc-num-${idx}`">{{ acc.accountNumber }}</div>
            <div class="bank-holder">a.n. {{ acc.holder }}</div>

            <div class="copy-wrap">
              <button
                type="button"
                class="copy-acc-btn"
                :data-copied="copiedIndex === idx ? '' : undefined"
                :aria-label="`Salin nomor rekening ${acc.bank} ${acc.holder}`"
                @click="copyAccount(acc.accountNumber, idx)"
              >
                <span>{{ copiedIndex === idx ? '✓ Tersalin' : 'Salin Rekening' }}</span>
              </button>
              <span class="sr-status" role="status">{{ statusMessages[idx] || '' }}</span>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gift-section {
  padding: 2.5rem 1.25rem 3.5rem;
}

.gift-container {
  max-width: 820px;
  margin: 0 auto;
}

.gift-card-wrap {
  background: var(--blue-glass);
  border: 1px solid var(--border-royal);
  border-radius: 22px;
  padding: 2.5rem 1.6rem;
  text-align: center;
  box-shadow: var(--shadow-royal);
  backdrop-filter: blur(12px);
}

.gift-eyebrow {
  display: block;
  font-size: 0.7rem;
  letter-spacing: 0.26em;
  color: var(--blue-cobalt);
  font-weight: 600;
  margin-bottom: 0.35rem;
}

h2 {
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 4.5vw, 2.5rem);
  color: var(--ink-navy);
  font-weight: 400;
  margin-bottom: 0.75rem;
}

.gift-desc {
  max-width: 580px;
  margin: 0 auto 1.5rem;
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--ink-muted);
}

.btn-toggle-gift {
  padding: 0.75rem 1.8rem;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, #1b468c 0%, #2d68bf 100%);
  color: #ffffff;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(13, 40, 92, 0.28);
  transition: transform 0.2s ease;
}

.btn-toggle-gift:hover {
  transform: translateY(-2px);
}

.accounts-grid {
  margin-top: 1.75rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 1rem;
}

.bank-card {
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(35, 87, 164, 0.2);
  border-radius: 16px;
  padding: 1.25rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
}

.bank-badge {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--blue-cobalt);
  background: rgba(75, 132, 211, 0.14);
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
}

.bank-number {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: var(--ink-navy);
  letter-spacing: 0.04em;
}

.bank-holder {
  font-size: 0.8rem;
  color: var(--ink-muted);
  margin-bottom: 0.5rem;
}

.copy-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.copy-acc-btn {
  min-inline-size: 24px;
  min-block-size: 32px;
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  border: 1px solid rgba(35, 87, 164, 0.35);
  background: #ffffff;
  color: var(--blue-prussian);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.copy-acc-btn[data-copied] {
  background: var(--blue-prussian);
  color: #ffffff;
}

.sr-status {
  font-size: 0.72rem;
  color: var(--blue-cobalt);
  min-block-size: 1em;
}
</style>
