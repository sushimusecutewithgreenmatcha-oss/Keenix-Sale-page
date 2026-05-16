<script setup lang="ts">
const features = [
  'ออกแบบสำหรับคลินิกความงาม',
  'ช่วยคุมคอร์ส บันทึกรายรับ และสต๊อก',
  'ดูภาพรวมธุรกิจได้แบบ Real Time',
]
</script>

<template>
  <section id="hero" class="relative overflow-hidden pt-24 pb-20 md:pt-32 md:pb-28 bg-white">

    <!-- Minimal background: single subtle radial -->
    <div class="absolute inset-0 pointer-events-none select-none">
      <div class="absolute inset-0 bg-hero-gradient" />
      <div class="absolute top-0 right-0 w-[700px] h-[600px] bg-brand-100/50 rounded-full blur-[140px] -translate-y-1/4 translate-x-1/3 animate-bg-drift" />
    </div>

    <UContainer class="relative">
      <div class="grid lg:grid-cols-[1fr_1.8fr] gap-12 xl:gap-16 items-center">

        <!-- Left: content -->
        <div class="max-w-lg">

          <!-- Headline -->
          <h1 class="font-display text-4xl md:text-[48px] lg:text-[52px] font-black text-slate-900 leading-[1.1] tracking-[-0.02em] mb-4 reveal">
            ระบบบริหารจัดการ<br>คลินิกแบบครบวงจร
          </h1>

          <!-- Subheadline -->
          <p class="text-xl font-semibold text-brand-600 mb-5 reveal reveal-delay-1">
            จัดการคลินิกเป็นเรื่องง่ายในระบบเดียว
          </p>

          <!-- Description -->
          <p class="text-base md:text-lg text-slate-500 leading-relaxed mb-8 reveal reveal-delay-1">
            ดูแลคอร์ส ข้อมูลคนไข้ บันทึกรายรับ สต๊อกสินค้า และค่าตอบแทนทีมงาน
            ให้เชื่อมกันในระบบเดียว
          </p>

          <!-- Feature bullets -->
          <ul class="space-y-3 mb-10 reveal reveal-delay-2">
            <li v-for="f in features" :key="f" class="flex items-center gap-3 text-sm font-medium text-slate-700">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-5 h-5 text-brand-500 shrink-0" />
              {{ f }}
            </li>
          </ul>

          <!-- CTAs -->
          <div class="flex flex-col sm:flex-row gap-3 reveal reveal-delay-3">
            <UButton
              size="lg"
              color="primary"
              label="ทดลองใช้ฟรี 30 วัน"
              class="font-bold rounded-full px-7 text-[15px] btn-shimmer animate-cta-glow transform-gpu"
            />
            <UButton
              size="lg"
              variant="ghost"
              color="gray"
              label="ดูวิดีโอสาธิต"
              icon="i-heroicons-play-circle-20-solid"
              trailing
              class="font-semibold rounded-full px-7 text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            />
          </div>
        </div>

        <!-- Right: Dashboard mockup -->
        <div class="relative flex items-center justify-center reveal reveal-delay-2 lg:-mr-12 xl:-mr-20">

          <!-- Ambient glow -->
          <div class="absolute inset-8 bg-brand-100/25 blur-3xl rounded-full" />

          <div class="relative w-full z-10">
            <img
              :src="'/dashboard-preview.png'"
              alt="Keenix dashboard preview"
              class="w-full h-auto object-contain drop-shadow-2xl"
              draggable="false"
            />

            <!-- Floating card: Revenue -->
            <div class="absolute bottom-[12%] -left-6 glass-card rounded-2xl px-4 py-3.5 shadow-xl hidden lg:flex items-center gap-3 border border-white/90 animate-float z-20">
              <div class="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                <UIcon name="i-heroicons-banknotes-20-solid" class="w-5 h-5 text-brand-600" />
              </div>
              <div>
                <p class="text-[11px] text-slate-400 font-medium">รายรับเดือนนี้</p>
                <p class="text-base font-black text-slate-900 leading-tight">฿348,200</p>
              </div>
              <div class="ml-1 flex items-center gap-1 px-2 py-0.5 rounded-full bg-sage-50 text-sage-600 border border-sage-100">
                <UIcon name="i-heroicons-arrow-trending-up-20-solid" class="w-3 h-3" />
                <span class="text-[11px] font-bold">+12%</span>
              </div>
            </div>

            <!-- Floating card: Appointments -->
            <div
              class="absolute top-[8%] -right-6 glass-card rounded-2xl px-4 py-3.5 shadow-xl hidden lg:flex items-center gap-3 border border-white/90 animate-float-slow z-20"
              style="animation-delay: 1.5s"
            >
              <div class="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                <UIcon name="i-heroicons-calendar-days-20-solid" class="w-5 h-5 text-brand-600" />
              </div>
              <div>
                <p class="text-[11px] text-slate-400 font-medium">นัดวันนี้</p>
                <p class="text-base font-black text-slate-900 leading-tight">24 ราย</p>
              </div>
              <div class="flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-50 text-brand-600 ml-1 border border-brand-100">
                <span class="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
                <span class="text-[11px] font-semibold">Live</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </UContainer>
  </section>
</template>
