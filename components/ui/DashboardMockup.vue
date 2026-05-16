<script setup lang="ts">
const sidebarItems = [
  { icon: 'i-heroicons-squares-2x2-20-solid',  label: 'ภาพรวม',  active: true,  badge: null },
  { icon: 'i-heroicons-calendar-days-20-solid', label: 'นัดหมาย', active: false, badge: '5' },
  { icon: 'i-heroicons-user-group-20-solid',    label: 'คนไข้',   active: false, badge: null },
  { icon: 'i-heroicons-banknotes-20-solid',     label: 'รายรับ',  active: false, badge: null },
  { icon: 'i-heroicons-archive-box-20-solid',  label: 'สต็อก',   active: false, badge: null },
  { icon: 'i-heroicons-chart-bar-20-solid',    label: 'รายงาน',  active: false, badge: null },
]

const statCards = [
  {
    label: 'รายรับวันนี้',
    value: '฿18,400',
    change: '+12%',
    up: true,
    bgGrad: 'from-brand-50 to-brand-100/40',
    iconBg: 'bg-brand-100',
    iconColor: 'text-brand-600',
    icon: 'i-heroicons-banknotes-20-solid',
  },
  {
    label: 'นัดวันนี้',
    value: '24 ราย',
    change: '+3',
    up: true,
    bgGrad: 'from-mint-50 to-mint-100/40',
    iconBg: 'bg-mint-100',
    iconColor: 'text-mint-600',
    icon: 'i-heroicons-calendar-days-20-solid',
  },
  {
    label: 'คนไข้ใหม่',
    value: '8 ราย',
    change: '-2',
    up: false,
    bgGrad: 'from-amber-50 to-amber-100/40',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    icon: 'i-heroicons-user-plus-20-solid',
  },
]

const chartBars = [
  { h: 38, day: 'จ' },
  { h: 62, day: 'อ' },
  { h: 50, day: 'พ' },
  { h: 82, day: 'พฤ', active: true },
  { h: 68, day: 'ศ' },
  { h: 42, day: 'ส' },
  { h: 28, day: 'อา' },
]

const appointments = [
  { time: '10:00', name: 'คุณสมศรี ว.', service: 'ฉีดโบท็อกซ์', active: true },
  { time: '11:30', name: 'คุณวิไล พ.', service: 'ทำความสะอาด', active: false },
  { time: '13:00', name: 'คุณณัฐ ม.',  service: 'เลเซอร์ขน',    active: false },
]
</script>

