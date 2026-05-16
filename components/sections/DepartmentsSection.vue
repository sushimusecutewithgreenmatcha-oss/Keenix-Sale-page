<script setup lang="ts">
const steps = [
  {
    step: '01',
    icon: 'i-heroicons-user-plus-20-solid',
    title: 'รับลูกค้า',
    description: 'รับนัดหมาย ลงทะเบียนลูกค้าใหม่ และเตรียมข้อมูลก่อนเข้ารับบริการ',
  },
  {
    step: '02',
    icon: 'i-heroicons-clipboard-document-list-20-solid',
    title: 'ให้บริการ',
    description: 'บันทึกผลการรักษา สั่งยา และดูแลลูกค้าตลอดการให้บริการอย่างครบถ้วน',
  },
  {
    step: '03',
    icon: 'i-heroicons-banknotes-20-solid',
    title: 'บันทึกรายรับ',
    description: 'บันทึกรายรับ ติดตามสถานะการชำระเงิน และออกใบเสร็จให้ลูกค้าทันที',
  },
  {
    step: '04',
    icon: 'i-heroicons-chart-bar-square-20-solid',
    title: 'ปิดวัน',
    description: 'เช็กภาพรวมธุรกิจที่ผ่านมาภายในวันนั้น ดูสรุปภาพรวมธุรกิจ',
  },
]
</script>

<template>
  <section id="departments" class="section-py bg-white relative overflow-hidden">
    <div class="absolute inset-0 bg-dot-brand opacity-[0.12] pointer-events-none" />

    <UContainer class="relative">
      <!-- Section header -->
      <div class="text-center max-w-xl mx-auto mb-14 reveal">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/70 text-brand-700 text-xs font-semibold mb-5">
          <UIcon name="i-heroicons-arrow-path-20-solid" class="w-3.5 h-3.5" />
          ขั้นตอนการทำงาน
        </div>
        <h2 class="font-display text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-3">
          ใช้งานง่ายเพียง
          <span class="text-gradient"> 4 ขั้นตอน</span>
        </h2>
        <p class="text-base text-slate-500 leading-relaxed">
          ตั้งแต่เริ่มรับลูกค้า จนจบงาน
        </p>
      </div>

      <!-- Step cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="(s, i) in steps"
          :key="s.step"
          class="step-card group relative flex flex-col bg-white rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 hover:scale-[1.015] transition-all duration-300 ease-smooth overflow-hidden reveal transform-gpu"
          :class="`reveal-delay-${i + 1}`"
        >
          <!-- Top blue accent bar -->
          <div class="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-400 to-cyan-400 rounded-t-2xl" />

          <!-- Watermark step number -->
          <span class="absolute bottom-3 right-4 font-display font-black text-[72px] leading-none text-slate-100 select-none pointer-events-none transition-colors duration-300 group-hover:text-brand-50">
            {{ s.step }}
          </span>

          <!-- Card content -->
          <div class="relative z-10 flex flex-col flex-1 p-6 pt-7">
            <!-- Step label + icon row -->
            <div class="flex items-center justify-between mb-5">
              <span class="text-[11px] font-bold text-brand-500 tracking-[0.18em] uppercase">
                STEP {{ s.step }}
              </span>
              <div class="w-9 h-9 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center transition-all duration-300 group-hover:bg-brand-500 group-hover:border-brand-500 group-hover:shadow-md">
                <UIcon
                  :name="s.icon"
                  class="w-4.5 h-4.5 text-brand-500 transition-colors duration-300 group-hover:text-white"
                />
              </div>
            </div>

            <!-- Title -->
            <h3 class="font-display text-lg font-black text-slate-900 mb-2 leading-snug">
              {{ s.title }}
            </h3>

            <!-- Description -->
            <p class="text-sm text-slate-500 leading-relaxed flex-1">
              {{ s.description }}
            </p>
          </div>
        </div>
      </div>

    </UContainer>
  </section>
</template>
