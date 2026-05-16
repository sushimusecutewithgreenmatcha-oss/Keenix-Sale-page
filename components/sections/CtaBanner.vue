<template>
  <section class="relative overflow-hidden py-28 md:py-36">

    <!-- ░░ BACKGROUND SYSTEM ░░ -->
    <!-- Base dark navy -->
    <div class="absolute inset-0 bg-[#050d1a]" />
    <!-- Top-to-bottom gradient overlay -->
    <div class="absolute inset-0 bg-gradient-to-b from-[#071426] via-[#050d1a] to-[#030a14]" />

    <!-- Primary center glow (brand blue) -->
    <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div class="w-[900px] h-[500px] rounded-full bg-brand-600/10 blur-[120px] animate-bg-drift" />
    </div>
    <!-- Secondary accent glow (cyan, offset) -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-sky-500/8 blur-[80px] pointer-events-none" />

    <!-- Dot grid texture -->
    <div
      class="absolute inset-0 pointer-events-none opacity-[0.35]"
      style="background-image: radial-gradient(rgba(148,198,255,0.12) 1px, transparent 1px); background-size: 28px 28px;"
    />

    <!-- Top shimmer line -->
    <div class="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent" />
    <!-- Bottom shimmer line -->
    <div class="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent" />

    <!-- ░░ CONTENT ░░ -->
    <UContainer class="relative">
      <div class="max-w-2xl mx-auto text-center">

        <!-- Badge -->
        <div class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-sky-300 text-xs font-semibold tracking-wide mb-10 reveal">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-60" />
            <span class="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
          </span>
          เริ่มต้นใช้งานฟรีวันนี้ ไม่ต้องใส่บัตรเครดิต
        </div>

        <!-- Heading -->
        <h2 class="font-display text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 reveal reveal-delay-1">
          <span class="block text-white leading-tight">พร้อมเริ่มต้นบริหาร</span>
          <span class="block leading-tight bg-gradient-to-r from-sky-300 via-brand-300 to-sky-400 bg-clip-text text-transparent mt-2">คลินิกอย่างมืออาชีพ?</span>
        </h2>

        <!-- Description -->
        <p class="text-base md:text-lg text-slate-400 leading-relaxed mb-12 max-w-md mx-auto reveal reveal-delay-2">
          เข้าร่วมกับคลินิกกว่า <span class="text-white font-semibold">500 แห่ง</span> ทั่วประเทศไทย<br class="hidden md:block">
          ที่ใช้ Keenix เป็นระบบหลักในการบริหารคลินิก
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-14 reveal reveal-delay-3">
          <!-- Primary -->
          <button class="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-white text-sm overflow-hidden shadow-[0_0_30px_-5px_rgba(56,189,248,0.5)] hover:shadow-[0_0_45px_-5px_rgba(56,189,248,0.7)] hover:-translate-y-0.5 transition-all duration-300">
            <div class="absolute inset-0 bg-gradient-to-r from-brand-500 via-sky-500 to-brand-400 transition-all duration-300" />
            <div class="absolute inset-0 bg-gradient-to-r from-brand-400 via-sky-400 to-brand-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <UIcon name="i-heroicons-sparkles-20-solid" class="relative w-4 h-4" />
            <span class="relative">ทดลองใช้ฟรี 30 วัน</span>
          </button>

          <!-- Secondary -->
          <button class="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold text-slate-300 text-sm border border-white/10 bg-white/4 backdrop-blur-sm hover:bg-white/8 hover:border-white/20 hover:text-white hover:-translate-y-0.5 transition-all duration-300">
            <UIcon name="i-heroicons-calendar-days-20-solid" class="w-4 h-4" />
            นัดสาธิตกับทีมงาน
          </button>
        </div>

        <!-- Benefit items -->
        <div class="flex flex-wrap items-center justify-center gap-0 mb-14 reveal reveal-delay-4">
          <div
            v-for="(item, i) in benefits"
            :key="i"
            class="flex items-center"
          >
            <div class="flex items-center gap-2 px-5 py-1">
              <div class="w-4 h-4 rounded-full bg-sky-500/15 flex items-center justify-center shrink-0">
                <UIcon name="i-heroicons-check-20-solid" class="w-3 h-3 text-sky-400" />
              </div>
              <span class="text-sm text-slate-400 whitespace-nowrap">{{ item }}</span>
            </div>
            <div v-if="i < benefits.length - 1" class="w-px h-4 bg-white/8 hidden sm:block" />
          </div>
        </div>

        <!-- LINE contact card -->
        <div class="inline-flex flex-col sm:flex-row items-center gap-5 bg-white/4 border border-blue-400/20 rounded-2xl px-8 py-5 backdrop-blur-sm reveal">
          <div class="flex items-center gap-2 text-sm text-slate-500">
            <UIcon name="i-heroicons-chat-bubble-left-right-20-solid" class="w-4 h-4" />
            <span>มีคำถาม? สอบถามผ่าน</span>
          </div>
          <a
            href="#"
            class="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[#06C755] text-white font-semibold text-sm hover:bg-[#05b34a] hover:-translate-y-px transition-all duration-200 shadow-[0_4px_20px_-4px_rgba(6,199,85,0.5)]"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19.952 12.374c0-4.38-4.391-7.946-9.792-7.946C4.759 4.428.368 7.994.368 12.374c0 3.927 3.481 7.214 8.182 7.837.319.069.752.21.861.484.099.248.064.637.031.888l-.139.835c-.043.248-.196.97.85.529 1.047-.442 5.647-3.325 7.703-5.691 1.418-1.557 2.096-3.14 2.096-4.882z"/>
            </svg>
            LINE Official
          </a>
          <span class="text-sm text-slate-600">ตอบภายใน 30 นาที</span>
        </div>

      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
const benefits = [
  'ไม่ต้องใส่บัตรเครดิต',
  'ยกเลิกได้ทุกเวลา',
  'ตั้งค่าระบบให้ฟรี',
  'ซัพพอร์ต 7 วัน',
]
</script>
