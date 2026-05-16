<script setup lang="ts">
const stats = [
  { value: '8', unit: 'ฟีเจอร์', desc: 'ครอบคลุมทุกงานสำคัญ' },
  { value: '1', unit: 'ระบบ', desc: 'จัดการงานคลินิกได้ครบในที่เดียว' },
  { value: 'ไม่จำกัด', unit: 'สาขา', desc: 'รองรับในแพ็กเกจ Pro' },
  { value: '24/7', unit: '', desc: 'เข้าถึงได้ทุกอุปกรณ์' },
]

const sectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        isVisible.value = true
        observer.disconnect()
      }
    },
    { threshold: 0.1 }
  )
  if (sectionRef.value) observer.observe(sectionRef.value)
})
</script>

<template>
  <section
    ref="sectionRef"
    class="relative py-12 md:py-16 overflow-hidden border-y border-slate-100/70"
    :class="{ 'is-visible': isVisible }"
  >

    <!-- Gradient background -->
    <div class="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-brand-50/25 to-white pointer-events-none" />

    <!-- Ambient center glow (floats gently) -->
    <div class="glow-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[360px] bg-brand-100/20 rounded-full blur-[120px] pointer-events-none select-none" />

    <UContainer class="relative">

      <!-- Stats row -->
      <div class="max-w-5xl mx-auto mb-10 md:mb-12">
      <div
        class="reveal grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-100/80 rounded-2xl overflow-hidden shadow-sm"
        style="--delay: 0ms"
      >
        <div
          v-for="(stat, i) in stats"
          :key="i"
          class="stat-card flex flex-col items-center justify-center gap-1.5 px-4 py-7 md:py-9 bg-white text-center"
          :style="{ '--card-delay': `${i * 80}ms` }"
        >
          <span class="stat-value font-display text-3xl md:text-4xl font-black text-brand-600 leading-none tracking-[-0.03em] transition-colors duration-250">
            {{ stat.value }}
          </span>
          <span class="text-[11px] font-bold text-brand-400 uppercase tracking-[0.14em] leading-none">
            {{ stat.unit }}
          </span>
          <p class="text-slate-400 text-xs md:text-sm leading-snug mt-1 max-w-[120px]">
            {{ stat.desc }}
          </p>
        </div>
      </div>
      </div>

      <!-- Section header -->
      <div class="text-center mb-0">

        <!-- Label chip -->
        <div
          class="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 mb-4"
          style="--delay: 200ms"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
          <span class="text-[11px] font-bold text-brand-600 uppercase tracking-[0.18em] select-none">
            TRUSTED HEALTHCARE STANDARD
          </span>
        </div>

        <!-- Heading -->
        <h2
          class="reveal font-display text-3xl md:text-4xl font-black text-slate-900 leading-[1.15] tracking-[-0.02em] mb-3"
          style="--delay: 310ms"
        >
          ไว้วางใจโดยองค์กร<br>และมาตรฐานด้านสุขภาพ
        </h2>

        <!-- Description -->
        <p
          class="reveal text-slate-500 text-base md:text-lg leading-relaxed max-w-md mx-auto"
          style="--delay: 420ms"
        >
          รองรับมาตรฐานด้านข้อมูล ความปลอดภัย<br class="hidden sm:block">
          และการเชื่อมต่อระบบสำหรับคลินิกยุคใหม่
        </p>
      </div>

    </UContainer>
  </section>
</template>

<style scoped>
/* ── Fade-up reveal ── */
.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--delay, 0ms);
}

.is-visible .reveal {
  opacity: 1;
  transform: translateY(0);
}

/* ── Per-card stagger inside the grid ── */
.is-visible .stat-card {
  animation: cardEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--card-delay, 0ms);
}

@keyframes cardEnter {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ── Stat card hover ── */
.stat-card {
  cursor: default;
  position: relative;
  transition: background-color 0.28s ease;
  isolation: isolate;
}

/* Subtle gradient wash on hover */
.stat-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(160deg, rgb(var(--color-primary-50) / 0.55) 0%, transparent 65%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.stat-card:hover::after {
  opacity: 1;
}

/* Value deepens slightly on hover */
.stat-card:hover .stat-value {
  color: rgb(var(--color-primary-700));
}

.stat-value {
  transition: color 0.28s ease;
}

/* Hairline top accent on hover */
.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 16px;
  right: 16px;
  height: 2px;
  border-radius: 0 0 2px 2px;
  background: linear-gradient(90deg, transparent, rgb(var(--color-primary-300) / 0.6), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.stat-card:hover::before {
  opacity: 1;
}

/* ── Floating glow ── */
.glow-orb {
  animation: floatGlow 10s ease-in-out infinite;
}

@keyframes floatGlow {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.2;
  }
  38% {
    transform: translate(-50%, -54%) scale(1.07);
    opacity: 0.28;
  }
  72% {
    transform: translate(-50%, -46%) scale(0.95);
    opacity: 0.15;
  }
}
</style>
