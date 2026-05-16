<script setup lang="ts">
const stats = [
  {
    value: '500',
    suffix: '+',
    label: 'คลินิกทั่วประเทศ',
    sub: 'ใน 50+ จังหวัด',
    icon: 'i-heroicons-building-office-2-20-solid',
    gradient: 'from-brand-500 to-brand-700',
    hoverBg: 'from-[#ecfeff] to-white',
    textColor: 'text-brand-600',
    borderColor: 'border-brand-100',
  },
  {
    value: '50,000',
    suffix: '+',
    label: 'คนไข้ในระบบ',
    sub: 'เพิ่มขึ้น 20% ต่อเดือน',
    icon: 'i-heroicons-users-20-solid',
    gradient: 'from-mint-500 to-teal-600',
    hoverBg: 'from-[#f0fdfa] to-white',
    textColor: 'text-mint-600',
    borderColor: 'border-mint-100',
  },
  {
    value: '99.9',
    suffix: '%',
    label: 'Uptime SLA',
    sub: 'ระบบไม่เคยหยุดทำงาน',
    icon: 'i-heroicons-bolt-20-solid',
    gradient: 'from-sage-500 to-green-600',
    hoverBg: 'from-[#f0fdf4] to-white',
    textColor: 'text-sage-600',
    borderColor: 'border-sage-100',
  },
  {
    value: '4.9',
    suffix: '/5',
    label: 'ความพึงพอใจ',
    sub: 'จาก 1,200+ รีวิว',
    icon: 'i-heroicons-star-20-solid',
    gradient: 'from-amber-400 to-orange-500',
    hoverBg: 'from-[#fffbeb] to-white',
    textColor: 'text-amber-600',
    borderColor: 'border-amber-100',
  },
]

const weeklyBars = [35, 52, 44, 68, 80, 60, 42]
const weekDays = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา']
</script>

<template>
  <section class="section-py bg-slate-50/60 relative overflow-hidden">
    <!-- Background accents -->
    <div class="absolute inset-0 bg-grid-brand opacity-30 pointer-events-none" />
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-brand-100/25 rounded-full blur-3xl pointer-events-none" />

    <UContainer class="relative">
      <!-- Section header -->
      <div class="text-center max-w-2xl mx-auto mb-16 reveal">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-200/70 text-brand-700 text-xs font-semibold mb-5 shadow-sm">
          <UIcon name="i-heroicons-chart-bar-square-20-solid" class="w-3.5 h-3.5" />
          ตัวเลขที่พิสูจน์แล้ว
        </div>
        <h2 class="font-display text-3xl md:text-4xl lg:text-[52px] font-black text-slate-900 tracking-tight leading-tight mb-4">
          ตัวเลขที่สะท้อน<br>
          <span class="text-gradient">ความเชื่อมั่น</span>
        </h2>
        <p class="text-lg text-slate-500 leading-relaxed">
          Keenix เติบโตพร้อมกับคลินิกกว่า 500 แห่งทั่วประเทศ
        </p>
      </div>

      <!-- Stat cards grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-5">
        <div
          v-for="(stat, i) in stats"
          :key="stat.label"
          class="bento-card group bg-white rounded-3xl p-7 border shadow-card relative overflow-hidden cursor-default reveal"
          :class="[stat.borderColor, `reveal-delay-${i + 1}`]"
        >
          <!-- Hover gradient wash -->
          <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl bg-gradient-to-br" :class="stat.hoverBg" />

          <div class="relative z-10">
            <!-- Icon -->
            <div
              class="w-11 h-11 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-5 shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
              :class="stat.gradient"
            >
              <UIcon :name="stat.icon" class="w-5 h-5 text-white" />
            </div>

            <!-- Value -->
            <div class="flex items-baseline gap-0.5 mb-2">
              <span class="font-display text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">{{ stat.value }}</span>
              <span class="font-display text-xl font-black leading-none mt-1" :class="stat.textColor">{{ stat.suffix }}</span>
            </div>

            <!-- Label -->
            <p class="text-[15px] font-semibold text-slate-800 mb-1">{{ stat.label }}</p>
            <p class="text-xs text-slate-400">{{ stat.sub }}</p>

            <!-- Bottom hover accent line -->
            <div class="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-3xl" :class="stat.gradient" />
          </div>
        </div>
      </div>

      <!-- Full-width growth chart card -->
      <div class="bento-card bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-card reveal">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h3 class="font-display text-lg font-bold text-slate-900 mb-0.5">การเติบโตรายสัปดาห์</h3>
            <p class="text-sm text-slate-400">จำนวนนัดหมายเฉลี่ยต่อวัน (รวมทุกคลินิก)</p>
          </div>
          <div class="flex items-center gap-3">
            <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sage-50 border border-sage-100 text-sage-700">
              <UIcon name="i-heroicons-arrow-trending-up-20-solid" class="w-3.5 h-3.5" />
              <span class="text-xs font-bold">+24% WoW</span>
            </div>
            <p class="text-xs text-slate-400 hidden sm:block">สัปดาห์ปัจจุบัน</p>
          </div>
        </div>

        <!-- Bar chart -->
        <div class="flex items-end gap-3 h-20">
          <div v-for="(bar, i) in weeklyBars" :key="i" class="flex-1 flex flex-col items-center gap-1.5">
            <div
              class="w-full rounded-t-lg min-h-[8px] transition-all duration-700"
              :class="i === 4
                ? 'bg-gradient-to-t from-brand-600 to-brand-400 shadow-sm shadow-brand-200'
                : 'bg-brand-100 hover:bg-brand-200 cursor-default'"
              :style="{ height: `${bar}%` }"
            />
            <span class="text-[11px] font-medium" :class="i === 4 ? 'text-brand-600 font-bold' : 'text-slate-400'">{{ weekDays[i] }}</span>
          </div>
        </div>
      </div>

    </UContainer>
  </section>
</template>