<template>
  <div class="mockup-shadow rounded-2xl overflow-hidden border border-slate-200/80 bg-white select-none animate-float">

    <!-- Browser chrome bar -->
    <div class="flex items-center gap-2 px-4 py-2.5 bg-slate-100/80 border-b border-slate-200">
      <div class="flex gap-1.5">
        <span class="w-2.5 h-2.5 rounded-full bg-red-400/80" />
        <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
        <span class="w-2.5 h-2.5 rounded-full bg-sage-400/80" />
      </div>
      <div class="flex-1 mx-3 px-3 py-1 bg-white rounded-md border border-slate-200 text-[11px] text-slate-400 font-mono">
        app.keenix.app/dashboard
      </div>
      <div class="w-5 h-5 rounded bg-slate-200/80 flex items-center justify-center text-slate-500 text-[9px]">↻</div>
    </div>

    <!-- App shell -->
    <div class="flex h-[400px]">

      <!-- Sidebar -->
      <div class="w-44 bg-brand-950 flex flex-col shrink-0">
        <!-- Brand -->
        <div class="flex items-center gap-2 px-4 py-3.5 border-b border-brand-900">
          <div class="w-6 h-6 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shrink-0 shadow-sm">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 6.5h6M6 4v5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </div>
          <span class="text-sm font-bold text-white font-display">Keenix</span>
        </div>

        <!-- Branch pill -->
        <div class="mx-3 my-2.5 px-2.5 py-1.5 rounded-lg bg-brand-900 border border-brand-800/80">
          <p class="text-[9px] text-brand-400 font-medium mb-0.5">สาขาปัจจุบัน</p>
          <p class="text-[11px] text-white font-semibold truncate">สุขุมวิท 39</p>
        </div>

        <!-- Nav items -->
        <nav class="flex-1 px-2 py-1 space-y-0.5 overflow-hidden">
          <div
            v-for="item in sidebarItems"
            :key="item.label"
            class="flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-medium cursor-pointer"
            :class="item.active
              ? 'bg-brand-500/25 text-brand-200 border border-brand-500/30'
              : 'text-brand-600/70 hover:bg-brand-900 hover:text-brand-300'"
          >
            <UIcon :name="item.icon" class="w-3.5 h-3.5 shrink-0" />
            <span class="flex-1">{{ item.label }}</span>
            <span v-if="item.badge" class="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-brand-500 text-white">
              {{ item.badge }}
            </span>
          </div>
        </nav>

        <!-- User -->
        <div class="px-3 py-3 border-t border-brand-900/80">
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-[9px] font-bold shrink-0">A</div>
            <div class="min-w-0">
              <p class="text-[11px] font-semibold text-white truncate">Admin</p>
              <p class="text-[9px] text-brand-600 truncate">admin@clinic.com</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main content -->
      <div class="flex-1 bg-slate-50/90 overflow-hidden flex flex-col min-w-0">

        <!-- Top bar -->
        <div class="flex items-center justify-between px-4 py-2.5 bg-white border-b border-slate-100 shrink-0">
          <div>
            <h2 class="text-[13px] font-bold text-slate-900">ภาพรวมธุรกิจ</h2>
            <p class="text-[10px] text-slate-400">วันศุกร์ที่ 10 พฤษภาคม 2025</p>
          </div>
          <div class="flex items-center gap-1.5">
            <div class="relative w-6 h-6 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center">
              <div class="w-1.5 h-1.5 rounded-full bg-brand-500" />
              <div class="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-rose-500 border border-white" />
            </div>
            <div class="w-7 h-7 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-[10px] font-bold">K</div>
          </div>
        </div>

        <!-- Content -->
        <div class="flex-1 p-3.5 overflow-hidden flex flex-col gap-3">

          <!-- Stat cards -->
          <div class="grid grid-cols-3 gap-2.5">
            <div
              v-for="stat in statCards"
              :key="stat.label"
              class="rounded-xl p-3 border border-white bg-gradient-to-br shadow-[0_1px_2px_0_rgb(0_0_0/0.04)]"
              :class="stat.bgGrad"
            >
              <div class="flex items-center gap-1.5 mb-1.5">
                <div class="w-5 h-5 rounded-lg flex items-center justify-center shrink-0" :class="stat.iconBg">
                  <UIcon :name="stat.icon" class="w-2.5 h-2.5" :class="stat.iconColor" />
                </div>
                <p class="text-[9px] text-slate-500 font-medium truncate">{{ stat.label }}</p>
              </div>
              <p class="text-[13px] font-extrabold text-slate-900 leading-none mb-1">{{ stat.value }}</p>
              <span
                class="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                :class="stat.up ? 'bg-sage-100 text-sage-700' : 'bg-red-50 text-red-500'"
              >
                {{ stat.up ? '▲' : '▼' }} {{ stat.change }}
              </span>
            </div>
          </div>

          <!-- Chart + Appointments -->
          <div class="grid grid-cols-5 gap-2.5 flex-1 min-h-0">

            <!-- Bar chart -->
            <div class="col-span-3 bg-white rounded-xl p-3 border border-slate-100 flex flex-col shadow-[0_1px_2px_0_rgb(0_0_0/0.04)]">
              <div class="flex items-center justify-between mb-2.5">
                <p class="text-[11px] font-bold text-slate-800">รายรับรายสัปดาห์</p>
                <span class="text-[9px] px-2 py-0.5 bg-brand-50 text-brand-600 rounded-full font-semibold border border-brand-100">THB</span>
              </div>
              <div class="flex items-end gap-1.5 flex-1 min-h-0 pb-1">
                <div
                  v-for="(bar, i) in chartBars"
                  :key="i"
                  class="flex-1 rounded-t-md"
                  :class="bar.active ? 'bg-gradient-to-t from-brand-600 to-brand-400' : 'bg-brand-100/80'"
                  :style="{ height: `${bar.h}%` }"
                />
              </div>
              <div class="flex gap-1.5 mt-1.5">
                <span
                  v-for="bar in chartBars"
                  :key="bar.day"
                  class="flex-1 text-center text-[8px]"
                  :class="bar.active ? 'text-brand-600 font-bold' : 'text-slate-400'"
                >{{ bar.day }}</span>
              </div>
            </div>

            <!-- Appointments -->
            <div class="col-span-2 bg-white rounded-xl p-3 border border-slate-100 flex flex-col shadow-[0_1px_2px_0_rgb(0_0_0/0.04)]">
              <p class="text-[11px] font-bold text-slate-800 mb-2.5">นัดวันนี้</p>
              <div class="space-y-2 flex-1">
                <div
                  v-for="apt in appointments"
                  :key="apt.time"
                  class="flex items-center gap-2 p-1.5 rounded-lg"
                  :class="apt.active ? 'bg-brand-50 border border-brand-100' : 'bg-slate-50'"
                >
                  <div class="w-1 h-8 rounded-full shrink-0" :class="apt.active ? 'bg-brand-500' : 'bg-slate-200'" />
                  <div class="min-w-0">
                    <p class="text-[10px] font-semibold text-slate-900 truncate">{{ apt.name }}</p>
                    <p class="text-[9px] text-slate-400 truncate">{{ apt.time }} · {{ apt.service }}</p>
                  </div>
                </div>
              </div>
              <div class="mt-2 pt-2 border-t border-slate-100">
                <p class="text-[9px] text-brand-500 font-semibold text-center cursor-pointer hover:text-brand-600">ดูทั้งหมด 24 ราย →</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>
